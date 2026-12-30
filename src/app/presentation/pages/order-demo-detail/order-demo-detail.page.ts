import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  DemoOrderPayload,
  DemoOrderResponse,
  OrderDemoService,
} from '../../../infrastructure/order-demo.service';

interface PresetOrder {
  readonly id: string;
  readonly label: string;
  readonly customer_name: string;
  readonly product: string;
  readonly category: string;
  readonly quantity: number;
  readonly total_value: number;
  readonly channel: string;
}

const PRESET_ORDERS: readonly PresetOrder[] = [
  {
    id: 'caneca',
    label: 'Canecas (Loja Virtual)',
    customer_name: 'Marina Costa (demo)',
    product: 'Caneca Cerâmica Azul',
    category: 'Casa e Cozinha',
    quantity: 2,
    total_value: 98,
    channel: 'Loja Virtual',
  },
  {
    id: 'caderno',
    label: 'Papelaria (WhatsApp)',
    customer_name: 'Carlos Lima (demo)',
    product: 'Caderno Pontilhado A5',
    category: 'Papelaria',
    quantity: 3,
    total_value: 114,
    channel: 'WhatsApp',
  },
  {
    id: 'velas',
    label: 'Decoração (Instagram)',
    customer_name: 'Lúcia Souza (demo)',
    product: 'Kit Velas Aromáticas',
    category: 'Decoração',
    quantity: 1,
    total_value: 145,
    channel: 'Instagram',
  },
];

function generateOrderCode(): string {
  const num = 2000 + Math.floor(Math.random() * 7000);
  return `PED-${num}`;
}

@Component({
  selector: 'app-order-demo-detail-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './order-demo-detail.page.html',
  styleUrl: './order-demo-detail.page.css',
})
export class OrderDemoDetailPage {
  private readonly orderDemo = inject(OrderDemoService);

  protected readonly presets = PRESET_ORDERS;
  protected readonly selectedPresetId = signal(PRESET_ORDERS[0].id);
  protected readonly orderCode = signal('PED-2041');
  protected readonly sending = signal(false);
  protected readonly result = signal<DemoOrderResponse | null>(null);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly lastSentOrderId = signal<string | null>(null);

  constructor() {
    afterNextRender(() => {
      this.orderCode.set(generateOrderCode());
    });
  }

  protected readonly selectedPreset = computed(
    () => this.presets.find((item) => item.id === this.selectedPresetId()) ?? this.presets[0],
  );

  protected readonly currentPayload = computed<DemoOrderPayload>(() => {
    const preset = this.selectedPreset();
    return {
      order_id: this.orderCode(),
      customer_name: preset.customer_name,
      product: preset.product,
      category: preset.category,
      quantity: preset.quantity,
      total_value: preset.total_value,
      channel: preset.channel,
    };
  });

  protected selectPreset(id: string): void {
    this.selectedPresetId.set(id);
    this.generateNewCode();
  }

  protected generateNewCode(): void {
    this.orderCode.set(generateOrderCode());
    this.result.set(null);
    this.errorMessage.set(null);
    this.lastSentOrderId.set(null);
  }

  protected sendOrder(): void {
    if (this.sending()) {
      return;
    }

    const payload = this.currentPayload();
    this.sending.set(true);
    this.errorMessage.set(null);

    this.orderDemo.send(payload).subscribe({
      next: (res) => {
        this.sending.set(false);
        this.result.set(res);
        if (res.ok) {
          this.lastSentOrderId.set(res.order_id ?? payload.order_id);
        }
      },
      error: () => {
        this.sending.set(false);
        this.errorMessage.set(
          'Não foi possível conectar ao fluxo de demonstração agora. Tente novamente em instantes.',
        );
      },
    });
  }
}
