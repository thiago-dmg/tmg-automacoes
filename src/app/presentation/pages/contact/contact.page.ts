import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { ContactProfile, validateContactRequest } from '../../../domain/models/contact.model';
import { ContactService } from '../../../infrastructure/contact.service';
import { SITE_PROFILE } from '../../../infrastructure/data/site-profile.data';

@Component({
  selector: 'app-contact-page',
  imports: [RouterLink, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.page.html',
  styleUrl: './contact.page.css',
})
export class ContactPage {
  private readonly contactService = inject(ContactService);
  private readonly destroyRef = inject(DestroyRef);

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

  submit(): void {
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
    this.contactService
      .send(payload)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.submitting.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (!response.ok) {
            this.submitError.set(
              response.error ?? 'Não foi possível enviar sua mensagem agora. Tente novamente.',
            );
            return;
          }
          this.submitted.set(true);
          this.name.set('');
          this.email.set('');
          this.message.set('');
          this.lgpdAccepted.set(false);
        },
        error: () => {
          this.submitError.set(
            'Não foi possível enviar agora. Se preferir, chame direto pelo WhatsApp ou e-mail.',
          );
        },
      });
  }
}
