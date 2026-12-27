import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section-first" aria-labelledby="not-found-title">
      <div class="container">
        <h1 id="not-found-title" class="section-title">Página não encontrada</h1>
        <p class="section-intro">
          O endereço que você acessou não existe ou mudou de lugar. Use um dos caminhos abaixo para
          continuar.
        </p>
        <div style="display: flex; flex-wrap: wrap; gap: 12px">
          <a class="btn btn-primary" routerLink="/">Voltar ao Início</a>
          <a class="btn btn-secondary" routerLink="/projetos">Ver Projetos</a>
          <a class="btn btn-secondary" routerLink="/contato">Ir para Contato</a>
        </div>
      </div>
    </section>
  `,
})
export class NotFoundPage {}
