
export interface DashboardData {
    users: UserStats
    drivers: DriverStats
    categories: CategoryStats
    financial: FinancialStats
  }
  
  export interface UserStats {
    genderDistribution: {
      male: number
      female: number
      other: number
    }
    ageDistribution: {
      "18-24": number
      "25-30": number
      "31-39": number
      "40-49": number
      "50-59": number
      "60+": number
    }
    rideFrequency: {
      weekly: { "1x": number; "2-3x": number; "5x+": number }
      monthly: { "1x": number; "2-3x": number; "5x+": number }
      yearly: { "1x": number; "2-3x": number; "5x+": number }
    }
    reportFrequency: {
      delay: number
      cancellation: number
      route: number
      example: number
    }
  }
  
  export interface DriverStats {
    genderDistribution: {
      male: number
      female: number
      other: number
    }
    ageDistribution: {
      "18-24": number
      "25-30": number
      "31-39": number
      "40-49": number
      "50-59": number
      "60+": number
    }
    tripFrequency: {
      weekly: { "1-5": number; "6-15": number; "16+": number }
      monthly: { "1-5": number; "6-15": number; "16+": number }
      yearly: { "1-5": number; "6-15": number; "16+": number }
    }
    ratings: {
      "5-star": number
      "4-star": number
      "3-star": number
      "2-star": number
      "1-star": number
    }
  }
  
  export interface CategoryStats {
    genderByCategory: {
      [categoryName: string]: {
        male: number
        female: number
        other: number
      }
    }
    userAgeDistribution: {
      "18-25": number
      "26-45": number
      "55+": number
    }
  }
  
  export interface FinancialStats {
    revenueByPeriod: {
      weekly: { credit: number; debit: number; pix: number; cash: number }
      monthly: { credit: number; debit: number; pix: number; cash: number }
      yearly: { credit: number; debit: number; pix: number; cash: number }
    }
    paymentMethodDistribution: {
      credit: number
      debit: number
      pix: number
      cash: number
    }
    transactionVolume: {
      total: number
      completed: number
      pending: number
      failed: number
    }
    profitMargins: {
      gross: number
      net: number
      operational: number
    }
  }
  