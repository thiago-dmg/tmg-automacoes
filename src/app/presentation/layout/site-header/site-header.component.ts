import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TmgLogoComponent } from '../../shared/tmg-logo/tmg-logo.component';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, TmgLogoComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './site-header.component.css',
  template: `
    <header class="site-header" [class.home-header]="isHome()">
      <div class="container header-inner">
        <a
          routerLink="/"
          class="brand"
          aria-label="TMG Automações — Página inicial"
          (click)="closeMenu()"
        >
          <app-tmg-logo />
          <span>TMG <span class="brand-sub">Automações</span></span>
        </a>

        <nav class="nav-desktop" aria-label="Navegação principal">
          <a
            class="nav-link"
            routerLink="/"
            routerLinkActive="active-link"
            [routerLinkActiveOptions]="{ exact: true }"
            [attr.aria-current]="activeNav() === 'inicio' ? 'page' : null"
          >
            Início
          </a>
          <a
            class="nav-link"
            routerLink="/"
            fragment="o-que-eu-automatizo"
            [attr.aria-current]="activeNav() === 'o-que-eu-automatizo' ? 'page' : null"
          >
            O que eu automatizo
          </a>
          <a
            class="nav-link"
            routerLink="/projetos"
            routerLinkActive="active-link"
            [attr.aria-current]="activeNav() === 'projetos' ? 'page' : null"
          >
            Projetos
          </a>
          <a
            class="nav-link"
            routerLink="/"
            fragment="sobre-mim"
            [attr.aria-current]="activeNav() === 'sobre-mim' ? 'page' : null"
          >
            Sobre mim
          </a>
          <a
            class="nav-link"
            routerLink="/contato"
            routerLinkActive="active-link"
            [attr.aria-current]="activeNav() === 'contato' ? 'page' : null"
          >
            Contato
          </a>
        </nav>

        <div class="header-actions">
          <a class="btn btn-primary btn-sm" routerLink="/contato">Falar com Thiago</a>
        </div>

        <button
          type="button"
          class="menu-toggle"
          aria-label="Abrir menu"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="mobileDrawer"
          (click)="toggleMenu()"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
          </svg>
        </button>
      </div>

      <nav
        class="mobile-drawer"
        [class.open]="menuOpen()"
        id="mobileDrawer"
        aria-label="Menu mobile"
      >
        <a
          class="nav-link"
          routerLink="/"
          [attr.aria-current]="activeNav() === 'inicio' ? 'page' : null"
          (click)="closeMenu()"
        >
          Início
        </a>
        <a
          class="nav-link"
          routerLink="/"
          fragment="o-que-eu-automatizo"
          [attr.aria-current]="activeNav() === 'o-que-eu-automatizo' ? 'page' : null"
          (click)="closeMenu()"
        >
          O que eu automatizo
        </a>
        <a
          class="nav-link"
          routerLink="/projetos"
          [attr.aria-current]="activeNav() === 'projetos' ? 'page' : null"
          (click)="closeMenu()"
        >
          Projetos
        </a>
        <a
          class="nav-link"
          routerLink="/"
          fragment="sobre-mim"
          [attr.aria-current]="activeNav() === 'sobre-mim' ? 'page' : null"
          (click)="closeMenu()"
        >
          Sobre mim
        </a>
        <a
          class="nav-link"
          routerLink="/contato"
          [attr.aria-current]="activeNav() === 'contato' ? 'page' : null"
          (click)="closeMenu()"
        >
          Contato
        </a>
      </nav>
    </header>
  `,
})
export class SiteHeaderComponent {
  readonly isHome = input(false);
  readonly activeNav = input<string>('inicio');
  readonly menuOpen = signal(false);

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
