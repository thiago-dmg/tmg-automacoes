import { Injectable } from '@angular/core';
import { ContactRequest } from '../domain/models/contact.model';
import { ContactGateway, ContactSubmitResult } from '../domain/ports/contact.gateway';

@Injectable({ providedIn: 'root' })
export class HttpContactGateway implements ContactGateway {
  async send(request: ContactRequest): Promise<ContactSubmitResult> {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(request),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        return {
          ok: false,
          error: data.error ?? 'Não foi possível enviar sua mensagem agora. Tente novamente.',
        };
      }

      return { ok: true };
    } catch {
      return {
        ok: false,
        error: 'Sem conexão com o servidor. Se preferir, chame direto pelo WhatsApp ou e-mail.',
      };
    }
  }
}
