import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Pen,
  Highlighter,
  Eraser,
  Hand,
  Undo2,
  Redo2,
  Trash2,
  Download,
  Columns2,
  Rows2,
  X,
  Grid3X3,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';

type ToolType = 'pen' | 'highlighter' | 'eraser' | 'pan';
type BgPattern = 'blank' | 'lined' | 'tianzi' | 'mizi';

interface Point {
  x: number;
  y: number;
  pressure?: number;
}

interface StrokePath {
  tool: Exclude<ToolType, 'pan'>;
  color: string;
  width: number;
  points: Point[];
}

const ZOOM_STEPS = [1, 1.5, 2, 2.5, 3];

export const Whiteboard: React.FC = () => {
  const { setWhiteboardOpen, splitMode, setSplitMode } = useStudy();
  const bgCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const baseCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const canvasWrapperRef = useRef<HTMLDivElement | null>(null);

  const [tool, setTool] = useState<ToolType>('pen');
  const [color, setColor] = useState<string>('#1E293B');
  const [lineWidth, setLineWidth] = useState<number>(3);
  const [bgPattern, setBgPattern] = useState<BgPattern>('lined');
  const [pencilOnly, setPencilOnly] = useState<boolean>(false);
  const [zoom, setZoom] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const [strokes, setStrokes] = useState<StrokePath[]>([]);
  const [redoStack, setRedoStack] = useState<StrokePath[]>([]);

  // Refs for zero-lag 120Hz/240Hz Apple Pencil Pro drawing
  const logicalSizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const activeStrokeRef = useRef<StrokePath | null>(null);
  const activePointerIdRef = useRef<number | null>(null);
  const activePointerTypeRef = useRef<string>('');
  const lastPtRef = useRef<Point | null>(null);
  const lastMidRef = useRef<Point | null>(null);
  const userToggledPencilRef = useRef<boolean>(false);
  const skipNextBaseRedrawRef = useRef<boolean>(false);

  const panStartRef = useRef<{ x: number; y: number; scrollLeft: number; scrollTop: number } | null>(null);
  const pinchRef = useRef<{
    startDist: number;
    startZoom: number;
    contentX: number;
    contentY: number;
    logFocalX: number;
    logFocalY: number;
    lastZoom: number;
    lastMidX: number;
    lastMidY: number;
  } | null>(null);
  const pendingScrollRef = useRef<{
    logFocalX: number;
    logFocalY: number;
    targetScreenX: number;
    targetScreenY: number;
  } | null>(null);

  const toolRef = useRef<ToolType>(tool);
  const colorRef = useRef<string>(color);
  const lineWidthRef = useRef<number>(lineWidth);
  const pencilOnlyRef = useRef<boolean>(pencilOnly);
  const zoomRef = useRef<number>(zoom);

  toolRef.current = tool;
  colorRef.current = color;
  lineWidthRef.current = lineWidth;
  pencilOnlyRef.current = pencilOnly;
  zoomRef.current = zoom;

  const drawBackground = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, h);

      if (bgPattern === 'blank') return;

      if (bgPattern === 'lined') {
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1;
        const step = 36;
        for (let y = step; y < h; y += step) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }
        ctx.strokeStyle = '#FCA5A5';
        ctx.beginPath();
        ctx.moveTo(36, 0);
        ctx.lineTo(36, h);
        ctx.stroke();
        return;
      }

      const cellSize = 84;
      const cols = Math.floor(w / cellSize);
      const rows = Math.floor(h / cellSize);
      const offsetX = Math.max(8, (w - cols * cellSize) / 2);
      const offsetY = 12;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * cellSize;
          const y = offsetY + r * cellSize;

          ctx.strokeStyle = '#CBD5E1';
          ctx.lineWidth = 1.2;
          ctx.setLineDash([]);
          ctx.strokeRect(x, y, cellSize, cellSize);

          ctx.strokeStyle = '#E2E8F0';
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);

          ctx.beginPath();
          ctx.moveTo(x + cellSize / 2, y);
          ctx.lineTo(x + cellSize / 2, y + cellSize);
          ctx.moveTo(x, y + cellSize / 2);
          ctx.lineTo(x + cellSize, y + cellSize / 2);
          ctx.stroke();

          if (bgPattern === 'mizi') {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + cellSize, y + cellSize);
            ctx.moveTo(x + cellSize, y);
            ctx.lineTo(x, y + cellSize);
            ctx.stroke();
          }
        }
      }
      ctx.setLineDash([]);
    },
    [bgPattern]
  );

  const applyStrokeStyle = (
    ctx: CanvasRenderingContext2D,
    s: Pick<StrokePath, 'tool' | 'color' | 'width'>,
    forActiveOverlay = false
  ) => {
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (s.tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.fillStyle = 'rgba(0,0,0,1)';
      ctx.lineWidth = s.width * 4;
      ctx.globalAlpha = 1;
    } else if (s.tool === 'highlighter') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = '#FDE047';
      ctx.fillStyle = '#FDE047';
      ctx.lineWidth = s.width * 5;
      // On active overlay, CSS opacity handles 0.4 transparency so segments don't double-darken
      ctx.globalAlpha = forActiveOverlay ? 1 : 0.4;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = s.color;
      ctx.fillStyle = s.color;
      ctx.lineWidth = s.width;
      ctx.globalAlpha = 1;
    }
  };

  const renderStroke = useCallback((ctx: CanvasRenderingContext2D, s: StrokePath) => {
    if (s.points.length === 0) return;
    ctx.save();
    applyStrokeStyle(ctx, s, false);

    ctx.beginPath();
    ctx.moveTo(s.points[0].x, s.points[0].y);
    for (let i = 1; i < s.points.length; i++) {
      const prev = s.points[i - 1];
      const curr = s.points[i];
      const midX = (prev.x + curr.x) / 2;
      const midY = (prev.y + curr.y) / 2;
      ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
    }
    if (s.points.length === 1) {
      ctx.lineTo(s.points[0].x + 0.1, s.points[0].y + 0.1);
    } else {
      const last = s.points[s.points.length - 1];
      ctx.lineTo(last.x, last.y);
    }
    ctx.stroke();
    ctx.restore();
  }, []);

  const getScaleFactors = (canvas: HTMLCanvasElement) => {
    const { w, h } = logicalSizeRef.current;
    if (w === 0 || h === 0) return { sx: 1, sy: 1, w: 0, h: 0 };
    return {
      sx: canvas.width / w,
      sy: canvas.height / h,
      w,
      h,
    };
  };

  const clearActiveCanvas = useCallback(() => {
    const canvas = activeCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
  }, []);

  // Redraw background lines/grid layer (never touched by eraser)
  const redrawBg = useCallback(() => {
    const canvas = bgCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { sx, sy, w, h } = getScaleFactors(canvas);
    if (w === 0 || h === 0) return;

    ctx.save();
    ctx.setTransform(sx, 0, 0, sy, 0, 0);
    drawBackground(ctx, w, h);
    ctx.restore();
  }, [drawBackground]);

  // Full redraw of transparent ink layer (only on Undo/Redo/Clear/Resize/Zoom)
  const redrawBase = useCallback(() => {
    const canvas = baseCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { sx, sy, w, h } = getScaleFactors(canvas);
    if (w === 0 || h === 0) return;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(sx, 0, 0, sy, 0, 0);
    strokes.forEach((s) => renderStroke(ctx, s));
    ctx.restore();
  }, [renderStroke, strokes]);

  // Draw only the newly finished stroke onto baseCanvas in O(1) without clearing history
  const commitStrokeToBase = useCallback(
    (finished: StrokePath) => {
      const canvas = baseCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const { sx, sy, w, h } = getScaleFactors(canvas);
      if (w === 0 || h === 0) return;

      ctx.save();
      ctx.setTransform(sx, 0, 0, sy, 0, 0);
      renderStroke(ctx, finished);
      ctx.restore();
    },
    [renderStroke]
  );

  // Resize canvases when container size or zoom changes
  const syncCanvasDimensions = useCallback(() => {
    const container = scrollContainerRef.current;
    const bgCanvas = bgCanvasRef.current;
    const baseCanvas = baseCanvasRef.current;
    const activeCanvas = activeCanvasRef.current;
    if (!container || !bgCanvas || !baseCanvas || !activeCanvas) return;

    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const logW = Math.max(logicalSizeRef.current.w, Math.floor(rect.width));
    const logH = Math.max(logicalSizeRef.current.h, Math.floor(rect.height));
    logicalSizeRef.current = { w: logW, h: logH };

    const cssW = Math.floor(logW * zoom);
    const cssH = Math.floor(logH * zoom);
    const dpr = window.devicePixelRatio || 1;
    const pxW = Math.min(4096, Math.floor(cssW * dpr));
    const pxH = Math.min(4096, Math.floor(cssH * dpr));

    bgCanvas.width = pxW;
    bgCanvas.height = pxH;
    bgCanvas.style.width = `${cssW}px`;
    bgCanvas.style.height = `${cssH}px`;

    baseCanvas.width = pxW;
    baseCanvas.height = pxH;
    baseCanvas.style.width = `${cssW}px`;
    baseCanvas.style.height = `${cssH}px`;

    activeCanvas.width = pxW;
    activeCanvas.height = pxH;
    activeCanvas.style.width = `${cssW}px`;
    activeCanvas.style.height = `${cssH}px`;

    if (pendingScrollRef.current) {
      const { logFocalX, logFocalY, targetScreenX, targetScreenY } = pendingScrollRef.current;
      container.scrollLeft = Math.max(0, logFocalX * zoom - targetScreenX);
      container.scrollTop = Math.max(0, logFocalY * zoom - targetScreenY);
      pendingScrollRef.current = null;
    }

    redrawBg();
    redrawBase();
    clearActiveCanvas();
  }, [zoom, redrawBg, redrawBase, clearActiveCanvas]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    syncCanvasDimensions();
    const observer = new ResizeObserver(syncCanvasDimensions);
    observer.observe(container);
    return () => observer.disconnect();
  }, [syncCanvasDimensions]);

  useEffect(() => {
    redrawBg();
  }, [redrawBg]);

  useEffect(() => {
    if (skipNextBaseRedrawRef.current) {
      skipNextBaseRedrawRef.current = false;
      return;
    }
    redrawBase();
  }, [redrawBase]);

  // Native non-passive Pointer & Touch listeners for Apple Pencil Pro
  useEffect(() => {
    const canvas = activeCanvasRef.current;
    const scroller = scrollContainerRef.current;
    if (!canvas || !scroller) return;

    const toPoint = (e: PointerEvent, rect: DOMRect): Point => {
      const { w, h } = logicalSizeRef.current;
      return {
        x: ((e.clientX - rect.left) / rect.width) * w,
        y: ((e.clientY - rect.top) / rect.height) * h,
        pressure: e.pressure,
      };
    };

    const drawIncrementalSegment = (pt: Point) => {
      const stroke = activeStrokeRef.current;
      const prev = lastPtRef.current;
      const prevMid = lastMidRef.current;
      if (!stroke || !prev || !prevMid) return;

      // Eraser operates directly on the transparent ink canvas (baseCanvasRef) so background lines stay untouched
      const targetCanvas = stroke.tool === 'eraser' ? baseCanvasRef.current : canvas;
      if (!targetCanvas) return;
      const ctx = targetCanvas.getContext('2d');
      if (!ctx) return;
      const { sx, sy } = getScaleFactors(targetCanvas);

      const mid: Point = { x: (prev.x + pt.x) / 2, y: (prev.y + pt.y) / 2 };

      ctx.save();
      ctx.setTransform(sx, 0, 0, sy, 0, 0);
      applyStrokeStyle(ctx, stroke, stroke.tool !== 'eraser');
      ctx.beginPath();
      ctx.moveTo(prevMid.x, prevMid.y);
      ctx.quadraticCurveTo(prev.x, prev.y, mid.x, mid.y);
      ctx.stroke();
      ctx.restore();

      lastPtRef.current = pt;
      lastMidRef.current = mid;
    };

    const drawInitialDot = (pt: Point, stroke: StrokePath) => {
      const targetCanvas = stroke.tool === 'eraser' ? baseCanvasRef.current : canvas;
      if (!targetCanvas) return;
      const ctx = targetCanvas.getContext('2d');
      if (!ctx) return;
      const { sx, sy } = getScaleFactors(targetCanvas);

      ctx.save();
      ctx.setTransform(sx, 0, 0, sy, 0, 0);
      applyStrokeStyle(ctx, stroke, stroke.tool !== 'eraser');
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (toolRef.current === 'pan') {
        e.preventDefault();
        activePointerIdRef.current = e.pointerId;
        panStartRef.current = {
          x: e.clientX,
          y: e.clientY,
          scrollLeft: scroller.scrollLeft,
          scrollTop: scroller.scrollTop,
        };
        try {
          canvas.setPointerCapture(e.pointerId);
        } catch {
          // Ignore
        }
        return;
      }

      // Auto-enable palm rejection as soon as Apple Pencil is detected (unless user manually toggled it off)
      if (e.pointerType === 'pen' && !pencilOnlyRef.current && !userToggledPencilRef.current) {
        pencilOnlyRef.current = true;
        setPencilOnly(true);
      }

      if (pencilOnlyRef.current && e.pointerType !== 'pen') return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      // Pen always takes priority over an accidental palm touch
      if (activePointerIdRef.current !== null) {
        if (e.pointerType === 'pen' && activePointerTypeRef.current !== 'pen') {
          activePointerIdRef.current = null;
          activeStrokeRef.current = null;
          clearActiveCanvas();
        } else {
          return;
        }
      }

      e.preventDefault();
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore
      }

      activePointerIdRef.current = e.pointerId;
      activePointerTypeRef.current = e.pointerType;

      const rect = canvas.getBoundingClientRect();
      const pt = toPoint(e, rect);
      const newStroke: StrokePath = {
        tool: toolRef.current,
        color: colorRef.current,
        width: lineWidthRef.current,
        points: [pt],
      };
      activeStrokeRef.current = newStroke;
      lastPtRef.current = pt;
      lastMidRef.current = pt;
      drawInitialDot(pt, newStroke);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (activePointerIdRef.current !== e.pointerId) return;

      if (toolRef.current === 'pan' && panStartRef.current) {
        e.preventDefault();
        const dx = e.clientX - panStartRef.current.x;
        const dy = e.clientY - panStartRef.current.y;
        scroller.scrollLeft = panStartRef.current.scrollLeft - dx;
        scroller.scrollTop = panStartRef.current.scrollTop - dy;
        return;
      }

      if (!activeStrokeRef.current) return;
      // Ignore Apple Pencil Pro Hover events when tip is not touching screen
      if (e.pointerType === 'pen' && e.buttons === 0 && e.pressure === 0) return;

      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const coalesced =
        typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : [e];
      const events = coalesced.length > 0 ? coalesced : [e];

      const pts = activeStrokeRef.current.points;
      for (const ce of events) {
        const pt = toPoint(ce, rect);
        const last = pts[pts.length - 1];
        if (!last || Math.hypot(pt.x - last.x, pt.y - last.y) >= 0.35) {
          pts.push(pt);
          drawIncrementalSegment(pt);
        }
      }
    };

    const finishStroke = (e: PointerEvent) => {
      if (activePointerIdRef.current !== e.pointerId) return;
      e.preventDefault();
      try {
        if (canvas.hasPointerCapture(e.pointerId)) {
          canvas.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore
      }

      if (panStartRef.current) {
        panStartRef.current = null;
        activePointerIdRef.current = null;
        return;
      }

      const finished = activeStrokeRef.current;
      activeStrokeRef.current = null;
      activePointerIdRef.current = null;
      activePointerTypeRef.current = '';
      lastPtRef.current = null;
      lastMidRef.current = null;

      clearActiveCanvas();

      if (finished && finished.points.length > 0) {
        // Eraser already erased live on ink layer; pen/highlighter commit in O(1)
        if (finished.tool !== 'eraser') {
          commitStrokeToBase(finished);
        }
        skipNextBaseRedrawRef.current = true;
        setStrokes((prev) => [...prev, finished]);
        setRedoStack([]);
      }
    };

    // 2-finger Pinch-to-Zoom (ONLY when BOTH touches are fingers, NEVER when stylus + palm!)
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        const t1 = e.touches[0] as Touch & { touchType?: string };
        const t2 = e.touches[1] as Touch & { touchType?: string };
        const hasStylus = t1.touchType === 'stylus' || t2.touchType === 'stylus';

        // If one of the touches is Apple Pencil, the other is the user's palm — DO NOT pinch or cancel!
        if (hasStylus) {
          e.preventDefault();
          return;
        }

        e.preventDefault();
        if (activeStrokeRef.current) {
          activeStrokeRef.current = null;
          activePointerIdRef.current = null;
          activePointerTypeRef.current = '';
          lastPtRef.current = null;
          lastMidRef.current = null;
          clearActiveCanvas();
        }
        const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY) || 1;
        const midX = (t1.clientX + t2.clientX) / 2;
        const midY = (t1.clientY + t2.clientY) / 2;
        const scrollerRect = scroller.getBoundingClientRect();
        const contentX = scroller.scrollLeft + (midX - scrollerRect.left);
        const contentY = scroller.scrollTop + (midY - scrollerRect.top);
        const currentZoom = zoomRef.current;

        pinchRef.current = {
          startDist: dist,
          startZoom: currentZoom,
          contentX,
          contentY,
          logFocalX: contentX / currentZoom,
          logFocalY: contentY / currentZoom,
          lastZoom: currentZoom,
          lastMidX: midX,
          lastMidY: midY,
        };
        return;
      }

      const firstTouch = e.touches[0] as (Touch & { touchType?: string }) | undefined;
      const isStylus = firstTouch?.touchType === 'stylus';
      if (!isStylus && (pencilOnlyRef.current || toolRef.current === 'pan')) {
        return;
      }
      e.preventDefault();
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && pinchRef.current && canvasWrapperRef.current) {
        const t1 = e.touches[0] as Touch & { touchType?: string };
        const t2 = e.touches[1] as Touch & { touchType?: string };
        if (t1.touchType === 'stylus' || t2.touchType === 'stylus') {
          e.preventDefault();
          return;
        }

        e.preventDefault();
        const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY) || 1;
        const midX = (t1.clientX + t2.clientX) / 2;
        const midY = (t1.clientY + t2.clientY) / 2;

        const p = pinchRef.current;
        const nextZoom = Math.min(3.5, Math.max(1, p.startZoom * (dist / p.startDist)));
        const visualScale = nextZoom / p.startZoom;
        const scrollerRect = scroller.getBoundingClientRect();

        const tx = (midX - scrollerRect.left + scroller.scrollLeft) - p.contentX * visualScale;
        const ty = (midY - scrollerRect.top + scroller.scrollTop) - p.contentY * visualScale;

        canvasWrapperRef.current.style.transformOrigin = '0 0';
        canvasWrapperRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${visualScale})`;

        p.lastZoom = nextZoom;
        p.lastMidX = midX;
        p.lastMidY = midY;
        return;
      }

      const firstTouch = e.touches[0] as (Touch & { touchType?: string }) | undefined;
      const isStylus = firstTouch?.touchType === 'stylus';
      if (!isStylus && (pencilOnlyRef.current || toolRef.current === 'pan')) {
        return;
      }
      e.preventDefault();
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (pinchRef.current && e.touches.length < 2) {
        e.preventDefault();
        const p = pinchRef.current;
        pinchRef.current = null;

        if (canvasWrapperRef.current) {
          canvasWrapperRef.current.style.transform = '';
          canvasWrapperRef.current.style.transformOrigin = '';
        }

        const scrollerRect = scroller.getBoundingClientRect();
        const finalZoom = Number(p.lastZoom.toFixed(2));
        pendingScrollRef.current = {
          logFocalX: p.logFocalX,
          logFocalY: p.logFocalY,
          targetScreenX: p.lastMidX - scrollerRect.left,
          targetScreenY: p.lastMidY - scrollerRect.top,
        };
        if (Math.abs(finalZoom - zoomRef.current) > 0.01) {
          setZoom(finalZoom);
        } else {
          scroller.scrollLeft = Math.max(0, p.logFocalX * finalZoom - (p.lastMidX - scrollerRect.left));
          scroller.scrollTop = Math.max(0, p.logFocalY * finalZoom - (p.lastMidY - scrollerRect.top));
          pendingScrollRef.current = null;
        }
        return;
      }

      const firstTouch = e.touches[0] as (Touch & { touchType?: string }) | undefined;
      const isStylus = firstTouch?.touchType === 'stylus';
      if (!isStylus && (pencilOnlyRef.current || toolRef.current === 'pan')) {
        return;
      }
      e.preventDefault();
    };

    const preventContext = (e: Event) => {
      e.preventDefault();
    };

    canvas.addEventListener('pointerdown', onPointerDown, { passive: false });
    canvas.addEventListener('pointermove', onPointerMove, { passive: false });
    canvas.addEventListener('pointerup', finishStroke, { passive: false });
    canvas.addEventListener('pointercancel', finishStroke, { passive: false });
    canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
    canvas.addEventListener('touchend', handleTouchEnd, { passive: false });
    canvas.addEventListener('touchcancel', handleTouchEnd, { passive: false });
    canvas.addEventListener('contextmenu', preventContext);

    return () => {
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', finishStroke);
      canvas.removeEventListener('pointercancel', finishStroke);
      canvas.removeEventListener('touchstart', handleTouchStart);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
      canvas.removeEventListener('touchcancel', handleTouchEnd);
      canvas.removeEventListener('contextmenu', preventContext);
    };
  }, [clearActiveCanvas, commitStrokeToBase]);

  const handleZoomOut = () => {
    const next = [...ZOOM_STEPS].reverse().find((z) => z < zoom - 0.05);
    setZoom(next ?? ZOOM_STEPS[0]);
  };

  const handleZoomIn = () => {
    const next = ZOOM_STEPS.find((z) => z > zoom + 0.05);
    setZoom(next ?? ZOOM_STEPS[ZOOM_STEPS.length - 1]);
  };

  const handleUndo = () => {
    if (strokes.length === 0) return;
    const last = strokes[strokes.length - 1];
    setStrokes((prev) => prev.slice(0, -1));
    setRedoStack((prev) => [...prev, last]);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack((prev) => prev.slice(0, -1));
    setStrokes((prev) => [...prev, next]);
  };

  const handleClear = () => {
    setStrokes([]);
    setRedoStack([]);
    activeStrokeRef.current = null;
    activePointerIdRef.current = null;
    lastPtRef.current = null;
    lastMidRef.current = null;
    clearActiveCanvas();
  };

  const handleDownload = () => {
    const bgCanvas = bgCanvasRef.current;
    const inkCanvas = baseCanvasRef.current;
    if (!bgCanvas || !inkCanvas) return;
    const out = document.createElement('canvas');
    out.width = bgCanvas.width;
    out.height = bgCanvas.height;
    const ctx = out.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(bgCanvas, 0, 0);
    ctx.drawImage(inkCanvas, 0, 0);
    const link = document.createElement('a');
    link.download = `bai-viet-ngu-am-${Date.now()}.png`;
    link.href = out.toDataURL('image/png');
    link.click();
  };

  const cycleBgPattern = () => {
    const order: BgPattern[] = ['lined', 'tianzi', 'mizi', 'blank'];
    const next = order[(order.indexOf(bgPattern) + 1) % order.length];
    setBgPattern(next);
  };

  const bgLabel: Record<BgPattern, string> = {
    lined: '横线',
    tianzi: '田字格',
    mizi: '米字格',
    blank: '空白',
  };

  const canvasCssW = logicalSizeRef.current.w ? Math.floor(logicalSizeRef.current.w * zoom) : undefined;
  const canvasCssH = logicalSizeRef.current.h ? Math.floor(logicalSizeRef.current.h * zoom) : undefined;

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 flex flex-col bg-white select-none'
          : 'flex flex-col h-full bg-white border border-[#EAE6DF] rounded-2xl shadow-sm overflow-hidden select-none'
      }
    >
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] border-b border-[#EAE6DF]">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-[#1E293B] font-zh">手写白板</span>
          <button
            type="button"
            onClick={() => {
              userToggledPencilRef.current = true;
              setPencilOnly((v) => !v);
            }}
            className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              pencilOnly
                ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                : 'bg-white text-[#475569] border-[#CBD5E1] hover:bg-slate-50'
            }`}
            title="Chỉ nhận Apple Pencil để viết (chống chạm tay trên iPad); dùng ngón tay để cuộn/zoom"
          >
            {pencilOnly ? '仅Apple Pencil ✓' : '手写+触控'}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Zoom Controls */}
          <div className="flex items-center bg-white border border-[#EAE6DF] rounded-lg overflow-hidden">
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= ZOOM_STEPS[0]}
              className="min-h-[34px] px-2 text-[#475569] hover:bg-slate-50 disabled:opacity-35 cursor-pointer"
              title="Thu nhỏ"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="min-h-[34px] px-2 text-xs font-bold text-[#1E293B] hover:bg-slate-50 border-x border-[#EAE6DF] cursor-pointer"
              title="Đặt lại 100%"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= ZOOM_STEPS[ZOOM_STEPS.length - 1]}
              className="min-h-[34px] px-2 text-[#475569] hover:bg-slate-50 disabled:opacity-35 cursor-pointer"
              title="Phóng to để viết chữ lớn"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Fullscreen toggle */}
          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            className="min-h-[34px] min-w-[34px] px-2 flex items-center justify-center rounded-lg bg-white border border-[#EAE6DF] text-[#475569] hover:bg-slate-50 cursor-pointer"
            title={isFullscreen ? 'Thu gọn về chia đôi màn hình' : 'Phóng to bảng trắng toàn màn hình'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Split direction toggle */}
          {!isFullscreen && (
            <button
              type="button"
              onClick={() => setSplitMode((m) => (m === 'horizontal' ? 'vertical' : 'horizontal'))}
              className="hidden md:flex items-center gap-1 min-h-[34px] px-2.5 rounded-lg text-xs font-medium bg-white border border-[#EAE6DF] text-[#475569] hover:bg-slate-50 cursor-pointer"
              title="Đổi kiểu chia đôi màn hình (Trái-Phải / Trên-Dưới)"
            >
              {splitMode === 'horizontal' ? <Rows2 className="w-4 h-4" /> : <Columns2 className="w-4 h-4" />}
              <span>{splitMode === 'horizontal' ? '上下分屏' : '左右分屏'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setIsFullscreen(false);
              setWhiteboardOpen(false);
            }}
            className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg bg-[#FFE4E6] text-[#E11D48] hover:bg-[#FECDD3] cursor-pointer"
            title="Đóng bảng trắng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tools Toolbar */}
      <div className="flex flex-wrap items-center gap-1.5 px-3 py-2 bg-white border-b border-[#EAE6DF]">
        <button
          type="button"
          onClick={() => setTool('pen')}
          className={`min-h-[38px] min-w-[38px] px-2.5 rounded-xl flex items-center gap-1 text-xs font-semibold cursor-pointer ${
            tool === 'pen' ? 'bg-[#FF6B4A] text-white' : 'bg-[#FAF8F5] text-[#475569] hover:bg-slate-100'
          }`}
          title="Bút viết"
        >
          <Pen className="w-4 h-4" />
          <span className="hidden sm:inline">笔</span>
        </button>

        <button
          type="button"
          onClick={() => setTool('highlighter')}
          className={`min-h-[38px] min-w-[38px] px-2.5 rounded-xl flex items-center gap-1 text-xs font-semibold cursor-pointer ${
            tool === 'highlighter'
              ? 'bg-[#EAB308] text-white'
              : 'bg-[#FAF8F5] text-[#475569] hover:bg-slate-100'
          }`}
          title="Bút dạ quang"
        >
          <Highlighter className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => setTool('eraser')}
          className={`min-h-[38px] min-w-[38px] px-2.5 rounded-xl flex items-center gap-1 text-xs font-semibold cursor-pointer ${
            tool === 'eraser'
              ? 'bg-[#1E293B] text-white'
              : 'bg-[#FAF8F5] text-[#475569] hover:bg-slate-100'
          }`}
          title="Tẩy"
        >
          <Eraser className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => setTool('pan')}
          className={`min-h-[38px] min-w-[38px] px-2.5 rounded-xl flex items-center gap-1 text-xs font-semibold cursor-pointer ${
            tool === 'pan'
              ? 'bg-[#0284C7] text-white'
              : 'bg-[#FAF8F5] text-[#475569] hover:bg-slate-100'
          }`}
          title="Kéo di chuyển bảng khi phóng to"
        >
          <Hand className="w-4 h-4" />
        </button>

        <div className="h-5 w-px bg-[#EAE6DF] mx-0.5" />

        {/* Basic Colors */}
        <div className="flex items-center gap-1.5">
          {[
            { hex: '#1E293B', label: 'Đen' },
            { hex: '#2563EB', label: 'Xanh dương' },
            { hex: '#E11D48', label: 'Đỏ' },
            { hex: '#16A34A', label: 'Xanh lá' },
            { hex: '#EA580C', label: 'Cam' },
            { hex: '#7C3AED', label: 'Tím' },
            { hex: '#92400E', label: 'Nâu' },
            { hex: '#64748B', label: 'Xám' },
          ].map((c) => (
            <button
              key={c.hex}
              type="button"
              onClick={() => {
                setColor(c.hex);
                setTool('pen');
              }}
              className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 cursor-pointer transition-transform ${
                color === c.hex && tool === 'pen'
                  ? 'border-[#FF6B4A] scale-115 ring-2 ring-[#FF6B4A]/30'
                  : 'border-white shadow-xs'
              }`}
              style={{ backgroundColor: c.hex }}
              title={c.label}
              aria-label={`Màu ${c.label}`}
            />
          ))}
        </div>

        <div className="h-5 w-px bg-[#EAE6DF] mx-0.5" />

        {/* Stroke widths (5 sizes) */}
        <div className="flex items-center gap-1">
          {[1.5, 2.5, 4, 6, 9].map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setLineWidth(w)}
              className={`min-h-[34px] min-w-[30px] flex items-center justify-center rounded-lg border cursor-pointer ${
                lineWidth === w ? 'border-[#FF6B4A] bg-[#FFF1EE]' : 'border-[#EAE6DF] bg-white'
              }`}
              title={`Cỡ nét ${w}px`}
            >
              <span
                className="rounded-full bg-[#1E293B]"
                style={{ width: Math.round(w + 2.5), height: Math.round(w + 2.5) }}
              />
            </button>
          ))}
        </div>

        <div className="h-5 w-px bg-[#EAE6DF] mx-0.5" />

        {/* Pattern switcher */}
        <button
          type="button"
          onClick={cycleBgPattern}
          className="min-h-[38px] px-2.5 rounded-xl bg-[#EEF2FF] text-[#4F46E5] text-xs font-semibold flex items-center gap-1 hover:bg-[#E0E7FF] cursor-pointer"
          title="Đổi nền bảng (Kẻ dòng / Điền tự cách / Mễ tự cách / Trắng)"
        >
          <Grid3X3 className="w-4 h-4" />
          <span className="font-zh">{bgLabel[bgPattern]}</span>
        </button>

        <div className="flex-1" />

        {/* Undo / Redo / Clear / Save */}
        <button
          type="button"
          onClick={handleUndo}
          disabled={strokes.length === 0}
          className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl bg-[#FAF8F5] text-[#475569] disabled:opacity-40 cursor-pointer"
          title="Hoàn tác"
        >
          <Undo2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleRedo}
          disabled={redoStack.length === 0}
          className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl bg-[#FAF8F5] text-[#475569] disabled:opacity-40 cursor-pointer"
          title="Làm lại"
        >
          <Redo2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl bg-[#FFE4E6] text-[#E11D48] hover:bg-[#FECDD3] cursor-pointer"
          title="Xóa sạch bảng"
        >
          <Trash2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleDownload}
          className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl bg-[#DCFCE7] text-[#15803D] hover:bg-[#BBF7D0] cursor-pointer"
          title="Lưu ảnh bài viết"
        >
          <Download className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable + Zoomable 2-Layer Canvas Area */}
      <div
        ref={scrollContainerRef}
        className="relative flex-1 min-h-[260px] w-full overflow-auto bg-[#F1F5F9] select-none"
        style={{
          WebkitUserSelect: 'none',
          userSelect: 'none',
          WebkitTouchCallout: 'none',
        }}
      >
        <div
          ref={canvasWrapperRef}
          className="relative bg-white"
          style={{
            width: canvasCssW ? `${canvasCssW}px` : '100%',
            height: canvasCssH ? `${canvasCssH}px` : '100%',
          }}
        >
          <canvas
            ref={bgCanvasRef}
            className="absolute inset-0 block pointer-events-none"
          />
          <canvas
            ref={baseCanvasRef}
            className="absolute inset-0 block pointer-events-none"
          />
          <canvas
            ref={activeCanvasRef}
            style={{
              touchAction: pencilOnly || tool === 'pan' ? 'pan-x pan-y' : 'none',
              WebkitUserSelect: 'none',
              userSelect: 'none',
              WebkitTouchCallout: 'none',
              opacity: tool === 'highlighter' ? 0.4 : 1,
            }}
            className={`absolute inset-0 block ${
              tool === 'pan' ? 'cursor-grab active:cursor-grabbing' : 'cursor-crosshair'
            }`}
          />
        </div>
      </div>
    </div>
  );
};
