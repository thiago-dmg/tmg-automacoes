import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { SeoService } from './seo.service';

describe('SeoService', () => {
  let service: SeoService;
  let title: Title;
  let meta: Meta;
  let doc: Document;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SeoService);
    title = TestBed.inject(Title);
    meta = TestBed.inject(Meta);
    doc = TestBed.inject(DOCUMENT);
  });

  it('atualiza title, meta description, Open Graph e link canonical', () => {
    service.update({
      title: 'Projetos — TMG Automações',
      description: 'Catálogo de automações reais e em construção.',
      path: '/projetos',
    });

    expect(title.getTitle()).toBe('Projetos — TMG Automações');
    expect(meta.getTag('name="description"')?.content).toBe(
      'Catálogo de automações reais e em construção.',
    );
    expect(meta.getTag('property="og:url"')?.content).toBe('https://tmgautomacoes.com.br/projetos');
    expect(meta.getTag('name="robots"')?.content).toBe('index, follow');
    expect(doc.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://tmgautomacoes.com.br/projetos',
    );
  });

  it('marca noindex quando solicitado (ex.: página 404)', () => {
    service.update({
      title: 'Página não encontrada — TMG Automações',
      description: 'Endereço não encontrado.',
      path: '/404',
      noIndex: true,
    });

    expect(meta.getTag('name="robots"')?.content).toBe('noindex, nofollow');
  });
});
