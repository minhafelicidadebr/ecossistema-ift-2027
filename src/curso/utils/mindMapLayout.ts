import type { MindMapCurriculum } from "@/curso/data/labCurriculumDecks";

export type MindMapLayoutMode = "bilateral" | "radial";

export interface Point2D {
  x: number;
  y: number;
}

export interface NodeBox {
  id: string;
  x: number; // center x
  y: number; // center y
  w: number;
  h: number;
}

export interface PositionedChild extends NodeBox {
  branchId: string;
  label: string;
  side: -1 | 0 | 1;
}

export interface PositionedBranch extends NodeBox {
  label: string;
  color: string;
  side: -1 | 0 | 1;
  children: PositionedChild[];
}

export interface MindMapLayoutResult {
  width: number;
  height: number;
  center: NodeBox;
  branches: PositionedBranch[];
}

export interface MindMapUserOffsets {
  branches: Record<string, { dx: number; dy: number }>;
  children: Record<string, { dx: number; dy: number }>;
}

export const EMPTY_OFFSETS: MindMapUserOffsets = {
  branches: {},
  children: {},
};

const BRANCH_HEIGHT = 46;
const CHILD_HEIGHT = 38;
const CHILD_GAP_Y = 14;
const BRANCH_GROUP_GAP_Y = 38;
const CHILD_STEM_X = 52;

export function measureBranchWidth(label: string): number {
  return Math.max(166, Math.ceil(label.length * 7.7 + 62));
}

export function measureChildWidth(label: string): number {
  return Math.max(150, Math.ceil(label.length * 7.4 + 44));
}

export function boxesOverlap(a: NodeBox, b: NodeBox, padding = 6): boolean {
  const halfW = (a.w + b.w) / 2 + padding;
  const halfH = (a.h + b.h) / 2 + padding;
  return Math.abs(a.x - b.x) < halfW && Math.abs(a.y - b.y) < halfH;
}

function resolvePairwiseCollisions(
  boxes: NodeBox[],
  lockedIds: Set<string>,
  padding = 10,
  iterations = 32,
): void {
  for (let iter = 0; iter < iterations; iter++) {
    let moved = false;
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i];
        const b = boxes[j];
        const overlapX = (a.w + b.w) / 2 + padding - Math.abs(a.x - b.x);
        const overlapY = (a.h + b.h) / 2 + padding - Math.abs(a.y - b.y);
        if (overlapX > 0 && overlapY > 0) {
          moved = true;
          const aLocked = lockedIds.has(a.id);
          const bLocked = lockedIds.has(b.id);

          // Prefer pushing along the axis with smaller penetration
          if (overlapY <= overlapX) {
            const dir = a.y <= b.y ? -1 : 1;
            const shift = overlapY + 1;
            if (aLocked && !bLocked) {
              b.y -= dir * shift;
            } else if (!aLocked && bLocked) {
              a.y += dir * shift;
            } else if (!aLocked && !bLocked) {
              a.y += dir * (shift / 2);
              b.y -= dir * (shift / 2);
            }
          } else {
            const dir = a.x <= b.x ? -1 : 1;
            const shift = overlapX + 1;
            if (aLocked && !bLocked) {
              b.x -= dir * shift;
            } else if (!aLocked && bLocked) {
              a.x += dir * shift;
            } else if (!aLocked && !bLocked) {
              a.x += dir * (shift / 2);
              b.x -= dir * (shift / 2);
            }
          }
        }
      }
    }
    if (!moved) break;
  }
}

function computeBilateralLayout(map: MindMapCurriculum): MindMapLayoutResult {
  const width = 1220;
  const height = 740;
  const cx = width / 2;
  const cy = height / 2;

  const center: NodeBox = {
    id: "__center__",
    x: cx,
    y: cy,
    w: 154,
    h: 78,
  };

  const splitIndex = Math.ceil(map.branches.length / 2);
  const leftBranches = map.branches.slice(0, splitIndex);
  const rightBranches = map.branches.slice(splitIndex);

  const positionedBranches: PositionedBranch[] = [];

  const layoutSide = (
    list: readonly MindMapCurriculum["branches"][number][],
    side: -1 | 1,
  ) => {
    const groupHeights = list.map((b) => {
      const childrenStack =
        b.children.length * CHILD_HEIGHT +
        Math.max(0, b.children.length - 1) * CHILD_GAP_Y;
      return Math.max(BRANCH_HEIGHT, childrenStack);
    });

    const totalH =
      groupHeights.reduce((acc, h) => acc + h, 0) +
      Math.max(0, list.length - 1) * BRANCH_GROUP_GAP_Y;

    let cursorY = cy - totalH / 2;

    list.forEach((b, idx) => {
      const gh = groupHeights[idx];
      const by = cursorY + gh / 2;
      const bw = measureBranchWidth(b.label);
      const bx = cx + side * (center.w / 2 + 78 + bw / 2);

      const childrenStackH =
        b.children.length * CHILD_HEIGHT +
        Math.max(0, b.children.length - 1) * CHILD_GAP_Y;
      const childStartY = by - childrenStackH / 2 + CHILD_HEIGHT / 2;

      const branchOuterEdge = side === -1 ? bx - bw / 2 : bx + bw / 2;

      const positionedChildren: PositionedChild[] = b.children.map((child, ci) => {
        const cw = measureChildWidth(child.label);
        const childX =
          side === -1
            ? branchOuterEdge - CHILD_STEM_X - cw / 2
            : branchOuterEdge + CHILD_STEM_X + cw / 2;
        const childY = childStartY + ci * (CHILD_HEIGHT + CHILD_GAP_Y);
        return {
          id: child.id,
          branchId: b.id,
          label: child.label,
          x: childX,
          y: childY,
          w: cw,
          h: CHILD_HEIGHT,
          side,
        };
      });

      positionedBranches.push({
        id: b.id,
        label: b.label,
        color: b.color,
        x: bx,
        y: by,
        w: bw,
        h: BRANCH_HEIGHT,
        side,
        children: positionedChildren,
      });

      cursorY += gh + BRANCH_GROUP_GAP_Y;
    });
  };

  layoutSide(leftBranches, -1);
  layoutSide(rightBranches, 1);

  return {
    width,
    height,
    center,
    branches: positionedBranches,
  };
}

function computeRadialLayout(map: MindMapCurriculum): MindMapLayoutResult {
  const width = 1320;
  const height = 860;
  const cx = width / 2;
  const cy = height / 2;

  const center: NodeBox = {
    id: "__center__",
    x: cx,
    y: cy,
    w: 154,
    h: 78,
  };

  // Well-balanced elliptical angles: Top-Left, Top, Top-Right, Bottom-Right, Bottom, Bottom-Left
  const presetAngles = [
    -Math.PI * 0.84,
    -Math.PI * 0.5,
    -Math.PI * 0.16,
    Math.PI * 0.16,
    Math.PI * 0.5,
    Math.PI * 0.84,
  ];

  const rx = 285;
  const ry = 215;

  const positionedBranches: PositionedBranch[] = map.branches.map((b, i) => {
    const angle =
      map.branches.length === 6
        ? presetAngles[i]
        : -Math.PI / 2 + (i * Math.PI * 2) / map.branches.length;

    const bx = cx + rx * Math.cos(angle);
    const by = cy + ry * Math.sin(angle);
    const bw = measureBranchWidth(b.label);

    const isTop = Math.sin(angle) < -0.75;
    const isBottom = Math.sin(angle) > 0.75;

    let side: -1 | 0 | 1 = 0;
    let positionedChildren: PositionedChild[] = [];

    if (isTop || isBottom) {
      side = 0;
      const gapX = 16;
      const widths = b.children.map((c) => measureChildWidth(c.label));
      const rowWidth =
        widths.reduce((sum, w) => sum + w, 0) +
        Math.max(0, b.children.length - 1) * gapX;
      let cursorX = bx - rowWidth / 2;
      const rowY = isTop ? by - BRANCH_HEIGHT / 2 - 58 : by + BRANCH_HEIGHT / 2 + 58;

      positionedChildren = b.children.map((child, ci) => {
        const cw = widths[ci];
        const childX = cursorX + cw / 2;
        cursorX += cw + gapX;
        return {
          id: child.id,
          branchId: b.id,
          label: child.label,
          x: childX,
          y: rowY,
          w: cw,
          h: CHILD_HEIGHT,
          side: 0,
        };
      });
    } else {
      side = Math.cos(angle) < 0 ? -1 : 1;
      const childrenStackH =
        b.children.length * CHILD_HEIGHT +
        Math.max(0, b.children.length - 1) * CHILD_GAP_Y;
      const childStartY = by - childrenStackH / 2 + CHILD_HEIGHT / 2;
      const branchOuterEdge = side === -1 ? bx - bw / 2 : bx + bw / 2;

      positionedChildren = b.children.map((child, ci) => {
        const cw = measureChildWidth(child.label);
        const childX =
          side === -1
            ? branchOuterEdge - CHILD_STEM_X - cw / 2
            : branchOuterEdge + CHILD_STEM_X + cw / 2;
        const childY = childStartY + ci * (CHILD_HEIGHT + CHILD_GAP_Y);
        return {
          id: child.id,
          branchId: b.id,
          label: child.label,
          x: childX,
          y: childY,
          w: cw,
          h: CHILD_HEIGHT,
          side,
        };
      });
    }

    return {
      id: b.id,
      label: b.label,
      color: b.color,
      x: bx,
      y: by,
      w: bw,
      h: BRANCH_HEIGHT,
      side,
      children: positionedChildren,
    };
  });

  // Safety AABB anti-collision pass across all nodes
  const allBoxes: NodeBox[] = [
    center,
    ...positionedBranches,
    ...positionedBranches.flatMap((b) => b.children),
  ];
  const locked = new Set<string>(["__center__"]);
  resolvePairwiseCollisions(allBoxes, locked, 10, 40);

  return {
    width,
    height,
    center,
    branches: positionedBranches,
  };
}

export function computeMindMapLayout(
  map: MindMapCurriculum,
  mode: MindMapLayoutMode,
  offsets: MindMapUserOffsets = EMPTY_OFFSETS,
): MindMapLayoutResult {
  const base =
    mode === "bilateral" ? computeBilateralLayout(map) : computeRadialLayout(map);

  const branches: PositionedBranch[] = base.branches.map((b) => {
    const bOff = offsets.branches[b.id] ?? { dx: 0, dy: 0 };
    const bx = b.x + bOff.dx;
    const by = b.y + bOff.dy;

    const children: PositionedChild[] = b.children.map((c) => {
      const cOff = offsets.children[c.id] ?? { dx: 0, dy: 0 };
      return {
        ...c,
        // Dragging a branch carries its children along, plus each child's own manual offset
        x: c.x + bOff.dx + cOff.dx,
        y: c.y + bOff.dy + cOff.dy,
      };
    });

    return {
      ...b,
      x: bx,
      y: by,
      children,
    };
  });

  return {
    ...base,
    branches,
  };
}

/**
 * Computes a clean bounding box enclosing the center hub, all branches, and currently expanded children.
 */
export function computeVisibleBounds(
  layout: MindMapLayoutResult,
  expandedBranchIds: readonly string[],
  margin = 48,
): { minX: number; minY: number; width: number; height: number } {
  const openSet = new Set(expandedBranchIds);
  const boxes: NodeBox[] = [
    layout.center,
    ...layout.branches,
    ...layout.branches.flatMap((b) => (openSet.has(b.id) ? b.children : [])),
  ];

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  for (const box of boxes) {
    minX = Math.min(minX, box.x - box.w / 2);
    maxX = Math.max(maxX, box.x + box.w / 2);
    minY = Math.min(minY, box.y - box.h / 2);
    maxY = Math.max(maxY, box.y + box.h / 2);
  }

  return {
    minX: minX - margin,
    minY: minY - margin,
    width: Math.max(420, maxX - minX + margin * 2),
    height: Math.max(320, maxY - minY + margin * 2),
  };
}

/**
 * Computes a tight bounding box around a single branch (and optionally its children)
 * for Miro/XMind-style single-branch focus and breadcrumb navigation.
 */
export function computeBranchBounds(
  layout: MindMapLayoutResult,
  branchId: string,
  includeChildren = true,
  margin = 64,
): { minX: number; minY: number; width: number; height: number } | null {
  const branch = layout.branches.find((b) => b.id === branchId);
  if (!branch) return null;

  const boxes: NodeBox[] = includeChildren ? [branch, ...branch.children] : [branch];

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  for (const box of boxes) {
    minX = Math.min(minX, box.x - box.w / 2);
    maxX = Math.max(maxX, box.x + box.w / 2);
    minY = Math.min(minY, box.y - box.h / 2);
    maxY = Math.max(maxY, box.y + box.h / 2);
  }

  return {
    minX: minX - margin,
    minY: minY - margin,
    width: Math.max(360, maxX - minX + margin * 2),
    height: Math.max(260, maxY - minY + margin * 2),
  };
}

/**
 * Pure camera solver returning optimal { zoom, pan } to frame any rectangular bounds inside the SVG layout.
 */
export function computeCameraForBounds(
  layoutWidth: number,
  layoutHeight: number,
  bounds: { minX: number; minY: number; width: number; height: number },
  minZoom = 0.62,
  maxZoom = 1.32,
): { zoom: number; pan: Point2D } {
  const scaleX = layoutWidth / bounds.width;
  const scaleY = layoutHeight / bounds.height;
  const zoom = Number(Math.max(minZoom, Math.min(maxZoom, Math.min(scaleX, scaleY))).toFixed(2));
  const boundsCenterX = bounds.minX + bounds.width / 2;
  const boundsCenterY = bounds.minY + bounds.height / 2;
  return {
    zoom,
    pan: {
      x: Math.round(layoutWidth / 2 - boundsCenterX),
      y: Math.round(layoutHeight / 2 - boundsCenterY),
    },
  };
}

/**
 * State-of-the-art Center Hub click behavior (XMind / Whimsical standard):
 * - If fewer than all branches are expanded -> expands ALL branches.
 * - If all branches are already expanded -> collapses all sub-branches back to the clean primary trunk.
 */
export function computeCenterToggleState(
  allBranchIds: readonly string[],
  expandedBranchIds: readonly string[],
): { nextExpanded: string[]; action: "expanded-all" | "collapsed-all" } {
  const allOpen =
    allBranchIds.length > 0 &&
    allBranchIds.every((id) => expandedBranchIds.includes(id));

  if (allOpen) {
    return { nextExpanded: [], action: "collapsed-all" };
  }
  return { nextExpanded: [...allBranchIds], action: "expanded-all" };
}

/**
 * Computes the exact outward stem anchor for the circular `+N` / `−` branch toggle control,
 * positioned cleanly outside the branch border (Miro / Whimsical standard) so it never overlaps
 * branch labels, drag handles, or child concept cards.
 */
export function getBranchStemAnchor(
  branch: PositionedBranch,
  center: NodeBox,
  outwardOffset = 15,
): { x: number; y: number } {
  if (branch.side === -1) {
    return { x: branch.x - branch.w / 2 - outwardOffset, y: branch.y };
  }
  if (branch.side === 1) {
    return { x: branch.x + branch.w / 2 + outwardOffset, y: branch.y };
  }
  // Top or bottom radial branch (side === 0)
  const isTop = branch.y < center.y;
  return {
    x: branch.x,
    y: isTop
      ? branch.y - branch.h / 2 - outwardOffset
      : branch.y + branch.h / 2 + outwardOffset,
  };
}

/**
 * Checks whether any child of a branch sits outside (or dangerously close to the edge of) the current SVG viewBox.
 */
export function areBranchChildrenOutsideView(
  branch: PositionedBranch,
  viewBox: { x: number; y: number; width: number; height: number },
  padding = 24,
): boolean {
  const left = viewBox.x + padding;
  const right = viewBox.x + viewBox.width - padding;
  const top = viewBox.y + padding;
  const bottom = viewBox.y + viewBox.height - padding;

  return branch.children.some(
    (c) =>
      c.x - c.w / 2 < left ||
      c.x + c.w / 2 > right ||
      c.y - c.h / 2 < top ||
      c.y + c.h / 2 > bottom,
  );
}

/**
 * Computes a smooth, non-cramped organic Bézier curve connecting two rectangular nodes at their closest anchor edges.
 */
export function computeEdgePath(from: NodeBox, to: NodeBox): string {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const horizontalDominant = Math.abs(dx) >= Math.abs(dy) * 0.85;

  if (horizontalDominant) {
    const dir = dx >= 0 ? 1 : -1;
    const x1 = from.x + dir * (from.w / 2);
    const y1 = from.y;
    const x2 = to.x - dir * (to.w / 2);
    const y2 = to.y;
    const bend = Math.max(34, Math.abs(x2 - x1) * 0.5);
    return `M ${x1} ${y1} C ${x1 + dir * bend} ${y1}, ${x2 - dir * bend} ${y2}, ${x2} ${y2}`;
  }

  const dir = dy >= 0 ? 1 : -1;
  const x1 = from.x;
  const y1 = from.y + dir * (from.h / 2);
  const x2 = to.x;
  const y2 = to.y - dir * (to.h / 2);
  const bend = Math.max(28, Math.abs(y2 - y1) * 0.52);
  return `M ${x1} ${y1} C ${x1} ${y1 + dir * bend}, ${x2} ${y2 - dir * bend}, ${x2} ${y2}`;
}
