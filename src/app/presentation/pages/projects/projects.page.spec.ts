import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProjectsPage } from './projects.page';

describe('ProjectsPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsPage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('exibe os 3 projetos inicialmente e filtra ao clicar em Times de tecnologia', () => {
    const fixture = TestBed.createComponent(ProjectsPage);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('article.project-item')).toHaveLength(3);

    const buttons = Array.from(el.querySelectorAll<HTMLButtonElement>('button.filter-btn'));
    const techBtn = buttons.find((b) => b.textContent?.includes('Times de tecnologia'));
    techBtn?.click();
    fixture.detectChanges();

    const visibleCards = el.querySelectorAll('article.project-item');
    expect(visibleCards).toHaveLength(1);
    expect(visibleCards[0].textContent).toContain('Deploy Assistant');
  });
});
