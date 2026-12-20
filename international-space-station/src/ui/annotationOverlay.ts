import * as THREE from 'three';
import { RegisteredPart } from '../data/types';

interface Rect2D {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

interface AnnotationItem {
  part: RegisteredPart;
  el: HTMLButtonElement;
  priority: number;
}

export interface AnnotationCollisionAudit {
  visibleAnnotations: number;
  hudObstacles: number;
  collisionCount: number;
  collisions: Array<{ annotationId: string; obstacleId: string }>;
}

function rectsOverlap(a: Rect2D, b: Rect2D): boolean {
  return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
}

/**
 * Manages 3D-projected Chinese spatial annotation capsules with strict
 * per-frame dynamic DOM safe-zone collision rejection (ZERO hardcoded pixel margins!).
 */
export class AnnotationOverlay {
  private container: HTMLElement;
  private items: AnnotationItem[] = [];
  private enabled = true;
  private selectedId: string | null = null;
  private isolatedId: string | null = null;
  private tmpPos = new THREE.Vector3();
  private tmpProj = new THREE.Vector3();

  constructor(
    container: HTMLElement,
    parts: RegisteredPart[],
    onSelectPart: (partId: string) => void
  ) {
    this.container = container;
    this.container.innerHTML = '';

    // Create capsules for featured parts + allow selected/isolated part to always get a capsule
    for (const part of parts) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'iss-annotation-pill';
      btn.dataset.annotation = 'true';
      btn.dataset.partId = part.spec.id;
      btn.dataset.visible = 'false';

      // Compact clean label: short Chinese title + subtle code
      const shortTitle = part.spec.nameZh.replace(/（.*?）/g, '');
      btn.innerHTML = `<span class="ann-dot"></span><span class="ann-title">${shortTitle}</span><span class="ann-code">${part.spec.code}</span>`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        onSelectPart(part.spec.id);
      });

      this.container.appendChild(btn);
      this.items.push({
        part,
        el: btn,
        priority: part.spec.annotationPriority ?? (part.spec.featuredAnnotation ? 80 : 30)
      });
    }
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      for (const item of this.items) {
        this.hideItem(item);
      }
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setFocusState(selectedId: string | null, isolatedId: string | null): void {
    this.selectedId = selectedId;
    this.isolatedId = isolatedId;
  }

  private hideItem(item: AnnotationItem): void {
    item.el.dataset.visible = 'false';
    item.el.style.opacity = '0';
    item.el.style.visibility = 'hidden';
    item.el.style.pointerEvents = 'none';
  }

  /**
   * Dynamically reads real DOM `getBoundingClientRect()` of all currently rendered HUD obstacles
   * every frame, and rejects any annotation capsule whose true bounding box touches any HUD element,
   * viewport border, or higher-priority placed annotation.
   */
  public update(camera: THREE.Camera, explodeAmount: number): void {
    if (!this.enabled) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const EDGE_PAD = 6;
    const HUD_PAD = 6;
    const LABEL_PAD = 8;

    // 1. Dynamically gather live DOM obstacle rectangles from EVERY active HUD region
    const obstacleEls = document.querySelectorAll<HTMLElement>('[data-hud-obstacle]');
    const obstacles: Rect2D[] = [];
    for (const el of obstacleEls) {
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) {
        continue;
      }
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;
      obstacles.push({
        left: r.left - HUD_PAD,
        right: r.right + HUD_PAD,
        top: r.top - HUD_PAD,
        bottom: r.bottom + HUD_PAD
      });
    }

    // 2. Determine candidate items sorted by priority (selected / isolated first!)
    const candidates: Array<{ item: AnnotationItem; effPriority: number }> = [];
    for (const item of this.items) {
      const id = item.part.spec.id;
      const isSelected = id === this.selectedId;
      const isIsolated = id === this.isolatedId;

      // Only project annotations for visible parts
      if (!item.part.root.visible) {
        this.hideItem(item);
        continue;
      }

      // When isolated, show only the isolated part's annotation
      if (this.isolatedId && !isIsolated) {
        this.hideItem(item);
        continue;
      }

      // Show featured overview annotations, selected part, or expanded set when exploded > 30%
      const eligible =
        isSelected ||
        isIsolated ||
        Boolean(item.part.spec.featuredAnnotation) ||
        explodeAmount > 0.35;

      if (!eligible) {
        this.hideItem(item);
        continue;
      }

      const effPriority = isIsolated ? 1000 : isSelected ? 500 : item.priority;
      candidates.push({ item, effPriority });
    }

    candidates.sort((a, b) => b.effPriority - a.effPriority);

    const placedRects: Rect2D[] = [];

    for (const { item } of candidates) {
      const isSelected = item.part.spec.id === this.selectedId;
      item.el.classList.toggle('is-selected', isSelected);

      // Compute world anchor position from part root + annotationOffset
      this.tmpPos.copy(item.part.annotationOffset);
      item.part.root.localToWorld(this.tmpPos);
      this.tmpProj.copy(this.tmpPos).project(camera);

      // Clip points behind camera or outside NDC depth
      if (this.tmpProj.z < -1 || this.tmpProj.z > 1) {
        this.hideItem(item);
        continue;
      }

      const sx = (this.tmpProj.x * 0.5 + 0.5) * vw;
      const sy = (-this.tmpProj.y * 0.5 + 0.5) * vh;

      // Measure the capsule's TRUE rendered width & height (never hardcoded!)
      const w = item.el.offsetWidth;
      const h = item.el.offsetHeight;
      if (w <= 0 || h <= 0) {
        this.hideItem(item);
        continue;
      }

      const left = sx - w / 2;
      const top = sy - h / 2;
      const rect: Rect2D = {
        left,
        right: left + w,
        top,
        bottom: top + h
      };

      // Reject if clipped by viewport edges
      if (
        rect.left < EDGE_PAD ||
        rect.right > vw - EDGE_PAD ||
        rect.top < EDGE_PAD ||
        rect.bottom > vh - EDGE_PAD
      ) {
        this.hideItem(item);
        continue;
      }

      // Reject if colliding with ANY live HUD panel / dock / banner / collapsed toggle
      let blocked = false;
      for (const obs of obstacles) {
        if (rectsOverlap(rect, obs)) {
          blocked = true;
          break;
        }
      }
      if (blocked) {
        this.hideItem(item);
        continue;
      }

      // Reject if overlapping any already-placed higher-priority 3D annotation
      for (const placed of placedRects) {
        if (rectsOverlap(rect, placed)) {
          blocked = true;
          break;
        }
      }
      if (blocked) {
        this.hideItem(item);
        continue;
      }

      // Safe! Place accurately and register padded footprint
      item.el.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
      item.el.style.opacity = '1';
      item.el.style.visibility = 'visible';
      item.el.style.pointerEvents = 'auto';
      item.el.dataset.visible = 'true';

      placedRects.push({
        left: rect.left - LABEL_PAD,
        right: rect.right + LABEL_PAD,
        top: rect.top - LABEL_PAD,
        bottom: rect.bottom + LABEL_PAD
      });
    }
  }

  /**
   * Real-time DOM geometry audit verifying zero overlap between visible 3D labels and HUD panels.
   */
  public auditCollisions(): AnnotationCollisionAudit {
    const visibleAnns = Array.from(
      document.querySelectorAll<HTMLElement>('[data-annotation="true"][data-visible="true"]')
    );
    const hudEls = Array.from(document.querySelectorAll<HTMLElement>('[data-hud-obstacle]')).filter(
      (el) => {
        const s = window.getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return s.display !== 'none' && s.visibility !== 'hidden' && Number(s.opacity) > 0 && r.width > 0 && r.height > 0;
      }
    );

    const collisions: Array<{ annotationId: string; obstacleId: string }> = [];
    for (const ann of visibleAnns) {
      const ar = ann.getBoundingClientRect();
      for (const hud of hudEls) {
        const hr = hud.getBoundingClientRect();
        if (rectsOverlap(ar, hr)) {
          collisions.push({
            annotationId: ann.dataset.partId ?? 'unknown',
            obstacleId: hud.dataset.hudObstacle ?? hud.id ?? hud.className
          });
        }
      }
    }

    return {
      visibleAnnotations: visibleAnns.length,
      hudObstacles: hudEls.length,
      collisionCount: collisions.length,
      collisions
    };
  }
}
