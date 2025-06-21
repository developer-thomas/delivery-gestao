import { Injectable } from "@angular/core"
import { Observable, of, delay, map } from "rxjs"
import { DashboardData, DriverStats, CategoryStats, FinancialStats } from "./models/dashboard.interface"

@Injectable({
  providedIn: "root",
})
export class DashboardService {
  constructor() {}

  getDashboardData(dateRange: string): Observable<DashboardData> {
    const mockData: DashboardData = {
      users: {
        genderDistribution: {
          male: 60,
          female: 30,
          other: 10,
        },
        ageDistribution: {
          "18-24": 25,
          "25-30": 35,
          "31-39": 20,
          "40-49": 12,
          "50-59": 5,
          "60+": 3,
        },
        rideFrequency: {
          weekly: { "1x": 40, "2-3x": 35, "5x+": 25 },
          monthly: { "1x": 45, "2-3x": 30, "5x+": 25 },
          yearly: { "1x": 50, "2-3x": 25, "5x+": 25 },
        },
        reportFrequency: {
          delay: 120,
          cancellation: 150,
          route: 180,
          example: 200,
        },
      },
      drivers: {
        genderDistribution: {
          male: 70,
          female: 20,
          other: 10,
        },
        ageDistribution: {
          "18-24": 15,
          "25-30": 45,
          "31-39": 30,
          "40-49": 8,
          "50-59": 2,
          "60+": 0,
        },
        tripFrequency: {
          weekly: { "1-5": 20, "6-15": 35, "16+": 45 },
          monthly: { "1-5": 15, "6-15": 30, "16+": 55 },
          yearly: { "1-5": 10, "6-15": 25, "16+": 65 },
        },
        ratings: {
          "5-star": 250,
          "4-star": 180,
          "3-star": 80,
          "2-star": 40,
          "1-star": 15,
        },
      },
      categories: {
        genderByCategory: {
          "Categoria 1": {
            male: 80,
            female: 120,
            other: 50,
          },
          "Categoria 2": {
            male: 90,
            female: 110,
            other: 45,
          },
          "Categoria 3": {
            male: 85,
            female: 115,
            other: 55,
          },
        },
        userAgeDistribution: {
          "18-25": 45,
          "26-45": 40,
          "55+": 15,
        },
      },
      financial: {
        revenueByPeriod: {
          weekly: { credit: 15000, debit: 12000, pix: 18000, cash: 8000 },
          monthly: { credit: 65000, debit: 48000, pix: 72000, cash: 25000 },
          yearly: { credit: 780000, debit: 576000, pix: 864000, cash: 300000 },
        },
        paymentMethodDistribution: {
          credit: 35,
          debit: 25,
          pix: 30,
          cash: 10,
        },
        transactionVolume: {
          total: 15420,
          completed: 14250,
          pending: 890,
          failed: 280,
        },
        profitMargins: {
          gross: 28.5,
          net: 18.2,
          operational: 22.8,
        },
      },
    }

    return of(mockData).pipe(delay(500))
  }

  getDriversData(dateRange: string): Observable<DriverStats> {
    return this.getDashboardData(dateRange).pipe(
      delay(300),
      map((data) => data.drivers),
    )
  }

  getCategoriesData(dateRange: string): Observable<CategoryStats> {
    return this.getDashboardData(dateRange).pipe(
      delay(300),
      map((data) => data.categories),
    )
  }

  getFinancialData(dateRange: string): Observable<FinancialStats> {
    return this.getDashboardData(dateRange).pipe(
      delay(300),
      map((data) => data.financial),
    )
  }

  exportDashboardData(dateRange: string, format: "pdf" | "excel"): Observable<Blob> {
    // Simular export de dados
    const mockBlob = new Blob(["Dashboard data"], { type: "application/octet-stream" })
    return of(mockBlob).pipe(delay(2000))
  }
}
