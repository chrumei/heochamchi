import React, { createContext, useContext, useState, useEffect } from 'react';
import { StudyProgress, ExamAttemptRecord } from '../types/study';

const STORAGE_KEY = 'bemy_study_progress_v1';
const W2_STORAGE_KEY = 'bemy_writing2_progress_v1';
const C3_STORAGE_KEY = 'bemy_commerce_progress_v1';
const HSK6_STORAGE_KEY = 'bemy_hsk6_progress_v1';
const HSK6_VOCAB_STORAGE_KEY = 'bemy_hsk6_vocab_v1';
const SPLIT_LAYOUT_KEY = 'bemy_split_layout_v1';

export interface Hsk6VocabProgress {
  masteredIds: string[];
  flaggedIds: string[];
}

const defaultHsk6Vocab: Hsk6VocabProgress = {
  masteredIds: [],
  flaggedIds: [],
};

const defaultProgress: StudyProgress = {
  completedTheorySections: [],
  answeredCorrectIds: [],
  mistakeIds: [],
  examHistory: {},
};

interface StudyContextValue {
  showAllPinyin: boolean;
  setShowAllPinyin: React.Dispatch<React.SetStateAction<boolean>>;
  showAllVi: boolean;
  setShowAllVi: React.Dispatch<React.SetStateAction<boolean>>;
  whiteboardOpen: boolean;
  setWhiteboardOpen: React.Dispatch<React.SetStateAction<boolean>>;
  splitMode: 'horizontal' | 'vertical';
  setSplitMode: React.Dispatch<React.SetStateAction<'horizontal' | 'vertical'>>;
  splitRatio: number;
  setSplitRatio: React.Dispatch<React.SetStateAction<number>>;
  splitSwapped: boolean;
  setSplitSwapped: React.Dispatch<React.SetStateAction<boolean>>;
  progress: StudyProgress;
  recordCorrect: (questionId: string) => void;
  recordMistake: (questionId: string) => void;
  removeMistake: (questionId: string) => void;
  saveExamAttempt: (record: ExamAttemptRecord) => void;
  toggleTheorySection: (sectionId: string) => void;
  resetProgress: () => void;
  w2Progress: StudyProgress;
  recordW2Correct: (questionId: string) => void;
  recordW2Mistake: (questionId: string) => void;
  removeW2Mistake: (questionId: string) => void;
  saveW2ExamAttempt: (record: ExamAttemptRecord) => void;
  toggleW2TheoryLesson: (lessonId: string) => void;
  c3Progress: StudyProgress;
  recordC3Correct: (questionId: string) => void;
  recordC3Mistake: (questionId: string) => void;
  removeC3Mistake: (questionId: string) => void;
  saveC3ExamAttempt: (record: ExamAttemptRecord) => void;
  toggleC3TheorySection: (sectionId: string) => void;
  hsk6Progress: StudyProgress;
  recordHsk6Correct: (questionId: string) => void;
  recordHsk6Mistake: (questionId: string) => void;
  removeHsk6Mistake: (questionId: string) => void;
  toggleHsk6Section: (sectionId: string) => void;
  hsk6Vocab: Hsk6VocabProgress;
  toggleHsk6VocabMastered: (vocabId: string) => void;
  toggleHsk6VocabFlagged: (vocabId: string) => void;
}

const StudyContext = createContext<StudyContextValue | null>(null);

export const StudyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [showAllPinyin, setShowAllPinyin] = useState(false);
  const [showAllVi, setShowAllVi] = useState(false);
  const [whiteboardOpen, setWhiteboardOpen] = useState(false);
  const [splitMode, setSplitMode] = useState<'horizontal' | 'vertical'>(() => {
    try {
      const raw = localStorage.getItem(SPLIT_LAYOUT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.splitMode === 'vertical' || parsed?.splitMode === 'horizontal') {
          return parsed.splitMode;
        }
      }
    } catch {
      // ignore storage errors
    }
    return 'horizontal';
  });
  const [splitRatio, setSplitRatio] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(SPLIT_LAYOUT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const r = Number(parsed?.splitRatio);
        if (Number.isFinite(r) && r >= 25 && r <= 75) return Math.round(r);
      }
    } catch {
      // ignore storage errors
    }
    return 50;
  });
  const [splitSwapped, setSplitSwapped] = useState<boolean>(() => {
    try {
      const raw = localStorage.getItem(SPLIT_LAYOUT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed?.splitSwapped === 'boolean') return parsed.splitSwapped;
      }
    } catch {
      // ignore storage errors
    }
    return false;
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        SPLIT_LAYOUT_KEY,
        JSON.stringify({ splitMode, splitRatio, splitSwapped })
      );
    } catch {
      // ignore storage errors
    }
  }, [splitMode, splitRatio, splitSwapped]);

  const [progress, setProgress] = useState<StudyProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return { ...defaultProgress, ...JSON.parse(raw) };
    } catch {
      // ignore storage errors
    }
    return defaultProgress;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  const recordCorrect = (questionId: string) => {
    setProgress((prev) => ({
      ...prev,
      answeredCorrectIds: prev.answeredCorrectIds.includes(questionId)
        ? prev.answeredCorrectIds
        : [...prev.answeredCorrectIds, questionId],
      mistakeIds: prev.mistakeIds.filter((id) => id !== questionId),
    }));
  };

  const recordMistake = (questionId: string) => {
    setProgress((prev) => ({
      ...prev,
      mistakeIds: prev.mistakeIds.includes(questionId)
        ? prev.mistakeIds
        : [...prev.mistakeIds, questionId],
    }));
  };

  const removeMistake = (questionId: string) => {
    setProgress((prev) => ({
      ...prev,
      mistakeIds: prev.mistakeIds.filter((id) => id !== questionId),
    }));
  };

  const saveExamAttempt = (record: ExamAttemptRecord) => {
    setProgress((prev) => {
      const mergedMistakes = Array.from(new Set([...prev.mistakeIds, ...record.wrongIds]));
      return {
        ...prev,
        mistakeIds: mergedMistakes,
        examHistory: {
          ...prev.examHistory,
          [record.examId]: record,
        },
      };
    });
  };

  const toggleTheorySection = (sectionId: string) => {
    setProgress((prev) => {
      const exists = prev.completedTheorySections.includes(sectionId);
      return {
        ...prev,
        completedTheorySections: exists
          ? prev.completedTheorySections.filter((id) => id !== sectionId)
          : [...prev.completedTheorySections, sectionId],
      };
    });
  };

  const [w2Progress, setW2Progress] = useState<StudyProgress>(() => {
    try {
      const raw = localStorage.getItem(W2_STORAGE_KEY);
      if (raw) return { ...defaultProgress, ...JSON.parse(raw) };
    } catch {
      // ignore
    }
    return defaultProgress;
  });

  useEffect(() => {
    try {
      localStorage.setItem(W2_STORAGE_KEY, JSON.stringify(w2Progress));
    } catch {
      // ignore
    }
  }, [w2Progress]);

  const recordW2Correct = (questionId: string) => {
    setW2Progress((prev) => ({
      ...prev,
      answeredCorrectIds: prev.answeredCorrectIds.includes(questionId)
        ? prev.answeredCorrectIds
        : [...prev.answeredCorrectIds, questionId],
      mistakeIds: prev.mistakeIds.filter((id) => id !== questionId),
    }));
  };

  const recordW2Mistake = (questionId: string) => {
    setW2Progress((prev) => ({
      ...prev,
      mistakeIds: prev.mistakeIds.includes(questionId)
        ? prev.mistakeIds
        : [...prev.mistakeIds, questionId],
    }));
  };

  const removeW2Mistake = (questionId: string) => {
    setW2Progress((prev) => ({
      ...prev,
      mistakeIds: prev.mistakeIds.filter((id) => id !== questionId),
    }));
  };

  const saveW2ExamAttempt = (record: ExamAttemptRecord) => {
    setW2Progress((prev) => {
      const mergedMistakes = Array.from(new Set([...prev.mistakeIds, ...record.wrongIds]));
      return {
        ...prev,
        mistakeIds: mergedMistakes,
        examHistory: {
          ...prev.examHistory,
          [record.examId]: record,
        },
      };
    });
  };

  const toggleW2TheoryLesson = (lessonId: string) => {
    setW2Progress((prev) => {
      const exists = prev.completedTheorySections.includes(lessonId);
      return {
        ...prev,
        completedTheorySections: exists
          ? prev.completedTheorySections.filter((id) => id !== lessonId)
          : [...prev.completedTheorySections, lessonId],
      };
    });
  };

  const [c3Progress, setC3Progress] = useState<StudyProgress>(() => {
    try {
      const raw = localStorage.getItem(C3_STORAGE_KEY);
      if (raw) return { ...defaultProgress, ...JSON.parse(raw) };
    } catch {
      // ignore
    }
    return defaultProgress;
  });

  useEffect(() => {
    try {
      localStorage.setItem(C3_STORAGE_KEY, JSON.stringify(c3Progress));
    } catch {
      // ignore
    }
  }, [c3Progress]);

  const recordC3Correct = (questionId: string) => {
    setC3Progress((prev) => ({
      ...prev,
      answeredCorrectIds: prev.answeredCorrectIds.includes(questionId)
        ? prev.answeredCorrectIds
        : [...prev.answeredCorrectIds, questionId],
      mistakeIds: prev.mistakeIds.filter((id) => id !== questionId),
    }));
  };

  const recordC3Mistake = (questionId: string) => {
    setC3Progress((prev) => ({
      ...prev,
      mistakeIds: prev.mistakeIds.includes(questionId)
        ? prev.mistakeIds
        : [...prev.mistakeIds, questionId],
    }));
  };

  const removeC3Mistake = (questionId: string) => {
    setC3Progress((prev) => ({
      ...prev,
      mistakeIds: prev.mistakeIds.filter((id) => id !== questionId),
    }));
  };

  const saveC3ExamAttempt = (record: ExamAttemptRecord) => {
    setC3Progress((prev) => {
      const mergedMistakes = Array.from(new Set([...prev.mistakeIds, ...record.wrongIds]));
      return {
        ...prev,
        mistakeIds: mergedMistakes,
        examHistory: {
          ...prev.examHistory,
          [record.examId]: record,
        },
      };
    });
  };

  const toggleC3TheorySection = (sectionId: string) => {
    setC3Progress((prev) => {
      const exists = prev.completedTheorySections.includes(sectionId);
      return {
        ...prev,
        completedTheorySections: exists
          ? prev.completedTheorySections.filter((id) => id !== sectionId)
          : [...prev.completedTheorySections, sectionId],
      };
    });
  };

  const [hsk6Progress, setHsk6Progress] = useState<StudyProgress>(() => {
    try {
      const raw = localStorage.getItem(HSK6_STORAGE_KEY);
      if (raw) return { ...defaultProgress, ...JSON.parse(raw) };
    } catch {
      // ignore
    }
    return defaultProgress;
  });

  useEffect(() => {
    try {
      localStorage.setItem(HSK6_STORAGE_KEY, JSON.stringify(hsk6Progress));
    } catch {
      // ignore
    }
  }, [hsk6Progress]);

  const recordHsk6Correct = (questionId: string) => {
    setHsk6Progress((prev) => ({
      ...prev,
      answeredCorrectIds: prev.answeredCorrectIds.includes(questionId)
        ? prev.answeredCorrectIds
        : [...prev.answeredCorrectIds, questionId],
      mistakeIds: prev.mistakeIds.filter((id) => id !== questionId),
    }));
  };

  const recordHsk6Mistake = (questionId: string) => {
    setHsk6Progress((prev) => ({
      ...prev,
      mistakeIds: prev.mistakeIds.includes(questionId)
        ? prev.mistakeIds
        : [...prev.mistakeIds, questionId],
    }));
  };

  const removeHsk6Mistake = (questionId: string) => {
    setHsk6Progress((prev) => ({
      ...prev,
      mistakeIds: prev.mistakeIds.filter((id) => id !== questionId),
    }));
  };

  const toggleHsk6Section = (sectionId: string) => {
    setHsk6Progress((prev) => {
      const exists = prev.completedTheorySections.includes(sectionId);
      return {
        ...prev,
        completedTheorySections: exists
          ? prev.completedTheorySections.filter((id) => id !== sectionId)
          : [...prev.completedTheorySections, sectionId],
      };
    });
  };

  const [hsk6Vocab, setHsk6Vocab] = useState<Hsk6VocabProgress>(() => {
    try {
      const raw = localStorage.getItem(HSK6_VOCAB_STORAGE_KEY);
      if (raw) return { ...defaultHsk6Vocab, ...JSON.parse(raw) };
    } catch {
      // ignore
    }
    return defaultHsk6Vocab;
  });

  useEffect(() => {
    try {
      localStorage.setItem(HSK6_VOCAB_STORAGE_KEY, JSON.stringify(hsk6Vocab));
    } catch {
      // ignore
    }
  }, [hsk6Vocab]);

  const toggleHsk6VocabMastered = (vocabId: string) => {
    setHsk6Vocab((prev) => {
      const exists = prev.masteredIds.includes(vocabId);
      return {
        masteredIds: exists
          ? prev.masteredIds.filter((id) => id !== vocabId)
          : [...prev.masteredIds, vocabId],
        flaggedIds: exists ? prev.flaggedIds : prev.flaggedIds.filter((id) => id !== vocabId),
      };
    });
  };

  const toggleHsk6VocabFlagged = (vocabId: string) => {
    setHsk6Vocab((prev) => {
      const exists = prev.flaggedIds.includes(vocabId);
      return {
        masteredIds: exists ? prev.masteredIds : prev.masteredIds.filter((id) => id !== vocabId),
        flaggedIds: exists
          ? prev.flaggedIds.filter((id) => id !== vocabId)
          : [...prev.flaggedIds, vocabId],
      };
    });
  };

  const resetProgress = () => {
    setProgress(defaultProgress);
  };

  return (
    <StudyContext.Provider
      value={{
        showAllPinyin,
        setShowAllPinyin,
        showAllVi,
        setShowAllVi,
        whiteboardOpen,
        setWhiteboardOpen,
        splitMode,
        setSplitMode,
        splitRatio,
        setSplitRatio,
        splitSwapped,
        setSplitSwapped,
        progress,
        recordCorrect,
        recordMistake,
        removeMistake,
        saveExamAttempt,
        toggleTheorySection,
        resetProgress,
        w2Progress,
        recordW2Correct,
        recordW2Mistake,
        removeW2Mistake,
        saveW2ExamAttempt,
        toggleW2TheoryLesson,
        c3Progress,
        recordC3Correct,
        recordC3Mistake,
        removeC3Mistake,
        saveC3ExamAttempt,
        toggleC3TheorySection,
        hsk6Progress,
        recordHsk6Correct,
        recordHsk6Mistake,
        removeHsk6Mistake,
        toggleHsk6Section,
        hsk6Vocab,
        toggleHsk6VocabMastered,
        toggleHsk6VocabFlagged,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
};

export const useStudy = (): StudyContextValue => {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used inside StudyProvider');
  return ctx;
};
