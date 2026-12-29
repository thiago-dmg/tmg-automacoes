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

  it('renderiza o título principal, a cena com 3 radios e a seção Sobre mim voltada a clientes', () => {
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const about = el.querySelector('#sobre-mim');

    expect(el.querySelector('h1')?.textContent?.trim()).toBe(
      'Você não precisa mais fazer isso na mão.',
    );
    expect(el.querySelectorAll('input[type="radio"][name="sc"]')).toHaveLength(3);
    expect(el.querySelector<HTMLImageElement>('.h-photo img')?.getAttribute('src')).toBe(
      'images/thiago.jpg',
    );
    expect(about?.textContent).toContain('Trabalho com tecnologia há mais de 15 anos');
    expect(about?.textContent).toContain('Contar o que me atrapalha');
    expect(about?.textContent).toContain('Ver projetos');
    expect(about?.textContent).toContain('LinkedIn');
    expect(about?.textContent).not.toContain('Você é recrutador?');
    expect(about?.textContent).not.toContain('Ver um projeto técnico em uso');
    expect(about?.textContent).not.toContain('GitHub');
  });
});
