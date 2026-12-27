import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-privacy-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .privacy-prose {
      max-width: 740px;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .privacy-prose h2 {
      margin: 8px 0 4px;
      font-size: 20px;
    }

    .privacy-prose p {
      margin: 0;
      color: var(--navy-soft);
    }

    .placeholder-tag {
      background: var(--mark);
      color: var(--navy);
      padding: 1px 6px;
      font-weight: 700;
      font-size: 13px;
    }
  `,
  template: `
    <section aria-labelledby="privacidade-title">
      <div class="section-sm section-first">
        <div class="container">
          <h1 id="privacidade-title" class="section-title">Política de Privacidade</h1>
          <p style="margin: 0; color: var(--navy-soft); font-size: 15px">
            Última atualização: <span class="placeholder-tag">[PREENCHER: data]</span>
          </p>
        </div>
      </div>

      <div class="section">
        <div class="container privacy-prose">
          <div>
            <h2>1. Quem é responsável pelos dados</h2>
            <p>
              Este site pertence à <strong>TMG Automações</strong> (Thiago Diógenes), acessível em
              <strong>tmgautomacoes.com.br</strong>. Identificação adicional, se aplicável:
              <span class="placeholder-tag">[PREENCHER: CNPJ ou manter como pessoa física]</span>.
            </p>
          </div>

          <div>
            <h2>2. Quais dados coletamos</h2>
            <p>
              Coletamos apenas o que você preenche voluntariamente no formulário de contato: nome,
              e-mail, tipo de assunto e mensagem.
            </p>
          </div>

          <div>
            <h2>3. Para que usamos esses dados</h2>
            <p>
              Usamos essas informações exclusivamente para responder ao seu contato. Não vendemos,
              não alugamos e não compartilhamos seus dados para fins de propaganda.
            </p>
          </div>

          <div>
            <h2>4. Onde os dados passam e por quanto tempo ficam guardados</h2>
            <p>
              Serviço usado para encaminhar as mensagens do formulário:
              <span class="placeholder-tag">[PREENCHER: serviço definido na Fase 3]</span>. Prazo de
              guarda das mensagens na caixa de e-mail:
              <span class="placeholder-tag">
                [PREENCHER: ex.: até 12 meses ou enquanto houver conversa ativa]
              </span>
              .
            </p>
          </div>

          <div>
            <h2>5. Cookies e rastreamento</h2>
            <p>
              Este site não usa cookies de propaganda nem rastreamento invasivo. Caso alguma
              ferramenta de medição simples seja adicionada no futuro, ela será informada aqui:
              <span class="placeholder-tag">
                [PREENCHER: se houver analytics sem cookies ou "Nenhum"]
              </span>
              .
            </p>
          </div>

          <div>
            <h2>6. Seus direitos (LGPD)</h2>
            <p>
              Você pode pedir acesso, correção ou exclusão dos dados enviados a qualquer momento
              pelo e-mail <strong>thiago&#64;tmgautomacoes.com.br</strong>.
            </p>
          </div>

          <div style="padding-top: 8px">
            <a class="btn btn-secondary btn-sm" routerLink="/contato">Voltar para Contato</a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class PrivacyPage {}
