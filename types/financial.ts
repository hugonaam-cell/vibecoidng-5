// Company data types
export interface Company {
  corp_code: string;
  corp_name: string;
  corp_eng_name?: string;
  stock_code?: string;
  modify_date?: string;
}

// OpenDart API types
export interface FinancialDataRequest {
  corp_code: string;
  bsns_year: string;
  reprt_code: string;
}

export interface FinancialDataItem {
  rcept_no: string;
  reprt_code: string;
  bsns_year: string;
  corp_code: string;
  stock_code: string;
  fs_div: 'CFS' | 'OFS'; // CFS: 연결재무제표, OFS: 재무제표
  fs_nm: string;
  sj_div: 'BS' | 'IS'; // BS: 재무상태표, IS: 손익계산서
  sj_nm: string;
  account_nm: string;
  thstrm_nm: string;
  thstrm_dt: string;
  thstrm_amount: string;
  thstrm_add_amount?: string;
  frmtrm_nm: string;
  frmtrm_dt: string;
  frmtrm_amount: string;
  frmtrm_add_amount?: string;
  bfefrmtrm_nm?: string;
  bfefrmtrm_dt?: string;
  bfefrmtrm_amount?: string;
  ord: string;
  currency: string;
}

export interface OpenDartResponse {
  status: string;
  message: string;
  list?: FinancialDataItem[];
}

// Report type codes
export const REPORT_TYPES = {
  '11011': '사업보고서',
  '11012': '반기보고서',
  '11013': '1분기보고서',
  '11014': '3분기보고서',
} as const;

export type ReportCode = keyof typeof REPORT_TYPES;

// Financial statement types
export const FS_TYPES = {
  CFS: '연결재무제표',
  OFS: '재무제표',
} as const;

export type FsDiv = keyof typeof FS_TYPES;

// Chart data types
export interface ChartDataPoint {
  name: string;
  value: number;
  label?: string;
}

export interface TimeSeriesData {
  period: string;
  [key: string]: string | number;
}

export interface ProcessedFinancialData {
  balanceSheet: {
    assets: TimeSeriesData[];
    liabilities: TimeSeriesData[];
    equity: TimeSeriesData[];
  };
  incomeStatement: {
    revenue: TimeSeriesData[];
    operatingProfit: TimeSeriesData[];
    netIncome: TimeSeriesData[];
  };
  ratios: {
    debtRatio: number;
    currentRatio?: number;
    roe?: number;
    roa?: number;
    operatingMargin?: number;
    netMargin?: number;
    equityRatio?: number;
  };
  rawData: FinancialDataItem[];
}

// AI Analysis types
export interface AIAnalysisRequest {
  companyName: string;
  financialData: FinancialDataItem[];
  year: string;
  reportType: string;
}

export interface AIAnalysisResponse {
  analysis: string;
  error?: string;
}

// Investor Metrics types
export interface InvestorMetrics {
  roe: number;
  roa: number;
  operatingMargin: number;
  netMargin: number;
  debtRatio: number;
  equityRatio: number;
  revenueGrowth: number;
  operatingProfitGrowth: number;
  netIncomeGrowth: number;
}

// Company Comparison types
export interface CompanyComparison {
  companyA: {
    company: Company;
    financialData: FinancialDataItem[];
    processedData: ProcessedFinancialData;
    metrics: InvestorMetrics;
  };
  companyB: {
    company: Company;
    financialData: FinancialDataItem[];
    processedData: ProcessedFinancialData;
    metrics: InvestorMetrics;
  };
}

// Investment Recommendation types
export interface InvestmentRecommendationRequest {
  companyA: {
    name: string;
    financialData: FinancialDataItem[];
    year: string;
    reportType: string;
  };
  companyB: {
    name: string;
    financialData: FinancialDataItem[];
    year: string;
    reportType: string;
  };
}

export interface AdditionalRecommendationRequest {
  companyA: {
    name: string;
    financialData: FinancialDataItem[];
  };
  companyB: {
    name: string;
    financialData: FinancialDataItem[];
  };
  analysisResult: string;
}

