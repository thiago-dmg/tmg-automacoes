import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_PROFILE } from '../../../infrastructure/data/site-profile.data';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .site-footer {
      background: var(--navy);
      color: #c9d3e0;
      padding: 36px 0;
      font-size: 14px;
    }

    .site-footer strong {
      color: var(--white);
    }

    .footer-grid {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
    }

    .footer-links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 18px;
      font-weight: 600;
      color: var(--white);
    }

    .footer-links a:hover,
    .footer-links a:focus-visible {
      background: var(--mark);
      color: var(--navy);
    }

    .footer-subtle {
      color: #c9d3e0;
      font-weight: 500;
    }
  `,
  template: `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div><strong>TMG Automações</strong> — Thiago Diógenes · tmgautomacoes.com.br</div>
        <div class="footer-links">
          <a routerLink="/">Início</a>
          <a routerLink="/" fragment="o-que-eu-automatizo">O que eu automatizo</a>
          <a routerLink="/projetos">Projetos</a>
          <a routerLink="/" fragment="sobre-mim">Sobre mim</a>
          <a routerLink="/contato">Contato</a>
          <a routerLink="/privacidade">Privacidade</a>
          <a
            class="footer-subtle"
            [href]="profile.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  `,
})
export class SiteFooterComponent {
  readonly profile = SITE_PROFILE;
}
