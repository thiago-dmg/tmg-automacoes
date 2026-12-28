import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-tmg-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect width="36" height="36" rx="9" [attr.fill]="bgColor()" />
      <path d="M9 12.5H27" stroke="#E2E8F0" stroke-width="2.4" stroke-linecap="round" />
      <path d="M18 12.5V25" stroke="#E2E8F0" stroke-width="2.4" stroke-linecap="round" />
      <path d="M18 19L24.5 24" stroke="#38BDF8" stroke-width="2.4" stroke-linecap="round" />
      <circle cx="9.5" cy="12.5" r="2.6" fill="#38BDF8" />
      <circle cx="26.5" cy="12.5" r="2.6" fill="#2563EB" />
      <circle cx="18" cy="25" r="2.6" fill="#FFFFFF" />
      <circle cx="25" cy="24.2" r="2.6" fill="#38BDF8" />
    </svg>
  `,
})
export class TmgLogoComponent {
  readonly bgColor = input('#0B1F3A');
}
