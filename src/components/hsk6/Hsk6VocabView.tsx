import React, { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import {
  Search,
  Volume2,
  Eye,
  EyeOff,
  CheckCircle2,
  Star,
  RotateCw,
  List,
  Layers,
  Zap,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Headphones,
  Play,
  Pause,
  Radio,
} from 'lucide-react';
import { HSK6_VOCAB_LIST, Hsk6VocabCategory, Hsk6VocabItem } from '../../data/hsk6/vocabData';
import { useStudy } from '../../context/StudyContext';
import { ChineseText } from '../ChineseText';
import { speakChinese, stopSpeaking } from '../../utils/speech';

type VocabMode = 'list' | 'flashcard' | 'quiz' | 'audio_quiz';
type RadioPhase = 'idle' | 'speaking' | 'thinking' | 'revealed';
type DayFilter = 'all' | 1 | 2 | 3;
type StatusFilter = 'all' | 'flagged' | 'unmastered' | 'mastered';

const CATEGORY_OPTIONS: { id: 'all' | Hsk6VocabCategory; label: string; day?: 1 | 2 | 3 }[] = [
  { id: 'all', label: 'Tất cả chủ đề' },
  { id: 'GiaoThoa2Cuon', label: 'Giao thoa 2 cuốn (120)', day: 1 },
  { id: 'YTe_SucKhoe', label: '1. Y tế – Sức khỏe (39)', day: 2 },
  { id: 'KhoaHoc_TuNhien', label: '2. Khoa học – Tự nhiên (40)', day: 2 },
  { id: 'KinhTe_QuanTri', label: '3. Kinh tế – Quản trị (35)', day: 2 },
  { id: 'VanHoa_AmThuc', label: '4. Văn hóa – Ẩm thực (38)', day: 2 },
  { id: 'XaHoi_GiaoDuc', label: '5. Xã hội – Giáo dục (38)', day: 2 },
  { id: 'TamLy_TrietLy', label: '6. Tâm lý – Triết lý (36)', day: 2 },
  { id: 'DoiSong_ThoiSu', label: '7. Đời sống – Thời sự (34)', day: 2 },
  { id: 'TuMoi_Dang4', label: 'Từ mới · Điển cố Dạng 4 (45)', day: 3 },
  { id: 'ThanhNgu_4Chu', label: 'Thành ngữ 4 chữ (75)', day: 3 },
];

export const Hsk6VocabView: React.FC = () => {
  const { showAllVi, showAllPinyin, hsk6Vocab, toggleHsk6VocabMastered, toggleHsk6VocabFlagged } =
    useStudy();

  const [mode, setMode] = useState<VocabMode>('list');
  const [dayFilter, setDayFilter] = useState<DayFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | Hsk6VocabCategory>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [search, setSearch] = useState<string>('');
  const [hideMeaning, setHideMeaning] = useState<boolean>(false);
  const [peekIds, setPeekIds] = useState<Record<string, boolean>>({});

  // Flashcard state
  const [cardIdx, setCardIdx] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);

  // Speed Quiz & Blind Audio Quiz state
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [quizPicked, setQuizPicked] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState<{ correct: number; total: number }>({
    correct: 0,
    total: 0,
  });
  const [audioHintShown, setAudioHintShown] = useState<boolean>(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0);

  // Radio Auto-play state (for Flashcard mode)
  const [radioPlaying, setRadioPlaying] = useState<boolean>(false);
  const [radioPhase, setRadioPhase] = useState<RadioPhase>('idle');
  const radioTimerRef = useRef<number | null>(null);

  const clearRadioTimer = useCallback(() => {
    if (radioTimerRef.current !== null) {
      window.clearTimeout(radioTimerRef.current);
      radioTimerRef.current = null;
    }
  }, []);

  const stopRadio = useCallback(() => {
    clearRadioTimer();
    stopSpeaking();
    setRadioPlaying(false);
    setRadioPhase('idle');
  }, [clearRadioTimer]);

  const filteredVocab = useMemo(() => {
    const q = search.trim().toLowerCase();
    return HSK6_VOCAB_LIST.filter((item) => {
      if (dayFilter !== 'all' && item.day !== dayFilter) return false;
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      const isMastered = hsk6Vocab.masteredIds.includes(item.id);
      const isFlagged = hsk6Vocab.flaggedIds.includes(item.id);
      if (statusFilter === 'mastered' && !isMastered) return false;
      if (statusFilter === 'flagged' && !isFlagged) return false;
      if (statusFilter === 'unmastered' && isMastered) return false;
      if (q) {
        const hay = `${item.zh} ${item.pinyin} ${item.vi} ${item.context}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [dayFilter, categoryFilter, statusFilter, search, hsk6Vocab]);

  useEffect(() => {
    setCardIdx(0);
    setFlipped(false);
    setQuizIdx(0);
    setQuizPicked(null);
    setAudioHintShown(false);
    stopRadio();
  }, [dayFilter, categoryFilter, statusFilter, search, mode, stopRadio]);

  // Cleanup speech & timer on unmount
  useEffect(() => {
    return () => {
      clearRadioTimer();
      stopSpeaking();
    };
  }, [clearRadioTimer]);

  const currentCard: Hsk6VocabItem | undefined = filteredVocab[cardIdx];

  // Auto-play Radio loop for Flashcard mode: speak -> wait 2s -> flip reveal -> wait 2.5s -> next
  useEffect(() => {
    if (mode !== 'flashcard' || !radioPlaying || !currentCard) {
      return;
    }

    let cancelled = false;
    clearRadioTimer();
    setFlipped(false);
    setRadioPhase('speaking');

    const scheduleRevealAndNext = () => {
      if (cancelled) return;
      setRadioPhase('thinking');
      radioTimerRef.current = window.setTimeout(() => {
        if (cancelled) return;
        setFlipped(true);
        setRadioPhase('revealed');
        radioTimerRef.current = window.setTimeout(() => {
          if (cancelled) return;
          setCardIdx((i) => (i + 1) % filteredVocab.length);
        }, 2500);
      }, 2000);
    };

    const started = speakChinese(currentCard.zh, {
      rate: speechRate,
      onEnd: scheduleRevealAndNext,
      onError: scheduleRevealAndNext,
    });

    if (!started) {
      scheduleRevealAndNext();
    }

    return () => {
      cancelled = true;
      clearRadioTimer();
    };
  }, [mode, radioPlaying, cardIdx, currentCard, speechRate, filteredVocab.length, clearRadioTimer]);

  // Build deterministic 4 options for speed quiz & audio quiz from full HSK6_VOCAB_LIST
  const currentQuizItem: Hsk6VocabItem | undefined = filteredVocab[quizIdx];

  // Auto-speak when entering a new question in Blind Audio Quiz mode
  useEffect(() => {
    if (mode !== 'audio_quiz' || !currentQuizItem) return;
    setAudioHintShown(false);
    const t = window.setTimeout(() => {
      speakChinese(currentQuizItem.zh, { rate: speechRate });
    }, 180);
    return () => {
      window.clearTimeout(t);
    };
  }, [mode, quizIdx, currentQuizItem, speechRate]);
  const quizOptions = useMemo(() => {
    if (!currentQuizItem) return [];
    const pool = HSK6_VOCAB_LIST.filter((x) => x.id !== currentQuizItem.id);
    const sameCat = pool.filter((x) => x.category === currentQuizItem.category);
    const sourcePool = sameCat.length >= 3 ? sameCat : pool;
    const seed = quizIdx * 17 + currentQuizItem.zh.charCodeAt(0);
    const distractors: Hsk6VocabItem[] = [];
    for (let i = 0; i < sourcePool.length && distractors.length < 3; i++) {
      const candidate = sourcePool[(seed + i * 7) % sourcePool.length];
      if (!distractors.some((d) => d.id === candidate.id) && candidate.vi !== currentQuizItem.vi) {
        distractors.push(candidate);
      }
    }
    const combined = [currentQuizItem, ...distractors];
    // Deterministic shuffle
    const rot = (seed % combined.length);
    return [...combined.slice(rot), ...combined.slice(0, rot)];
  }, [currentQuizItem, quizIdx]);

  const handleTogglePeek = (id: string) => {
    setPeekIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePickQuiz = (opt: Hsk6VocabItem) => {
    if (!currentQuizItem || quizPicked) return;
    setQuizPicked(opt.id);
    const isCorrect = opt.id === currentQuizItem.id;
    setQuizScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    }));
    if (!isCorrect && !hsk6Vocab.flaggedIds.includes(currentQuizItem.id)) {
      toggleHsk6VocabFlagged(currentQuizItem.id);
    }
  };

  const effectiveHideMeaning = hideMeaning && !showAllVi;

  return (
    <div className="space-y-4 pb-10">
      {/* Mode Switcher + Progress Summary */}
      <div className="bg-white rounded-3xl border border-[#EAE6DF] p-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setMode('list')}
              className={`min-h-[40px] px-3.5 rounded-2xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
                mode === 'list'
                  ? 'bg-[#0D9488] text-white border-[#0D9488] shadow-xs'
                  : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0]'
              }`}
            >
              <List className="w-4 h-4" />
              <span>Bảng tra &amp; Che nghĩa</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('flashcard')}
              className={`min-h-[40px] px-3.5 rounded-2xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
                mode === 'flashcard'
                  ? 'bg-[#D97706] text-white border-[#D97706] shadow-xs'
                  : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0]'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Flashcard lật thẻ</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('quiz')}
              className={`min-h-[40px] px-3.5 rounded-2xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
                mode === 'quiz'
                  ? 'bg-[#7C3AED] text-white border-[#7C3AED] shadow-xs'
                  : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0]'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Dò nghĩa nhanh</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('audio_quiz')}
              className={`min-h-[40px] px-3.5 rounded-2xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
                mode === 'audio_quiz'
                  ? 'bg-[#E11D48] text-white border-[#E11D48] shadow-xs'
                  : 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3]'
              }`}
            >
              <Headphones className="w-4 h-4" />
              <span>Nghe mù chọn nghĩa</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
              ✓ Thuộc: {hsk6Vocab.masteredIds.length}/{HSK6_VOCAB_LIST.length}
            </span>
            <span className="px-2.5 py-1 rounded-xl bg-amber-50 text-amber-800 border border-amber-200">
              ★ Cần ôn: {hsk6Vocab.flaggedIds.length}
            </span>
          </div>
        </div>

        {/* Day + Search + Status Filters */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm chữ Hán, pinyin hoặc nghĩa Việt..."
              className="w-full min-h-[40px] pl-9 pr-3 rounded-xl border border-[#E2E8F0] bg-[#FAF8F5] text-sm focus:outline-none focus:border-[#0D9488]"
            />
          </div>

          <div className="md:col-span-4 flex flex-wrap gap-1.5">
            {(['all', 1, 2, 3] as const).map((d) => (
              <button
                key={String(d)}
                type="button"
                onClick={() => {
                  setDayFilter(d);
                  setCategoryFilter('all');
                }}
                className={`min-h-[40px] px-2.5 rounded-xl text-xs font-bold border cursor-pointer flex-1 whitespace-nowrap ${
                  dayFilter === d
                    ? 'bg-[#1E293B] text-white border-[#1E293B]'
                    : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                }`}
              >
                {d === 'all' ? 'Cả 3 ngày' : `Ngày ${d}`}
              </button>
            ))}
          </div>

          <div className="md:col-span-3 flex gap-1.5">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              className="w-full min-h-[40px] px-2.5 rounded-xl border border-[#E2E8F0] bg-[#FAF8F5] text-xs font-bold text-[#334155]"
              aria-label="Lọc trạng thái học"
            >
              <option value="all">Tất cả ({HSK6_VOCAB_LIST.length})</option>
              <option value="unmastered">Chưa thuộc</option>
              <option value="flagged">★ Cần ôn lại ({hsk6Vocab.flaggedIds.length})</option>
              <option value="mastered">✓ Đã thuộc ({hsk6Vocab.masteredIds.length})</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5">
          {CATEGORY_OPTIONS.filter((c) => dayFilter === 'all' || !c.day || c.day === dayFilter).map(
            (cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`min-h-[32px] px-2.5 py-1 rounded-xl text-[11px] font-bold border cursor-pointer ${
                  categoryFilter === cat.id
                    ? 'bg-[#D97706] text-white border-[#D97706]'
                    : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:bg-amber-50'
                }`}
              >
                {cat.label}
              </button>
            )
          )}
        </div>
      </div>

      {/* Empty state */}
      {filteredVocab.length === 0 && (
        <div className="rounded-3xl bg-white border border-[#EAE6DF] p-8 text-center space-y-2">
          <div className="text-base font-bold text-[#1E293B]">Không có từ nào khớp bộ lọc hiện tại</div>
          <button
            type="button"
            onClick={() => {
              setDayFilter('all');
              setCategoryFilter('all');
              setStatusFilter('all');
              setSearch('');
            }}
            className="min-h-[40px] px-4 rounded-xl bg-[#0D9488] text-white text-xs font-bold cursor-pointer"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      )}

      {/* MODE 1: LIST VIEW */}
      {mode === 'list' && filteredVocab.length > 0 && (
        <div className="rounded-3xl bg-white border border-[#EAE6DF] p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#64748B]">
              Hiển thị {filteredVocab.length} từ · Bấm vào chữ Hán để xem Pinyin từng chữ
            </span>
            <button
              type="button"
              onClick={() => {
                setHideMeaning((v) => !v);
                setPeekIds({});
              }}
              className={`min-h-[36px] px-3 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
                effectiveHideMeaning
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0]'
              }`}
            >
              {effectiveHideMeaning ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{effectiveHideMeaning ? 'Đang che nghĩa (bấm để lộ)' : 'Che nghĩa để tự nhẩm'}</span>
            </button>
          </div>

          <div className="divide-y divide-[#F1F5F9]">
            {filteredVocab.map((item) => {
              const isMastered = hsk6Vocab.masteredIds.includes(item.id);
              const isFlagged = hsk6Vocab.flaggedIds.includes(item.id);
              const showMeaning = !effectiveHideMeaning || peekIds[item.id];

              return (
                <div
                  key={item.id}
                  className={`py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                    isMastered ? 'opacity-75' : ''
                  }`}
                >
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-lg font-extrabold text-[#1E293B]">
                        <ChineseText text={{ zh: item.zh, pinyin: item.pinyin, vi: '' }} hideControls />
                      </span>
                      {showAllPinyin && (
                        <span className="text-xs font-semibold text-[#4F46E5] bg-[#EEF2FF] px-2 py-0.5 rounded-lg">
                          {item.pinyin}
                        </span>
                      )}
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B]">
                        Ngày {item.day} · {item.priority}
                      </span>
                    </div>

                    <div className="text-sm">
                      {showMeaning ? (
                        <span className="font-semibold text-[#B45309]">{item.vi}</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleTogglePeek(item.id)}
                          className="px-2.5 py-0.5 rounded-lg bg-slate-100 hover:bg-amber-50 text-xs font-bold text-slate-500 cursor-pointer"
                        >
                          Bấm xem nghĩa
                        </button>
                      )}
                      {item.context && (
                        <span className="text-xs text-[#64748B] ml-2">· {item.context}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => speakChinese(item.zh)}
                      className="min-h-[38px] min-w-[38px] px-2.5 rounded-xl border border-[#E2E8F0] bg-[#FAF8F5] text-[#D97706] hover:bg-amber-50 flex items-center justify-center cursor-pointer"
                      title="Nghe phát âm tiếng Trung"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleHsk6VocabFlagged(item.id)}
                      className={`min-h-[38px] px-2.5 rounded-xl border text-xs font-bold flex items-center gap-1 cursor-pointer ${
                        isFlagged
                          ? 'bg-amber-100 text-amber-900 border-amber-300'
                          : 'bg-white text-slate-500 border-[#E2E8F0] hover:bg-amber-50'
                      }`}
                      title="Đánh dấu cần ôn lại"
                    >
                      <Star className={`w-4 h-4 ${isFlagged ? 'fill-amber-500 text-amber-500' : ''}`} />
                      <span className="hidden sm:inline">Ôn</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleHsk6VocabMastered(item.id)}
                      className={`min-h-[38px] px-2.5 rounded-xl border text-xs font-bold flex items-center gap-1 cursor-pointer ${
                        isMastered
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : 'bg-white text-slate-500 border-[#E2E8F0] hover:bg-emerald-50'
                      }`}
                      title="Đánh dấu đã thuộc"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Thuộc</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE 2: FLASHCARD (+ Radio Auto-play) */}
      {mode === 'flashcard' && currentCard && (
        <div className="max-w-xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#64748B]">
            <span>
              Thẻ {cardIdx + 1} / {filteredVocab.length} · {currentCard.categoryLabel}
            </span>
            <span>Ngày {currentCard.day}</span>
          </div>

          {/* Radio Auto-play Controls */}
          <div className="rounded-2xl bg-amber-50/80 border border-amber-200 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (radioPlaying) stopRadio();
                  else setRadioPlaying(true);
                }}
                className={`min-h-[36px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  radioPlaying
                    ? 'bg-[#B45309] text-white shadow-xs'
                    : 'bg-white text-[#B45309] border border-amber-300 hover:bg-amber-100'
                }`}
              >
                {radioPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{radioPlaying ? 'Dừng Radio' : 'Radio tự động'}</span>
              </button>

              <span className="text-[11px] font-bold text-amber-900 inline-flex items-center gap-1">
                <Radio className={`w-3.5 h-3.5 ${radioPlaying ? 'animate-pulse text-rose-600' : 'text-amber-600'}`} />
                {!radioPlaying
                  ? 'Đọc → Nghỉ 2s → Lật thẻ'
                  : radioPhase === 'speaking'
                    ? 'Đang phát âm...'
                    : radioPhase === 'thinking'
                      ? 'Tự nhẩm nghĩa (2s)...'
                      : 'Đang hiện đáp án...'}
              </span>
            </div>

            <div className="flex items-center gap-1">
              {[0.9, 1.0, 1.2].map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => setSpeechRate(rate)}
                  className={`min-h-[28px] px-2 rounded-lg text-[11px] font-bold cursor-pointer ${
                    speechRate === rate
                      ? 'bg-[#1E293B] text-white'
                      : 'bg-white text-[#475569] border border-amber-200'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>
          </div>

          <div
            onClick={() => {
              if (radioPlaying) stopRadio();
              setFlipped((f) => !f);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            className="rounded-3xl bg-white border-2 border-[#D97706]/30 hover:border-[#D97706] p-6 sm:p-10 min-h-[260px] flex flex-col items-center justify-center text-center gap-4 shadow-sm cursor-pointer select-none transition-all"
          >
            <div className="text-3xl sm:text-4xl font-extrabold text-[#1E293B] font-zh">
              {currentCard.zh}
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                speakChinese(currentCard.zh);
              }}
              className="min-h-[40px] px-4 rounded-full bg-amber-50 border border-amber-200 text-[#D97706] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-amber-100 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>Nghe phát âm</span>
            </button>

            {flipped ? (
              <div className="pt-3 border-t border-[#F1F5F9] w-full space-y-2">
                <div className="text-base font-bold text-[#4F46E5]">{currentCard.pinyin}</div>
                <div className="text-lg font-extrabold text-[#B45309]">{currentCard.vi}</div>
                {currentCard.context && (
                  <div className="text-xs text-[#64748B] max-w-md mx-auto">
                    <ChineseText text={{ zh: currentCard.context, pinyin: '', vi: '' }} hideControls />
                  </div>
                )}
              </div>
            ) : (
              <div className="text-xs text-slate-400 inline-flex items-center gap-1 pt-2">
                <RotateCw className="w-3.5 h-3.5" />
                <span>Chạm vào thẻ để lật xem Pinyin &amp; Nghĩa</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-4 gap-2">
            <button
              type="button"
              onClick={() => {
                setCardIdx((i) => Math.max(0, i - 1));
                setFlipped(false);
              }}
              disabled={cardIdx === 0}
              className="min-h-[46px] rounded-2xl bg-white border border-[#E2E8F0] text-[#475569] font-bold text-xs flex items-center justify-center disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => {
                if (!hsk6Vocab.flaggedIds.includes(currentCard.id)) {
                  toggleHsk6VocabFlagged(currentCard.id);
                }
                setFlipped(false);
                setCardIdx((i) => (i + 1) % filteredVocab.length);
              }}
              className="min-h-[46px] rounded-2xl bg-amber-100 border border-amber-300 text-amber-900 font-bold text-xs flex items-center justify-center gap-1 cursor-pointer"
            >
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span>Cần ôn</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (!hsk6Vocab.masteredIds.includes(currentCard.id)) {
                  toggleHsk6VocabMastered(currentCard.id);
                }
                setFlipped(false);
                setCardIdx((i) => (i + 1) % filteredVocab.length);
              }}
              className="min-h-[46px] rounded-2xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Đã thuộc</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setCardIdx((i) => (i + 1) % filteredVocab.length);
                setFlipped(false);
              }}
              className="min-h-[46px] rounded-2xl bg-white border border-[#E2E8F0] text-[#475569] font-bold text-xs flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* MODE 3: SPEED QUIZ */}
      {mode === 'quiz' && currentQuizItem && (
        <div className="max-w-xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-[#64748B]">
            <span>
              Câu {quizIdx + 1} / {filteredVocab.length}
            </span>
            <span className="text-[#7C3AED]">
              Điểm phiên này: {quizScore.correct}/{quizScore.total}
            </span>
          </div>

          <div className="rounded-3xl bg-white border border-[#EAE6DF] p-5 sm:p-7 space-y-5">
            <div className="text-center space-y-2">
              <div className="text-[11px] font-bold text-[#64748B]">{currentQuizItem.categoryLabel}</div>
              <div className="text-3xl font-extrabold text-[#1E293B]">
                <ChineseText
                  text={{ zh: currentQuizItem.zh, pinyin: currentQuizItem.pinyin, vi: '' }}
                  hideControls
                />
              </div>
              <button
                type="button"
                onClick={() => speakChinese(currentQuizItem.zh)}
                className="min-h-[36px] px-3.5 rounded-full bg-purple-50 text-[#7C3AED] border border-purple-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>Nghe phát âm</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {quizOptions.map((opt) => {
                const isSelected = quizPicked === opt.id;
                const isAnswer = opt.id === currentQuizItem.id;
                let cls = 'bg-[#FAF8F5] border-[#E2E8F0] text-[#1E293B] hover:border-[#7C3AED]';
                if (quizPicked) {
                  if (isAnswer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                  else if (isSelected) cls = 'bg-rose-50 border-rose-500 text-rose-900';
                  else cls = 'bg-slate-50 border-slate-200 text-slate-400';
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(quizPicked)}
                    onClick={() => handlePickQuiz(opt)}
                    className={`w-full min-h-[48px] px-4 py-2.5 rounded-2xl border-2 text-left text-sm transition-all cursor-pointer ${cls}`}
                  >
                    {opt.vi}
                  </button>
                );
              })}
            </div>

            {quizPicked && (
              <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 space-y-2">
                <div className="text-xs font-bold text-[#4F46E5]">
                  Pinyin: {currentQuizItem.pinyin}
                </div>
                {currentQuizItem.context && (
                  <div className="text-xs text-[#475569]">{currentQuizItem.context}</div>
                )}
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setQuizPicked(null);
                      setQuizIdx((i) => (i + 1) % filteredVocab.length);
                    }}
                    className="min-h-[40px] px-4 rounded-xl bg-[#7C3AED] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Câu tiếp theo</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {quizScore.total > 0 && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setQuizScore({ correct: 0, total: 0 })}
                className="text-xs font-bold text-[#64748B] hover:text-[#1E293B] inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Đặt lại điểm phiên</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE 4: BLIND AUDIO QUIZ (Nghe mù chọn nghĩa) */}
      {mode === 'audio_quiz' && currentQuizItem && (
        <div className="max-w-xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#64748B]">
            <span>
              Nghe {quizIdx + 1} / {filteredVocab.length} · {currentQuizItem.categoryLabel}
            </span>
            <span className="text-[#BE123C]">
              Điểm phiên này: {quizScore.correct}/{quizScore.total}
            </span>
          </div>

          <div className="rounded-3xl bg-white border-2 border-[#FECDD3] p-5 sm:p-7 space-y-5">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF1F2] text-[#BE123C] text-[11px] font-bold">
                <Headphones className="w-3.5 h-3.5" />
                <span>Ẩn chữ Hán · Luyện phản xạ Tai → Nghĩa</span>
              </div>

              {quizPicked || audioHintShown ? (
                <div className="text-3xl font-extrabold text-[#1E293B] font-zh pt-1">
                  {currentQuizItem.zh}
                </div>
              ) : (
                <div className="py-3 text-4xl font-black text-slate-200 select-none tracking-widest">
                  ? ? ?
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => speakChinese(currentQuizItem.zh, { rate: speechRate })}
                  className="min-h-[44px] px-5 rounded-full bg-[#E11D48] text-white text-sm font-bold inline-flex items-center gap-2 hover:bg-[#BE123C] shadow-xs cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Nghe lại</span>
                </button>

                <div className="inline-flex items-center gap-1 bg-[#F8FAFC] border border-[#E2E8F0] p-1 rounded-full">
                  {[0.9, 1.0, 1.2].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => {
                        setSpeechRate(rate);
                        speakChinese(currentQuizItem.zh, { rate });
                      }}
                      className={`min-h-[30px] px-2.5 rounded-full text-[11px] font-bold cursor-pointer ${
                        speechRate === rate
                          ? 'bg-[#1E293B] text-white'
                          : 'text-[#475569] hover:bg-white'
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              </div>

              {!quizPicked && !audioHintShown && (
                <div>
                  <button
                    type="button"
                    onClick={() => setAudioHintShown(true)}
                    className="text-[11px] font-bold text-[#64748B] hover:text-[#1E293B] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Bí quá? Hiện gợi ý chữ Hán</span>
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              {quizOptions.map((opt) => {
                const isSelected = quizPicked === opt.id;
                const isAnswer = opt.id === currentQuizItem.id;
                let cls = 'bg-[#FAF8F5] border-[#E2E8F0] text-[#1E293B] hover:border-[#E11D48]';
                if (quizPicked) {
                  if (isAnswer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                  else if (isSelected) cls = 'bg-rose-50 border-rose-500 text-rose-900';
                  else cls = 'bg-slate-50 border-slate-200 text-slate-400';
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(quizPicked)}
                    onClick={() => handlePickQuiz(opt)}
                    className={`w-full min-h-[48px] px-4 py-2.5 rounded-2xl border-2 text-left text-sm transition-all cursor-pointer ${cls}`}
                  >
                    {opt.vi}
                  </button>
                );
              })}
            </div>

            {quizPicked && (
              <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-bold text-[#4F46E5]">
                    {currentQuizItem.zh} · {currentQuizItem.pinyin}
                  </div>
                  <span className="text-[11px] font-bold text-[#64748B]">
                    {quizPicked === currentQuizItem.id
                      ? '✓ Chính xác!'
                      : '★ Đã tự gắn sao Cần ôn'}
                  </span>
                </div>
                {currentQuizItem.context && (
                  <div className="text-xs text-[#475569]">{currentQuizItem.context}</div>
                )}
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setQuizPicked(null);
                      setAudioHintShown(false);
                      setQuizIdx((i) => (i + 1) % filteredVocab.length);
                    }}
                    className="min-h-[40px] px-4 rounded-xl bg-[#E11D48] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Câu tiếp theo</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {quizScore.total > 0 && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setQuizScore({ correct: 0, total: 0 })}
                className="text-xs font-bold text-[#64748B] hover:text-[#1E293B] inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Đặt lại điểm phiên</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
