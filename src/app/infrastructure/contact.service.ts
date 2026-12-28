import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ContactRequest } from '../domain/models/contact.model';

export interface ContactResponse {
  readonly ok: boolean;
  readonly error?: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);

  send(payload: ContactRequest): Observable<ContactResponse> {
    return this.http.post<ContactResponse>('/api/contact', payload);
  }
}
