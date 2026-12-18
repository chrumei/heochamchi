import React from 'react';
import { Home, PenTool, BookOpen, Dumbbell, FileCheck2, ArrowLeft, Keyboard } from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { HeoLogo } from './HeoLogo';

export type AppView = 'dashboard' | 'theory' | 'practice' | 'exam';
export type ActiveSpace = 'hub' | 'phonetics' | 'writing2' | 'commerce' | 'hsk6';

interface HeaderBarProps {
  activeSpace: ActiveSpace;
  onBackToHub: () => void;
  currentView: AppView;
  setCurrentView: (v: AppView) => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  activeSpace,
  onBackToHub,
  currentView,
  setCurrentView,
}) => {
  const {
    showAllPinyin,
    setShowAllPinyin,
    showAllVi,
    setShowAllVi,
    whiteboardOpen,
    setWhiteboardOpen,
    progress,
    w2Progress,
    c3Progress,
    hsk6Progress,
  } = useStudy();

  const isW2 = activeSpace === 'writing2';
  const isC3 = activeSpace === 'commerce';
  const isHsk6 = activeSpace === 'hsk6';
  const activeMistakeCount = isHsk6
    ? hsk6Progress.mistakeIds.length
    : isC3
      ? c3Progress.mistakeIds.length
      : isW2
        ? w2Progress.mistakeIds.length
        : progress.mistakeIds.length;
  const activeAccentBg = isHsk6
    ? 'bg-[#D97706]'
    : isC3
      ? 'bg-[#7C3AED]'
      : isW2
        ? 'bg-[#0D9488]'
        : 'bg-[#2B4C7E]';

  const navItems: { id: AppView; zh: string; vi: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', zh: '本门概览', vi: 'Tổng quan', icon: <Home className="w-4 h-4" /> },
    {
      id: 'theory',
      zh: isHsk6 ? '攻略对比' : isC3 ? '纲要陷阱' : isW2 ? '句型导图' : '理论笔记',
      vi: 'Lý thuyết',
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      id: 'practice',
      zh: isHsk6 ? '主题词汇' : '专项练习',
      vi: 'Luyện tập',
      icon: <Dumbbell className="w-4 h-4" />,
    },
    {
      id: 'exam',
      zh: isHsk6 ? '一题实战' : isC3 ? '真题模拟' : isW2 ? '模拟·范文' : '十套模拟',
      vi: 'Đề thi',
      icon: <FileCheck2 className="w-4 h-4" />,
    },
  ];

  // Clean Topbar for the main Personal Learning Hub home
  if (activeSpace === 'hub') {
    return (
      <header className="sticky top-0 z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#EAE6DF]">
        <div className="max-w-7xl mx-auto px-3 sm:px-5 h-15 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <HeoLogo size={38} className="shrink-0 shadow-xs rounded-xl" />
            <div className="leading-tight">
              <div className="text-sm font-extrabold text-[#1E293B]">
                Heo Chăm Chỉ
              </div>
              <div className="text-[11px] text-[#64748B] font-zh">
                勤劳小猪 · Góc tự học của Mỹ
              </div>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <>
      <header className="sticky top-0 z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#EAE6DF]">
        <div className="max-w-7xl mx-auto px-3 sm:px-5 h-15 flex items-center justify-between gap-2">
          {/* Left: Back to Hub + Subject Brand + Desktop Nav */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToHub}
              className="min-h-[38px] px-2.5 rounded-xl bg-white border border-[#EAE6DF] text-[#475569] hover:bg-slate-50 text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
              title="Quay lại Trang chủ Web Tự Học"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Trang chủ</span>
            </button>

            <button
              type="button"
              onClick={() => setCurrentView('dashboard')}
              className="flex items-center gap-2 text-left cursor-pointer group shrink-0"
            >
              <div
                className={`w-8 h-8 rounded-xl bg-gradient-to-br ${
                  isHsk6
                    ? 'from-[#D97706] to-[#EA580C]'
                    : isC3
                      ? 'from-[#7C3AED] to-[#4F46E5]'
                      : isW2
                        ? 'from-[#0F766E] to-[#0284C7]'
                        : 'from-[#2B4C7E] to-[#4A6FA5]'
                } flex items-center justify-center text-white font-bold text-sm shadow-xs`}
              >
                {isHsk6 ? '听' : isC3 ? '商' : isW2 ? '写' : '汉'}
              </div>
              <div className="hidden lg:block leading-tight">
                <div className="text-sm font-bold text-[#1E293B] font-zh">
                  {isHsk6 ? 'HSK 6 听力' : isC3 ? '商务交际' : isW2 ? '商务写作 2' : '现代汉语复习'}
                </div>
                <div className="text-[11px] text-[#64748B]">
                  {isHsk6
                    ? '3天冲刺 · 第一部分'
                    : isC3
                      ? '第1–3章 · 50题单选'
                      : isW2
                        ? '第1–10课 · 机考冲刺'
                        : '语音 · 文字 · 词汇'}
                </div>
              </div>
            </button>

            {/* Desktop & iPad Nav */}
            <nav className="hidden md:flex items-center gap-1 ml-1 bg-white p-1 rounded-xl border border-[#E2E8F0]">
              {navItems.map((item) => {
                const active = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentView(item.id)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? `${activeAccentBg} text-white shadow-2xs`
                        : 'text-[#475569] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {item.icon}
                    <span className="font-zh">{item.zh}</span>
                    {item.id === (isHsk6 ? 'exam' : 'practice') && activeMistakeCount > 0 && (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                          active ? 'bg-white/25 text-white' : 'bg-[#FFE4E6] text-[#E11D48]'
                        }`}
                      >
                        {activeMistakeCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right: Independent Pinyin & Meaning Toggles + Split-Screen Whiteboard */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowAllPinyin((v) => !v)}
              className={`min-h-[38px] px-2.5 sm:px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                showAllPinyin
                  ? 'bg-[#2B4C7E] text-white border-[#2B4C7E] shadow-xs'
                  : 'bg-[#F1F5F9] text-[#2B4C7E] border-[#CBD5E1] hover:bg-[#E2E8F0]'
              }`}
              title="Bật/Tắt Pinyin toàn trang"
            >
              <span className="font-zh">拼</span>
              <span className="hidden sm:inline font-pinyin">Pinyin</span>
            </button>

            <button
              type="button"
              onClick={() => setShowAllVi((v) => !v)}
              className={`min-h-[38px] px-2.5 sm:px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                showAllVi
                  ? 'bg-[#B45309] text-white border-[#B45309] shadow-xs'
                  : 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A] hover:bg-[#FEF3C7]'
              }`}
              title="Bật/Tắt Nghĩa tiếng Việt toàn trang"
            >
              <span className="font-zh">译</span>
              <span className="hidden sm:inline">Nghĩa</span>
            </button>

            <button
              type="button"
              onClick={() => setWhiteboardOpen((v) => !v)}
              className={`min-h-[40px] px-2.5 sm:px-3.5 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                whiteboardOpen
                  ? 'bg-[#1E293B] text-white border-[#1E293B] shadow-sm'
                  : 'bg-white text-[#1E293B] border-[#CBD5E1] hover:bg-slate-50 shadow-2xs'
              }`}
              title={isW2 ? 'Mở Bảng gõ luyện thi máy chia đôi màn hình' : 'Mở Bảng trắng chia đôi màn hình (Luyện viết iPad)'}
            >
              {isW2 ? (
                <>
                  <Keyboard className="w-4 h-4 text-[#0D9488]" />
                  <span>Bảng gõ</span>
                </>
              ) : (
                <>
                  <PenTool className="w-4 h-4 text-[#FF6B4A]" />
                  <span className="font-zh">白板</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation (Touch-friendly 1-thumb operation) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#EAE6DF] px-2 py-1.5 flex items-center justify-around">
        {navItems.map((item) => {
          const active = currentView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrentView(item.id)}
              className={`min-h-[44px] flex-1 mx-0.5 rounded-xl flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                active
                  ? isHsk6
                    ? 'bg-[#FEF3C7] text-[#B45309]'
                    : isC3
                      ? 'bg-[#FAF5FF] text-[#6D28D9]'
                      : isW2
                        ? 'bg-[#F0FDFA] text-[#0F766E]'
                        : 'bg-[#EFF6FF] text-[#2B4C7E]'
                  : 'text-[#64748B]'
              }`}
            >
              {item.icon}
              <span className="font-zh">{item.zh}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
