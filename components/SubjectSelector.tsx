'use client';

import { Subject } from '@/types';

interface SubjectSelectorProps {
  selected: Subject | null;
  onSelect: (subject: Subject) => void;
}

const SUBJECTS: { name: Subject; color: string; emoji: string }[] = [
  { name: '국어', color: 'bg-rose-400 hover:bg-rose-500', emoji: '📖' },
  { name: '영어', color: 'bg-violet-400 hover:bg-violet-500', emoji: '🔤' },
  { name: '수학', color: 'bg-teal-400 hover:bg-teal-500', emoji: '📐' },
  { name: '과학', color: 'bg-amber-400 hover:bg-amber-500', emoji: '🔬' },
  { name: '역사', color: 'bg-orange-400 hover:bg-orange-500', emoji: '📜' },
];

/** 과목 선택 버튼 컴포넌트 */
export default function SubjectSelector({ selected, onSelect }: SubjectSelectorProps) {
  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-center text-pink-700 mb-4">
        🐰 과목을 선택하세요!
      </h2>
      <div className="flex flex-wrap gap-4 justify-center">
        {SUBJECTS.map(({ name, color, emoji }) => (
          <button
            key={name}
            onClick={() => onSelect(name)}
            className={`
              flex flex-col items-center gap-1 px-5 py-4 rounded-2xl text-white font-bold shadow-md
              transition-all duration-200 transform hover:scale-110 active:scale-95
              border-4 border-white min-w-[90px]
              ${color}
              ${selected === name ? 'ring-4 ring-pink-300 ring-offset-2 scale-110 shadow-xl' : ''}
            `}
          >
            <span className="text-4xl drop-shadow">{emoji}</span>
            <span className="text-base font-black">{name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
