import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { environment } from '../../../../environments/environment';

interface MountableChatApp {
  unmount(): void;
}

@Component({
  selector: 'app-demo-chat',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './demo-chat.component.html',
  styleUrl: './demo-chat.component.css',
})
export class DemoChatComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly chatHost = viewChild.required<ElementRef<HTMLElement>>('chatHost');
  private chatApp?: MountableChatApp;
  private destroyed = false;

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.destroyed = true;
      this.chatApp?.unmount();
    });

    afterNextRender(() => {
      this.scheduleInit();
    });
  }

  private scheduleInit(): void {
    const start = () => {
      void this.initChat();
    };

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      window.requestIdleCallback(start, { timeout: 1500 });
      return;
    }

    setTimeout(start, 0);
  }

  private async initChat(): Promise<void> {
    const { createChat } = await import('@n8n/chat');
    if (this.destroyed) {
      return;
    }

    this.chatApp = createChat({
      target: this.chatHost().nativeElement,
      webhookUrl: environment.chatWebhookUrl,
      mode: 'window',
      showWelcomeScreen: false,
      showWindowCloseButton: true,
      loadPreviousSession: true,
      defaultLanguage: 'en',
      initialMessages: [
        'Oi! Eu sou o assistente de demonstração da TMG Automações.',
        'Isto é uma demonstração: não digite dados pessoais. Qual é a sua loja?',
      ],
      i18n: {
        en: {
          title: 'Assistente TMG',
          subtitle: 'Demonstração com IA',
          footer: '',
          getStarted: 'Conversar',
          inputPlaceholder: 'Escreva sua mensagem...',
          closeButtonTooltip: 'Fechar chat',
        },
      },
    });
  }
}
