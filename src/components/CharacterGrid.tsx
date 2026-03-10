import type { Kana } from '../data/kana';
import { CharacterCard } from './CharacterCard';

interface CharacterGridProps {
    characters: Kana[];
    title: string;
    script: 'hiragana' | 'katakana';
}

const GOJUON_ROWS: { row: string; label: string }[] = [
    { row: 'a',  label: 'あ行' },
    { row: 'ka', label: 'か行' },
    { row: 'sa', label: 'さ行' },
    { row: 'ta', label: 'た行' },
    { row: 'na', label: 'な行' },
    { row: 'ha', label: 'は行' },
    { row: 'ma', label: 'ま行' },
    { row: 'ya', label: 'や行' },
    { row: 'ra', label: 'ら行' },
    { row: 'wa', label: 'わ行' },
    { row: 'n',  label: 'ん'   },
    { row: 'ga', label: 'が行' },
    { row: 'za', label: 'ざ行' },
    { row: 'da', label: 'だ行' },
    { row: 'ba', label: 'ば行' },
    { row: 'pa', label: 'ぱ行' },
];

const VOWEL_ORDER = ['a', 'i', 'u', 'e', 'o'];

const groupByRow = (kanas: Kana[]): Record<string, Kana[]> => {
    return kanas.reduce<Record<string, Kana[]>>((acc, kana) => {
        if (!acc[kana.row]) acc[kana.row] = [];
        acc[kana.row].push(kana);
        return acc;
    }, {});
};

const alignToVowels = (rowKanas: Kana[] | undefined, row: string): (Kana | null)[] => {
    if (!rowKanas) return Array(5).fill(null);
    if (row === 'n') return [rowKanas[0] ?? null, null, null, null, null];
    return VOWEL_ORDER.map((vowel) =>
        rowKanas.find((k) => k.romanji.endsWith(vowel) || k.romanji === vowel) ?? null
    );
};

export function CharacterGrid({ characters, title, script }: CharacterGridProps) {
    const grouped = groupByRow(characters);

    return (
        <section style={{ width: '100%' }}>
            <h2>{title}</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
                <thead>
                <tr>
                    <th style={{ width: '3.5rem' }} />
                    {VOWEL_ORDER.map((v) => (
                        <th key={v} style={{ textAlign: 'center', padding: '0.5rem 0' }}>{v}</th>
                    ))}
                </tr>
                </thead>
                <tbody>
                {GOJUON_ROWS.filter(({ row }) => grouped[row]).map(({ row, label }) => (
                    <tr key={row}>
                        <td style={{ textAlign: 'center', width: '3.5rem', fontWeight: 600, color: '#bbb' }}>
                            {label}
                        </td>
                        {alignToVowels(grouped[row], row).map((kana, i) => (
                            <td key={i} style={{ textAlign: 'center', padding: '0.3rem' }}>
                                {kana ? (
                                    <CharacterCard
                                        character={script === 'hiragana' ? kana.hiragana : kana.katakana}
                                        romanji={kana.romanji}
                                    />
                                ) : null}
                            </td>
                        ))}
                    </tr>
                ))}
                </tbody>
            </table>
        </section>
    );
}