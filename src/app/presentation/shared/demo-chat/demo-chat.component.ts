import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { environment } from '../../../../environments/environment';
import { DemoChatService } from '../../../application/demo-chat.service';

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
  private readonly demoChatService = inject(DemoChatService);
  private readonly chatHost = viewChild.required<ElementRef<HTMLElement>>('chatHost');
  private chatApp?: MountableChatApp;
  private initPromise?: Promise<void>;
  private destroyed = false;

  private readonly onHostClick = (event: Event): void => {
    const target = event.target as Element | null;
    if (!target?.closest('.chat-close-button')) {
      return;
    }

    this.chatHost().nativeElement.querySelector<HTMLElement>('.chat-window-toggle')?.click();
  };

  private readonly onWindowError = (event: ErrorEvent): void => {
    if (event.message?.includes('ResizeObserver loop')) {
      event.stopImmediatePropagation();
      event.preventDefault();
    }
  };

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.destroyed = true;
      this.chatHost().nativeElement.removeEventListener('click', this.onHostClick);
      if (typeof window !== 'undefined') {
        window.removeEventListener('error', this.onWindowError, true);
      }
      this.chatApp?.unmount();
    });

    this.demoChatService.openRequests$.pipe(takeUntilDestroyed()).subscribe(() => {
      void this.openChat();
    });

    afterNextRender(() => {
      this.chatHost().nativeElement.addEventListener('click', this.onHostClick);
      window.addEventListener('error', this.onWindowError, true);
      this.scheduleInit();
    });
  }

  private scheduleInit(): void {
    const start = () => {
      void this.ensureInitialized();
    };

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      window.requestIdleCallback(start, { timeout: 1500 });
      return;
    }

    setTimeout(start, 0);
  }

  private async openChat(): Promise<void> {
    if (typeof window === 'undefined') {
      return;
    }

    await this.ensureInitialized();
    if (this.destroyed) {
      return;
    }

    const host = this.chatHost().nativeElement;
    const chatWindow = host.querySelector<HTMLElement>('.chat-window');
    const isClosed = !chatWindow || chatWindow.style.display === 'none';

    if (isClosed) {
      host.querySelector<HTMLElement>('.chat-window-toggle')?.click();
    } else {
      host.querySelector<HTMLTextAreaElement>('textarea')?.focus();
    }
  }

  private ensureInitialized(): Promise<void> {
    if (!this.initPromise) {
      this.initPromise = this.initChat();
    }
    return this.initPromise;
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
          title: 'Tina',
          subtitle: 'Assistente virtual',
          footer: '',
          getStarted: 'Conversar',
          inputPlaceholder: 'Escreva sua mensagem...',
          closeButtonTooltip: 'Fechar chat',
        },
      },
    });
  }
}
