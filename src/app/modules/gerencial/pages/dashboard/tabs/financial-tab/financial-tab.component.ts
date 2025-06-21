import { CommonModule } from "@angular/common"
import { Component, inject } from "@angular/core"
import { Subject, takeUntil } from "rxjs"
import { DashboardService } from "../../dashboard.service"
import { FinancialStats } from "../../models/dashboard.interface"


interface RevenueBarData {
  period: string
  creditHeight: number
  debitHeight: number
  pixHeight: number
  cashHeight: number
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

interface TransactionData {
  label: string
  value: number
  height: number
  color: string
}

@Component({
  selector: 'app-financial-tab',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './financial-tab.component.html',
  styleUrl: './financial-tab.component.scss'
})
export class FinancialTabComponent {
  private dashboardService = inject(DashboardService)
  private destroy$ = new Subject<void>()

  public financialData: FinancialStats | null = null
  public revenueBarsData: RevenueBarData[] = []
  public paymentChartSegments: ChartSegment[] = []
  public paymentLegend: LegendItem[] = []
  public transactionsData: TransactionData[] = []
  public profitMargins: Array<{ label: string; value: number; color: string }> = []

  ngOnInit() {
    this.loadFinancialData()
  }

  ngOnDestroy() {
    this.destroy$.next()
    this.destroy$.complete()
  }

  private loadFinancialData() {
    this.dashboardService
      .getDashboardData("2023-03-01_2023-03-09")
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => {
        this.financialData = data.financial
        this.setupRevenueBars()
        this.setupPaymentChart()
        this.setupTransactionsData()
        this.setupProfitMargins()
      })
  }

  private setupRevenueBars() {
    if (!this.financialData) return

    const maxValue = 100000 // R$ 100k max
    const maxHeight = 160 // Available height in pixels

    this.revenueBarsData = [
      {
        period: "Semana",
        creditHeight: (this.financialData.revenueByPeriod.weekly.credit / maxValue) * maxHeight,
        debitHeight: (this.financialData.revenueByPeriod.weekly.debit / maxValue) * maxHeight,
        pixHeight: (this.financialData.revenueByPeriod.weekly.pix / maxValue) * maxHeight,
        cashHeight: (this.financialData.revenueByPeriod.weekly.cash / maxValue) * maxHeight,
        total:
          this.financialData.revenueByPeriod.weekly.credit +
          this.financialData.revenueByPeriod.weekly.debit +
          this.financialData.revenueByPeriod.weekly.pix +
          this.financialData.revenueByPeriod.weekly.cash,
      },
      {
        period: "Mês",
        creditHeight: (this.financialData.revenueByPeriod.monthly.credit / maxValue) * maxHeight,
        debitHeight: (this.financialData.revenueByPeriod.monthly.debit / maxValue) * maxHeight,
        pixHeight: (this.financialData.revenueByPeriod.monthly.pix / maxValue) * maxHeight,
        cashHeight: (this.financialData.revenueByPeriod.monthly.cash / maxValue) * maxHeight,
        total:
          this.financialData.revenueByPeriod.monthly.credit +
          this.financialData.revenueByPeriod.monthly.debit +
          this.financialData.revenueByPeriod.monthly.pix +
          this.financialData.revenueByPeriod.monthly.cash,
      },
      {
        period: "Ano",
        creditHeight: (this.financialData.revenueByPeriod.yearly.credit / 1000000) * maxHeight, // Scale for yearly
        debitHeight: (this.financialData.revenueByPeriod.yearly.debit / 1000000) * maxHeight,
        pixHeight: (this.financialData.revenueByPeriod.yearly.pix / 1000000) * maxHeight,
        cashHeight: (this.financialData.revenueByPeriod.yearly.cash / 1000000) * maxHeight,
        total:
          this.financialData.revenueByPeriod.yearly.credit +
          this.financialData.revenueByPeriod.yearly.debit +
          this.financialData.revenueByPeriod.yearly.pix +
          this.financialData.revenueByPeriod.yearly.cash,
      },
    ]
  }

  private setupPaymentChart() {
    if (!this.financialData) return

    const payments = this.financialData.paymentMethodDistribution
    const total = Object.values(payments).reduce((sum, val) => sum + val, 0)
    const circumference = 188.5

    // Calculate segments
    const creditPercent = (payments.credit / total) * circumference
    const debitPercent = (payments.debit / total) * circumference
    const pixPercent = (payments.pix / total) * circumference
    const cashPercent = (payments.cash / total) * circumference

    this.paymentChartSegments = [
      {
        value: payments.credit,
        color: "#479bd2",
        strokeDasharray: `${creditPercent} ${circumference}`,
        strokeDashoffset: "0",
      },
      {
        value: payments.debit,
        color: "#5ba3d4",
        strokeDasharray: `${debitPercent} ${circumference}`,
        strokeDashoffset: `-${creditPercent}`,
      },
      {
        value: payments.pix,
        color: "#7bb8d8",
        strokeDasharray: `${pixPercent} ${circumference}`,
        strokeDashoffset: `-${creditPercent + debitPercent}`,
      },
      {
        value: payments.cash,
        color: "#c7c7c7",
        strokeDasharray: `${cashPercent} ${circumference}`,
        strokeDashoffset: `-${creditPercent + debitPercent + pixPercent}`,
      },
    ]

    this.paymentLegend = [
      { color: "#479bd2", label: "Crédito" },
      { color: "#5ba3d4", label: "Débito" },
      { color: "#7bb8d8", label: "PIX" },
      { color: "#c7c7c7", label: "Dinheiro" },
    ]
  }

  private setupTransactionsData() {
    if (!this.financialData) return

    const transactions = this.financialData.transactionVolume
    const maxValue = transactions.total

    this.transactionsData = [
      {
        label: "Concluídas",
        value: transactions.completed,
        height: (transactions.completed / maxValue) * 176,
        color: "#479bd2",
      },
      {
        label: "Pendentes",
        value: transactions.pending,
        height: (transactions.pending / maxValue) * 176,
        color: "#5ba3d4",
      },
      {
        label: "Falharam",
        value: transactions.failed,
        height: (transactions.failed / maxValue) * 176,
        color: "#c7c7c7",
      },
      {
        label: "Total",
        value: transactions.total,
        height: 176,
        color: "#479bd2",
      },
    ]
  }

  private setupProfitMargins() {
    if (!this.financialData) return

    this.profitMargins = [
      {
        label: "Margem Bruta",
        value: this.financialData.profitMargins.gross,
        color: "#479bd2",
      },
      {
        label: "Margem Líquida",
        value: this.financialData.profitMargins.net,
        color: "#5ba3d4",
      },
      {
        label: "Margem Operacional",
        value: this.financialData.profitMargins.operational,
        color: "#7bb8d8",
      },
    ]
  }

  public formatCurrency(value: number): string {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  public formatNumber(value: number): string {
    return new Intl.NumberFormat("pt-BR").format(value)
  }
}
