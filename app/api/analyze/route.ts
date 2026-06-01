import { NextRequest, NextResponse } from 'next/server';
import { analyzeAndGenerateProblems } from '@/utils/openai';
import { Subject } from '@/types';
import logger from '@/utils/logger';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const imageFile = formData.get('image') as File;
    const subject = formData.get('subject') as Subject;
    const count = parseInt(formData.get('count') as string, 10);

    if (!imageFile || !subject || !count) {
      return NextResponse.json({ error: '필수 항목이 누락되었습니다.' }, { status: 400 });
    }

    const buffer = await imageFile.arrayBuffer();
    const imageBase64 = Buffer.from(buffer).toString('base64');

    const result = await analyzeAndGenerateProblems(imageBase64, subject, count);

    return NextResponse.json(result);
  } catch (err) {
    logger.error('분석 API 오류', err);
    return NextResponse.json({ error: '문제 분석 중 오류가 발생했습니다.' }, { status: 500 });
  }
}
