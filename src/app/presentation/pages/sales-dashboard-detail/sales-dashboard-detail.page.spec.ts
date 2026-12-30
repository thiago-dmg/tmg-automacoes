import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Subject, of, throwError } from 'rxjs';
import { vi } from 'vitest';
import {
  SalesDashboardResponse,
  SalesDashboardService,
} from '../../../infrastructure/sales-dashboard.service';
import { SalesDashboardDetailPage } from './sales-dashboard-detail.page';

describe('SalesDashboardDetailPage', () => {
  const generateMock = vi.fn();

  beforeEach(async () => {
    generateMock.mockReset();

    await TestBed.configureTestingModule({
      imports: [SalesDashboardDetailPage],
      providers: [
        provideRouter([]),
        { provide: SalesDashboardService, useValue: { generateSummary: generateMock } },
      ],
    }).compileComponents();
  });

  it('mostra o aviso fixo, o estado de carregamento e renderiza indicadores, barras, tabela e resumo da IA', () => {
    const response$ = new Subject<SalesDashboardResponse>();
    generateMock.mockReturnValueOnce(response$.asObservable());

    const fixture = TestBed.createComponent(SalesDashboardDetailPage);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.textContent).toContain(
      'Demonstração com dados fictícios. Nada aqui é de uma loja real.',
    );

    const triggerBtn = el.querySelector<HTMLButtonElement>('.trigger-bar button.btn-primary');
    expect(triggerBtn?.textContent?.trim()).toBe('Gerar resumo da semana');

    triggerBtn?.click();
    fixture.detectChanges();
    expect(el.textContent).toContain('A IA está lendo as vendas...');

    response$.next({
      indicadores: {
        faturamento: 5049,
        pedidos: 19,
        ticketMedio: 265.74,
        variacaoPercentual: 31.7,
      },
      porCanal: [
        { canal: 'Site', faturamento: 2217.9, pedidos: 7 },
        { canal: 'Instagram', faturamento: 1400.9, pedidos: 5 },
      ],
      porCategoria: [
        { categoria: 'Roupas', faturamento: 2300.3, pedidos: 9 },
        { categoria: 'Bolsas', faturamento: 1412, pedidos: 4 },
      ],
      ultimosPedidos: [
        {
          pedido: 'PED-2060',
          data: '2026-12-30',
          canal: 'WhatsApp',
          categoria: 'Calçados',
          valor: 289.9,
          cliente: 'Cliente Exemplo 60',
        },
      ],
      resumo: 'As vendas subiram 31,7% na semana. Dados fictícios de demonstração.',
      limiteAtingido: false,
    });
    response$.complete();
    fixture.detectChanges();

    expect(el.textContent).toContain('19');
    expect(el.textContent).toContain('+31,7%');
    expect(el.querySelector('.variation-up')).toBeTruthy();
    expect(el.textContent).toContain('Site');
    expect(el.textContent).toContain('Roupas');
    expect(el.textContent).toContain('PED-2060');
    expect(el.textContent).toContain('30/12/2026');
    expect(el.textContent).toContain('As vendas subiram 31,7% na semana.');
  });

  it('exibe a mensagem do servidor quando o limite diário é atingido', () => {
    generateMock.mockReturnValueOnce(
      of({
        limiteAtingido: true,
        mensagem: 'Hoje já geramos todos os resumos desta demonstração. Volte amanhã.',
      }),
    );

    const fixture = TestBed.createComponent(SalesDashboardDetailPage);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    el.querySelector<HTMLButtonElement>('.trigger-bar button.btn-primary')?.click();
    fixture.detectChanges();

    expect(el.textContent).toContain(
      'Hoje já geramos todos os resumos desta demonstração. Volte amanhã.',
    );
  });

  it('exibe mensagem amigável em caso de erro de rede', () => {
    generateMock.mockReturnValueOnce(throwError(() => new Error('timeout')));

    const fixture = TestBed.createComponent(SalesDashboardDetailPage);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    el.querySelector<HTMLButtonElement>('.trigger-bar button.btn-primary')?.click();
    fixture.detectChanges();

    expect(el.textContent).toContain('Não foi possível carregar o painel agora.');
  });
});
