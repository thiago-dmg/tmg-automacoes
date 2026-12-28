import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ContactProfile, validateContactRequest } from '../../../domain/models/contact.model';
import { SITE_PROFILE } from '../../../infrastructure/data/site-profile.data';
import { HttpContactGateway } from '../../../infrastructure/http-contact.gateway';

@Component({
  selector: 'app-contact-page',
  imports: [RouterLink, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .channel-list {
      border-top: 2px solid var(--navy);
    }

    .channel-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 18px 0;
      border-bottom: 1px solid var(--line);
    }

    .channel-label {
      font-size: 12px;
      color: var(--navy-muted);
      font-weight: 700;
    }

    .contact-form {
      border-top: 2px solid var(--navy);
      padding-top: 20px;
    }

    .checkbox-row {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      font-size: 14px;
      color: var(--navy-soft);
      font-weight: 400;
    }

    .checkbox-row input {
      width: 18px;
      height: 18px;
      margin-top: 3px;
      flex-shrink: 0;
      accent-color: var(--navy);
    }

    .honeypot {
      position: absolute;
      left: -9999px;
      opacity: 0;
      pointer-events: none;
    }

    .error-banner {
      background: var(--err-bg);
      color: var(--err);
      border: 1.5px solid var(--err);
      padding: 14px 16px;
      font-weight: 700;
      margin-top: 14px;
    }

    @media (max-width: 820px) {
      .channel-item {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  `,
  template: `
    <section aria-labelledby="contato-title">
      <div class="section-sm section-first">
        <div class="container">
          <h1 id="contato-title" class="section-title">Vamos conversar</h1>
          <p class="section-intro" style="margin-bottom: 0">
            Conte qual rotina você quer automatizar ou fale sobre uma oportunidade na área de
            tecnologia.
          </p>
        </div>
      </div>

      <div class="section">
        <div class="container grid-2" style="align-items: start">
          <div>
            <h2 style="margin: 0 0 8px; font-size: 22px">Canais diretos</h2>
            <p style="margin: 0 0 20px; color: var(--navy-soft); font-size: 15px">
              Escolha o canal mais prático:
            </p>

            <div class="channel-list">
              <div class="channel-item">
                <div>
                  <div class="channel-label">WhatsApp</div>
                  <strong>{{ profile.whatsappDisplay }}</strong>
                </div>
                <a
                  class="btn btn-primary btn-sm"
                  [href]="profile.whatsappUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir WhatsApp
                </a>
              </div>

              <div class="channel-item">
                <div>
                  <div class="channel-label">E-mail</div>
                  <strong>{{ profile.email }}</strong>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" (click)="copyEmail()">
                  {{ emailCopied() ? 'Copiado' : 'Copiar e-mail' }}
                </button>
              </div>

              <div class="channel-item">
                <div>
                  <div class="channel-label">LinkedIn</div>
                  <strong>{{ profile.authorName }}</strong>
                </div>
                <a
                  class="btn btn-secondary btn-sm"
                  [href]="profile.linkedinUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir perfil
                </a>
              </div>

              <div class="channel-item">
                <div>
                  <div class="channel-label">GitHub</div>
                  <strong>github.com/thiago-dmg</strong>
                </div>
                <a
                  class="btn btn-secondary btn-sm"
                  [href]="profile.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver GitHub
                </a>
              </div>
            </div>
          </div>

          <form class="contact-form" novalidate (ngSubmit)="submit()">
            <h2 style="margin: 0 0 6px; font-size: 22px">Enviar mensagem</h2>
            <p style="margin: 0 0 18px; font-size: 14.5px; color: var(--navy-soft)">
              Peço apenas o necessário para retornar o seu contato.
            </p>

            <div class="honeypot" aria-hidden="true">
              <label for="cWebsite">Website</label>
              <input
                id="cWebsite"
                name="website"
                type="text"
                tabindex="-1"
                autocomplete="off"
                [ngModel]="website()"
                (ngModelChange)="website.set($event)"
              />
            </div>

            <div class="field" [class.invalid]="errors().name">
              <label for="cName">Seu nome *</label>
              <input
                id="cName"
                name="name"
                type="text"
                autocomplete="name"
                placeholder="Ex.: Ana Silva"
                required
                [attr.aria-invalid]="errors().name ? 'true' : null"
                aria-describedby="err-name"
                [ngModel]="name()"
                (ngModelChange)="name.set($event)"
              />
              <span id="err-name" class="error-msg">Informe seu nome.</span>
            </div>

            <div class="field" [class.invalid]="errors().email">
              <label for="cEmail">Seu e-mail *</label>
              <input
                id="cEmail"
                name="email"
                type="email"
                autocomplete="email"
                placeholder="voce@empresa.com.br"
                required
                [attr.aria-invalid]="errors().email ? 'true' : null"
                aria-describedby="err-email"
                [ngModel]="email()"
                (ngModelChange)="email.set($event)"
              />
              <span id="err-email" class="error-msg">Informe um e-mail válido.</span>
            </div>

            <div class="field">
              <label for="cProfile">Como posso ajudar?</label>
              <select
                id="cProfile"
                name="profile"
                [ngModel]="contactProfile()"
                (ngModelChange)="contactProfile.set($event)"
              >
                <option value="negocio">Tenho uma empresa ou presto serviços</option>
                <option value="recrutador">Sou recrutador(a) ou time de tecnologia</option>
                <option value="outro">Outro assunto</option>
              </select>
            </div>

            <div class="field" [class.invalid]="errors().message">
              <label for="cMsg">Mensagem *</label>
              <textarea
                id="cMsg"
                name="message"
                placeholder="Conte brevemente a rotina que toma tempo ou o assunto da conversa."
                required
                [attr.aria-invalid]="errors().message ? 'true' : null"
                aria-describedby="err-msg"
                [ngModel]="message()"
                (ngModelChange)="message.set($event)"
              ></textarea>
              <span id="err-msg" class="error-msg"
                >Escreva uma mensagem com pelo menos 10 caracteres.</span
              >
            </div>

            <div class="field" [class.invalid]="errors().lgpdAccepted" style="margin-bottom: 14px">
              <label class="checkbox-row">
                <input
                  id="cLgpd"
                  name="lgpd"
                  type="checkbox"
                  required
                  [attr.aria-invalid]="errors().lgpdAccepted ? 'true' : null"
                  aria-describedby="err-lgpd"
                  [ngModel]="lgpdAccepted()"
                  (ngModelChange)="lgpdAccepted.set($event)"
                />
                <span>
                  Concordo em enviar estes dados apenas para receber retorno deste contato, conforme
                  a <a routerLink="/privacidade" class="inline-link">Política de Privacidade</a>. *
                </span>
              </label>
              <span id="err-lgpd" class="error-msg"
                >É preciso concordar para enviar a mensagem.</span
              >
            </div>

            <button
              type="submit"
              class="btn btn-primary"
              style="width: 100%"
              [disabled]="submitting()"
            >
              {{ submitting() ? 'Enviando...' : 'Enviar mensagem' }}
            </button>

            @if (submitted()) {
              <div class="success-banner" role="status">
                Mensagem enviada com sucesso! Em breve retorno o seu contato.
              </div>
            }

            @if (submitError()) {
              <div class="error-banner" role="alert">
                {{ submitError() }}
              </div>
            }
          </form>
        </div>
      </div>
    </section>
  `,
})
export class ContactPage {
  private readonly gateway = inject(HttpContactGateway);

  readonly profile = SITE_PROFILE;

  readonly name = signal('');
  readonly email = signal('');
  readonly contactProfile = signal<ContactProfile>('negocio');
  readonly message = signal('');
  readonly lgpdAccepted = signal(false);
  readonly website = signal('');

  readonly emailCopied = signal(false);
  readonly submitting = signal(false);
  readonly submitted = signal(false);
  readonly submitError = signal<string | null>(null);
  readonly errors = signal({
    name: false,
    email: false,
    message: false,
    lgpdAccepted: false,
  });

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.emailCopied.set(true);
      setTimeout(() => this.emailCopied.set(false), 2000);
    } catch {
      this.emailCopied.set(false);
    }
  }

  async submit(): Promise<void> {
    this.submitted.set(false);
    this.submitError.set(null);

    if (this.website().trim().length > 0) {
      this.submitted.set(true);
      return;
    }

    const payload = {
      name: this.name(),
      email: this.email(),
      profile: this.contactProfile(),
      message: this.message(),
      lgpdAccepted: this.lgpdAccepted(),
      website: this.website(),
    };

    const validation = validateContactRequest(payload);
    this.errors.set(validation.errors);
    if (!validation.valid) {
      return;
    }

    this.submitting.set(true);
    const result = await this.gateway.send(payload);
    this.submitting.set(false);

    if (!result.ok) {
      this.submitError.set(
        result.error ?? 'Não foi possível enviar sua mensagem agora. Tente novamente.',
      );
      return;
    }

    this.submitted.set(true);
    this.name.set('');
    this.email.set('');
    this.message.set('');
    this.lgpdAccepted.set(false);
  }
}
