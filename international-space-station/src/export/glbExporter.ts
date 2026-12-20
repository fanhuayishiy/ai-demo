import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { RegisteredPart, StationConfigMode } from '../data/types';
import { HighlightManager } from '../scene/highlightManager';

const exporter = new GLTFExporter();

/**
 * Triggers a browser download for a binary GLB ArrayBuffer.
 */
export function triggerGlbDownload(buffer: ArrayBuffer, filename: string): void {
  const blob = new Blob([buffer], { type: 'model/gltf-binary' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.glb') ? filename : `${filename}.glb`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Exports a SINGLE component to a standard binary `.GLB` ArrayBuffer.
 * Guarantees:
 * 1. Temporarily strips all selection/hover highlight materials (restored in `finally`),
 *    so exported GLB preserves clean original PBR materials with zero emissive leak.
 * 2. Uses `onlyVisible: false` AND temporarily guarantees target node, descendants,
 *    and ancestor chain are visible during serialization, ensuring hidden parts NEVER
 *    produce a 136-byte empty glTF shell.
 */
export async function exportPartGlbBuffer(
  part: RegisteredPart,
  highlightManager: HighlightManager
): Promise<ArrayBuffer> {
  const restoreHighlights = highlightManager.suspendForExport();
  const savedVisibilities = new Map<THREE.Object3D, boolean>();

  const recordAndShow = (obj: THREE.Object3D) => {
    if (!savedVisibilities.has(obj)) {
      savedVisibilities.set(obj, obj.visible);
    }
    obj.visible = true;
  };

  try {
    // Guarantee ancestor chain & entire subtree are visible for world matrix + geometry export
    let ancestor: THREE.Object3D | null = part.root;
    while (ancestor) {
      recordAndShow(ancestor);
      ancestor = ancestor.parent;
    }
    part.root.traverse((child) => {
      recordAndShow(child);
    });

    part.root.updateMatrixWorld(true);

    const result = await exporter.parseAsync(part.root, {
      binary: true,
      onlyVisible: false
    });

    if (!(result instanceof ArrayBuffer)) {
      throw new Error('GLTFExporter did not return a binary ArrayBuffer.');
    }
    return result;
  } finally {
    for (const [obj, prevVisible] of savedVisibilities.entries()) {
      obj.visible = prevVisible;
    }
    restoreHighlights();
  }
}

/**
 * Exports the ENTIRE active-configuration ISS assembly to a standard binary `.GLB` ArrayBuffer.
 * Strips all selection/hover highlights before serialization and restores everything in `finally`.
 */
export async function exportFullStationGlbBuffer(
  stationRoot: THREE.Group,
  parts: RegisteredPart[],
  configMode: StationConfigMode,
  highlightManager: HighlightManager
): Promise<ArrayBuffer> {
  const restoreHighlights = highlightManager.suspendForExport();
  const savedVisibilities = new Map<THREE.Object3D, boolean>();

  try {
    for (const p of parts) {
      savedVisibilities.set(p.root, p.root.visible);
      const activeInConfig = configMode === 'full' || !p.spec.rotationOnly;
      p.root.visible = activeInConfig;
    }

    stationRoot.updateMatrixWorld(true);

    const result = await exporter.parseAsync(stationRoot, {
      binary: true,
      onlyVisible: true
    });

    if (!(result instanceof ArrayBuffer)) {
      throw new Error('GLTFExporter did not return a binary ArrayBuffer.');
    }
    return result;
  } finally {
    for (const [obj, prevVisible] of savedVisibilities.entries()) {
      obj.visible = prevVisible;
    }
    restoreHighlights();
  }
}
