import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { DemoChatService } from '../../../application/demo-chat.service';
import { ProjectsPage } from './projects.page';

describe('ProjectsPage', () => {
  let demoChat: DemoChatService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsPage],
      providers: [provideRouter([])],
    }).compileComponents();

    demoChat = TestBed.inject(DemoChatService);
  });

  it('exibe os 4 projetos na ordem esperada, com a Tina No ar e botão que abre o chat', () => {
    const openSpy = vi.spyOn(demoChat, 'open');
    const fixture = TestBed.createComponent(ProjectsPage);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const cards = Array.from(el.querySelectorAll<HTMLElement>('article.project-item'));
    const titles = cards.map((card) => card.querySelector('h3')?.textContent?.trim());
    expect(titles).toEqual([
      'Tina, assistente virtual para lojas',
      'Pedido que vira planilha e aviso',
      'Painel de vendas com resumo por IA',
      'Deploy Assistant',
    ]);

    const tinaCard = cards[0];
    expect(tinaCard.querySelector('.status-real')?.textContent?.trim()).toBe('No ar');
    expect(tinaCard.textContent).toContain('Demonstração. Não digite dados reais.');

    const openChatBtn = tinaCard.querySelector<HTMLButtonElement>('button.btn-primary');
    expect(openChatBtn?.textContent?.trim()).toBe('Conversar com a Tina');
    openChatBtn?.click();
    expect(openSpy).toHaveBeenCalledTimes(1);

    const orderCard = cards[1];
    expect(orderCard.querySelector('.status-real')?.textContent?.trim()).toBe('No ar');
    expect(orderCard.textContent).toContain('Testar simulação ao vivo');
    expect(orderCard.textContent).toContain('Demonstração com pedidos fictícios.');

    const dashboardCard = cards[2];
    expect(dashboardCard.querySelector('.status-real')?.textContent?.trim()).toBe('No ar');
    expect(dashboardCard.textContent).toContain('Abrir painel ao vivo');
    expect(dashboardCard.textContent).toContain(
      'Demonstração com dados fictícios. Nada aqui é de uma loja real.',
    );

    const buttons = Array.from(el.querySelectorAll<HTMLButtonElement>('button.filter-btn'));
    const techBtn = buttons.find((b) => b.textContent?.includes('Times de tecnologia'));
    techBtn?.click();
    fixture.detectChanges();

    const visibleCards = el.querySelectorAll('article.project-item');
    expect(visibleCards).toHaveLength(1);
    expect(visibleCards[0].textContent).toContain('Deploy Assistant');
  });
});
