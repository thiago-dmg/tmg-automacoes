import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DemoChatService {
  private readonly openSubject = new Subject<void>();
  readonly openRequests$ = this.openSubject.asObservable();

  open(): void {
    this.openSubject.next();
  }
}
