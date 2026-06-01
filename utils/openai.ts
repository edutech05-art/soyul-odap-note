import OpenAI from 'openai';
import { Subject, AnalysisResult } from '@/types';
import logger from './logger';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

/**
 * 업로드된 문제 이미지를 분석하고 유사 문제를 생성합니다.
 */
export async function analyzeAndGenerateProblems(
  imageBase64: string,
  subject: Subject,
  problemCount: number
): Promise<AnalysisResult> {
  logger.info(`문제 분석 시작 - 과목: ${subject}, 생성 개수: ${problemCount}`);

  const subjectGuide: Record<Subject, string> = {
    국어: '중학교 국어 (문법, 문학, 독해)',
    영어: '중학교 영어 (문법, 독해, 어휘)',
    수학: '중학교 수학 (연산, 방정식, 함수, 도형)',
    과학: '중학교 과학 (물리, 화학, 생물, 지구과학)',
    역사: '중학교 역사 (한국사, 세계사, 근현대사)',
  };

  const prompt = `당신은 중학교 ${subjectGuide[subject]} 전문 교사입니다.
업로드된 문제 이미지를 분석하여 다음 JSON 형식으로 정확히 응답하세요.

{
  "subject": "${subject}",
  "topic": "문제의 주제/단원명",
  "conceptSummary": {
    "chapter": "관련 단원명",
    "keyPoints": ["핵심 개념 1", "핵심 개념 2", "핵심 개념 3", "핵심 개념 4", "핵심 개념 5"],
    "summary": "단원 핵심 내용 요약 (200자 이내)"
  },
  "generatedProblems": [
    {
      "id": "p1",
      "question": "문제 내용",
      "options": ["① 보기1", "② 보기2", "③ 보기3", "④ 보기4", "⑤ 보기5"],
      "answer": "정답",
      "explanation": "해설",
      "difficulty": "하 또는 중 또는 상",
      "isStarred": false,
      "type": "multiple"
    }
  ],
  "fillBlankProblems": [
    {
      "id": "f1",
      "sentence": "빈칸이 있는 문장 (___로 표시)",
      "blank": "빈칸에 들어갈 단어",
      "answer": "정답",
      "hint": "힌트 (선택)"
    }
  ]
}

규칙:
1. generatedProblems: 업로드된 문제와 유사한 유형으로 ${problemCount}개 생성
2. 각 문제의 difficulty: 전체 중 하(30%), 중(50%), 상(20%) 비율로 배분
3. 어렵거나 실수하기 쉬운 문제는 isStarred: true로 표시
4. fillBlankProblems: 해당 단원 핵심 개념 관련 빈칸 문제 10개 생성
5. 모든 문제는 중학교 수준에 맞게 작성

JSON만 응답하고 다른 텍스트는 포함하지 마세요.`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'image_url',
            image_url: {
              url: `data:image/jpeg;base64,${imageBase64}`,
              detail: 'high',
            },
          },
          { type: 'text', text: prompt },
        ],
      },
    ],
    max_tokens: 4000,
    response_format: { type: 'json_object' },
  });

  const content = response.choices[0].message.content;
  if (!content) throw new Error('AI 응답이 비어있습니다.');

  logger.info('AI 분석 완료');
  const result = JSON.parse(content) as AnalysisResult;
  return result;
}
