import { useRef, useEffect } from 'react';
import type { Kana } from '../data/kana';
import { useQuiz } from '../hooks/useQuiz';

interface QuizModeProps {
  script: 'hiragana' | 'katakana';
  kanaData: Kana[];
}

export function QuizMode({ script, kanaData }: QuizModeProps) {
  const {
    displayChar,
    currentKana,
    userAnswer,
    setUserAnswer,
    score,
    feedback,
    bestScore,
    handleSubmit,
    resetQuiz,
  } = useQuiz(kanaData, script);

  // Séance 5 — useRef pour l'autofocus à chaque nouvelle question
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (feedback === null) {
      inputRef.current?.focus();
    }
  }, [currentKana, feedback]);

  const percentage =
    score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0;

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="score-display">
          <span>Score : <strong>{score.correct} / {score.total}</strong></span>
          {score.total > 0 && <span className="percentage">{percentage}%</span>}
        </div>
        {bestScore > 0 && (
          <div className="best-score">🏆 Record : {bestScore}%</div>
        )}
      </div>

      <div className="quiz-card">
        <p className="quiz-script-label">
          {script === 'hiragana' ? 'Hiragana' : 'Katakana'}
        </p>
        <div className="quiz-character">{displayChar}</div>

        <form onSubmit={handleSubmit} className="quiz-form">
          <input
            ref={inputRef}
            type="text"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Rōmaji..."
            disabled={feedback !== null}
            className="quiz-input"
            autoComplete="off"
          />
          <button
            type="submit"
            disabled={userAnswer.trim() === '' || feedback !== null}
            className="quiz-btn"
          >
            Valider
          </button>
        </form>

        {feedback && (
          <div className={`feedback ${feedback}`}>
            {feedback === 'correct'
              ? '✓ Correct !'
              : `✗ Incorrect — c'était « ${currentKana.romanji} »`}
          </div>
        )}
      </div>

      <button onClick={resetQuiz} className="reset-btn">
        Recommencer
      </button>
    </div>
  );
}
