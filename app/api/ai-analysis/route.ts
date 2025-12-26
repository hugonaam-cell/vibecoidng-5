import { NextRequest, NextResponse } from 'next/server';
import { generateFinancialAnalysis } from '@/lib/gemini';
import { createFinancialAnalysisPrompt } from '@/lib/prompts';
import { FinancialDataItem } from '@/types/financial';

export const maxDuration = 30; // Set max duration for Vercel serverless function

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { companyName, financialData, year, reportType } = body;

    if (!companyName || !financialData || !year || !reportType) {
      return NextResponse.json(
        { error: 'Missing required parameters' },
        { status: 400 }
      );
    }

    const prompt = createFinancialAnalysisPrompt(
      companyName,
      year,
      reportType,
      financialData as FinancialDataItem[]
    );

    const analysis = await generateFinancialAnalysis(prompt);

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error('AI Analysis error:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'AI 분석 중 오류가 발생했습니다.';
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

