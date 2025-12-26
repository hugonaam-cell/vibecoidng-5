import { FinancialDataItem } from '@/types/financial';

// Helper functions
function formatKRW(amount: string): string {
  const num = parseFloat(amount.replace(/,/g, ''));
  const inHundredMillion = num / 100000000;
  if (inHundredMillion >= 10000) {
    return `${(inHundredMillion / 10000).toFixed(2)}조원`;
  }
  return `${inHundredMillion.toFixed(0)}억원`;
}

function calculateROE(netIncome: string, equity: string): string {
  const ni = parseFloat(netIncome.replace(/,/g, ''));
  const eq = parseFloat(equity.replace(/,/g, ''));
  return eq > 0 ? ((ni / eq) * 100).toFixed(2) : '0';
}

function calculateDebtRatio(liabilities: string, equity: string): string {
  const liab = parseFloat(liabilities.replace(/,/g, ''));
  const eq = parseFloat(equity.replace(/,/g, ''));
  return eq > 0 ? ((liab / eq) * 100).toFixed(2) : '0';
}

function findMetric(items: FinancialDataItem[], name: string): FinancialDataItem | undefined {
  return items.find(item => item.account_nm === name);
}

export function createFinancialAnalysisPrompt(
  companyName: string,
  year: string,
  reportType: string,
  data: FinancialDataItem[]
): string {
  // Extract key financial metrics
  const balanceSheet = data.filter(item => item.sj_div === 'BS');
  const incomeStatement = data.filter(item => item.sj_div === 'IS');

  const findMetric = (items: FinancialDataItem[], name: string) => {
    return items.find(item => item.account_nm === name);
  };

  const assets = findMetric(balanceSheet, '자산총계');
  const liabilities = findMetric(balanceSheet, '부채총계');
  const equity = findMetric(balanceSheet, '자본총계');
  const revenue = findMetric(incomeStatement, '매출액');
  const operatingProfit = findMetric(incomeStatement, '영업이익');
  const netIncome = findMetric(incomeStatement, '당기순이익(손실)') || findMetric(incomeStatement, '당기순이익');

  const formatKRW = (amount: string) => {
    const num = parseFloat(amount.replace(/,/g, ''));
    const inHundredMillion = num / 100000000;
    if (inHundredMillion >= 10000) {
      return `${(inHundredMillion / 10000).toFixed(2)}조원`;
    }
    return `${inHundredMillion.toFixed(0)}억원`;
  };

  const calculateGrowth = (current: string, previous: string) => {
    const curr = parseFloat(current.replace(/,/g, ''));
    const prev = parseFloat(previous.replace(/,/g, ''));
    if (prev === 0) return 'N/A';
    const growth = ((curr - prev) / prev) * 100;
    return `${growth > 0 ? '+' : ''}${growth.toFixed(2)}%`;
  };

  return `당신은 재무 분석 전문가입니다. 다음 재무 데이터를 누구나 쉽게 이해할 수 있도록 분석해주세요.

**회사명**: ${companyName}
**분석 기간**: ${year}년 ${reportType}

## 재무 데이터

### 재무상태표 (단위: 원)
${assets ? `
- **자산총계**
  - 당기: ${formatKRW(assets.thstrm_amount)} (${assets.thstrm_dt})
  - 전기: ${formatKRW(assets.frmtrm_amount)} (${assets.frmtrm_dt})
  - 증감률: ${calculateGrowth(assets.thstrm_amount, assets.frmtrm_amount)}
` : ''}

${liabilities ? `
- **부채총계**
  - 당기: ${formatKRW(liabilities.thstrm_amount)}
  - 전기: ${formatKRW(liabilities.frmtrm_amount)}
  - 증감률: ${calculateGrowth(liabilities.thstrm_amount, liabilities.frmtrm_amount)}
` : ''}

${equity ? `
- **자본총계**
  - 당기: ${formatKRW(equity.thstrm_amount)}
  - 전기: ${formatKRW(equity.frmtrm_amount)}
  - 증감률: ${calculateGrowth(equity.thstrm_amount, equity.frmtrm_amount)}
` : ''}

### 손익계산서 (단위: 원)
${revenue ? `
- **매출액**
  - 당기: ${formatKRW(revenue.thstrm_amount)} (${revenue.thstrm_dt})
  - 전기: ${formatKRW(revenue.frmtrm_amount)} (${revenue.frmtrm_dt})
  - 증감률: ${calculateGrowth(revenue.thstrm_amount, revenue.frmtrm_amount)}
` : ''}

${operatingProfit ? `
- **영업이익**
  - 당기: ${formatKRW(operatingProfit.thstrm_amount)}
  - 전기: ${formatKRW(operatingProfit.frmtrm_amount)}
  - 증감률: ${calculateGrowth(operatingProfit.thstrm_amount, operatingProfit.frmtrm_amount)}
` : ''}

${netIncome ? `
- **당기순이익**
  - 당기: ${formatKRW(netIncome.thstrm_amount)}
  - 전기: ${formatKRW(netIncome.frmtrm_amount)}
  - 증감률: ${calculateGrowth(netIncome.thstrm_amount, netIncome.frmtrm_amount)}
` : ''}

## 분석 요청사항

다음 항목들을 **한국어로, 쉬운 용어를 사용하여** 설명해주세요:

1. **재무 건전성 요약** (3-4문장)
   - 회사의 전반적인 재무 상태는 어떤가요?
   - 자산, 부채, 자본의 균형은 적절한가요?

2. **수익성 분석** (3-4문장)
   - 매출과 이익은 증가하고 있나요, 감소하고 있나요?
   - 영업이익률은 어느 정도인가요?
   - 수익성 측면에서 긍정적인 신호나 우려사항이 있나요?

3. **전년 대비 변화** (2-3문장)
   - 주요 지표들이 어떻게 변화했나요?
   - 특별히 주목할 만한 변화가 있나요?

4. **투자자 관점 인사이트** (2-3문장, 교육 목적)
   - 이 재무 데이터가 투자자에게 시사하는 바는 무엇인가요?
   - 긍정적인 점과 주의해야 할 점은 무엇인가요?

**중요**: 
- 전문 용어는 최소화하고, 사용할 경우 쉽게 설명해주세요
- 구체적인 숫자를 인용하여 설명해주세요
- 객관적이고 균형잡힌 시각을 유지해주세요
- 마크다운 형식으로 작성해주세요 (제목은 ##, ### 사용)`;
}

// Investment comparison prompt
export function createInvestmentRecommendationPrompt(
  companyA: { name: string; financialData: FinancialDataItem[] },
  companyB: { name: string; financialData: FinancialDataItem[] },
  year: string
): string {
  // Extract metrics for both companies
  const extractMetrics = (data: FinancialDataItem[]) => {
    const balanceSheet = data.filter(item => item.sj_div === 'BS');
    const incomeStatement = data.filter(item => item.sj_div === 'IS');
    
    return {
      assets: findMetric(balanceSheet, '자산총계'),
      liabilities: findMetric(balanceSheet, '부채총계'),
      equity: findMetric(balanceSheet, '자본총계'),
      revenue: findMetric(incomeStatement, '매출액'),
      operatingProfit: findMetric(incomeStatement, '영업이익'),
      netIncome: findMetric(incomeStatement, '당기순이익(손실)') || findMetric(incomeStatement, '당기순이익'),
    };
  };

  const metricsA = extractMetrics(companyA.financialData);
  const metricsB = extractMetrics(companyB.financialData);

  return `당신은 전문 투자 분석가입니다. 두 회사의 재무 데이터를 비교 분석하고, 투자자 관점에서 추천을 제공해주세요.

## 비교 대상

### ${companyA.name} (회사 A)
**재무상태표 (${year}년)**
- 자산총계: ${metricsA.assets ? formatKRW(metricsA.assets.thstrm_amount) : 'N/A'}
- 부채총계: ${metricsA.liabilities ? formatKRW(metricsA.liabilities.thstrm_amount) : 'N/A'}
- 자본총계: ${metricsA.equity ? formatKRW(metricsA.equity.thstrm_amount) : 'N/A'}
- 부채비율: ${metricsA.liabilities && metricsA.equity ? calculateDebtRatio(metricsA.liabilities.thstrm_amount, metricsA.equity.thstrm_amount) : 'N/A'}%

**손익계산서 (${year}년)**
- 매출액: ${metricsA.revenue ? formatKRW(metricsA.revenue.thstrm_amount) : 'N/A'}
- 영업이익: ${metricsA.operatingProfit ? formatKRW(metricsA.operatingProfit.thstrm_amount) : 'N/A'}
- 당기순이익: ${metricsA.netIncome ? formatKRW(metricsA.netIncome.thstrm_amount) : 'N/A'}
- ROE: ${metricsA.netIncome && metricsA.equity ? calculateROE(metricsA.netIncome.thstrm_amount, metricsA.equity.thstrm_amount) : 'N/A'}%

### ${companyB.name} (회사 B)
**재무상태표 (${year}년)**
- 자산총계: ${metricsB.assets ? formatKRW(metricsB.assets.thstrm_amount) : 'N/A'}
- 부채총계: ${metricsB.liabilities ? formatKRW(metricsB.liabilities.thstrm_amount) : 'N/A'}
- 자본총계: ${metricsB.equity ? formatKRW(metricsB.equity.thstrm_amount) : 'N/A'}
- 부채비율: ${metricsB.liabilities && metricsB.equity ? calculateDebtRatio(metricsB.liabilities.thstrm_amount, metricsB.equity.thstrm_amount) : 'N/A'}%

**손익계산서 (${year}년)**
- 매출액: ${metricsB.revenue ? formatKRW(metricsB.revenue.thstrm_amount) : 'N/A'}
- 영업이익: ${metricsB.operatingProfit ? formatKRW(metricsB.operatingProfit.thstrm_amount) : 'N/A'}
- 당기순이익: ${metricsB.netIncome ? formatKRW(metricsB.netIncome.thstrm_amount) : 'N/A'}
- ROE: ${metricsB.netIncome && metricsB.equity ? calculateROE(metricsB.netIncome.thstrm_amount, metricsB.equity.thstrm_amount) : 'N/A'}%

## 분석 요청사항

다음 항목들을 **한국어로, 투자자가 쉽게 이해할 수 있도록** 분석해주세요:

### 1. 📊 종합 비교 (3-4문장)
- 두 회사의 전반적인 재무 상태를 비교해주세요
- 규모, 수익성, 안정성 측면에서 어떤 차이가 있나요?

### 2. 💰 수익성 분석 (3-4문장)
- ROE, 영업이익률, 순이익 등을 비교했을 때 어느 회사가 더 수익성이 좋나요?
- 투자 수익률 관점에서 어떤 의미가 있나요?

### 3. 🛡️ 안정성 분석 (2-3문장)
- 부채비율과 자본 구조를 비교했을 때 어느 회사가 더 안정적인가요?
- 재무 리스크는 어떻게 다른가요?

### 4. 📈 성장 가능성 (2-3문장)
- 매출과 이익 규모를 고려할 때 성장 여력은 어떤가요?
- 향후 성장 가능성은 어느 회사가 더 높아 보이나요?

### 5. 🎯 투자 추천 (명확하게!)
다음 중 하나를 선택하고 이유를 설명해주세요:
- **${companyA.name} 추천**: 이 회사에 투자하는 것이 더 유리
- **${companyB.name} 추천**: 이 회사에 투자하는 것이 더 유리
- **둘 다 추천**: 포트폴리오 분산 차원에서 둘 다 투자 가치 있음
- **투자 보류**: 현재 시점에서는 둘 다 신중한 접근 필요

### 6. ⚠️ 투자 시 주의사항 (2-3문장)
- 각 회사에 투자할 때 주의해야 할 점은 무엇인가요?

**중요 지침**:
- 객관적이고 균형잡힌 분석을 해주세요
- 구체적인 숫자를 인용하여 설명해주세요
- 일반 투자자도 이해할 수 있는 쉬운 용어를 사용해주세요
- 마크다운 형식으로 작성해주세요 (##, ### 사용)
- 투자 추천은 명확하게 해주세요
- 이것은 교육 목적이며, 실제 투자 결정은 투자자의 책임임을 명시해주세요`;
}

// Additional recommendation prompt
export function createAdditionalRecommendationPrompt(
  companyA: { name: string; financialData: FinancialDataItem[] },
  companyB: { name: string; financialData: FinancialDataItem[] },
  analysisResult: string
): string {
  return `당신은 포트폴리오 전문가입니다. 두 회사(${companyA.name}, ${companyB.name})에 대한 분석을 바탕으로, 포트폴리오 다각화를 위한 제3의 회사를 추천해주세요.

## 이미 분석한 회사
- ${companyA.name}
- ${companyB.name}

## 이전 분석 결과 요약
${analysisResult.substring(0, 500)}...

## 추천 요청사항

다음 기준으로 **한국 상장사 1개**를 추천해주세요:

### 1. 추천 회사
- **회사명**: (실제 존재하는 한국 상장사)
- **종목코드**: (있는 경우)
- **업종**: 

### 2. 추천 이유 (3-4문장)
- 왜 이 회사를 추천하나요?
- 두 회사와 어떤 시너지가 있나요?
- 포트폴리오 관점에서 어떤 장점이 있나요?

### 3. 투자 포인트 (2-3문장)
- 이 회사의 강점은 무엇인가요?
- 투자 시 기대할 수 있는 점은?

### 4. 포트폴리오 구성 제안
- ${companyA.name}: ___%
- ${companyB.name}: ___%
- 추천 회사: ___%

**중요 지침**:
- 반드시 실제 존재하는 한국 상장사를 추천해주세요
- 삼성전자, LG전자, SK하이닉스, 현대차, 카카오, 네이버 등 유명 기업 우선
- 두 회사와 다른 업종이면서도 보완적인 회사를 추천해주세요
- 마크다운 형식으로 작성해주세요
- 교육 목적임을 명시해주세요`;
}

