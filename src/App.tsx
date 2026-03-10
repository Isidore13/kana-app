import { useState } from 'react';
import { kanaData } from './data/kana';
import { StudyMode } from './components/StudyMode';
import { QuizMode } from './components/QuizMode';
import './App.css';

type Mode = 'study' | 'quiz';
type Script = 'hiragana' | 'katakana';

function App() {
    const [mode, setMode] = useState<Mode>('study');
    const [script, setScript] = useState<Script>('hiragana');

    const switchMode = (newMode: Mode) => {
        setMode(newMode);
    };

    return (
        <div className="app">
            <header className="app-header">
                <h1>Apprentissage du Japonais — Kana</h1>

                <nav className="mode-nav">
                    <button
                        className={mode === 'study' ? 'active' : ''}
                        onClick={() => switchMode('study')}
                    >
                        Étude
                    </button>
                    <button
                        className={mode === 'quiz' ? 'active' : ''}
                        onClick={() => switchMode('quiz')}
                    >
                        Quiz
                    </button>
                </nav>

                <div className="script-selector">
                    <label>
                        <input
                            type="radio"
                            name="script"
                            checked={script === 'hiragana'}
                            onChange={() => setScript('hiragana')}
                        />
                        Hiragana
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="script"
                            checked={script === 'katakana'}
                            onChange={() => setScript('katakana')}
                        />
                        Katakana
                    </label>
                </div>
            </header>

            <main className="app-main">
                {mode === 'study' && (
                    <StudyMode script={script} kanaData={kanaData} />
                )}
                {mode === 'quiz' && (
                    <QuizMode script={script} kanaData={kanaData} />
                )}
            </main>
        </div>
    );
}

export default App;
