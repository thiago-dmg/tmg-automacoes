import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { environment } from '../../../../environments/environment';
import { DemoChatComponent } from './demo-chat.component';

const { createChatMock, unmountMock } = vi.hoisted(() => {
  const unmountMock = vi.fn();
  const createChatMock = vi.fn<(options?: Record<string, unknown>) => { unmount: () => void }>(
    () => ({ unmount: unmountMock }),
  );
  return { createChatMock, unmountMock };
});

vi.mock('@n8n/chat', () => ({
  createChat: createChatMock,
}));

describe('DemoChatComponent', () => {
  beforeEach(async () => {
    createChatMock.mockClear();
    unmountMock.mockClear();

    await TestBed.configureTestingModule({
      imports: [DemoChatComponent],
    }).compileComponents();
  });

  it('inicializa o @n8n/chat no navegador com a configuração da TMG Automações', async () => {
    const fixture = TestBed.createComponent(DemoChatComponent);
    fixture.detectChanges();

    await vi.waitFor(() => {
      expect(createChatMock).toHaveBeenCalledTimes(1);
    });

    const [options] = createChatMock.mock.calls[0];
    expect(options?.['webhookUrl']).toBe(environment.chatWebhookUrl);
    expect(options?.['mode']).toBe('window');
    expect(options?.['showWelcomeScreen']).toBe(false);
    expect(options?.['loadPreviousSession']).toBe(true);
    expect(options?.['initialMessages']).toEqual([
      'Oi! Eu sou o assistente de demonstração da TMG Automações.',
      'Isto é uma demonstração: não digite dados pessoais. Qual é a sua loja?',
    ]);
    expect((options?.['i18n'] as Record<string, Record<string, string>>)['en']).toMatchObject({
      title: 'Assistente TMG',
      subtitle: 'Demonstração com IA',
      getStarted: 'Conversar',
      inputPlaceholder: 'Escreva sua mensagem...',
    });

    fixture.destroy();
    expect(unmountMock).toHaveBeenCalledTimes(1);
  });
});
