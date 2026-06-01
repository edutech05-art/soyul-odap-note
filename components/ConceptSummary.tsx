'use client';

import { ConceptSummary as ConceptSummaryType } from '@/types';

interface Props {
  data: ConceptSummaryType;
  topic: string;
}

/** 단원 핵심 개념 요약 컴포넌트 */
export default function ConceptSummaryBox({ data, topic }: Props) {
  return (
    <div className="rounded-2xl p-6 bg-rose-50 border-4 border-rose-300 shadow-md">
      <h3 className="text-xl font-bold text-rose-700 mb-1">🧠 핵심 개념 요약</h3>
      <p className="text-rose-500 font-medium mb-4">📌 {topic} — {data.chapter}</p>

      <div className="mb-4 p-4 bg-white rounded-xl border-2 border-rose-200">
        <p className="text-gray-700 leading-relaxed">{data.summary}</p>
      </div>

      <h4 className="font-bold text-rose-600 mb-2">🔑 핵심 포인트</h4>
      <ul className="space-y-2">
        {data.keyPoints.map((point, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="bg-pink-400 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">
              {i + 1}
            </span>
            <span className="text-gray-700">{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
