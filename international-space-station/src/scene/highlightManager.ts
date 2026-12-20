import * as THREE from 'three';
import { RegisteredPart } from '../data/types';

export const SELECT_EMISSIVE_HEX = 0x1b6ea8;
export const HOVER_EMISSIVE_HEX = 0x7a4e10;

interface SavedMeshMaterials {
  mesh: THREE.Mesh;
  originalMaterial: THREE.Material | THREE.Material[];
  clonedMaterials: THREE.Material[];
}

/**
 * Manages temporary emissive selection & hover highlights by swapping cloned materials,
 * so the original shared PBR materials are NEVER mutated and GLB export can cleanly strip
 * 100% of temporary highlight overrides before serialization and restore them in `finally`.
 */
export class HighlightManager {
  private selectedId: string | null = null;
  private hoveredId: string | null = null;
  private activeOverrides = new Map<string, SavedMeshMaterials[]>();
  private partMap: Map<string, RegisteredPart>;
  private suspended = false;

  constructor(parts: RegisteredPart[]) {
    this.partMap = new Map(parts.map((p) => [p.spec.id, p]));
  }

  public setSelected(partId: string | null): void {
    if (this.selectedId === partId) return;
    this.selectedId = partId;
    if (!this.suspended) this.rebuild();
  }

  public setHovered(partId: string | null): void {
    if (this.hoveredId === partId) return;
    this.hoveredId = partId;
    if (!this.suspended) this.rebuild();
  }

  public getSelected(): string | null {
    return this.selectedId;
  }

  /**
   * Strips ALL temporary selection/hover highlight materials immediately before GLB export.
   * Returns an idempotent restore function to invoke inside `finally`.
   */
  public suspendForExport(): () => void {
    this.suspended = true;
    this.clearAllOverrides();
    let restored = false;
    return () => {
      if (restored) return;
      restored = true;
      this.suspended = false;
      this.rebuild();
    };
  }

  private clearAllOverrides(): void {
    for (const entries of this.activeOverrides.values()) {
      for (const item of entries) {
        item.mesh.material = item.originalMaterial;
        for (const cloned of item.clonedMaterials) {
          cloned.dispose();
        }
      }
    }
    this.activeOverrides.clear();
  }

  private applyTint(partId: string, emissiveHex: number, intensity: number): void {
    const part = this.partMap.get(partId);
    if (!part) return;

    const entries: SavedMeshMaterials[] = [];
    for (const mesh of part.meshes) {
      const orig = mesh.material;
      const clonedList: THREE.Material[] = [];

      const tintOne = (m: THREE.Material): THREE.Material => {
        const clone = m.clone();
        clonedList.push(clone);
        if ('emissive' in clone && (clone as THREE.MeshStandardMaterial).emissive) {
          const std = clone as THREE.MeshStandardMaterial;
          std.emissive = new THREE.Color(emissiveHex);
          std.emissiveIntensity = intensity;
        }
        return clone;
      };

      if (Array.isArray(orig)) {
        mesh.material = orig.map(tintOne);
      } else {
        mesh.material = tintOne(orig);
      }

      entries.push({
        mesh,
        originalMaterial: orig,
        clonedMaterials: clonedList
      });
    }

    this.activeOverrides.set(partId, entries);
  }

  private rebuild(): void {
    this.clearAllOverrides();
    if (this.hoveredId && this.hoveredId !== this.selectedId) {
      this.applyTint(this.hoveredId, HOVER_EMISSIVE_HEX, 0.34);
    }
    if (this.selectedId) {
      this.applyTint(this.selectedId, SELECT_EMISSIVE_HEX, 0.44);
    }
  }
}
