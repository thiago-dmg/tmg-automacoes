import { ContactRequest } from '../models/contact.model';

export interface ContactSubmitResult {
  readonly ok: boolean;
  readonly error?: string;
}

export interface ContactGateway {
  send(request: ContactRequest): Promise<ContactSubmitResult>;
}
