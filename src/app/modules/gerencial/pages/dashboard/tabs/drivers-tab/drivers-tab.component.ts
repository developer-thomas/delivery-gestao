import { CommonModule } from "@angular/common"
import { Component, inject } from "@angular/core"
import { Subject, takeUntil } from "rxjs"
import { DashboardService } from "../../dashboard.service"
import { DriverStats } from "../../models/dashboard.interface"

interface ChartSegment {
  value: number
  color: string
  strokeDasharray: string
  strokeDashoffset: string
}

interface LegendItem {
  color: string
  label: string
}

@Component({
  selector: 'app-drivers-tab',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './drivers-tab.component.html',
  styleUrl: './drivers-tab.component.scss'
})
export class DriversTabComponent {
  private dashboardService = inject(DashboardService)
  private destroy$ = new Subject<void>()

  public driversData: DriverStats | null = null
  public genderChartSegments: ChartSegment[] = []
  public genderLegend: LegendItem[] = []
  public ageChartSegments: ChartSegment[] = []
  public ageLegend: LegendItem[] = []
  public ratingsData: Array<{ label: string; value: number; height: number }> = []

  ngOnInit() {
    this.loadDriversData()
  }

  ngOnDestroy() {
    this.destroy$.next()
    this.destroy$.complete()
  }

  private loadDriversData() {
    this.dashboardService
      .getDashboardData("2023-03-01_2023-03-09")
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => {
        this.driversData = data.drivers
        this.setupGenderChart()
        this.setupAgeChart()
        this.setupRatingsData()
      })
  }

  private setupGenderChart() {
    if (!this.driversData) return

    const { male, female, other } = this.driversData.genderDistribution
    const total = male + female + other
    const circumference = 188.5

    // Calculate segments
    const malePercent = (male / total) * circumference
    const femalePercent = (female / total) * circumference
    const otherPercent = (other / total) * circumference

    this.genderChartSegments = [
      {
        value: male,
        color: "#479bd2",
        strokeDasharray: `${malePercent} ${circumference}`,
        strokeDashoffset: "0",
      },
      {
        value: female,
        color: "#5ba3d4",
        strokeDasharray: `${femalePercent} ${circumference}`,
        strokeDashoffset: `-${malePercent}`,
      },
      {
        value: other,
        color: "#c7c7c7",
        strokeDasharray: `${otherPercent} ${circumference}`,
        strokeDashoffset: `-${malePercent + femalePercent}`,
      },
    ]

    this.genderLegend = [
      { color: "#479bd2", label: "Homens" },
      { color: "#5ba3d4", label: "Mulheres" },
      { color: "#c7c7c7", label: "Outros" },
    ]
  }

  private setupAgeChart() {
    if (!this.driversData) return

    const ages = this.driversData.ageDistribution
    const total = Object.values(ages).reduce((sum, val) => sum + val, 0)
    const circumference = 188.5

    // Focus on main age groups
    const age25_30 = ages["25-30"]
    const age31_39 = ages["31-39"]
    const othersSum = ages["18-24"] + ages["40-49"] + ages["50-59"] + ages["60+"]

    const age25_30Percent = (age25_30 / total) * circumference
    const age31_39Percent = (age31_39 / total) * circumference
    const othersPercent = (othersSum / total) * circumference

    this.ageChartSegments = [
      {
        value: age25_30,
        color: "#479bd2",
        strokeDasharray: `${age25_30Percent} ${circumference}`,
        strokeDashoffset: "0",
      },
      {
        value: age31_39,
        color: "#5ba3d4",
        strokeDasharray: `${age31_39Percent} ${circumference}`,
        strokeDashoffset: `-${age25_30Percent}`,
      },
      {
        value: othersSum,
        color: "#c7c7c7",
        strokeDasharray: `${othersPercent} ${circumference}`,
        strokeDashoffset: `-${age25_30Percent + age31_39Percent}`,
      },
    ]

    this.ageLegend = [
      { color: "#479bd2", label: "25 a 30 anos" },
      { color: "#5ba3d4", label: "31 a 39 anos" },
      { color: "#c7c7c7", label: "18 a 24 anos" },
      { color: "#c7c7c7", label: "40 a 49 anos" },
      { color: "#c7c7c7", label: "50 a 59 anos" },
      { color: "#c7c7c7", label: "60+" },
    ]
  }

  private setupRatingsData() {
    if (!this.driversData) return

    const ratings = this.driversData.ratings
    const maxValue = Math.max(...Object.values(ratings))

    this.ratingsData = [
      {
        label: "5 ★",
        value: ratings["5-star"],
        height: (ratings["5-star"] / maxValue) * 176, // 176px is max height
      },
      {
        label: "4 ★",
        value: ratings["4-star"],
        height: (ratings["4-star"] / maxValue) * 176,
      },
      {
        label: "3 ★",
        value: ratings["3-star"],
        height: (ratings["3-star"] / maxValue) * 176,
      },
      {
        label: "2 ★",
        value: ratings["2-star"],
        height: (ratings["2-star"] / maxValue) * 176,
      },
      {
        label: "1 ★",
        value: ratings["1-star"],
        height: (ratings["1-star"] / maxValue) * 176,
      },
    ]
  }

  public getTripBarHeight(value: number, type: "high" | "medium" | "low"): number {
    const maxHeight = 40 // Total available height for each segment
    const baseHeights = { high: 24, medium: 12, low: 8 }
    return Math.max(baseHeights[type], (value / 100) * maxHeight)
  }

  public getTotalTrips(period: "weekly" | "monthly" | "yearly"): number {
    if (!this.driversData) return 0
    const trips = this.driversData.tripFrequency[period]
    return trips["1-5"] + trips["6-15"] + trips["16+"]
  }

  public formatNumber(value: number): string {
    return value.toString().padStart(7, "0")
  }
}
