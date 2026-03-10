import type { Kana } from '../data/kana';
import { CharacterGrid } from './CharacterGrid';

interface StudyModeProps {
  script: 'hiragana' | 'katakana';
  kanaData: Kana[];
}

export function StudyMode({ script, kanaData }: StudyModeProps) {
  const title = script === 'hiragana' ? 'Hiragana' : 'Katakana';
  return (
    <div>
      <CharacterGrid characters={kanaData} title={title} script={script} />
    </div>
  );
}
