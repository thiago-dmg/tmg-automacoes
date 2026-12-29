import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { DemoChatService } from '../../../application/demo-chat.service';
import { TinaDetailPage } from './tina-detail.page';

describe('TinaDetailPage', () => {
  let demoChat: DemoChatService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TinaDetailPage],
      providers: [provideRouter([])],
    }).compileComponents();

    demoChat = TestBed.inject(DemoChatService);
  });

  it('exibe os detalhes da Tina e abre o chat ao clicar no botão principal', () => {
    const openSpy = vi.spyOn(demoChat, 'open');
    const fixture = TestBed.createComponent(TinaDetailPage);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Tina, assistente virtual para lojas');
    expect(el.querySelector('.status-real')?.textContent?.trim()).toBe('No ar');
    expect(el.querySelector<HTMLImageElement>('.tina-visual img')?.getAttribute('src')).toBe(
      'images/tina-ilustracao.jpg',
    );
    expect(el.textContent).toContain('Demonstração. Não digite dados reais.');

    const openBtn = el.querySelector<HTMLButtonElement>('button.btn-primary');
    expect(openBtn?.textContent?.trim()).toBe('Conversar com a Tina');
    openBtn?.click();
    expect(openSpy).toHaveBeenCalledTimes(1);
  });
});
