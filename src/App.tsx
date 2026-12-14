import React, { useState } from 'react';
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
import { Whiteboard } from './components/Whiteboard';
import { TypingPad } from './components/TypingPad';

const MainShell: React.FC = () => {
  const [activeSpace, setActiveSpace] = useState<ActiveSpace>('hub');
  const [currentView, setCurrentView] = useState<AppView>('dashboard');
  const [openMistakes, setOpenMistakes] = useState(false);
  const { whiteboardOpen, setWhiteboardOpen, splitMode } = useStudy();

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

  const handleNavigate = (v: AppView) => {
    setOpenMistakes(false);
    setCurrentView(v);
  };

  const handleOpenMistakes = () => {
    setOpenMistakes(true);
    setCurrentView('practice');
  };

  const renderView = () => {
    if (activeSpace === 'hub') {
      return (
        <HubHomeView
          onEnterPhonetics={handleEnterPhonetics}
          onEnterWriting2={handleEnterWriting2}
          onEnterCommerce={handleEnterCommerce}
        />
      );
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

      {whiteboardOpen ? (
        /* Split-Screen Mode: Left/Right on iPad landscape & Laptop, Top/Bottom on Mobile or Portrait toggle */
        <div
          className={`max-w-7xl w-full mx-auto px-3 sm:px-5 py-3 pb-20 md:pb-4 flex gap-3 overflow-hidden ${
            splitMode === 'horizontal' ? 'flex-col md:flex-row' : 'flex-col'
          }`}
          style={{ height: 'calc(100dvh - 60px)' }}
        >
          <main
            className={`${
              splitMode === 'horizontal' ? 'h-1/2 md:h-full md:w-1/2' : 'h-1/2 w-full'
            } min-h-0 overflow-y-auto pr-1`}
          >
            {renderView()}
          </main>

          <aside
            className={`${
              splitMode === 'horizontal' ? 'h-1/2 md:h-full md:w-1/2' : 'h-1/2 w-full'
            } min-h-0`}
          >
            {activeSpace === 'writing2' ? <TypingPad /> : <Whiteboard />}
          </aside>
        </div>
      ) : (
        <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-5 py-5 pb-24 md:pb-10">
          {renderView()}
        </main>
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
