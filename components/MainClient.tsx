'use client';

import { useState } from 'react';
import SubjectSelector from './SubjectSelector';
import ImageUploader from './ImageUploader';
import ProblemCountSelector from './ProblemCountSelector';
import ProblemCard from './ProblemCard';
import ConceptSummaryBox from './ConceptSummary';
import FillBlankSection from './FillBlankSection';
import { Subject, AnalysisResult, Problem } from '@/types';
import logger from '@/utils/logger';

type Step = 'setup' | 'loading' | 'result';

/** 메인 클라이언트 컴포넌트 */
export default function MainClient() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [count, setCount] = useState(5);
  const [step, setStep] = useState<Step>('setup');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (file: File) => {
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleToggleStar = (id: string) => {
    setProblems((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isStarred: !p.isStarred } : p))
    );
  };

  const handleGenerate = async () => {
    if (!subject) { setError('과목을 선택해주세요!'); return; }
    if (!imageFile) { setError('문제 사진을 업로드해주세요!'); return; }

    setError(null);
    setStep('loading');
    logger.info('문제 생성 요청 시작');

    try {
      const formData = new FormData();
      formData.append('image', imageFile);
      formData.append('subject', subject);
      formData.append('count', String(count));

      const res = await fetch('/api/analyze', { method: 'POST', body: formData });
      if (!res.ok) throw new Error((await res.json()).error || '오류가 발생했습니다.');

      const data: AnalysisResult = await res.json();
      setResult(data);
      setProblems(data.generatedProblems);
      setStep('result');
      logger.info('문제 생성 완료');
    } catch (err) {
      logger.error('문제 생성 실패', err);
      setError(err instanceof Error ? err.message : '문제 생성 중 오류가 발생했습니다.');
      setStep('setup');
    }
  };

  const handleReset = () => {
    setStep('setup');
    setResult(null);
    setProblems([]);
    setSubject(null);
    setImageFile(null);
    setPreview(null);
    setCount(5);
    setError(null);
  };

  return (
    <div className="min-h-screen px-4 py-8 max-w-3xl mx-auto">
      {/* 헤더 */}
      <header className="text-center mb-8">
        <div className="animate-rabbit inline-block mb-2">
          <span className="text-8xl">🐰</span>
        </div>
        <h1 className="text-3xl font-black text-pink-700 drop-shadow-md">
          소율이의 오답노트
        </h1>
        <p className="text-pink-500 mt-1 font-medium">
          문제 사진을 올리면 AI가 유사 문제를 만들어줘요! 🌸
        </p>
      </header>

      {step === 'setup' && (
        <div className="space-y-6 animate-fade-in">
          {/* 과목 선택 */}
          <div className="bg-white rounded-3xl p-6 shadow-lg border-4 border-pink-200">
            <SubjectSelector selected={subject} onSelect={setSubject} />
          </div>

          {/* 이미지 업로드 */}
          <div className="bg-white rounded-3xl p-6 shadow-lg border-4 border-pink-200">
            <ImageUploader onImageSelect={handleImageSelect} preview={preview} />
          </div>

          {/* 문제 개수 */}
          <div className="bg-white rounded-3xl p-6 shadow-lg border-4 border-pink-200">
            <ProblemCountSelector count={count} onChange={setCount} />
          </div>

          {/* 에러 메시지 */}
          {error && (
            <div className="bg-red-50 border-4 border-red-300 rounded-2xl p-4 text-center">
              <p className="text-red-600 font-bold">⚠️ {error}</p>
            </div>
          )}

          {/* 생성 버튼 */}
          <button
            onClick={handleGenerate}
            className={`
              w-full py-5 rounded-full text-2xl font-black shadow-xl
              transition-all duration-200 transform
              ${subject && imageFile
                ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white hover:scale-105 hover:shadow-2xl active:scale-95'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'}
              border-4 border-white
            `}
            disabled={!subject || !imageFile}
          >
            🐰 문제 생성하기!
          </button>
        </div>
      )}

      {step === 'loading' && (
        <div className="flex flex-col items-center justify-center py-20 gap-6 animate-fade-in">
          <div className="text-8xl animate-wiggle">🐰</div>
          <div className="bg-white rounded-3xl p-8 shadow-lg border-4 border-pink-200 text-center">
            <p className="text-2xl font-black text-pink-700 mb-2">AI가 문제를 분석 중이에요!</p>
            <p className="text-pink-400">토끼가 열심히 공부하고 있어요... 🌸🌸🌸</p>
            <div className="mt-4 flex justify-center gap-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-4 h-4 bg-pink-400 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 'result' && result && (
        <div className="space-y-6 animate-fade-in">
          {/* 결과 헤더 */}
          <div className="bg-white rounded-3xl p-5 shadow-lg border-4 border-pink-200 text-center">
            <p className="text-2xl font-black text-pink-700">
              🎉 {result.subject} — {result.topic}
            </p>
            <p className="text-pink-400 mt-1">
              ⭐ 별표 = 어렵거나 실수하기 쉬운 문제 | 난이도: 하🟢 중🟡 상🔴
            </p>
          </div>

          {/* 핵심 개념 */}
          <ConceptSummaryBox data={result.conceptSummary} topic={result.topic} />

          {/* 생성 문제 */}
          <div>
            <h2 className="text-xl font-bold text-pink-700 mb-4">
              📝 유사 문제 ({problems.length}개)
            </h2>
            <div className="space-y-4">
              {problems.map((problem, i) => (
                <div key={problem.id} className="animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                  <ProblemCard
                    problem={problem}
                    index={i + 1}
                    onToggleStar={handleToggleStar}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 빈칸 채우기 */}
          {result.fillBlankProblems?.length > 0 && (
            <FillBlankSection problems={result.fillBlankProblems} />
          )}

          {/* 별표 문제 요약 */}
          {problems.some((p) => p.isStarred) && (
            <div className="bg-pink-50 rounded-2xl p-5 border-4 border-pink-300">
              <h3 className="font-bold text-pink-700 mb-3">⭐ 내가 어려워하는 문제</h3>
              <ul className="space-y-1">
                {problems
                  .filter((p) => p.isStarred)
                  .map((p, i) => (
                    <li key={p.id} className="text-gray-700 text-sm">
                      {i + 1}. {p.question.slice(0, 40)}...
                    </li>
                  ))}
              </ul>
            </div>
          )}

          {/* 처음으로 버튼 */}
          <button
            onClick={handleReset}
            className="w-full py-4 rounded-full bg-pink-500 hover:bg-pink-600 text-white text-xl font-black shadow-lg transition-all hover:scale-105 border-4 border-white"
          >
            🔄 새 문제 올리기
          </button>
        </div>
      )}

      {/* 하단 장식 */}
      <footer className="text-center mt-8 text-pink-400 text-sm">
        <p>🐰 토끼와 함께 공부하자! 🌸</p>
      </footer>
    </div>
  );
}
