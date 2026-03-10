import { useState, useMemo } from 'react';
import type {Kana} from '../data/kana';
import { useLocalStorage } from './useLocalStorage';

interface Score {
  correct: number;
  total: number;
}

export function useQuiz(kanaData: Kana[], script: 'hiragana' | 'katakana') {
  const [shuffledKana] = useState<Kana[]>(() =>
    [...kanaData].sort(() => Math.random() - 0.5)
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState<Score>({ correct: 0, total: 0 });
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [bestScore, setBestScore] = useLocalStorage<number>('kana-best-score', 0);

  const currentKana = useMemo(() => shuffledKana[currentIndex], [shuffledKana, currentIndex]);

  const displayChar = script === 'hiragana' ? currentKana.hiragana : currentKana.katakana;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer.trim()) return;

    const isCorrect =
      userAnswer.toLowerCase().trim() === currentKana.romanji.toLowerCase();

    const newScore: Score = {
      correct: score.correct + (isCorrect ? 1 : 0),
      total: score.total + 1,
    };

    setScore(newScore);
    setFeedback(isCorrect ? 'correct' : 'incorrect');

    // Update best score (percentage)
    if (newScore.total > 0) {
      const percentage = Math.round((newScore.correct / newScore.total) * 100);
      if (percentage > bestScore && newScore.total >= 5) {
        setBestScore(percentage);
      }
    }

    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % shuffledKana.length);
      setFeedback(null);
      setUserAnswer('');
    }, 1200);
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setUserAnswer('');
    setScore({ correct: 0, total: 0 });
    setFeedback(null);
  };

  return {
    currentKana,
    displayChar,
    userAnswer,
    setUserAnswer,
    score,
    feedback,
    bestScore,
    handleSubmit,
    resetQuiz,
  };
}
