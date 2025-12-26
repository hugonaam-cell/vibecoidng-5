import { FinancialDataItem, ProcessedFinancialData, TimeSeriesData, InvestorMetrics } from '@/types/financial';

export function formatAmount(amount: string | number): number {
  if (typeof amount === 'number') return amount;
  
  // Remove commas and convert to number
  const numStr = amount.replace(/,/g, '');
  return parseFloat(numStr) || 0;
}

export function formatAmountDisplay(amount: number): string {
  // Convert to 억원 (hundred million KRW)
  const inHundredMillion = amount / 100000000;
  
  if (inHundredMillion >= 10000) {
    // Convert to 조원 (trillion KRW)
    const inTrillion = inHundredMillion / 10000;
    return `${inTrillion.toFixed(2)}조원`;
  }
  
  return `${inHundredMillion.toFixed(0)}억원`;
}

export function processFinancialData(
  data: FinancialDataItem[],
  fsDiv: 'CFS' | 'OFS'
): ProcessedFinancialData {
  // Filter by financial statement type
  const filteredData = data.filter(item => item.fs_div === fsDiv);

  // Extract balance sheet data
  const balanceSheetData = filteredData.filter(item => item.sj_div === 'BS');
  const incomeStatementData = filteredData.filter(item => item.sj_div === 'IS');

  // Helper function to find account by name
  const findAccount = (items: FinancialDataItem[], accountName: string) => {
    return items.find(item => item.account_nm === accountName);
  };

  // Balance Sheet
  const assets = findAccount(balanceSheetData, '자산총계');
  const liabilities = findAccount(balanceSheetData, '부채총계');
  const equity = findAccount(balanceSheetData, '자본총계');

  const balanceSheet = {
    assets: createTimeSeriesData(assets, '자산총계'),
    liabilities: createTimeSeriesData(liabilities, '부채총계'),
    equity: createTimeSeriesData(equity, '자본총계'),
  };

  // Income Statement
  const revenue = findAccount(incomeStatementData, '매출액');
  const operatingProfit = findAccount(incomeStatementData, '영업이익');
  const netIncome = findAccount(incomeStatementData, '당기순이익(손실)') || 
                    findAccount(incomeStatementData, '당기순이익');

  const incomeStatement = {
    revenue: createTimeSeriesData(revenue, '매출액'),
    operatingProfit: createTimeSeriesData(operatingProfit, '영업이익'),
    netIncome: createTimeSeriesData(netIncome, '당기순이익'),
  };

  // Calculate ratios (extended version)
  const ratios = calculateRatios(assets, liabilities, equity, revenue, operatingProfit, netIncome);

  return {
    balanceSheet,
    incomeStatement,
    ratios,
    rawData: filteredData,
  };
}

function createTimeSeriesData(
  item: FinancialDataItem | undefined,
  label: string
): TimeSeriesData[] {
  if (!item) return [];

  const result: TimeSeriesData[] = [];

  // Add data points if they exist
  if (item.bfefrmtrm_amount) {
    result.push({
      period: item.bfefrmtrm_nm || '전전기',
      [label]: formatAmount(item.bfefrmtrm_amount) / 100000000, // Convert to 억원
      label: item.bfefrmtrm_dt || '',
    });
  }

  if (item.frmtrm_amount) {
    result.push({
      period: item.frmtrm_nm || '전기',
      [label]: formatAmount(item.frmtrm_amount) / 100000000,
      label: item.frmtrm_dt || '',
    });
  }

  if (item.thstrm_amount) {
    result.push({
      period: item.thstrm_nm || '당기',
      [label]: formatAmount(item.thstrm_amount) / 100000000,
      label: item.thstrm_dt || '',
    });
  }

  return result;
}

function calculateRatios(
  assets: FinancialDataItem | undefined,
  liabilities: FinancialDataItem | undefined,
  equity: FinancialDataItem | undefined,
  revenue?: FinancialDataItem | undefined,
  operatingProfit?: FinancialDataItem | undefined,
  netIncome?: FinancialDataItem | undefined
) {
  const ratios: any = {};

  if (assets && liabilities && equity) {
    const totalAssets = formatAmount(assets.thstrm_amount);
    const totalLiabilities = formatAmount(liabilities.thstrm_amount);
    const totalEquity = formatAmount(equity.thstrm_amount);
    
    // Debt ratio (부채비율)
    ratios.debtRatio = totalEquity > 0 ? (totalLiabilities / totalEquity) * 100 : 0;
    
    // Equity ratio (자기자본비율)
    ratios.equityRatio = totalAssets > 0 ? (totalEquity / totalAssets) * 100 : 0;
    
    // ROE (자기자본이익률)
    if (netIncome) {
      const netIncomeAmount = formatAmount(netIncome.thstrm_amount);
      ratios.roe = totalEquity > 0 ? (netIncomeAmount / totalEquity) * 100 : 0;
    }
    
    // ROA (총자산이익률)
    if (netIncome) {
      const netIncomeAmount = formatAmount(netIncome.thstrm_amount);
      ratios.roa = totalAssets > 0 ? (netIncomeAmount / totalAssets) * 100 : 0;
    }
  }

  // Operating margin (영업이익률)
  if (revenue && operatingProfit) {
    const revenueAmount = formatAmount(revenue.thstrm_amount);
    const opProfitAmount = formatAmount(operatingProfit.thstrm_amount);
    ratios.operatingMargin = revenueAmount > 0 ? (opProfitAmount / revenueAmount) * 100 : 0;
  }

  // Net margin (순이익률)
  if (revenue && netIncome) {
    const revenueAmount = formatAmount(revenue.thstrm_amount);
    const netIncomeAmount = formatAmount(netIncome.thstrm_amount);
    ratios.netMargin = revenueAmount > 0 ? (netIncomeAmount / revenueAmount) * 100 : 0;
  }

  return ratios;
}

export function mergeTimeSeriesData(
  datasets: TimeSeriesData[][]
): TimeSeriesData[] {
  if (datasets.length === 0) return [];

  // Get all unique periods
  const periods = new Set<string>();
  datasets.forEach(dataset => {
    dataset.forEach(item => periods.add(item.period));
  });

  // Merge data by period
  return Array.from(periods).map(period => {
    const merged: TimeSeriesData = { period };
    
    datasets.forEach(dataset => {
      const item = dataset.find(d => d.period === period);
      if (item) {
        Object.keys(item).forEach(key => {
          if (key !== 'period') {
            merged[key] = item[key];
          }
        });
      }
    });

    return merged;
  });
}

// Calculate investor metrics for comparison
export function calculateInvestorMetrics(
  data: FinancialDataItem[],
  fsDiv: 'CFS' | 'OFS'
): InvestorMetrics {
  const filteredData = data.filter(item => item.fs_div === fsDiv);
  const balanceSheetData = filteredData.filter(item => item.sj_div === 'BS');
  const incomeStatementData = filteredData.filter(item => item.sj_div === 'IS');

  const findAccount = (items: FinancialDataItem[], accountName: string) => {
    return items.find(item => item.account_nm === accountName);
  };

  const assets = findAccount(balanceSheetData, '자산총계');
  const liabilities = findAccount(balanceSheetData, '부채총계');
  const equity = findAccount(balanceSheetData, '자본총계');
  const revenue = findAccount(incomeStatementData, '매출액');
  const operatingProfit = findAccount(incomeStatementData, '영업이익');
  const netIncome = findAccount(incomeStatementData, '당기순이익(손실)') || 
                    findAccount(incomeStatementData, '당기순이익');

  const metrics: InvestorMetrics = {
    roe: 0,
    roa: 0,
    operatingMargin: 0,
    netMargin: 0,
    debtRatio: 0,
    equityRatio: 0,
    revenueGrowth: 0,
    operatingProfitGrowth: 0,
    netIncomeGrowth: 0,
  };

  // Calculate ratios
  if (assets && liabilities && equity) {
    const totalAssets = formatAmount(assets.thstrm_amount);
    const totalLiabilities = formatAmount(liabilities.thstrm_amount);
    const totalEquity = formatAmount(equity.thstrm_amount);

    metrics.debtRatio = totalEquity > 0 ? (totalLiabilities / totalEquity) * 100 : 0;
    metrics.equityRatio = totalAssets > 0 ? (totalEquity / totalAssets) * 100 : 0;

    if (netIncome) {
      const netIncomeAmount = formatAmount(netIncome.thstrm_amount);
      metrics.roe = totalEquity > 0 ? (netIncomeAmount / totalEquity) * 100 : 0;
      metrics.roa = totalAssets > 0 ? (netIncomeAmount / totalAssets) * 100 : 0;
    }
  }

  // Calculate margins
  if (revenue && operatingProfit) {
    const revenueAmount = formatAmount(revenue.thstrm_amount);
    const opProfitAmount = formatAmount(operatingProfit.thstrm_amount);
    metrics.operatingMargin = revenueAmount > 0 ? (opProfitAmount / revenueAmount) * 100 : 0;
  }

  if (revenue && netIncome) {
    const revenueAmount = formatAmount(revenue.thstrm_amount);
    const netIncomeAmount = formatAmount(netIncome.thstrm_amount);
    metrics.netMargin = revenueAmount > 0 ? (netIncomeAmount / revenueAmount) * 100 : 0;
  }

  // Calculate growth rates
  if (revenue) {
    const current = formatAmount(revenue.thstrm_amount);
    const previous = formatAmount(revenue.frmtrm_amount);
    metrics.revenueGrowth = previous > 0 ? ((current - previous) / previous) * 100 : 0;
  }

  if (operatingProfit) {
    const current = formatAmount(operatingProfit.thstrm_amount);
    const previous = formatAmount(operatingProfit.frmtrm_amount);
    metrics.operatingProfitGrowth = previous > 0 ? ((current - previous) / previous) * 100 : 0;
  }

  if (netIncome) {
    const current = formatAmount(netIncome.thstrm_amount);
    const previous = formatAmount(netIncome.frmtrm_amount);
    metrics.netIncomeGrowth = previous > 0 ? ((current - previous) / previous) * 100 : 0;
  }

  return metrics;
}

