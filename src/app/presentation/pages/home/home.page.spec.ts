import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomePage } from './home.page';

describe('HomePage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renderiza o título principal, a cena com 3 radios, a foto trocável e o link para recrutadores', () => {
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent?.trim()).toBe(
      'Você não precisa mais fazer isso na mão.',
    );
    expect(el.querySelectorAll('input[type="radio"][name="sc"]')).toHaveLength(3);
    expect(el.querySelector<HTMLImageElement>('.h-photo img')?.getAttribute('src')).toBe(
      'images/thiago.jpg',
    );
    expect(el.textContent).toContain('mais de 15 anos');
    expect(el.textContent).not.toContain('Um projeto meu que já está em uso');
    expect(el.textContent).toContain('Ver um projeto técnico em uso');
  });
});
