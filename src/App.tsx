import React, { useRef, useState } from 'react';
import { StudyProvider, useStudy } from './context/StudyContext';
import { HeaderBar, AppView, ActiveSpace } from './components/HeaderBar';
import { HubHomeView } from './components/HubHomeView';
import { DashboardView } from './components/DashboardView';
import { TheoryView } from './components/TheoryView';
import { PracticeView } from './components/PracticeView';
import { MockExamView } from './components/MockExamView';
import { Writing2DashboardView } from './components/writing2/Writing2DashboardView';
import { Writing2TheoryView } from './components/writing2/Writing2TheoryView';
import { Writing2PracticeView } from './components/writing2/Writing2PracticeView';
import { Writing2MockExamView } from './components/writing2/Writing2MockExamView';
import { CommerceDashboardView } from './components/commerce/CommerceDashboardView';
import { CommerceTheoryView } from './components/commerce/CommerceTheoryView';
import { CommercePracticeView } from './components/commerce/CommercePracticeView';
import { CommerceMockExamView } from './components/commerce/CommerceMockExamView';
import { Hsk6DashboardView } from './components/hsk6/Hsk6DashboardView';
import { Hsk6TheoryView } from './components/hsk6/Hsk6TheoryView';
import { Hsk6VocabView } from './components/hsk6/Hsk6VocabView';
import { Hsk6Part1PracticeView } from './components/hsk6/Hsk6Part1PracticeView';
import { Hsk6ScheduleDrawer } from './components/hsk6/Hsk6ScheduleDrawer';
import { HSK6_PART1_QUESTIONS } from './data/hsk6/part1Questions';
import { Whiteboard } from './components/Whiteboard';
import { TypingPad } from './components/TypingPad';

const MainShell: React.FC = () => {
  const [activeSpace, setActiveSpace] = useState<ActiveSpace>('hub');
  const [currentView, setCurrentView] = useState<AppView>('dashboard');
  const [openMistakes, setOpenMistakes] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const splitContainerRef = useRef<HTMLDivElement | null>(null);
  const {
    whiteboardOpen,
    setWhiteboardOpen,
    splitMode,
    splitRatio,
    setSplitRatio,
    splitSwapped,
  } = useStudy();

  const handleDividerPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const container = splitContainerRef.current;
    if (!container) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsResizing(true);
  };

  const handleDividerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isResizing || !splitContainerRef.current) return;
    const rect = splitContainerRef.current.getBoundingClientRect();
    const isHorizontal = splitMode === 'horizontal' && window.innerWidth >= 768;

    let rawPercent: number;
    if (isHorizontal) {
      if (rect.width <= 0) return;
      rawPercent = ((e.clientX - rect.left) / rect.width) * 100;
    } else {
      if (rect.height <= 0) return;
      rawPercent = ((e.clientY - rect.top) / rect.height) * 100;
    }

    const nextMain = splitSwapped ? 100 - rawPercent : rawPercent;
    const clamped = Math.max(25, Math.min(75, Math.round(nextMain)));
    setSplitRatio(clamped);
  };

  const handleDividerPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isResizing) return;
    setIsResizing(false);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore pointer release errors
    }
  };

  const handleEnterPhonetics = () => {
    setActiveSpace('phonetics');
    setCurrentView('dashboard');
    setOpenMistakes(false);
  };

  const handleEnterWriting2 = () => {
    setActiveSpace('writing2');
    setCurrentView('dashboard');
    setOpenMistakes(false);
  };

  const handleEnterCommerce = () => {
    setActiveSpace('commerce');
    setCurrentView('dashboard');
    setOpenMistakes(false);
  };

  const handleEnterHsk6 = () => {
    setActiveSpace('hsk6');
    setCurrentView('dashboard');
    setOpenMistakes(false);
  };

  const handleNavigate = (v: AppView) => {
    setOpenMistakes(false);
    setCurrentView(v);
  };

  const handleOpenMistakes = () => {
    setOpenMistakes(true);
    setCurrentView(activeSpace === 'hsk6' ? 'exam' : 'practice');
  };

  const renderView = () => {
    if (activeSpace === 'hub') {
      return (
        <HubHomeView
          onEnterPhonetics={handleEnterPhonetics}
          onEnterWriting2={handleEnterWriting2}
          onEnterCommerce={handleEnterCommerce}
          onEnterHsk6={handleEnterHsk6}
        />
      );
    }

    if (activeSpace === 'hsk6') {
      switch (currentView) {
        case 'dashboard':
          return (
            <Hsk6DashboardView
              onNavigate={handleNavigate}
              onOpenMistakes={handleOpenMistakes}
              totalPart1Questions={HSK6_PART1_QUESTIONS.length}
            />
          );
        case 'theory':
          return <Hsk6TheoryView />;
        case 'practice':
          return <Hsk6VocabView />;
        case 'exam':
          return (
            <Hsk6Part1PracticeView
              initialMistakesOnly={openMistakes}
              key={openMistakes ? 'hsk6-mistakes' : 'hsk6-normal'}
            />
          );
      }
    }

    if (activeSpace === 'commerce') {
      switch (currentView) {
        case 'dashboard':
          return <CommerceDashboardView onNavigate={handleNavigate} onOpenMistakes={handleOpenMistakes} />;
        case 'theory':
          return <CommerceTheoryView />;
        case 'practice':
          return (
            <CommercePracticeView
              initialMistakesOnly={openMistakes}
              key={openMistakes ? 'c3-mistakes' : 'c3-normal'}
            />
          );
        case 'exam':
          return <CommerceMockExamView />;
      }
    }

    if (activeSpace === 'writing2') {
      switch (currentView) {
        case 'dashboard':
          return <Writing2DashboardView onNavigate={handleNavigate} onOpenMistakes={handleOpenMistakes} />;
        case 'theory':
          return <Writing2TheoryView />;
        case 'practice':
          return (
            <Writing2PracticeView
              initialMistakesOnly={openMistakes}
              key={openMistakes ? 'w2-mistakes' : 'w2-normal'}
            />
          );
        case 'exam':
          return <Writing2MockExamView />;
      }
    }

    switch (currentView) {
      case 'dashboard':
        return <DashboardView onNavigate={handleNavigate} onOpenMistakes={handleOpenMistakes} />;
      case 'theory':
        return <TheoryView />;
      case 'practice':
        return <PracticeView initialMistakesOnly={openMistakes} key={openMistakes ? 'mistakes' : 'normal'} />;
      case 'exam':
        return <MockExamView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1E293B]">
      <HeaderBar
        activeSpace={activeSpace}
        onBackToHub={() => {
          setWhiteboardOpen(false);
          setActiveSpace('hub');
        }}
        currentView={currentView}
        setCurrentView={handleNavigate}
      />

      {/* Keep the same container -> <main> structure mounted whether split pane is open or closed so active tabs/views never reset */}
      <div
        ref={splitContainerRef}
        className={
          whiteboardOpen
            ? `max-w-7xl w-full mx-auto px-3 sm:px-5 py-3 pb-20 md:pb-4 flex gap-0.5 overflow-hidden ${
                isResizing ? 'select-none' : ''
              } ${
                splitMode === 'horizontal'
                  ? splitSwapped
                    ? 'flex-col-reverse md:flex-row-reverse'
                    : 'flex-col md:flex-row'
                  : splitSwapped
                    ? 'flex-col-reverse'
                    : 'flex-col'
              }`
            : 'flex-1 max-w-7xl w-full mx-auto px-3 sm:px-5 py-5 pb-24 md:pb-10 flex flex-col'
        }
        style={
          whiteboardOpen
            ? ({
                height: 'calc(100dvh - 60px)',
                '--split-main': `${splitRatio}%`,
              } as React.CSSProperties)
            : undefined
        }
      >
        <main
          className={
            whiteboardOpen
              ? `${
                  splitMode === 'horizontal'
                    ? 'w-full h-[var(--split-main)] md:h-full md:w-[var(--split-main)]'
                    : 'w-full h-[var(--split-main)]'
                } shrink-0 min-h-0 min-w-0 overflow-y-auto pr-1`
              : 'flex-1 w-full'
          }
        >
          {renderView()}
        </main>

        {whiteboardOpen && (
          <>
            <div
              role="separator"
              aria-orientation={splitMode === 'horizontal' ? 'vertical' : 'horizontal'}
              aria-label="Kéo để chỉnh độ rộng chia đôi màn hình (nhấn đúp để đặt lại 50/50)"
              title="Kéo để chỉnh độ rộng (nhấn đúp để đặt lại 50/50)"
              onPointerDown={handleDividerPointerDown}
              onPointerMove={handleDividerPointerMove}
              onPointerUp={handleDividerPointerUp}
              onPointerCancel={handleDividerPointerUp}
              onDoubleClick={() => setSplitRatio(50)}
              className={`touch-none select-none shrink-0 flex items-center justify-center group relative z-20 ${
                splitMode === 'horizontal'
                  ? 'h-4 w-full md:h-full md:w-3.5 cursor-row-resize md:cursor-col-resize'
                  : 'h-4 w-full cursor-row-resize'
              }`}
            >
              <div
                className={`rounded-full transition-colors ${
                  isResizing
                    ? 'bg-[#0D9488]'
                    : 'bg-[#CBD5E1] group-hover:bg-[#0D9488]'
                } ${
                  splitMode === 'horizontal'
                    ? 'w-12 h-1.5 md:w-1.5 md:h-14'
                    : 'w-12 h-1.5'
                }`}
              />
              {isResizing && (
                <div className="absolute px-2 py-0.5 rounded-full bg-[#1E293B] text-white text-[10px] font-bold whitespace-nowrap shadow-md pointer-events-none">
                  {splitRatio}% · {100 - splitRatio}%
                </div>
              )}
            </div>

            <aside
              className={`flex-1 min-h-0 min-w-0 w-full ${
                splitMode === 'horizontal' ? 'md:h-full' : ''
              }`}
            >
              {activeSpace === 'writing2' ? <TypingPad /> : <Whiteboard />}
            </aside>
          </>
        )}
      </div>

      {activeSpace === 'hsk6' && (
        <Hsk6ScheduleDrawer onNavigate={handleNavigate} />
      )}
    </div>
  );
};

export function App() {
  return (
    <StudyProvider>
      <MainShell />
    </StudyProvider>
  );
}

export default App;
