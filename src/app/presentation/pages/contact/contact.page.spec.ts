import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { ContactService } from '../../../infrastructure/contact.service';
import { ContactPage } from './contact.page';

describe('ContactPage', () => {
  it('envia dados válidos via RxJS ContactService e limpa o formulário', async () => {
    const mockService = {
      send: vi.fn().mockReturnValue(of({ ok: true })),
    };

    await TestBed.configureTestingModule({
      imports: [ContactPage],
      providers: [provideRouter([]), { provide: ContactService, useValue: mockService }],
    }).compileComponents();

    const fixture = TestBed.createComponent(ContactPage);
    const component = fixture.componentInstance;

    component.name.set('Ana Silva');
    component.email.set('ana@empresa.com.br');
    component.message.set('Quero automatizar os pedidos da minha loja.');
    component.lgpdAccepted.set(true);

    component.submit();
    fixture.detectChanges();

    expect(mockService.send).toHaveBeenCalledTimes(1);
    expect(component.submitted()).toBe(true);
    expect(component.name()).toBe('');
  });

  it('exibe erro amigável quando o Observable retorna erro', async () => {
    const mockService = {
      send: vi.fn().mockReturnValue(throwError(() => new Error('Network error'))),
    };

    await TestBed.configureTestingModule({
      imports: [ContactPage],
      providers: [provideRouter([]), { provide: ContactService, useValue: mockService }],
    }).compileComponents();

    const fixture = TestBed.createComponent(ContactPage);
    const component = fixture.componentInstance;

    component.name.set('Ana Silva');
    component.email.set('ana@empresa.com.br');
    component.message.set('Quero automatizar os pedidos da minha loja.');
    component.lgpdAccepted.set(true);

    component.submit();
    fixture.detectChanges();

    expect(component.submitted()).toBe(false);
    expect(component.submitError()).toContain('Não foi possível enviar agora');
  });
});
