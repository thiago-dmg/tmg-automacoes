import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { environment } from '../../../../environments/environment';
import { DemoChatService } from '../../../application/demo-chat.service';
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
      title: 'Tina',
      subtitle: 'Assistente virtual',
      getStarted: 'Conversar',
      inputPlaceholder: 'Escreva sua mensagem...',
    });

    fixture.destroy();
    expect(unmountMock).toHaveBeenCalledTimes(1);
  });

  it('fecha a janela ao clicar no botão X acionando o toggle interno do @n8n/chat', async () => {
    const fixture = TestBed.createComponent(DemoChatComponent);
    fixture.detectChanges();

    await vi.waitFor(() => {
      expect(createChatMock).toHaveBeenCalledTimes(1);
    });

    const host = fixture.nativeElement.querySelector('.tmg-chat-host') as HTMLElement;
    const toggle = document.createElement('div');
    toggle.className = 'chat-window-toggle';
    const toggleSpy = vi.fn();
    toggle.addEventListener('click', toggleSpy);

    const closeBtn = document.createElement('button');
    closeBtn.className = 'chat-close-button';
    host.append(toggle, closeBtn);

    closeBtn.click();
    expect(toggleSpy).toHaveBeenCalledTimes(1);

    fixture.destroy();
  });

  it('ignora o aviso inofensivo de ResizeObserver loop disparado pelo widget', async () => {
    const fixture = TestBed.createComponent(DemoChatComponent);
    fixture.detectChanges();

    await vi.waitFor(() => {
      expect(createChatMock).toHaveBeenCalledTimes(1);
    });

    const bubbleListener = vi.fn();
    window.addEventListener('error', bubbleListener);

    window.dispatchEvent(
      new ErrorEvent('error', {
        message: 'ResizeObserver loop completed with undelivered notifications.',
        cancelable: true,
      }),
    );

    expect(bubbleListener).not.toHaveBeenCalled();

    window.removeEventListener('error', bubbleListener);
    fixture.destroy();
  });

  it('abre o chat flutuante quando DemoChatService.open() é chamado', async () => {
    const demoChat = TestBed.inject(DemoChatService);
    const fixture = TestBed.createComponent(DemoChatComponent);
    fixture.detectChanges();

    await vi.waitFor(() => {
      expect(createChatMock).toHaveBeenCalledTimes(1);
    });

    const host = fixture.nativeElement.querySelector('.tmg-chat-host') as HTMLElement;
    const chatWindow = document.createElement('div');
    chatWindow.className = 'chat-window';
    chatWindow.style.display = 'none';

    const toggle = document.createElement('div');
    toggle.className = 'chat-window-toggle';
    const toggleSpy = vi.fn();
    toggle.addEventListener('click', toggleSpy);
    host.append(chatWindow, toggle);

    demoChat.open();

    await vi.waitFor(() => {
      expect(toggleSpy).toHaveBeenCalledTimes(1);
    });

    fixture.destroy();
  });
});
