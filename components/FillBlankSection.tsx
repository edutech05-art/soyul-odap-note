'use client';

import { useState } from 'react';
import { FillBlankProblem } from '@/types';

interface Props {
  problems: FillBlankProblem[];
}

/** 빈칸 채우기 문제 섹션 */
export default function FillBlankSection({ problems }: Props) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const handleCheck = () => setChecked(true);
  const handleReset = () => { setAnswers({}); setChecked(false); };

  const correctCount = checked
    ? problems.filter((p) => answers[p.id]?.trim() === p.answer).length
    : 0;

  return (
    <div className="rounded-2xl p-6 bg-fuchsia-50 border-4 border-fuchsia-300 shadow-md">
      <h3 className="text-xl font-bold text-fuchsia-700 mb-2">✏️ 빈칸 채우기 (10문제)</h3>
      <p className="text-fuchsia-500 text-sm mb-5">핵심 개념의 빈칸을 채워보세요! 🐰</p>

      <div className="space-y-4">
        {problems.map((problem, i) => {
          const userAnswer = answers[problem.id] || '';
          const isCorrect = checked && userAnswer.trim() === problem.answer;
          const isWrong = checked && userAnswer.trim() !== problem.answer;

          return (
            <div
              key={problem.id}
              className={`
                p-4 rounded-xl border-2 bg-white transition-all
                ${isCorrect ? 'border-green-400 bg-green-50' : ''}
                ${isWrong ? 'border-red-400 bg-red-50' : ''}
                ${!checked ? 'border-fuchsia-200' : ''}
              `}
            >
              <div className="flex items-start gap-3">
                <span className="bg-fuchsia-400 text-white rounded-full w-7 h-7 flex items-center justify-center font-bold text-sm shrink-0 mt-1">
                  {i + 1}
                </span>
                <div className="flex-1">
                  <p className="text-gray-700 mb-2 leading-relaxed">
                    {problem.sentence.split('___').map((part, idx, arr) => (
                      <span key={idx}>
                        {part}
                        {idx < arr.length - 1 && (
                          <input
                            type="text"
                            value={userAnswer}
                            onChange={(e) => setAnswers((prev) => ({ ...prev, [problem.id]: e.target.value }))}
                            disabled={checked}
                            placeholder="?"
                            className={`
                              inline-block border-b-2 mx-1 px-2 py-0.5 w-24 text-center
                              focus:outline-none bg-transparent
                              ${isCorrect ? 'border-green-500 text-green-700' : ''}
                              ${isWrong ? 'border-red-500 text-red-700' : ''}
                              ${!checked ? 'border-fuchsia-400' : ''}
                            `}
                          />
                        )}
                      </span>
                    ))}
                  </p>
                  {problem.hint && !checked && (
                    <p className="text-xs text-fuchsia-500">💡 힌트: {problem.hint}</p>
                  )}
                  {checked && (
                    <p className={`text-sm font-medium ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                      {isCorrect ? '✅ 정답!' : `❌ 정답: ${problem.answer}`}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex gap-3 justify-center">
        {!checked ? (
          <button
            onClick={handleCheck}
            className="px-8 py-3 bg-fuchsia-500 hover:bg-fuchsia-600 text-white font-bold rounded-full shadow-md transition-all hover:scale-105"
          >
            🎯 채점하기
          </button>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="px-6 py-3 bg-white rounded-2xl border-4 border-fuchsia-300 text-center">
              <p className="text-2xl font-bold text-fuchsia-700">
                {correctCount} / {problems.length}
              </p>
              <p className="text-fuchsia-500 text-sm">맞힌 문제</p>
            </div>
            <button
              onClick={handleReset}
              className="px-6 py-2 bg-gray-400 hover:bg-gray-500 text-white font-bold rounded-full shadow-md transition-all hover:scale-105"
            >
              🔄 다시 풀기
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
