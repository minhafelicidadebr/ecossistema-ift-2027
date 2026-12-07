import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Compass,
  Crosshair,
  Expand,
  Eye,
  Focus,
  GitBranch,
  Hand,
  Home,
  Maximize2,
  Minimize2,
  Network,
  RotateCcw,
  Search,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import LabShell from "@/curso/components/lab/LabShell";
import { getTool } from "@/curso/data/scientificTools";
import {
  MINDMAP_CURRICULA,
  type MindMapChildNode,
} from "@/curso/data/labCurriculumDecks";
import { useLabProgress } from "@/curso/hooks/useLabProgress";
import {
  areBranchChildrenOutsideView,
  computeBranchBounds,
  computeCameraForBounds,
  computeCenterToggleState,
  computeEdgePath,
  computeMindMapLayout,
  computeVisibleBounds,
  EMPTY_OFFSETS,
  getBranchStemAnchor,
  type MindMapLayoutMode,
  type MindMapUserOffsets,
  type Point2D,
} from "@/curso/utils/mindMapLayout";

const OFFSETS_STORAGE_KEY = "mindmap-custom-offsets-v1";
const ELABORATIONS_STORAGE_KEY = "mindmap-elaborations-v1";
const DRAG_THRESHOLD_PX = 5;
const MIN_ZOOM = 0.55;
const MAX_ZOOM = 1.85;

type DragSession =
  | {
      kind: "center";
      pointerId: number;
      startClientX: number;
      startClientY: number;
      moved: boolean;
      captured: boolean;
    }
  | {
      kind: "branch";
      id: string;
      label: string;
      pointerId: number;
      startClientX: number;
      startClientY: number;
      origDx: number;
      origDy: number;
      moved: boolean;
      captured: boolean;
    }
  | {
      kind: "child";
      id: string;
      branchId: string;
      branchLabel: string;
      branchColor: string;
      node: MindMapChildNode;
      pointerId: number;
      startClientX: number;
      startClientY: number;
      origDx: number;
      origDy: number;
      moved: boolean;
      captured: boolean;
    }
  | {
      kind: "pan";
      pointerId: number;
      startClientX: number;
      startClientY: number;
      origPanX: number;
      origPanY: number;
      moved: boolean;
      captured: boolean;
    };

function readStoredJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const MindMapToolPage = () => {
  const tool = getTool("mindmap")!;
  const { award } = useLabProgress();

  const [mapId, setMapId] = useState<string>(MINDMAP_CURRICULA[0].id);
  const [layoutMode, setLayoutMode] = useState<MindMapLayoutMode>("bilateral");
  const [spotlightMode, setSpotlightMode] = useState(false);
  const [wideCanvas, setWideCanvas] = useState(false);
  const [hoveredBranchId, setHoveredBranchId] = useState<string | null>(null);
  const [hoveredCenter, setHoveredCenter] = useState(false);
  const [canvasNotice, setCanvasNotice] = useState<string | null>(null);

  const currentMap = useMemo(
    () => MINDMAP_CURRICULA.find((m) => m.id === mapId) ?? MINDMAP_CURRICULA[0],
    [mapId],
  );

  const [expandedByMap, setExpandedByMap] = useState<Record<string, string[]>>({
    [MINDMAP_CURRICULA[0].id]: [
      MINDMAP_CURRICULA[0].branches[0].id,
      MINDMAP_CURRICULA[0].branches[3]?.id ?? MINDMAP_CURRICULA[0].branches[1].id,
    ],
  });

  const [visitedChildren, setVisitedChildren] = useState<Record<string, boolean>>({
    [MINDMAP_CURRICULA[0].branches[0].children[0].id]: true,
  });

  const [selectedNode, setSelectedNode] = useState<{
    branchId: string;
    branchLabel: string;
    branchColor: string;
    node: MindMapChildNode;
  }>({
    branchId: MINDMAP_CURRICULA[0].branches[0].id,
    branchLabel: MINDMAP_CURRICULA[0].branches[0].label,
    branchColor: MINDMAP_CURRICULA[0].branches[0].color,
    node: MINDMAP_CURRICULA[0].branches[0].children[0],
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [savedElaborations, setSavedElaborations] = useState<Record<string, string>>(() =>
    readStoredJson<Record<string, string>>(ELABORATIONS_STORAGE_KEY, {}),
  );
  const [elaborationNote, setElaborationNote] = useState(
    () => savedElaborations[MINDMAP_CURRICULA[0].branches[0].children[0].id] ?? "",
  );

  // Persisted user drag offsets keyed by `${mapId}:${layoutMode}`
  const [offsetsByKey, setOffsetsByKey] = useState<Record<string, MindMapUserOffsets>>(() =>
    readStoredJson<Record<string, MindMapUserOffsets>>(OFFSETS_STORAGE_KEY, {}),
  );

  // Camera state (SVG viewBox pan & zoom — razor-sharp vector text at all scales)
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState<Point2D>({ x: 0, y: 0 });
  const [activeDragId, setActiveDragId] = useState<string | null>(null);
  const [isPanning, setIsPanning] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragRef = useRef<DragSession | null>(null);
  const cameraAnimRef = useRef<number | null>(null);
  const noticeTimeoutRef = useRef<number | null>(null);
  const cameraRef = useRef<{ zoom: number; pan: Point2D }>({ zoom: 1, pan: { x: 0, y: 0 } });

  useEffect(() => {
    cameraRef.current = { zoom, pan };
  }, [zoom, pan]);

  const layoutKey = `${currentMap.id}:${layoutMode}`;
  const currentOffsets = offsetsByKey[layoutKey] ?? EMPTY_OFFSETS;
  const expanded = useMemo(
    () => expandedByMap[currentMap.id] ?? [],
    [expandedByMap, currentMap.id],
  );

  const allExpanded =
    currentMap.branches.length > 0 && expanded.length === currentMap.branches.length;

  const hasCustomOffsets =
    Object.keys(currentOffsets.branches).length > 0 ||
    Object.keys(currentOffsets.children).length > 0;

  const isCameraDisplaced =
    Math.abs(zoom - 1) > 0.04 || Math.abs(pan.x) > 12 || Math.abs(pan.y) > 12;

  useEffect(() => {
    try {
      window.localStorage.setItem(OFFSETS_STORAGE_KEY, JSON.stringify(offsetsByKey));
    } catch {
      // Ignore storage quota errors
    }
  }, [offsetsByKey]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        ELABORATIONS_STORAGE_KEY,
        JSON.stringify(savedElaborations),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [savedElaborations]);

  useEffect(() => {
    return () => {
      if (cameraAnimRef.current !== null) {
        window.cancelAnimationFrame(cameraAnimRef.current);
      }
      if (noticeTimeoutRef.current !== null) {
        window.clearTimeout(noticeTimeoutRef.current);
      }
    };
  }, []);

  const layout = useMemo(
    () => computeMindMapLayout(currentMap, layoutMode, currentOffsets),
    [currentMap, layoutMode, currentOffsets],
  );

  // ViewBox geometry from layout dimensions + zoom + pan
  const vbWidth = layout.width / zoom;
  const vbHeight = layout.height / zoom;
  const vbX = (layout.width - vbWidth) / 2 - pan.x;
  const vbY = (layout.height - vbHeight) / 2 - pan.y;

  const flashNotice = useCallback((message: string) => {
    setCanvasNotice(message);
    if (noticeTimeoutRef.current !== null) {
      window.clearTimeout(noticeTimeoutRef.current);
    }
    noticeTimeoutRef.current = window.setTimeout(() => {
      setCanvasNotice(null);
    }, 2200);
  }, []);

  const stopCameraAnimation = useCallback(() => {
    if (cameraAnimRef.current !== null) {
      window.cancelAnimationFrame(cameraAnimRef.current);
      cameraAnimRef.current = null;
    }
  }, []);

  const animateCameraTo = useCallback(
    (targetZoom: number, targetPan: Point2D, durationMs = 240) => {
      stopCameraAnimation();
      const clampedZoom = Number(
        Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, targetZoom)).toFixed(2),
      );
      const reducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

      if (reducedMotion || durationMs <= 0) {
        setZoom(clampedZoom);
        setPan(targetPan);
        return;
      }

      const startZoom = cameraRef.current.zoom;
      const startPan = { ...cameraRef.current.pan };
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / durationMs);
        // Smooth ease-out cubic settling curve
        const ease = 1 - Math.pow(1 - t, 3);
        const nextZ = startZoom + (clampedZoom - startZoom) * ease;
        const nextX = startPan.x + (targetPan.x - startPan.x) * ease;
        const nextY = startPan.y + (targetPan.y - startPan.y) * ease;

        setZoom(Number(nextZ.toFixed(3)));
        setPan({ x: nextX, y: nextY });

        if (t < 1) {
          cameraAnimRef.current = window.requestAnimationFrame(step);
        } else {
          cameraAnimRef.current = null;
          setZoom(clampedZoom);
          setPan(targetPan);
        }
      };

      cameraAnimRef.current = window.requestAnimationFrame(step);
    },
    [stopCameraAnimation],
  );

  const fitViewToNodes = useCallback(
    (targetLayout = layout, openIds = expanded, maxZoomCap = 1.18) => {
      const bounds = computeVisibleBounds(targetLayout, openIds, 56);
      const camera = computeCameraForBounds(
        targetLayout.width,
        targetLayout.height,
        bounds,
        MIN_ZOOM,
        maxZoomCap,
      );
      animateCameraTo(camera.zoom, camera.pan);
    },
    [layout, expanded, animateCameraTo],
  );

  const focusBranchInCamera = useCallback(
    (branchId: string, ensureOpen = true) => {
      const targetBranch = currentMap.branches.find((b) => b.id === branchId);
      if (!targetBranch) return;

      const nextExpanded =
        ensureOpen && !expanded.includes(branchId)
          ? [...expanded, branchId]
          : expanded;

      if (ensureOpen && !expanded.includes(branchId)) {
        setExpandedByMap((prev) => ({ ...prev, [currentMap.id]: nextExpanded }));
        award("mindmap", tool.baseXp, {
          reason: `Ramo explorado · ${targetBranch.label}`,
          claimKey: `mindmap:${currentMap.id}:${branchId}`,
        });
      }

      if (selectedNode.branchId !== branchId && targetBranch.children[0]) {
        const firstChild = targetBranch.children[0];
        setSelectedNode({
          branchId: targetBranch.id,
          branchLabel: targetBranch.label,
          branchColor: targetBranch.color,
          node: firstChild,
        });
        setVisitedChildren((prev) => ({ ...prev, [firstChild.id]: true }));
        setElaborationNote(savedElaborations[firstChild.id] ?? "");
      }

      const bounds = computeBranchBounds(layout, branchId, true, 76);
      if (bounds) {
        const camera = computeCameraForBounds(
          layout.width,
          layout.height,
          bounds,
          0.75,
          1.42,
        );
        animateCameraTo(camera.zoom, camera.pan);
      }
      flashNotice(`Foco no ramo · ${targetBranch.label}`);
    },
    [
      currentMap,
      expanded,
      award,
      tool.baseXp,
      selectedNode.branchId,
      savedElaborations,
      layout,
      animateCameraTo,
      flashNotice,
    ],
  );

  const centerOnChildNode = useCallback(
    (childId: string) => {
      for (const b of layout.branches) {
        const found = b.children.find((c) => c.id === childId);
        if (found) {
          const nextZoom = Math.max(cameraRef.current.zoom, 1.18);
          animateCameraTo(nextZoom, {
            x: Math.round(layout.width / 2 - found.x),
            y: Math.round(layout.height / 2 - found.y),
          });
          return;
        }
      }
    },
    [layout, animateCameraTo],
  );

  const returnToOverview = useCallback(() => {
    setSpotlightMode(false);
    fitViewToNodes(layout, expanded, 1.15);
    flashNotice(`Visão geral · ${currentMap.centerTitle}`);
  }, [fitViewToNodes, layout, expanded, flashNotice, currentMap.centerTitle]);

  const resetCameraAndOffsets = useCallback(() => {
    setOffsetsByKey((prev) => {
      const next = { ...prev };
      delete next[layoutKey];
      return next;
    });
    setSpotlightMode(false);
    animateCameraTo(1, { x: 0, y: 0 });
    flashNotice("Mapa reorganizado");
  }, [layoutKey, animateCameraTo, flashNotice]);

  const switchMap = (nextId: string) => {
    const nextMap = MINDMAP_CURRICULA.find((m) => m.id === nextId) ?? MINDMAP_CURRICULA[0];
    setMapId(nextMap.id);
    setSpotlightMode(false);
    stopCameraAnimation();
    setZoom(1);
    setPan({ x: 0, y: 0 });
    const firstBranch = nextMap.branches[0];
    setExpandedByMap((prev) =>
      prev[nextMap.id] ? prev : { ...prev, [nextMap.id]: [firstBranch.id] },
    );
    setSelectedNode({
      branchId: firstBranch.id,
      branchLabel: firstBranch.label,
      branchColor: firstBranch.color,
      node: firstBranch.children[0],
    });
    setVisitedChildren((prev) => ({ ...prev, [firstBranch.children[0].id]: true }));
    setElaborationNote(savedElaborations[firstBranch.children[0].id] ?? "");
  };

  const selectChild = useCallback(
    (
      branchId: string,
      branchLabel: string,
      branchColor: string,
      node: MindMapChildNode,
    ) => {
      setSelectedNode({ branchId, branchLabel, branchColor, node });
      setVisitedChildren((prev) => ({ ...prev, [node.id]: true }));
      setElaborationNote(savedElaborations[node.id] ?? "");
    },
    [savedElaborations],
  );

  const toggleBranch = useCallback(
    (branchId: string, branchLabel: string) => {
      const isOpen = expanded.includes(branchId);
      const nextExpanded = isOpen
        ? expanded.filter((id) => id !== branchId)
        : [...expanded, branchId];

      setExpandedByMap((prev) => ({ ...prev, [currentMap.id]: nextExpanded }));

      if (!isOpen) {
        award("mindmap", tool.baseXp, {
          reason: `Ramo explorado · ${branchLabel}`,
          claimKey: `mindmap:${currentMap.id}:${branchId}`,
        });

        // Sync inspector to this branch's first concept if user isn't already inspecting it
        const sourceBranch = currentMap.branches.find((b) => b.id === branchId);
        if (sourceBranch && selectedNode.branchId !== branchId && sourceBranch.children[0]) {
          selectChild(
            sourceBranch.id,
            sourceBranch.label,
            sourceBranch.color,
            sourceBranch.children[0],
          );
        }

        // Smart non-disruptive auto-frame: only glides camera if newly opened children would clip outside view
        const positioned = layout.branches.find((b) => b.id === branchId);
        if (
          positioned &&
          areBranchChildrenOutsideView(positioned, {
            x: vbX,
            y: vbY,
            width: vbWidth,
            height: vbHeight,
          })
        ) {
          fitViewToNodes(layout, nextExpanded, 1.12);
        }
      } else if (spotlightMode && selectedNode.branchId === branchId) {
        setSpotlightMode(false);
      }
    },
    [
      expanded,
      currentMap,
      award,
      tool.baseXp,
      selectedNode.branchId,
      selectChild,
      layout,
      vbX,
      vbY,
      vbWidth,
      vbHeight,
      fitViewToNodes,
      spotlightMode,
    ],
  );

  // State-of-the-art Center Hub toggle (XMind / Whimsical standard):
  // Click on PERMA+V toggles Expand All <-> Collapse to Primary Branches and smoothly frames the map
  const toggleAllFromCenter = useCallback(() => {
    const allIds = currentMap.branches.map((b) => b.id);
    const { nextExpanded, action } = computeCenterToggleState(allIds, expanded);

    setSpotlightMode(false);
    setExpandedByMap((prev) => ({
      ...prev,
      [currentMap.id]: nextExpanded,
    }));

    if (action === "expanded-all") {
      currentMap.branches.forEach((b) => {
        if (!expanded.includes(b.id)) {
          award("mindmap", tool.baseXp, {
            reason: `Ramo explorado · ${b.label}`,
            claimKey: `mindmap:${currentMap.id}:${b.id}`,
            silent: true,
          });
        }
      });
      fitViewToNodes(layout, nextExpanded, 1.12);
      flashNotice(`Todos os ${allIds.length} ramos expandidos`);
    } else {
      fitViewToNodes(layout, nextExpanded, 1.18);
      flashNotice(`Sub-ramos recolhidos · Visão dos ${allIds.length} pilares`);
    }
  }, [currentMap, expanded, award, tool.baseXp, fitViewToNodes, layout, flashNotice]);

  // Keyboard shortcuts for power-user spatial navigation (Esc, 0/F, E, +/-)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "Escape") {
        returnToOverview();
      } else if (e.key === "0" || e.key.toLowerCase() === "f") {
        fitViewToNodes();
      } else if (e.key.toLowerCase() === "e") {
        toggleAllFromCenter();
      } else if (e.key === "+" || e.key === "=") {
        animateCameraTo(cameraRef.current.zoom + 0.16, cameraRef.current.pan, 140);
      } else if (e.key === "-") {
        animateCameraTo(cameraRef.current.zoom - 0.16, cameraRef.current.pan, 140);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [returnToOverview, fitViewToNodes, toggleAllFromCenter, animateCameraTo]);

  // Smooth zoom-to-cursor on Ctrl/Cmd + Wheel (trackpad pinch-to-zoom standard)
  const handleSvgWheel = useCallback(
    (e: React.WheelEvent<SVGSVGElement>) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      stopCameraAnimation();

      const svgEl = svgRef.current;
      if (!svgEl) return;
      const rect = svgEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      const prevZoom = cameraRef.current.zoom;
      const nextZoom = Number(
        Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, prevZoom * factor)).toFixed(3),
      );
      if (nextZoom === prevZoom) return;

      // Cursor offset relative to SVG center in SVG units
      const prevVbW = layout.width / prevZoom;
      const prevVbH = layout.height / prevZoom;
      const nextVbW = layout.width / nextZoom;
      const nextVbH = layout.height / nextZoom;

      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;

      const nextPan = {
        x: cameraRef.current.pan.x - relX * (prevVbW - nextVbW),
        y: cameraRef.current.pan.y - relY * (prevVbH - nextVbH),
      };

      setZoom(nextZoom);
      setPan(nextPan);
    },
    [layout.width, layout.height, stopCameraAnimation],
  );

  const saveElaboration = () => {
    if (!elaborationNote.trim()) return;
    const nodeId = selectedNode.node.id;
    setSavedElaborations((prev) => ({ ...prev, [nodeId]: elaborationNote.trim() }));
    award("mindmap", 6, {
      reason: `Interrogação elaborativa · ${selectedNode.node.label}`,
      claimKey: `mindmap:elab:${nodeId}`,
    });
  };

  // --- Bulletproof Lazy-Capture Click-vs-Drag Pointer Machine ---
  // Note: NEVER call setPointerCapture on pointerdown — only after crossing DRAG_THRESHOLD_PX.
  // Clean clicks (< 5px movement) resolve deterministically on pointerup, so NO click is ever swallowed.

  const startCenterPointer = (e: React.PointerEvent<SVGGElement>) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    stopCameraAnimation();
    dragRef.current = {
      kind: "center",
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      moved: false,
      captured: false,
    };
  };

  const startBranchPointer = (
    e: React.PointerEvent<SVGGElement>,
    branchId: string,
    branchLabel: string,
  ) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    stopCameraAnimation();
    const orig = currentOffsets.branches[branchId] ?? { dx: 0, dy: 0 };
    dragRef.current = {
      kind: "branch",
      id: branchId,
      label: branchLabel,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origDx: orig.dx,
      origDy: orig.dy,
      moved: false,
      captured: false,
    };
  };

  const startChildPointer = (
    e: React.PointerEvent<SVGGElement>,
    branchId: string,
    branchLabel: string,
    branchColor: string,
    node: MindMapChildNode,
  ) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    stopCameraAnimation();
    const orig = currentOffsets.children[node.id] ?? { dx: 0, dy: 0 };
    dragRef.current = {
      kind: "child",
      id: node.id,
      branchId,
      branchLabel,
      branchColor,
      node,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origDx: orig.dx,
      origDy: orig.dy,
      moved: false,
      captured: false,
    };
  };

  const startCanvasPan = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) return;
    stopCameraAnimation();
    dragRef.current = {
      kind: "pan",
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origPanX: cameraRef.current.pan.x,
      origPanY: cameraRef.current.pan.y,
      moved: false,
      captured: false,
    };
  };

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const drag = dragRef.current;
    const svgEl = svgRef.current;
    if (!drag || !svgEl) return;

    const screenDx = e.clientX - drag.startClientX;
    const screenDy = e.clientY - drag.startClientY;

    if (!drag.moved && Math.hypot(screenDx, screenDy) > DRAG_THRESHOLD_PX) {
      drag.moved = true;
      if (drag.kind !== "center") {
        try {
          svgEl.setPointerCapture(drag.pointerId);
          drag.captured = true;
        } catch {
          // Ignore capture errors on synthetic pointers
        }
        if (drag.kind === "pan") {
          setIsPanning(true);
        } else {
          setActiveDragId(drag.id);
        }
      }
    }
    if (!drag.moved || drag.kind === "center") return;

    const rect = svgEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const scale = Math.max(vbWidth / rect.width, vbHeight / rect.height);
    const svgDx = screenDx * scale;
    const svgDy = screenDy * scale;

    if (drag.kind === "pan") {
      setPan({
        x: drag.origPanX + svgDx,
        y: drag.origPanY + svgDy,
      });
      return;
    }

    if (drag.kind === "branch") {
      const nextDx = Math.round(drag.origDx + svgDx);
      const nextDy = Math.round(drag.origDy + svgDy);
      setOffsetsByKey((prev) => {
        const existing = prev[layoutKey] ?? EMPTY_OFFSETS;
        return {
          ...prev,
          [layoutKey]: {
            ...existing,
            branches: {
              ...existing.branches,
              [drag.id]: { dx: nextDx, dy: nextDy },
            },
          },
        };
      });
      return;
    }

    if (drag.kind === "child") {
      const nextDx = Math.round(drag.origDx + svgDx);
      const nextDy = Math.round(drag.origDy + svgDy);
      setOffsetsByKey((prev) => {
        const existing = prev[layoutKey] ?? EMPTY_OFFSETS;
        return {
          ...prev,
          [layoutKey]: {
            ...existing,
            children: {
              ...existing.children,
              [drag.id]: { dx: nextDx, dy: nextDy },
            },
          },
        };
      });
    }
  };

  const endSvgPointer = (e: React.PointerEvent<SVGSVGElement>, cancelled = false) => {
    const drag = dragRef.current;
    if (!drag) return;

    if (drag.captured && svgRef.current?.hasPointerCapture(e.pointerId)) {
      try {
        svgRef.current.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore release errors
      }
    }

    dragRef.current = null;
    setActiveDragId(null);
    setIsPanning(false);

    if (cancelled || drag.moved) return;

    // Clean click (< 5px movement) resolved deterministically!
    if (drag.kind === "center") {
      toggleAllFromCenter();
    } else if (drag.kind === "branch") {
      toggleBranch(drag.id, drag.label);
    } else if (drag.kind === "child") {
      selectChild(drag.branchId, drag.branchLabel, drag.branchColor, drag.node);
    }
  };

  // Search across ALL maps for rapid conceptual navigation
  const searchResults = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (q.length < 2) return [];
    const hits: {
      mapId: string;
      mapLabel: string;
      branchId: string;
      branchLabel: string;
      branchColor: string;
      node: MindMapChildNode;
    }[] = [];
    for (const m of MINDMAP_CURRICULA) {
      for (const b of m.branches) {
        for (const n of b.children) {
          if (
            `${n.label} ${n.definition} ${n.reference} ${b.label}`
              .toLowerCase()
              .includes(q)
          ) {
            hits.push({
              mapId: m.id,
              mapLabel: m.shortLabel,
              branchId: b.id,
              branchLabel: b.label,
              branchColor: b.color,
              node: n,
            });
          }
        }
      }
    }
    return hits.slice(0, 6);
  }, [searchTerm]);

  const progress = Math.round((expanded.length / currentMap.branches.length) * 100);
  const totalElaborations = Object.keys(savedElaborations).length;
  const activeBranchIsOpen = expanded.includes(selectedNode.branchId);

  return (
    <LabShell
      toolId="mindmap"
      title={tool.name}
      subtitle={tool.description}
      badge="Cognitivo"
      sessionInsight={`Mapa ativo: ${currentMap.label} (${expanded.length}/${currentMap.branches.length} ramos · layout ${layoutMode === "bilateral" ? "Bilateral" : "Constelação"}) · Conceito em foco: ${selectedNode.node.label}.`}
      alegriaPrompt={`AlegrIA, estou explorando o conceito "${selectedNode.node.label}" no Mapa Mental (${currentMap.label}). Me dê um exemplo aplicado e conecte com outro eixo da Formação.`}
    >
      {/* Map Switcher + Global Concept Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42]">
          {MINDMAP_CURRICULA.map((m) => {
            const active = m.id === currentMap.id;
            return (
              <button
                key={m.id}
                type="button"
                aria-pressed={active}
                onClick={() => switchMap(m.id)}
                className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                    : "text-[#4A5568] dark:text-slate-300 hover:text-[#162033] dark:hover:text-white"
                }`}
              >
                {m.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar conceito em todos os mapas..."
            className="w-full min-h-[40px] pl-9 pr-3 rounded-xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] text-xs outline-none focus:ring-2 focus:ring-[#0F766E]/30"
          />
          {searchResults.length > 0 && (
            <div className="absolute z-30 left-0 right-0 mt-1 rounded-xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] shadow-lg overflow-hidden">
              {searchResults.map((hit) => (
                <button
                  key={`${hit.mapId}-${hit.node.id}`}
                  type="button"
                  onClick={() => {
                    setMapId(hit.mapId);
                    setExpandedByMap((prev) => {
                      const curr = prev[hit.mapId] ?? [];
                      return {
                        ...prev,
                        [hit.mapId]: curr.includes(hit.branchId)
                          ? curr
                          : [...curr, hit.branchId],
                      };
                    });
                    selectChild(hit.branchId, hit.branchLabel, hit.branchColor, hit.node);
                    setSearchTerm("");
                  }}
                  className="w-full text-left px-3.5 py-2.5 hover:bg-[#FAF7F2] dark:hover:bg-slate-800 border-b last:border-b-0 border-[#ECE6DA] dark:border-[#252E42] cursor-pointer"
                >
                  <p className="text-xs font-semibold text-[#162033] dark:text-white">
                    {hit.node.label}
                  </p>
                  <p className="font-mono text-[10px] text-[#64748B] dark:text-slate-400">
                    {hit.mapLabel} · {hit.branchLabel}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Progress, Spatial Mode & Top Canvas Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5 rounded-2xl p-4 bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42]">
        <div className="flex items-center gap-3.5">
          <div className="relative w-12 h-12 shrink-0">
            <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90" aria-hidden="true">
              <circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke="currentColor"
                className="text-[#E6E0D3] dark:text-[#252E42]"
                strokeWidth="6"
              />
              <circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke="#0F766E"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 34}`}
                strokeDashoffset={2 * Math.PI * 34 * (1 - progress / 100)}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center font-mono text-[11px] font-bold tabular-nums">
              {progress}%
            </span>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#162033] dark:text-white tabular-nums">
              {expanded.length}/{currentMap.branches.length} ramos abertos · {currentMap.label}
            </p>
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              Clique em <span className="font-semibold text-[#162033] dark:text-slate-200">{currentMap.centerTitle}</span> ou em qualquer ramo (`+` / `−`) para abrir e recolher · Arraste para reposicionar.
            </p>
          </div>
        </div>

        <div className="hidden md:flex flex-wrap items-center gap-1.5">
          {/* Layout Switcher: Bilateral vs Radial Anti-Collision */}
          <div
            role="group"
            aria-label="Modo de organização espacial"
            className="inline-flex items-center p-0.5 rounded-xl bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42] mr-1"
          >
            <button
              type="button"
              aria-pressed={layoutMode === "bilateral"}
              onClick={() => {
                setLayoutMode("bilateral");
                animateCameraTo(1, { x: 0, y: 0 });
              }}
              className={`min-h-[34px] px-2.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                layoutMode === "bilateral"
                  ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                  : "text-[#4A5568] dark:text-slate-300"
              }`}
            >
              <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
              Bilateral
            </button>
            <button
              type="button"
              aria-pressed={layoutMode === "radial"}
              onClick={() => {
                setLayoutMode("radial");
                animateCameraTo(1, { x: 0, y: 0 });
              }}
              className={`min-h-[34px] px-2.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                layoutMode === "radial"
                  ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E]"
                  : "text-[#4A5568] dark:text-slate-300"
              }`}
            >
              <Network className="w-3.5 h-3.5" aria-hidden="true" />
              Constelação
            </button>
          </div>

          <button
            type="button"
            aria-pressed={spotlightMode}
            onClick={() => setSpotlightMode((s) => !s)}
            title="Modo Holofote: destaca apenas o ramo selecionado"
            className={`min-h-[38px] px-2.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              spotlightMode
                ? "bg-[#0F766E] border-[#0F766E] text-white"
                : "border-[#E6E0D3] dark:border-[#252E42] text-[#162033] dark:text-slate-200 hover:bg-[#FAF7F2] dark:hover:bg-slate-800"
            }`}
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            Foco
          </button>

          <button
            type="button"
            onClick={resetCameraAndOffsets}
            title="Reorganizar ramos e resetar posição da câmera"
            className={`min-h-[38px] px-2.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              hasCustomOffsets || isCameraDisplaced
                ? "border-[#0F766E]/40 text-[#0F766E] dark:text-[#2DD4BF] bg-[#0F766E]/5"
                : "border-[#E6E0D3] dark:border-[#252E42] text-[#4A5568] dark:text-slate-300"
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reorganizar
          </button>

          <button
            type="button"
            onClick={toggleAllFromCenter}
            className="min-h-[38px] px-3 rounded-xl border border-[#E6E0D3] dark:border-[#252E42] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:bg-[#FAF7F2] dark:hover:bg-slate-800 cursor-pointer"
          >
            <Expand className="w-3.5 h-3.5" aria-hidden="true" />
            {allExpanded ? "Recolher sub-ramos" : "Expandir tudo"}
          </button>

          <button
            type="button"
            aria-pressed={wideCanvas}
            onClick={() => setWideCanvas((w) => !w)}
            title={wideCanvas ? "Voltar ao layout dividido" : "Expandir área do mapa"}
            className="min-h-[38px] min-w-[38px] rounded-xl border border-[#E6E0D3] dark:border-[#252E42] flex items-center justify-center hover:bg-[#FAF7F2] dark:hover:bg-slate-800 cursor-pointer"
          >
            {wideCanvas ? (
              <Minimize2 className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Main Layout: Interactive Zero-Collision Draggable SVG + Concept Inspector */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className={wideCanvas ? "lg:col-span-12 space-y-4" : "lg:col-span-8 space-y-4"}>
          {/* Desktop Interactive Spatial Canvas */}
          <div className="hidden md:block rounded-2xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] overflow-hidden shadow-sm">
            <div className="relative">
              {/* On-Canvas Floating Spatial Breadcrumb Trail (Top-Left) */}
              <nav
                aria-label="Trilha espacial do mapa mental"
                className="absolute top-3 left-3 z-20 flex flex-wrap items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/92 dark:bg-[#0F1420]/92 backdrop-blur-md border border-[#E6E0D3] dark:border-[#252E42] shadow-sm text-xs max-w-[calc(100%-24px)]"
              >
                <button
                  type="button"
                  onClick={returnToOverview}
                  title="Voltar diretamente à visão geral do mapa (Esc)"
                  className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:bg-[#0F766E]/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Home className="w-3.5 h-3.5" aria-hidden="true" />
                  {currentMap.centerTitle}
                </button>
                <ChevronRight
                  className="w-3.5 h-3.5 text-[#94A3B8] shrink-0"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => focusBranchInCamera(selectedNode.branchId, true)}
                  title="Centralizar e abrir este ramo"
                  className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg font-semibold text-[#162033] dark:text-slate-100 hover:bg-[#FAF7F2] dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: selectedNode.branchColor }}
                    aria-hidden="true"
                  />
                  {selectedNode.branchLabel}
                </button>
                <ChevronRight
                  className="w-3.5 h-3.5 text-[#94A3B8] shrink-0"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!activeBranchIsOpen) {
                      toggleBranch(selectedNode.branchId, selectedNode.branchLabel);
                    }
                    centerOnChildNode(selectedNode.node.id);
                  }}
                  title="Centralizar neste conceito"
                  className="px-2 py-1 rounded-lg font-medium text-[#4A5568] dark:text-slate-300 hover:bg-[#FAF7F2] dark:hover:bg-slate-800 transition-colors cursor-pointer truncate max-w-[180px]"
                >
                  {selectedNode.node.label}
                </button>

                {(isCameraDisplaced || spotlightMode) && (
                  <button
                    type="button"
                    onClick={returnToOverview}
                    className="ml-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] font-semibold text-[11px] hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                    Visão completa
                  </button>
                )}
              </nav>

              {/* Transient Spatial Action Feedback (Top-Right) */}
              <AnimatePresence>
                {canvasNotice && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="pointer-events-none absolute top-3 right-3 z-20 px-3 py-1.5 rounded-xl bg-[#08151E]/90 dark:bg-[#2DD4BF]/95 text-white dark:text-[#08151E] text-[11px] font-semibold shadow-sm"
                  >
                    {canvasNotice}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Floating On-Canvas Camera & Branch Dock (Bottom-Right — Miro / Whimsical Ergonomics) */}
              <div
                aria-label="Controles rápidos de câmera no mapa"
                className="absolute bottom-14 right-3 z-20 inline-flex items-center gap-1 p-1 rounded-xl bg-white/94 dark:bg-[#0F1420]/94 backdrop-blur-md border border-[#E6E0D3] dark:border-[#252E42] shadow-md"
              >
                <button
                  type="button"
                  aria-label="Focar no ramo selecionado"
                  title="Focar no ramo selecionado"
                  onClick={() => focusBranchInCamera(selectedNode.branchId, true)}
                  className="min-h-[34px] px-2.5 rounded-lg text-[11px] font-semibold text-[#162033] dark:text-slate-200 hover:bg-[#FAF7F2] dark:hover:bg-slate-800 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <Crosshair className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                  Ramo
                </button>
                <span className="w-px h-5 bg-[#E6E0D3] dark:bg-[#252E42]" aria-hidden="true" />
                <button
                  type="button"
                  aria-label="Reduzir zoom"
                  title="Reduzir zoom (-)"
                  onClick={() => animateCameraTo(zoom - 0.16, pan, 140)}
                  className="min-h-[34px] min-w-[34px] rounded-lg flex items-center justify-center text-[#162033] dark:text-slate-200 hover:bg-[#FAF7F2] dark:hover:bg-slate-800 cursor-pointer"
                >
                  <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={returnToOverview}
                  title="Enquadrar mapa completo (F ou 0)"
                  className="min-h-[34px] px-2 rounded-lg font-mono text-[11px] font-semibold tabular-nums text-[#162033] dark:text-slate-200 hover:bg-[#FAF7F2] dark:hover:bg-slate-800 cursor-pointer"
                >
                  {Math.round(zoom * 100)}%
                </button>
                <button
                  type="button"
                  aria-label="Ampliar zoom"
                  title="Ampliar zoom (+)"
                  onClick={() => animateCameraTo(zoom + 0.16, pan, 140)}
                  className="min-h-[34px] min-w-[34px] rounded-lg flex items-center justify-center text-[#162033] dark:text-slate-200 hover:bg-[#FAF7F2] dark:hover:bg-slate-800 cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <span className="w-px h-5 bg-[#E6E0D3] dark:bg-[#252E42]" aria-hidden="true" />
                <button
                  type="button"
                  aria-label="Enquadrar todos os nós visíveis"
                  title="Enquadrar todos os nós visíveis (F)"
                  onClick={() => fitViewToNodes()}
                  className="min-h-[34px] px-2.5 rounded-lg text-[11px] font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:bg-[#0F766E]/10 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <Focus className="w-3.5 h-3.5" aria-hidden="true" />
                  Enquadrar
                </button>
              </div>

              <svg
                ref={svgRef}
                viewBox={`${vbX} ${vbY} ${vbWidth} ${vbHeight}`}
                preserveAspectRatio="xMidYMid meet"
                onPointerDown={startCanvasPan}
                onPointerMove={handleSvgPointerMove}
                onPointerUp={(e) => endSvgPointer(e, false)}
                onPointerCancel={(e) => endSvgPointer(e, true)}
                onDoubleClick={returnToOverview}
                onWheel={handleSvgWheel}
                className={`w-full select-none touch-none ${
                  wideCanvas ? "h-[640px]" : "h-[590px]"
                } ${isPanning ? "cursor-grabbing" : "cursor-grab"}`}
              >
                <defs>
                  {/* Subtle architectural dot-grid for spatial orientation during drag & pan */}
                  <pattern
                    id="mm-spatial-grid"
                    width="28"
                    height="28"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle
                      cx="14"
                      cy="14"
                      r="1.15"
                      className="fill-[#D6CFC2]/70 dark:fill-slate-700/70"
                    />
                  </pattern>
                  <filter id="mm-card-shadow" x="-12%" y="-18%" width="124%" height="145%">
                    <feDropShadow
                      dx="0"
                      dy="3"
                      stdDeviation="4"
                      floodColor="#08151E"
                      floodOpacity="0.08"
                    />
                  </filter>
                  {layout.branches.map((b, i) => (
                    <radialGradient key={b.id} id={`mm-gr-${i}`}>
                      <stop offset="0%" stopColor={b.color} stopOpacity="0.14" />
                      <stop offset="100%" stopColor={b.color} stopOpacity="0" />
                    </radialGradient>
                  ))}
                </defs>

                {/* Infinite-feeling subtle dot grid background */}
                <rect
                  x={vbX - 1800}
                  y={vbY - 1800}
                  width={vbWidth + 3600}
                  height={vbHeight + 3600}
                  fill="url(#mm-spatial-grid)"
                />

                {/* Layer 1: Smooth Edge-to-Edge Connector Curves */}
                {layout.branches.map((b, i) => {
                  const isOpen = expanded.includes(b.id);
                  const isFocusedBranch = selectedNode.branchId === b.id;
                  const isHovered = hoveredBranchId === b.id || hoveredCenter;
                  const dimmed = spotlightMode && !isFocusedBranch;
                  const mainPath = computeEdgePath(layout.center, b);

                  return (
                    <g
                      key={`edges-${b.id}`}
                      style={{
                        opacity: dimmed ? 0.2 : 1,
                        transition: "opacity 200ms ease",
                      }}
                    >
                      {isOpen && (
                        <circle
                          cx={b.x}
                          cy={b.y}
                          r={138}
                          fill={`url(#mm-gr-${i})`}
                          className="pointer-events-none"
                        />
                      )}
                      <path
                        d={mainPath}
                        fill="none"
                        stroke={b.color}
                        strokeWidth={isOpen || isFocusedBranch || isHovered ? "2.9" : "2"}
                        strokeLinecap="round"
                        opacity={isOpen || isFocusedBranch || isHovered ? 0.94 : 0.45}
                      />
                      <AnimatePresence>
                        {isOpen &&
                          b.children.map((child) => {
                            const isSelected = selectedNode.node.id === child.id;
                            const childPath = computeEdgePath(b, child);
                            return (
                              <motion.path
                                key={`edge-${child.id}`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: isSelected ? 0.96 : 0.6 }}
                                exit={{ opacity: 0 }}
                                d={childPath}
                                fill="none"
                                stroke={b.color}
                                strokeWidth={isSelected ? "2.4" : "1.6"}
                                strokeDasharray={isSelected ? undefined : "5 4"}
                                strokeLinecap="round"
                              />
                            );
                          })}
                      </AnimatePresence>
                    </g>
                  );
                })}

                {/* Layer 2: Interactive Center Root Hub (Click to Expand All <-> Collapse All & Frame) */}
                <g
                  role="button"
                  tabIndex={0}
                  aria-label={`${currentMap.centerTitle}: ${
                    allExpanded
                      ? "Clique para recolher todos os sub-ramos e voltar aos pilares principais"
                      : "Clique para expandir todos os ramos do mapa"
                  }`}
                  filter="url(#mm-card-shadow)"
                  onPointerDown={startCenterPointer}
                  onPointerEnter={() => setHoveredCenter(true)}
                  onPointerLeave={() => setHoveredCenter(false)}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    returnToOverview();
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleAllFromCenter();
                    }
                  }}
                  className="cursor-pointer outline-none"
                >
                  <title>
                    {allExpanded
                      ? `Clique para recolher todos os sub-ramos (${expanded.length}/${currentMap.branches.length} abertos)`
                      : `Clique para abrir todos os ${currentMap.branches.length} ramos (${expanded.length}/${currentMap.branches.length} abertos)`}
                  </title>
                  {/* Ambient interactive ring */}
                  <rect
                    x={layout.center.x - layout.center.w / 2 - (hoveredCenter ? 9 : 6)}
                    y={layout.center.y - layout.center.h / 2 - (hoveredCenter ? 9 : 6)}
                    width={layout.center.w + (hoveredCenter ? 18 : 12)}
                    height={layout.center.h + (hoveredCenter ? 18 : 12)}
                    rx="25"
                    fill="#0F766E"
                    opacity={hoveredCenter ? 0.24 : 0.12}
                    style={{ transition: "all 180ms ease" }}
                  />
                  <rect
                    x={layout.center.x - layout.center.w / 2}
                    y={layout.center.y - layout.center.h / 2}
                    width={layout.center.w}
                    height={layout.center.h}
                    rx="18"
                    className="fill-[#08151E] dark:fill-[#0F1420]"
                    stroke={hoveredCenter ? "#5EEAD4" : "#2DD4BF"}
                    strokeWidth={hoveredCenter ? "3" : "2.4"}
                  />
                  <text
                    x={layout.center.x}
                    y={layout.center.y - 18}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="14.5"
                    fontWeight="700"
                    fill="#FFFFFF"
                    className="pointer-events-none"
                  >
                    {currentMap.centerTitle}
                  </text>
                  <text
                    x={layout.center.x}
                    y={layout.center.y - 1}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="10"
                    fontWeight="600"
                    fill="#5EEAD4"
                    className="pointer-events-none"
                  >
                    {currentMap.centerSubtitle}
                  </text>
                  {/* Inline Interactive State Cue on Root Hub */}
                  <rect
                    x={layout.center.x - 58}
                    y={layout.center.y + 12}
                    width="116"
                    height="18"
                    rx="9"
                    fill={hoveredCenter ? "#2DD4BF" : "rgba(45, 212, 191, 0.16)"}
                    className="pointer-events-none"
                  />
                  <text
                    x={layout.center.x}
                    y={layout.center.y + 21.5}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="8.8"
                    fontWeight="700"
                    fill={hoveredCenter ? "#08151E" : "#99F6E4"}
                    className="pointer-events-none"
                  >
                    {allExpanded
                      ? `− Recolher (${expanded.length}/${currentMap.branches.length})`
                      : `+ Abrir todos (${expanded.length}/${currentMap.branches.length})`}
                  </text>
                </g>

                {/* Layer 3: Draggable Child Concept Cards (Full Text, Zero Overlap) */}
                {layout.branches.map((b) => {
                  const isOpen = expanded.includes(b.id);
                  if (!isOpen) return null;
                  const sourceBranch = currentMap.branches.find((item) => item.id === b.id);
                  if (!sourceBranch) return null;
                  const isFocusedBranch = selectedNode.branchId === b.id;
                  const dimmed = spotlightMode && !isFocusedBranch;

                  return (
                    <g
                      key={`children-${b.id}`}
                      style={{
                        opacity: dimmed ? 0.22 : 1,
                        transition: "opacity 200ms ease",
                      }}
                    >
                      <AnimatePresence>
                        {b.children.map((childBox) => {
                          const childData = sourceBranch.children.find(
                            (c) => c.id === childBox.id,
                          );
                          if (!childData) return null;
                          const isSelected = selectedNode.node.id === childBox.id;
                          const hasElab = Boolean(savedElaborations[childBox.id]);
                          const isVisited = Boolean(visitedChildren[childBox.id]);
                          const isDragging = activeDragId === childBox.id;

                          return (
                            <motion.g
                              key={childBox.id}
                              role="button"
                              tabIndex={0}
                              aria-pressed={isSelected}
                              aria-label={`Conceito ${childBox.label} no ramo ${b.label}`}
                              initial={{ opacity: 0, scale: 0.92 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.92 }}
                              transition={{ duration: 0.16 }}
                              filter="url(#mm-card-shadow)"
                              onPointerDown={(e) =>
                                startChildPointer(e, b.id, b.label, b.color, childData)
                              }
                              onDoubleClick={(e) => {
                                e.stopPropagation();
                                selectChild(b.id, b.label, b.color, childData);
                                centerOnChildNode(childBox.id);
                              }}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  selectChild(b.id, b.label, b.color, childData);
                                }
                              }}
                              className={`${
                                isDragging ? "cursor-grabbing" : "cursor-pointer"
                              } outline-none`}
                            >
                              <title>{`Clique para inspecionar "${childBox.label}" · Arraste para reposicionar`}</title>
                              <rect
                                x={childBox.x - childBox.w / 2}
                                y={childBox.y - childBox.h / 2}
                                width={childBox.w}
                                height={childBox.h}
                                rx="11"
                                className={
                                  isSelected
                                    ? "fill-[#08151E] dark:fill-[#2DD4BF]"
                                    : "fill-white dark:fill-[#0F1420]"
                                }
                                stroke={b.color}
                                strokeWidth={isSelected || isDragging ? "2.4" : "1.5"}
                              />
                              {/* Subtle drag grip dots on left edge */}
                              <g
                                className={
                                  isSelected
                                    ? "fill-white/45 dark:fill-[#08151E]/45 pointer-events-none"
                                    : "fill-[#94A3B8]/65 pointer-events-none"
                                }
                              >
                                <circle cx={childBox.x - childBox.w / 2 + 10} cy={childBox.y - 4} r="1.2" />
                                <circle cx={childBox.x - childBox.w / 2 + 10} cy={childBox.y + 4} r="1.2" />
                                <circle cx={childBox.x - childBox.w / 2 + 14} cy={childBox.y - 4} r="1.2" />
                                <circle cx={childBox.x - childBox.w / 2 + 14} cy={childBox.y + 4} r="1.2" />
                              </g>
                              <text
                                x={childBox.x + 2}
                                y={childBox.y + 1}
                                textAnchor="middle"
                                dominantBaseline="middle"
                                className={
                                  isSelected
                                    ? "fill-white dark:fill-[#08151E] pointer-events-none"
                                    : "fill-[#162033] dark:fill-white pointer-events-none"
                                }
                                fontSize="11.5"
                                fontWeight="600"
                              >
                                {childBox.label}
                              </text>
                              {/* Dual-coding mastery dot: Gold = Elaboration saved; Branch color = Explored */}
                              {(hasElab || isVisited) && (
                                <circle
                                  cx={childBox.x + childBox.w / 2 - 11}
                                  cy={childBox.y}
                                  r="3.4"
                                  fill={hasElab ? "#F59E0B" : b.color}
                                  opacity={hasElab ? 1 : 0.75}
                                  className="pointer-events-none"
                                />
                              )}
                            </motion.g>
                          );
                        })}
                      </AnimatePresence>
                    </g>
                  );
                })}

                {/* Layer 4: Draggable Branch Pill Cards + Miro/XMind Outward Stem Toggle Handles (+N / −) */}
                {layout.branches.map((b) => {
                  const isOpen = expanded.includes(b.id);
                  const isFocusedBranch = selectedNode.branchId === b.id;
                  const isHovered = hoveredBranchId === b.id;
                  const dimmed = spotlightMode && !isFocusedBranch;
                  const isDragging = activeDragId === b.id;
                  const visitedCount = b.children.filter((c) => visitedChildren[c.id]).length;
                  const stemAnchor = getBranchStemAnchor(b, layout.center);

                  return (
                    <g
                      key={`branch-${b.id}`}
                      style={{
                        opacity: dimmed ? 0.26 : 1,
                        transition: "opacity 200ms ease",
                      }}
                      onPointerEnter={() => setHoveredBranchId(b.id)}
                      onPointerLeave={() => setHoveredBranchId(null)}
                    >
                      {/* Main Branch Card: Click toggles open/close · Drag (>5px) repositions branch + children */}
                      <g
                        role="button"
                        tabIndex={0}
                        aria-expanded={isOpen}
                        aria-label={`Ramo ${b.label}: ${
                          isOpen
                            ? `aberto (${visitedCount} de ${b.children.length} explorados). Clique para recolher`
                            : `fechado (${b.children.length} sub-ramos). Clique para expandir`
                        }`}
                        filter="url(#mm-card-shadow)"
                        onPointerDown={(e) => startBranchPointer(e, b.id, b.label)}
                        onDoubleClick={(e) => {
                          e.stopPropagation();
                          focusBranchInCamera(b.id, true);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            toggleBranch(b.id, b.label);
                          }
                        }}
                        className={`${
                          isDragging ? "cursor-grabbing" : "cursor-pointer"
                        } outline-none`}
                      >
                        <title>
                          {isOpen
                            ? `Clique para recolher "${b.label}" · Duplo clique para focar · Arraste para mover`
                            : `Clique para abrir ${b.children.length} sub-ramos de "${b.label}" · Arraste para mover`}
                        </title>
                        <rect
                          x={b.x - b.w / 2}
                          y={b.y - b.h / 2}
                          width={b.w}
                          height={b.h}
                          rx="14"
                          className="fill-white dark:fill-[#0F1420]"
                          stroke={b.color}
                          strokeWidth={isOpen || isDragging || isHovered ? "2.8" : "2"}
                        />
                        {/* Colored left identity bar */}
                        <rect
                          x={b.x - b.w / 2 + 4}
                          y={b.y - b.h / 2 + 6}
                          width="5"
                          height={b.h - 12}
                          rx="2.5"
                          fill={b.color}
                          className="pointer-events-none"
                        />
                        {/* Drag handle dots */}
                        <g className="fill-[#94A3B8]/80 pointer-events-none">
                          <circle cx={b.x - b.w / 2 + 16} cy={b.y - 5} r="1.3" />
                          <circle cx={b.x - b.w / 2 + 16} cy={b.y} r="1.3" />
                          <circle cx={b.x - b.w / 2 + 16} cy={b.y + 5} r="1.3" />
                        </g>
                        {/* Full, Unclipped Branch Label */}
                        <text
                          x={b.x - 4}
                          y={b.y + 1}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fontSize="12"
                          fontWeight="700"
                          className="fill-[#162033] dark:fill-white pointer-events-none"
                        >
                          {b.label}
                        </text>
                        {/* Quiet Mastery Fraction Inside Right Edge */}
                        <text
                          x={b.x + b.w / 2 - 21}
                          y={b.y + 1}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fontSize="9.5"
                          fontWeight="700"
                          fill={b.color}
                          opacity={0.85}
                          className="pointer-events-none"
                        >
                          {`${visitedCount}/${b.children.length}`}
                        </text>
                      </g>

                      {/* Dedicated Miro / XMind-Style Outward Circular Toggle Handle (+N / −) */}
                      <g
                        role="button"
                        tabIndex={0}
                        aria-expanded={isOpen}
                        aria-label={
                          isOpen
                            ? `Recolher sub-ramos de ${b.label}`
                            : `Expandir ${b.children.length} sub-ramos de ${b.label}`
                        }
                        onPointerDown={(e) => {
                          e.stopPropagation();
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleBranch(b.id, b.label);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleBranch(b.id, b.label);
                          }
                        }}
                        className="cursor-pointer outline-none"
                      >
                        <title>
                          {isOpen
                            ? `Recolher sub-ramos de ${b.label}`
                            : `Abrir ${b.children.length} sub-ramos de ${b.label}`}
                        </title>
                        {/* Subtle outer halo on hover for unmistakable hit target */}
                        <circle
                          cx={stemAnchor.x}
                          cy={stemAnchor.y}
                          r={isHovered ? 15.5 : 13}
                          fill={b.color}
                          opacity={isHovered ? 0.18 : 0}
                          style={{ transition: "all 150ms ease" }}
                        />
                        <circle
                          cx={stemAnchor.x}
                          cy={stemAnchor.y}
                          r="12"
                          fill={isOpen ? b.color : "#FFFFFF"}
                          className={isOpen ? "" : "dark:fill-[#0F1420]"}
                          stroke={b.color}
                          strokeWidth="2"
                        />
                        <text
                          x={stemAnchor.x}
                          y={stemAnchor.y + (isOpen ? 0.5 : 0.8)}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fontSize={isOpen ? "15" : "10"}
                          fontWeight="800"
                          fill={isOpen ? "#FFFFFF" : b.color}
                          className="pointer-events-none"
                        >
                          {isOpen ? "−" : `+${b.children.length}`}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>

              {/* Subtle Bottom Spatial Legend & Direct-Manipulation Guide */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-[#FAF7F2]/90 dark:bg-[#0F1420]/90 border-t border-[#E6E0D3] dark:border-[#252E42] text-[11px] text-[#64748B] dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Hand className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0" aria-hidden="true" />
                  Clique no nó central ou nos botões (+ / −) para abrir e recolher · Arraste nós para organizar · Ctrl+Scroll para zoom · Esc volta à visão geral.
                </span>
                <div className="flex items-center gap-3 font-mono text-[10px]">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                    Conexão elaborativa ({totalElaborations})
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Accessible Hierarchical Explorer */}
          <div className="md:hidden space-y-3">
            <button
              type="button"
              onClick={toggleAllFromCenter}
              className="w-full min-h-[44px] px-4 rounded-xl bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] text-xs font-semibold flex items-center justify-between cursor-pointer"
            >
              <span>{currentMap.centerTitle} · {currentMap.centerSubtitle}</span>
              <span>{allExpanded ? "− Recolher tudo" : `+ Abrir ${currentMap.branches.length} ramos`}</span>
            </button>
            {currentMap.branches.map((b) => {
              const isOpen = expanded.includes(b.id);
              return (
                <div
                  key={b.id}
                  className="rounded-2xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleBranch(b.id, b.label)}
                    className="w-full min-h-[48px] px-4 py-3 flex items-center justify-between text-left font-semibold text-sm text-[#162033] dark:text-white cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: b.color }}
                      />
                      {b.label}
                    </span>
                    <span className="font-mono text-[11px] text-[#64748B] dark:text-slate-400">
                      {isOpen ? "− Fechar" : `+${b.children.length} nós`}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 flex flex-wrap gap-2">
                      {b.children.map((child) => (
                        <button
                          key={child.id}
                          type="button"
                          onClick={() => selectChild(b.id, b.label, b.color, child)}
                          className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
                            selectedNode.node.id === child.id
                              ? "bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] border-transparent"
                              : "border-[#E6E0D3] dark:border-[#252E42] text-[#162033] dark:text-white"
                          }`}
                        >
                          {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Concept Inspector + Elaborative Interrogation */}
        <aside
          className={`${
            wideCanvas ? "lg:col-span-12 grid md:grid-cols-3 gap-5" : "lg:col-span-4 space-y-4"
          } rounded-2xl bg-white dark:bg-[#161C29] border border-[#E6E0D3] dark:border-[#252E42] p-5`}
        >
          <div
            className={`space-y-1.5 ${
              wideCanvas
                ? "md:pr-4 md:border-r border-[#ECE6DA] dark:border-[#252E42]"
                : "pb-4 border-b border-[#ECE6DA] dark:border-[#252E42]"
            }`}
          >
            <p
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: selectedNode.branchColor }}
            >
              Inspetor PAA · {selectedNode.branchLabel}
            </p>
            <h2 className="font-editorial text-2xl font-semibold text-[#162033] dark:text-white">
              {selectedNode.node.label}
            </h2>
            <p className="text-sm text-[#4A5568] dark:text-slate-300 leading-relaxed">
              {selectedNode.node.definition}
            </p>
            <p className="font-mono text-[11px] text-[#64748B] dark:text-slate-400 pt-1 inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {selectedNode.node.reference}
            </p>
          </div>

          <div className="rounded-xl p-3.5 bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42] space-y-1.5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0F766E] dark:text-[#2DD4BF] inline-flex items-center gap-1">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              Micro-prática imediata
            </p>
            <p className="text-xs text-[#162033] dark:text-slate-200 leading-relaxed">
              {selectedNode.node.microAction}
            </p>
          </div>

          {/* Elaborative Interrogation */}
          <div className="space-y-2">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#B45309] dark:text-[#FDE047] inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Interrogação Elaborativa (+6 IFT)
            </p>
            <label
              htmlFor="mindmap-elab-input"
              className="text-xs font-medium text-[#162033] dark:text-white block leading-snug"
            >
              {selectedNode.node.elaborationQuestion}
            </label>
            <textarea
              id="mindmap-elab-input"
              value={elaborationNote}
              onChange={(e) => setElaborationNote(e.target.value)}
              rows={2}
              placeholder="Escreva sua conexão pessoal em 1 frase..."
              className="w-full p-3 rounded-xl bg-[#FAF7F2] dark:bg-[#0F1420] border border-[#E6E0D3] dark:border-[#252E42] text-xs resize-none outline-none focus:ring-2 focus:ring-[#0F766E]/30"
            />
            <button
              type="button"
              onClick={saveElaboration}
              disabled={!elaborationNote.trim()}
              className="w-full min-h-[40px] rounded-xl bg-[#08151E] dark:bg-[#2DD4BF] text-white dark:text-[#08151E] disabled:opacity-40 text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              {savedElaborations[selectedNode.node.id]
                ? "Conexão atualizada"
                : "Registrar conexão"}
            </button>
          </div>
        </aside>
      </div>
    </LabShell>
  );
};

export default MindMapToolPage;
