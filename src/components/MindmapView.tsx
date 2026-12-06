import React, { useState, useRef, useLayoutEffect, useCallback, useMemo } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Plus, Minus, Sparkles, X } from 'lucide-react';
import { MindmapNode } from '../types/study';
import { ChineseText } from './ChineseText';

const BRANCH_COLORS = [
  { stroke: '#2B4C7E', bg: '#EFF6FF', border: '#BFDBFE', text: '#1E3A5F' },
  { stroke: '#0D9488', bg: '#F0FDFA', border: '#99F6E4', text: '#0F766E' },
  { stroke: '#6366F1', bg: '#EEF2FF', border: '#C7D2FE', text: '#3730A3' },
  { stroke: '#D97706', bg: '#FFFBEB', border: '#FDE68A', text: '#92400E' },
  { stroke: '#7C3AED', bg: '#FAF5FF', border: '#E9D5FF', text: '#6B21A8' },
];

interface Edge {
  fromId: string;
  toId: string;
  color: string;
  direction: 'left' | 'right';
}

interface MindmapViewProps {
  root: MindmapNode;
  accentColor: string;
  badgeBg: string;
}

export const MindmapView: React.FC<MindmapViewProps> = ({ root, accentColor }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const [zoom, setZoom] = useState<number>(1);
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});
  const [selectedNode, setSelectedNode] = useState<MindmapNode | null>(null);
  const [paths, setPaths] = useState<{ d: string; color: string; key: string }[]>([]);

  const { leftBranches, rightBranches, mid } = useMemo(() => {
    const children = root.children || [];
    const m = Math.ceil(children.length / 2);
    return {
      leftBranches: children.slice(0, m),
      rightBranches: children.slice(m),
      mid: m,
    };
  }, [root.children]);

  const toggleCollapse = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCollapsedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const collectEdges = useCallback(
    (
      node: MindmapNode,
      branchColor: string,
      direction: 'left' | 'right',
      edges: Edge[]
    ) => {
      if (collapsedIds[node.id] || !node.children) return;
      node.children.forEach((child) => {
        edges.push({ fromId: node.id, toId: child.id, color: branchColor, direction });
        collectEdges(child, branchColor, direction, edges);
      });
    },
    [collapsedIds]
  );

  const computePaths = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const cRect = container.getBoundingClientRect();
    const edges: Edge[] = [];

    if (!collapsedIds[root.id]) {
      leftBranches.forEach((b, idx) => {
        const col = BRANCH_COLORS[idx % BRANCH_COLORS.length].stroke;
        edges.push({ fromId: root.id, toId: b.id, color: col, direction: 'left' });
        collectEdges(b, col, 'left', edges);
      });
      rightBranches.forEach((b, idx) => {
        const col = BRANCH_COLORS[(mid + idx) % BRANCH_COLORS.length].stroke;
        edges.push({ fromId: root.id, toId: b.id, color: col, direction: 'right' });
        collectEdges(b, col, 'right', edges);
      });
    }

    const newPaths: { d: string; color: string; key: string }[] = [];
    for (const edge of edges) {
      const fromEl = nodeRefs.current[edge.fromId];
      const toEl = nodeRefs.current[edge.toId];
      if (!fromEl || !toEl) continue;

      const fRect = fromEl.getBoundingClientRect();
      const tRect = toEl.getBoundingClientRect();

      const y1 = (fRect.top + fRect.height / 2 - cRect.top) / zoom;
      const y2 = (tRect.top + tRect.height / 2 - cRect.top) / zoom;

      let x1: number;
      let x2: number;
      let d: string;

      if (edge.direction === 'right') {
        x1 = (fRect.right - cRect.left) / zoom;
        x2 = (tRect.left - cRect.left) / zoom;
        const dx = Math.max(20, (x2 - x1) * 0.55);
        d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
      } else {
        x1 = (fRect.left - cRect.left) / zoom;
        x2 = (tRect.right - cRect.left) / zoom;
        const dx = Math.max(20, (x1 - x2) * 0.55);
        d = `M ${x1} ${y1} C ${x1 - dx} ${y1}, ${x2 + dx} ${y2}, ${x2} ${y2}`;
      }

      newPaths.push({ d, color: edge.color, key: `${edge.fromId}->${edge.toId}` });
    }
    setPaths((prev) => {
      if (
        prev.length === newPaths.length &&
        prev.every((p, i) => p.key === newPaths[i].key && p.d === newPaths[i].d && p.color === newPaths[i].color)
      ) {
        return prev;
      }
      return newPaths;
    });
  }, [collectEdges, root.id, collapsedIds, leftBranches, rightBranches, mid, zoom]);

  useLayoutEffect(() => {
    computePaths();
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver(() => {
      requestAnimationFrame(computePaths);
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [computePaths, collapsedIds, selectedNode, root.id]);

  const setNodeRef = (id: string) => (el: HTMLDivElement | null) => {
    nodeRefs.current[id] = el;
  };

  const renderBranchNode = (
    node: MindmapNode,
    depth: number,
    branchIdx: number,
    direction: 'left' | 'right'
  ) => {
    const palette = BRANCH_COLORS[branchIdx % BRANCH_COLORS.length];
    const isCollapsed = Boolean(collapsedIds[node.id]);
    const hasChildren = Boolean(node.children && node.children.length > 0);
    const isSelected = selectedNode?.id === node.id;

    const bubble = (
      <div
        ref={setNodeRef(node.id)}
        onClick={() => setSelectedNode(node)}
        className={`relative rounded-2xl border-2 px-3.5 py-2 cursor-pointer transition-all select-none shrink-0 ${
          depth === 1
            ? 'max-w-[230px] shadow-xs'
            : 'max-w-[240px] bg-white shadow-2xs'
        } ${isSelected ? 'ring-2 ring-offset-2 ring-[#2B4C7E]' : ''}`}
        style={
          depth === 1
            ? { backgroundColor: palette.bg, borderColor: palette.stroke }
            : { borderColor: palette.border }
        }
      >
        <ChineseText
          text={node.label}
          zhClassName="text-xs sm:text-sm font-bold leading-snug text-[#1E293B]"
          compact
        />

        {(node.detail || (node.examples && node.examples.length > 0)) && (
          <div className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold opacity-75">
            <Sparkles className="w-3 h-3" style={{ color: palette.stroke }} />
            <span>详解</span>
          </div>
        )}

        {hasChildren && (
          <button
            type="button"
            onClick={(e) => toggleCollapse(node.id, e)}
            className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border-2 flex items-center justify-center shadow-xs cursor-pointer z-10 hover:scale-110 transition-transform ${
              direction === 'right' ? '-right-2.5' : '-left-2.5'
            }`}
            style={{ borderColor: palette.stroke, color: palette.stroke }}
            title={isCollapsed ? 'Mở rộng' : 'Thu gọn'}
          >
            {isCollapsed ? <Plus className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
          </button>
        )}
      </div>
    );

    const childrenCol = hasChildren && !isCollapsed && (
      <div className="flex flex-col justify-center gap-3.5">
        {node.children!.map((child) =>
          renderBranchNode(child, depth + 1, branchIdx, direction)
        )}
      </div>
    );

    return (
      <div
        key={node.id}
        className={`flex items-center gap-6 sm:gap-8 ${
          direction === 'left' ? 'flex-row-reverse' : 'flex-row'
        }`}
      >
        {bubble}
        {childrenCol}
      </div>
    );
  };

  return (
    <div className="relative space-y-3">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0]">
        <div className="text-xs text-[#64748B] font-zh">
          中心辐射思维导图 · Bấm vào bất kỳ nút nào để mở bảng chi tiết bên cạnh (kéo ngang nếu màn hình nhỏ)
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.6, Number((z - 0.1).toFixed(2))))}
            className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] hover:bg-slate-100 cursor-pointer"
            title="Thu nhỏ"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-bold text-[#475569] min-w-[44px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.3, Number((z + 0.1).toFixed(2))))}
            className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] hover:bg-slate-100 cursor-pointer"
            title="Phóng to"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] hover:bg-slate-100 cursor-pointer"
            title="100%"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Full-Width Center-Out Mindmap Canvas */}
      <div className="w-full overflow-x-auto rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-5 sm:p-8">
        <div
          ref={containerRef}
          className="relative inline-flex items-center justify-center min-w-max mx-auto origin-top-left transition-transform gap-8 sm:gap-12"
          style={{ transform: `scale(${zoom})` }}
        >
          {/* SVG Bezier Layer */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
            aria-hidden="true"
          >
            {paths.map((p) => (
              <path
                key={p.key}
                d={p.d}
                fill="none"
                stroke={p.color}
                strokeWidth={2.2}
                strokeLinecap="round"
                opacity={0.75}
              />
            ))}
          </svg>

          {/* Left Branches */}
          {!collapsedIds[root.id] && leftBranches.length > 0 && (
            <div className="relative z-10 flex flex-col justify-center gap-5">
              {leftBranches.map((b, idx) => renderBranchNode(b, 1, idx, 'left'))}
            </div>
          )}

          {/* Center Root Node */}
          <div
            ref={setNodeRef(root.id)}
            onClick={() => setSelectedNode(root)}
            className="relative z-10 rounded-3xl px-5 py-3.5 text-white shadow-md cursor-pointer select-none shrink-0 text-center max-w-[210px] border-2 border-white/30"
            style={{ backgroundColor: accentColor }}
          >
            <div className="font-zh font-extrabold text-base sm:text-lg leading-snug">
              {root.label.zh}
            </div>
            <div className="text-[11px] text-white/85 mt-0.5">点击看总览</div>
          </div>

          {/* Right Branches */}
          {!collapsedIds[root.id] && rightBranches.length > 0 && (
            <div className="relative z-10 flex flex-col justify-center gap-5">
              {rightBranches.map((b, idx) => renderBranchNode(b, 1, mid + idx, 'right'))}
            </div>
          )}
        </div>
      </div>

      {/* Floating Side Inspector Drawer when a node is clicked */}
      {selectedNode && (
        <div className="lg:fixed lg:right-6 lg:bottom-6 lg:w-[360px] z-40 rounded-2xl bg-white border-2 border-[#2B4C7E]/30 p-4 space-y-3 shadow-xl">
          <div className="flex items-start justify-between gap-2 pb-2 border-b border-[#F1F5F9]">
            <div className="flex-1 min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#2B4C7E] mb-0.5">
                节点详解 · Chi tiết nhánh đang chọn
              </div>
              <ChineseText
                text={selectedNode.label}
                zhClassName="text-base font-extrabold text-[#1E293B]"
                compact
              />
            </div>
            <button
              type="button"
              onClick={() => setSelectedNode(null)}
              className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg bg-[#F1F5F9] text-[#475569] hover:bg-slate-200 cursor-pointer"
              title="Đóng chi tiết"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {selectedNode.detail && (
            <div className="bg-[#F8FAFC] rounded-xl p-3 border border-[#E2E8F0]">
              <ChineseText
                text={selectedNode.detail}
                zhClassName="text-sm text-[#1E293B] leading-relaxed"
                compact
              />
            </div>
          )}

          {selectedNode.examples && selectedNode.examples.length > 0 && (
            <div className="bg-[#FFFBEB] rounded-xl p-3 border border-[#FDE68A] space-y-1.5">
              <div className="text-xs font-bold text-[#B45309] font-zh">例句 / 例词：</div>
              {selectedNode.examples.map((ex, idx) => (
                <ChineseText key={idx} text={ex} zhClassName="text-sm text-[#1E293B]" compact />
              ))}
            </div>
          )}

          {selectedNode.children && selectedNode.children.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-xs font-bold text-[#64748B] font-zh">包含分支 (Nhánh con):</div>
              <div className="flex flex-wrap gap-1.5">
                {selectedNode.children.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setSelectedNode(ch)}
                    className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-semibold text-[#1E3A5F] hover:bg-[#DBEAFE] cursor-pointer font-zh"
                  >
                    {ch.label.zh}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
