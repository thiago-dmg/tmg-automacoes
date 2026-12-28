import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Seção de destaque reservada para uso futuro na Home (ex.: chatbot).
 * Mantida separada a pedido para reutilização sem precisar recriar o layout.
 */
@Component({
  selector: 'app-featured-project-section',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .h-sec {
      padding: 104px 0;
    }

    .h-proj {
      display: grid;
      grid-template-columns: 0.8fr 1.2fr;
      gap: 64px;
      align-items: center;
    }

    .h-proj h2 {
      margin: 0;
      font-size: clamp(30px, 3.6vw, 44px);
      line-height: 1;
      letter-spacing: -0.04em;
      font-weight: 800;
      text-wrap: balance;
    }

    .h-proj p {
      font-size: 18px;
      color: var(--navy-soft);
      margin: 20px 0 28px;
    }

    .shot {
      border-radius: 12px;
      overflow: hidden;
      background: #f1f3f6;
      box-shadow: 0 30px 60px -28px rgba(11, 31, 58, 0.5);
      display: grid;
      grid-template-columns: 130px 1fr;
      font-size: 13px;
    }

    .shot aside {
      background: #14161f;
      color: #b9c0cc;
      padding: 18px 14px;
      line-height: 2.5;
    }

    .shot aside b {
      color: var(--white);
    }

    .shot > div {
      padding: 22px;
      min-width: 0;
    }

    .shot h3 {
      margin: 0 0 14px;
      font-size: 18px;
    }

    .track {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-bottom: 14px;
    }

    .track span {
      background: var(--white);
      padding: 10px;
      border-radius: 8px;
      font-weight: 700;
    }

    .track small {
      display: block;
      font-weight: 500;
      color: #1c6b45;
      font-size: 12px;
    }

    .track .now {
      background: var(--mark);
    }

    .track .now small {
      color: var(--navy);
    }

    .shot pre {
      margin: 0;
      white-space: pre-wrap;
      background: var(--navy);
      color: #dce4ee;
      padding: 14px;
      border-radius: 8px;
      font:
        12px/1.75 'JetBrains Mono',
        Consolas,
        monospace;
    }

    @media (max-width: 960px) {
      .h-proj {
        grid-template-columns: minmax(0, 1fr);
        gap: 44px;
      }
    }

    @media (max-width: 600px) {
      .h-sec {
        padding: 72px 0;
      }

      .shot {
        grid-template-columns: 1fr;
      }

      .shot aside {
        display: none;
      }

      .shot > div {
        padding: 16px;
      }
    }
  `,
  template: `
    <div class="h-sec">
      <div class="container h-proj">
        <div>
          <h2>Um projeto meu que já está em uso</h2>
          <p>
            Um time de tecnologia preenchia os mesmos campos várias vezes para colocar cada versão
            de um sistema no ar. Criei uma ferramenta que reduz esse trabalho, e uma pessoa revisa
            antes do registro final.
          </p>
          <a class="btn btn-primary" routerLink="/projetos/deploy-assistant">Testar a simulação</a>
        </div>
        <div
          class="shot"
          role="img"
          aria-label="Tela ilustrativa do Deploy Assistant com dados fictícios"
        >
          <aside>
            <b>Deploy Assistant</b><br />Visão geral<br /><b>Publicação</b><br />Ajustes
          </aside>
          <div>
            <h3>loja-exemplo</h3>
            <div class="track">
              <span>DEV<small>Concluído</small></span>
              <span>UAT<small>Concluído</small></span>
              <span class="now">Registro<small>Para revisar</small></span>
            </div>
            <pre>
Versão gerada: 1.4.0-dev.27
Publicação concluída em UAT
Rascunho pronto para revisão</pre>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class FeaturedProjectSectionComponent {}
