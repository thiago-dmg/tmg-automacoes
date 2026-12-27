import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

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
      gap: 18px;
      font-weight: 600;
      color: var(--white);
    }

    .footer-links a:hover {
      background: var(--mark);
      color: var(--navy);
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
        </div>
      </div>
    </footer>
  `,
})
export class SiteFooterComponent {}
