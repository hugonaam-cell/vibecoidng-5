export class APIError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message);
    this.name = 'APIError';
  }
}

export function handleAPIError(error: unknown): string {
  if (error instanceof APIError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return '알 수 없는 오류가 발생했습니다.';
}

export function isNetworkError(error: unknown): boolean {
  if (error instanceof Error) {
    return (
      error.message.includes('fetch') ||
      error.message.includes('network') ||
      error.message.includes('Failed to fetch')
    );
  }
  return false;
}

export function getUserFriendlyErrorMessage(error: unknown): string {
  const message = handleAPIError(error);

  if (isNetworkError(error)) {
    return '네트워크 연결을 확인해주세요.';
  }

  if (message.includes('API key')) {
    return 'API 키 설정을 확인해주세요.';
  }

  if (message.includes('조회된 데이터가 없습니다')) {
    return '해당 기간의 재무 데이터가 없습니다. 다른 연도나 보고서를 선택해주세요.';
  }

  if (message.includes('요청 제한')) {
    return 'API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요.';
  }

  return message;
}

