import { NextRequest, NextResponse } from 'next/server';
import { fetchFinancialData, getErrorMessage } from '@/lib/opendart';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const corp_code = searchParams.get('corp_code');
    const bsns_year = searchParams.get('bsns_year');
    const reprt_code = searchParams.get('reprt_code');

    if (!corp_code || !bsns_year || !reprt_code) {
      return NextResponse.json(
        { error: 'Missing required parameters: corp_code, bsns_year, reprt_code' },
        { status: 400 }
      );
    }

    const data = await fetchFinancialData({
      corp_code,
      bsns_year,
      reprt_code,
    });

    return NextResponse.json(data);
  } catch (error) {
    console.error('API error:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

