import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  SalesDashboardDataResponse,
  SalesDashboardService,
} from '../../../infrastructure/sales-dashboard.service';

const BRL_FORMATTER = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

@Component({
  selector: 'app-sales-dashboard-detail-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sales-dashboard-detail.page.html',
  styleUrl: './sales-dashboard-detail.page.css',
})
export class SalesDashboardDetailPage {
  private readonly salesDashboard = inject(SalesDashboardService);

  protected readonly loading = signal(false);
  protected readonly data = signal<SalesDashboardDataResponse | null>(null);
  protected readonly limitMessage = signal<string | null>(null);
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly maxChannelRevenue = computed(() => {
    const items = this.data()?.porCanal ?? [];
    return items.reduce((max, item) => Math.max(max, item.faturamento), 0) || 1;
  });

  protected readonly maxCategoryRevenue = computed(() => {
    const items = this.data()?.porCategoria ?? [];
    return items.reduce((max, item) => Math.max(max, item.faturamento), 0) || 1;
  });

  protected generateSummary(): void {
    if (this.loading()) {
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);
    this.limitMessage.set(null);

    this.salesDashboard.generateSummary().subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.limiteAtingido) {
          this.limitMessage.set(
            res.mensagem || 'Hoje já geramos todos os resumos desta demonstração. Volte amanhã.',
          );
          return;
        }
        this.data.set(res);
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set(
          'Não foi possível carregar o painel agora. Tente novamente em alguns instantes.',
        );
      },
    });
  }

  protected formatCurrency(value: number): string {
    return BRL_FORMATTER.format(Number(value) || 0);
  }

  protected formatVariation(value: number): string {
    const rounded = (Number(value) || 0).toFixed(1).replace('.', ',');
    return value > 0 ? `+${rounded}%` : `${rounded}%`;
  }

  protected formatDate(isoDate: string): string {
    const parts = isoDate.split('-');
    if (parts.length !== 3) {
      return isoDate;
    }
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  protected barWidth(value: number, max: number): number {
    if (max <= 0) {
      return 0;
    }
    return Math.min(100, Math.max(4, Math.round((value / max) * 100)));
  }
}
