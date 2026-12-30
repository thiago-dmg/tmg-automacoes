import { Routes } from '@angular/router';
import { PageSeoMetadata } from './application/seo.service';

export const routes: Routes = [
  {
    path: '',
    title: 'TMG Automações — Você não precisa mais fazer isso na mão.',
    data: {
      seo: {
        title: 'TMG Automações — Você não precisa mais fazer isso na mão.',
        description:
          'Copiar pedido, confirmar horário, montar relatório. Crio automações sob medida para lojas virtuais, consultórios, escritórios e times de tecnologia.',
        path: '/',
      } satisfies PageSeoMetadata,
    },
    loadComponent: () => import('./presentation/pages/home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'projetos',
    title: 'Projetos — TMG Automações',
    data: {
      seo: {
        title: 'Projetos — TMG Automações',
        description:
          'Catálogo transparente com projetos reais em uso e automações em construção para atendimento, operações, relatórios e times de tecnologia.',
        path: '/projetos',
      } satisfies PageSeoMetadata,
    },
    loadComponent: () =>
      import('./presentation/pages/projects/projects.page').then((m) => m.ProjectsPage),
  },
  {
    path: 'projetos/tina',
    title: 'Tina, assistente virtual para lojas — TMG Automações',
    data: {
      seo: {
        title: 'Tina, assistente virtual para lojas — TMG Automações',
        description:
          'Conheça a Tina, assistente virtual de demonstração feita com n8n, IA de linguagem e chat embutido no site para lojas virtuais.',
        path: '/projetos/tina',
      } satisfies PageSeoMetadata,
    },
    loadComponent: () =>
      import('./presentation/pages/tina-detail/tina-detail.page').then((m) => m.TinaDetailPage),
  },
  {
    path: 'projetos/pedido-planilha-aviso',
    title: 'Pedido que vira planilha e aviso — TMG Automações',
    data: {
      seo: {
        title: 'Pedido que vira planilha e aviso — TMG Automações',
        description:
          'Teste ao vivo a automação que recebe um pedido, evita duplicidade (idempotência), grava no Google Sheets e envia aviso automático por e-mail.',
        path: '/projetos/pedido-planilha-aviso',
      } satisfies PageSeoMetadata,
    },
    loadComponent: () =>
      import('./presentation/pages/order-demo-detail/order-demo-detail.page').then(
        (m) => m.OrderDemoDetailPage,
      ),
  },
  {
    path: 'projetos/painel-vendas-resumo-ia',
    title: 'Painel de vendas com resumo por IA — TMG Automações',
    data: {
      seo: {
        title: 'Painel de vendas com resumo por IA — TMG Automações',
        description:
          'Demonstração interativa de painel semanal de vendas calculado no n8n com resumo executivo gerado por IA sobre dados fictícios.',
        path: '/projetos/painel-vendas-resumo-ia',
      } satisfies PageSeoMetadata,
    },
    loadComponent: () =>
      import('./presentation/pages/sales-dashboard-detail/sales-dashboard-detail.page').then(
        (m) => m.SalesDashboardDetailPage,
      ),
  },
  {
    path: 'projetos/deploy-assistant',
    title: 'Deploy Assistant — TMG Automações',
    data: {
      seo: {
        title: 'Deploy Assistant — Publicação de sistemas com menos trabalho manual',
        description:
          'Conheça em palavras simples e teste a simulação interativa do Deploy Assistant, ferramenta que automatiza publicações em DEV, UAT e rascunho de GMUD.',
        path: '/projetos/deploy-assistant',
      } satisfies PageSeoMetadata,
    },
    loadComponent: () =>
      import('./presentation/pages/project-detail/project-detail.page').then(
        (m) => m.ProjectDetailPage,
      ),
  },
  {
    path: 'contato',
    title: 'Contato — TMG Automações',
    data: {
      seo: {
        title: 'Contato — TMG Automações',
        description:
          'Fale diretamente com Thiago Diógenes pelo formulário, WhatsApp, e-mail, LinkedIn ou GitHub para automatizar rotinas ou conversar sobre vagas.',
        path: '/contato',
      } satisfies PageSeoMetadata,
    },
    loadComponent: () =>
      import('./presentation/pages/contact/contact.page').then((m) => m.ContactPage),
  },
  {
    path: 'privacidade',
    title: 'Política de Privacidade — TMG Automações',
    data: {
      seo: {
        title: 'Política de Privacidade — TMG Automações',
        description:
          'Como os dados enviados pelo formulário de contato da TMG Automações são tratados em conformidade com a LGPD.',
        path: '/privacidade',
      } satisfies PageSeoMetadata,
    },
    loadComponent: () =>
      import('./presentation/pages/privacy/privacy.page').then((m) => m.PrivacyPage),
  },
  {
    path: '**',
    title: 'Página não encontrada — TMG Automações',
    data: {
      seo: {
        title: 'Página não encontrada — TMG Automações',
        description: 'O endereço acessado não foi encontrado em tmgautomacoes.com.br.',
        path: '/404',
        noIndex: true,
      } satisfies PageSeoMetadata,
    },
    loadComponent: () =>
      import('./presentation/pages/not-found/not-found.page').then((m) => m.NotFoundPage),
  },
];
