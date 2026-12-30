import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface DemoOrderPayload {
  readonly order_id: string;
  readonly customer_name: string;
  readonly product: string;
  readonly category: string;
  readonly quantity: number;
  readonly total_value: number;
  readonly channel: string;
}

export interface DemoOrderResponse {
  readonly ok: boolean;
  readonly status: 'registrado' | 'duplicado' | 'invalido';
  readonly order_id?: string;
  readonly created_at?: string;
  readonly message: string;
}

@Injectable({ providedIn: 'root' })
export class OrderDemoService {
  private readonly http = inject(HttpClient);

  send(payload: DemoOrderPayload): Observable<DemoOrderResponse> {
    return this.http.post<DemoOrderResponse>(environment.orderDemoWebhookUrl, payload);
  }
}
