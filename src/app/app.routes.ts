import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'TMG Automações — Você não precisa mais fazer isso na mão.',
    loadComponent: () => import('./presentation/pages/home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'projetos',
    title: 'Projetos — TMG Automações',
    loadComponent: () =>
      import('./presentation/pages/projects/projects.page').then((m) => m.ProjectsPage),
  },
  {
    path: 'projetos/deploy-assistant',
    title: 'Deploy Assistant — TMG Automações',
    loadComponent: () =>
      import('./presentation/pages/project-detail/project-detail.page').then(
        (m) => m.ProjectDetailPage,
      ),
  },
  {
    path: 'contato',
    title: 'Contato — TMG Automações',
    loadComponent: () =>
      import('./presentation/pages/contact/contact.page').then((m) => m.ContactPage),
  },
  {
    path: 'privacidade',
    title: 'Política de Privacidade — TMG Automações',
    loadComponent: () =>
      import('./presentation/pages/privacy/privacy.page').then((m) => m.PrivacyPage),
  },
  {
    path: '**',
    title: 'Página não encontrada — TMG Automações',
    loadComponent: () =>
      import('./presentation/pages/not-found/not-found.page').then((m) => m.NotFoundPage),
  },
];
