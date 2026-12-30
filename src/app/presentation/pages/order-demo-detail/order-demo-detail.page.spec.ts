import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';
import { OrderDemoService } from '../../../infrastructure/order-demo.service';
import { OrderDemoDetailPage } from './order-demo-detail.page';

describe('OrderDemoDetailPage', () => {
  const sendMock = vi.fn();

  beforeEach(async () => {
    sendMock.mockReset();

    await TestBed.configureTestingModule({
      imports: [OrderDemoDetailPage],
      providers: [provideRouter([]), { provide: OrderDemoService, useValue: { send: sendMock } }],
    }).compileComponents();
  });

  it('envia o pedido fictício e exibe confirmação de registro e bloqueio de duplicidade', () => {
    sendMock
      .mockReturnValueOnce(
        of({
          ok: true,
          status: 'registrado',
          order_id: 'PED-3000',
          created_at: '2026-12-29 21:00:00',
          message: 'Pedido registrado na planilha e aviso enviado.',
        }),
      )
      .mockReturnValueOnce(
        of({
          ok: true,
          status: 'duplicado',
          order_id: 'PED-3000',
          message: 'Pedido já registrado antes. Nenhuma linha duplicada.',
        }),
      );

    const fixture = TestBed.createComponent(OrderDemoDetailPage);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Pedido que vira planilha e aviso');
    expect(el.querySelector('.status-real')?.textContent?.trim()).toBe('No ar');

    const submitBtn = el.querySelector<HTMLButtonElement>('.demo-actions button.btn-primary');
    expect(submitBtn?.textContent?.trim()).toBe('Simular pedido agora');

    submitBtn?.click();
    fixture.detectChanges();

    expect(sendMock).toHaveBeenCalledTimes(1);
    expect(el.textContent).toContain('Pedido PED-3000 registrado!');

    submitBtn?.click();
    fixture.detectChanges();

    expect(sendMock).toHaveBeenCalledTimes(2);
    expect(el.textContent).toContain('Duplicidade bloqueada (idempotência)');
  });

  it('exibe mensagem amigável se o webhook falhar', () => {
    sendMock.mockReturnValueOnce(throwError(() => new Error('network error')));

    const fixture = TestBed.createComponent(OrderDemoDetailPage);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    el.querySelector<HTMLButtonElement>('.demo-actions button.btn-primary')?.click();
    fixture.detectChanges();

    expect(el.textContent).toContain('Não foi possível conectar ao fluxo de demonstração agora.');
  });
});
