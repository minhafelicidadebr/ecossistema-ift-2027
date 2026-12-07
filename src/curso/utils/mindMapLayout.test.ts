import { describe, expect, it } from "vitest";
import { MINDMAP_CURRICULA } from "@/curso/data/labCurriculumDecks";
import {
  areBranchChildrenOutsideView,
  boxesOverlap,
  computeBranchBounds,
  computeCameraForBounds,
  computeCenterToggleState,
  computeMindMapLayout,
  computeVisibleBounds,
  getBranchStemAnchor,
  type MindMapLayoutMode,
  type NodeBox,
} from "./mindMapLayout";

describe("mindMapLayout — Zero-Collision Spatial Engine & Interactive Controls", () => {
  const modes: MindMapLayoutMode[] = ["bilateral", "radial"];

  for (const mode of modes) {
    it(`produces zero overlapping boxes across all 4 curricula when 100% expanded (${mode})`, () => {
      for (const curriculum of MINDMAP_CURRICULA) {
        const layout = computeMindMapLayout(curriculum, mode);
        const allBoxes: NodeBox[] = [
          layout.center,
          ...layout.branches,
          ...layout.branches.flatMap((b) => b.children),
        ];

        for (let i = 0; i < allBoxes.length; i++) {
          for (let j = i + 1; j < allBoxes.length; j++) {
            const a = allBoxes[i];
            const b = allBoxes[j];
            expect(
              boxesOverlap(a, b, 4),
              `Collision detected in ${curriculum.id} (${mode}) between "${a.id}" and "${b.id}"`,
            ).toBe(false);
          }
        }
      }
    });

    it(`places every outward +/− stem toggle cleanly outside its branch without touching branch or child cards (${mode})`, () => {
      for (const curriculum of MINDMAP_CURRICULA) {
        const layout = computeMindMapLayout(curriculum, mode);
        for (const branch of layout.branches) {
          const anchor = getBranchStemAnchor(branch, layout.center);
          const toggleBox: NodeBox = {
            id: `toggle-${branch.id}`,
            x: anchor.x,
            y: anchor.y,
            w: 24,
            h: 24,
          };

          expect(
            boxesOverlap(toggleBox, branch, 1),
            `Stem toggle overlaps own branch ${branch.id} (${mode})`,
          ).toBe(false);

          for (const child of branch.children) {
            expect(
              boxesOverlap(toggleBox, child, 2),
              `Stem toggle overlaps child ${child.id} (${mode})`,
            ).toBe(false);
          }
        }
      }
    });
  }

  it("moves a dragged branch together with all of its child concepts, while preserving individual child offsets", () => {
    const map = MINDMAP_CURRICULA[0];
    const base = computeMindMapLayout(map, "bilateral");
    const targetBranch = base.branches[0];
    const targetChild = targetBranch.children[0];

    const moved = computeMindMapLayout(map, "bilateral", {
      branches: { [targetBranch.id]: { dx: 95, dy: -40 } },
      children: { [targetChild.id]: { dx: -30, dy: 25 } },
    });

    const movedBranch = moved.branches[0];
    expect(movedBranch.x).toBe(targetBranch.x + 95);
    expect(movedBranch.y).toBe(targetBranch.y - 40);

    // Child 0 receives both branch delta and its own delta
    expect(movedBranch.children[0].x).toBe(targetChild.x + 95 - 30);
    expect(movedBranch.children[0].y).toBe(targetChild.y - 40 + 25);

    // Sibling child 1 receives only the branch delta
    expect(movedBranch.children[1].x).toBe(targetBranch.children[1].x + 95);
    expect(movedBranch.children[1].y).toBe(targetBranch.children[1].y - 40);
  });

  it("computes bounding box enclosing all visible nodes including dragged outliers", () => {
    const map = MINDMAP_CURRICULA[0];
    const dragged = computeMindMapLayout(map, "bilateral", {
      branches: { [map.branches[0].id]: { dx: -250, dy: -120 } },
      children: {},
    });
    const allIds = map.branches.map((b) => b.id);
    const bounds = computeVisibleBounds(dragged, allIds, 40);

    for (const b of dragged.branches) {
      expect(b.x - b.w / 2).toBeGreaterThanOrEqual(bounds.minX);
      expect(b.x + b.w / 2).toBeLessThanOrEqual(bounds.minX + bounds.width);
      expect(b.y - b.h / 2).toBeGreaterThanOrEqual(bounds.minY);
      expect(b.y + b.h / 2).toBeLessThanOrEqual(bounds.minY + bounds.height);
    }
  });

  it("toggles Center Hub state cleanly between all-expanded and collapsed-to-primary-branches", () => {
    const allIds = MINDMAP_CURRICULA[0].branches.map((b) => b.id);

    // Partially open -> expands all
    const expandStep = computeCenterToggleState(allIds, [allIds[0], allIds[3]]);
    expect(expandStep.action).toBe("expanded-all");
    expect(expandStep.nextExpanded).toEqual(allIds);

    // All open -> collapses back to primary pillars
    const collapseStep = computeCenterToggleState(allIds, allIds);
    expect(collapseStep.action).toBe("collapsed-all");
    expect(collapseStep.nextExpanded).toEqual([]);

    // None open -> expands all again
    const reopenStep = computeCenterToggleState(allIds, []);
    expect(reopenStep.action).toBe("expanded-all");
    expect(reopenStep.nextExpanded).toEqual(allIds);
  });

  it("computes focused branch bounds, camera framing, and detects clipped children outside viewBox", () => {
    const map = MINDMAP_CURRICULA[0];
    const layout = computeMindMapLayout(map, "bilateral");
    const branch = layout.branches[0];

    const bounds = computeBranchBounds(layout, branch.id, true, 50);
    expect(bounds).not.toBeNull();
    const camera = computeCameraForBounds(layout.width, layout.height, bounds!);
    expect(camera.zoom).toBeGreaterThanOrEqual(0.62);
    expect(camera.zoom).toBeLessThanOrEqual(1.32);

    // Tight viewBox around center only -> branch children should be flagged as outside view
    const clipped = areBranchChildrenOutsideView(branch, {
      x: layout.center.x - 200,
      y: layout.center.y - 120,
      width: 400,
      height: 240,
    });
    expect(clipped).toBe(true);

    // Full canvas viewBox -> branch children fit comfortably inside
    const fits = areBranchChildrenOutsideView(branch, {
      x: 0,
      y: 0,
      width: layout.width,
      height: layout.height,
    });
    expect(fits).toBe(false);
  });
});
