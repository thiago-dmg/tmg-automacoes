import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('cria o shell da aplicação com cabeçalho, conteúdo principal e rodapé', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('header.site-header')).toBeTruthy();
    expect(compiled.querySelector('main#conteudo[tabindex="-1"]')).toBeTruthy();
    expect(compiled.querySelector('footer.site-footer')).toBeTruthy();
  });

  it('mantém o link de pular para o conteúdo principal acessível', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const skipLink = compiled.querySelector<HTMLAnchorElement>('a.skip-link');

    expect(skipLink?.textContent?.trim()).toBe('Pular para o conteúdo principal');
  });
});
