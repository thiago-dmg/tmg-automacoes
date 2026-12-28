import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ContactRequest } from '../domain/models/contact.model';

export interface ContactResponse {
  readonly ok: boolean;
  readonly error?: string;
}

const CONTACT_WEBHOOK_URL = 'https://tmgautomations.app.n8n.cloud/webhook/tmg-contato';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);

  send(payload: ContactRequest): Observable<ContactResponse> {
    return this.http.post<ContactResponse>(CONTACT_WEBHOOK_URL, payload);
  }
}
