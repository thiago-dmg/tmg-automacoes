import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HttpContactGateway } from '../../../infrastructure/http-contact.gateway';
import { ContactPage } from './contact.page';

describe('ContactPage', () => {
  it('envia dados válidos pelo gateway e exibe mensagem de sucesso', async () => {
    const mockGateway = {
      send: vi.fn().mockResolvedValue({ ok: true }),
    };

    await TestBed.configureTestingModule({
      imports: [ContactPage],
      providers: [provideRouter([]), { provide: HttpContactGateway, useValue: mockGateway }],
    }).compileComponents();

    const fixture = TestBed.createComponent(ContactPage);
    const component = fixture.componentInstance;

    component.name.set('Ana Silva');
    component.email.set('ana@empresa.com.br');
    component.message.set('Quero automatizar os pedidos da minha loja.');
    component.lgpdAccepted.set(true);

    await component.submit();
    fixture.detectChanges();

    expect(mockGateway.send).toHaveBeenCalledTimes(1);
    expect(component.submitted()).toBe(true);
    expect(component.name()).toBe('');
  });

  it('exibe erro amigável quando o gateway falha', async () => {
    const mockGateway = {
      send: vi.fn().mockResolvedValue({ ok: false, error: 'Erro temporário no envio.' }),
    };

    await TestBed.configureTestingModule({
      imports: [ContactPage],
      providers: [provideRouter([]), { provide: HttpContactGateway, useValue: mockGateway }],
    }).compileComponents();

    const fixture = TestBed.createComponent(ContactPage);
    const component = fixture.componentInstance;

    component.name.set('Ana Silva');
    component.email.set('ana@empresa.com.br');
    component.message.set('Quero automatizar os pedidos da minha loja.');
    component.lgpdAccepted.set(true);

    await component.submit();
    fixture.detectChanges();

    expect(component.submitted()).toBe(false);
    expect(component.submitError()).toBe('Erro temporário no envio.');
  });
});
