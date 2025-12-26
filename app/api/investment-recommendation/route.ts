import { NextRequest, NextResponse } from 'next/server';
import { generateFinancialAnalysis } from '@/lib/gemini';
import { createInvestmentRecommendationPrompt } from '@/lib/prompts';
import { FinancialDataItem } from '@/types/financial';

export const maxDuration = 30;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { companyA, companyB } = body;

    if (!companyA || !companyB) {
      return NextResponse.json(
        { error: 'Missing required parameters' },
        { status: 400 }
      );
    }

    const prompt = createInvestmentRecommendationPrompt(
      {
        name: companyA.name,
        financialData: companyA.financialData as FinancialDataItem[],
      },
      {
        name: companyB.name,
        financialData: companyB.financialData as FinancialDataItem[],
      },
      companyA.year
    );

    const recommendation = await generateFinancialAnalysis(prompt);

    return NextResponse.json({ recommendation });
  } catch (error) {
    console.error('Investment recommendation error:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'AI 추천 생성 중 오류가 발생했습니다.';
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

