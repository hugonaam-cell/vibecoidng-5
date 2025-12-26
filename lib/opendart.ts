import { OpenDartResponse, FinancialDataRequest } from '@/types/financial';

const OPENDART_BASE_URL = 'https://opendart.fss.or.kr/api';

export async function fetchFinancialData(
  request: FinancialDataRequest
): Promise<OpenDartResponse> {
  const apiKey = process.env.NEXT_PUBLIC_OPENDART_API_KEY;
  
  if (!apiKey) {
    throw new Error('OpenDart API key is not configured');
  }

  const url = new URL(`${OPENDART_BASE_URL}/fnlttSinglAcnt.json`);
  url.searchParams.append('crtfc_key', apiKey);
  url.searchParams.append('corp_code', request.corp_code);
  url.searchParams.append('bsns_year', request.bsns_year);
  url.searchParams.append('reprt_code', request.reprt_code);

  try {
    const response = await fetch(url.toString());
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: OpenDartResponse = await response.json();

    // Handle OpenDart API error codes
    if (data.status !== '000') {
      throw new Error(data.message || 'Unknown error from OpenDart API');
    }

    return data;
  } catch (error) {
    console.error('OpenDart API error:', error);
    throw error;
  }
}

export function getErrorMessage(status: string): string {
  const errorMessages: Record<string, string> = {
    '010': '등록되지 않은 API 키입니다.',
    '011': '사용할 수 없는 API 키입니다.',
    '012': '접근할 수 없는 IP입니다.',
    '013': '조회된 데이터가 없습니다.',
    '014': '파일이 존재하지 않습니다.',
    '020': '요청 제한을 초과하였습니다.',
    '021': '조회 가능한 회사 개수가 초과하였습니다.',
    '100': '필드의 부적절한 값입니다.',
    '101': '부적절한 접근입니다.',
    '800': '시스템 점검 중입니다.',
    '900': '정의되지 않은 오류가 발생하였습니다.',
    '901': '사용자 계정의 개인정보 보유기간이 만료되었습니다.',
  };

  return errorMessages[status] || '알 수 없는 오류가 발생했습니다.';
}

