import { CommonModule } from "@angular/common"
import { Component, inject } from "@angular/core"
import { Subject, takeUntil } from "rxjs"
import { DashboardService } from "../../dashboard.service"
import { CategoryStats } from "../../models/dashboard.interface"

interface CategoryBarData {
  name: string
  maleHeight: number
  femaleHeight: number
  otherHeight: number
  total: number
}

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
  selector: 'app-categories-tab',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories-tab.component.html',
  styleUrl: './categories-tab.component.scss'
})
export class CategoriesTabComponent {
  private dashboardService = inject(DashboardService)
  private destroy$ = new Subject<void>()

  public categoriesData: CategoryStats | null = null
  public categoryBarsData: CategoryBarData[] = []
  public ageChartSegments: ChartSegment[] = []
  public ageLegend: LegendItem[] = []

  ngOnInit() {
    this.loadCategoriesData()
  }

  ngOnDestroy() {
    this.destroy$.next()
    this.destroy$.complete()
  }

  private loadCategoriesData() {
    this.dashboardService
      .getDashboardData("2023-03-01_2023-03-09")
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => {
        this.categoriesData = data.categories
        this.setupCategoryBars()
        this.setupAgeChart()
      })
  }

  private setupCategoryBars() {
    if (!this.categoriesData) return

    const maxValue = 250 // Based on Y-axis max
    const maxHeight = 160 // Available height in pixels

    this.categoryBarsData = Object.entries(this.categoriesData.genderByCategory).map(([categoryName, genderData]) => {
      const total = genderData.male + genderData.female + genderData.other

      return {
        name: categoryName,
        maleHeight: (genderData.male / maxValue) * maxHeight,
        femaleHeight: (genderData.female / maxValue) * maxHeight,
        otherHeight: (genderData.other / maxValue) * maxHeight,
        total,
      }
    })
  }

  private setupAgeChart() {
    if (!this.categoriesData) return

    const ages = this.categoriesData.userAgeDistribution
    const total = Object.values(ages).reduce((sum, val) => sum + val, 0)
    const circumference = 188.5

    // Calculate segments
    const age18_25Percent = (ages["18-25"] / total) * circumference
    const age26_45Percent = (ages["26-45"] / total) * circumference
    const age55PlusPercent = (ages["55+"] / total) * circumference

    this.ageChartSegments = [
      {
        value: ages["18-25"],
        color: "#479bd2",
        strokeDasharray: `${age18_25Percent} ${circumference}`,
        strokeDashoffset: "0",
      },
      {
        value: ages["26-45"],
        color: "#5ba3d4",
        strokeDasharray: `${age26_45Percent} ${circumference}`,
        strokeDashoffset: `-${age18_25Percent}`,
      },
      {
        value: ages["55+"],
        color: "#c7c7c7",
        strokeDasharray: `${age55PlusPercent} ${circumference}`,
        strokeDashoffset: `-${age18_25Percent + age26_45Percent}`,
      },
    ]

    this.ageLegend = [
      { color: "#479bd2", label: "18 a 25 anos" },
      { color: "#5ba3d4", label: "26 a 45 anos" },
      { color: "#c7c7c7", label: "55+" },
    ]
  }

  public formatNumber(value: number): string {
    return value.toString().padStart(7, "0")
  }
}
