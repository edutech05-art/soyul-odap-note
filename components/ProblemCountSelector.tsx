'use client';

const COUNTS = [3, 5, 10, 15, 20];

interface ProblemCountSelectorProps {
  count: number;
  onChange: (count: number) => void;
}

/** 생성할 문제 개수 선택 컴포넌트 */
export default function ProblemCountSelector({ count, onChange }: ProblemCountSelectorProps) {
  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-center text-pink-700 mb-4">
        🔢 문제 개수를 선택하세요!
      </h2>
      <div className="flex flex-wrap gap-3 justify-center">
        {COUNTS.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`
              w-16 h-16 rounded-full text-xl font-bold shadow-md
              transition-all duration-200 transform hover:scale-110 active:scale-95
              border-4 border-white
              ${count === n
                ? 'bg-pink-500 text-white ring-4 ring-pink-300 ring-offset-2 scale-110'
                : 'bg-white text-pink-600 hover:bg-pink-100'}
            `}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
