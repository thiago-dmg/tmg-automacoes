import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface SalesIndicators {
  readonly faturamento: number;
  readonly pedidos: number;
  readonly ticketMedio: number;
  readonly variacaoPercentual: number;
}

export interface SalesByChannel {
  readonly canal: string;
  readonly faturamento: number;
  readonly pedidos: number;
}

export interface SalesByCategory {
  readonly categoria: string;
  readonly faturamento: number;
  readonly pedidos: number;
}

export interface RecentSaleOrder {
  readonly pedido: string;
  readonly data: string;
  readonly canal: string;
  readonly categoria: string;
  readonly valor: number;
  readonly cliente: string;
}

export interface SalesDashboardDataResponse {
  readonly indicadores: SalesIndicators;
  readonly porCanal: readonly SalesByChannel[];
  readonly porCategoria: readonly SalesByCategory[];
  readonly ultimosPedidos: readonly RecentSaleOrder[];
  readonly resumo: string;
  readonly limiteAtingido: false;
}

export interface SalesDashboardLimitResponse {
  readonly limiteAtingido: true;
  readonly mensagem: string;
}

export type SalesDashboardResponse = SalesDashboardDataResponse | SalesDashboardLimitResponse;

@Injectable({ providedIn: 'root' })
export class SalesDashboardService {
  private readonly http = inject(HttpClient);

  generateSummary(): Observable<SalesDashboardResponse> {
    return this.http.post<SalesDashboardResponse>(environment.salesDashboardWebhookUrl, {});
  }
}
