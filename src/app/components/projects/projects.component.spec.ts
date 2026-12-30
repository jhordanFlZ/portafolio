import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ProjectsComponent } from './projects.component';

describe('ProjectsComponent', () => {
  let component: ProjectsComponent;
  let fixture: ComponentFixture<ProjectsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and list all projects by default', () => {
    expect(component).toBeTruthy();
    expect(component.filteredProjects().length).toBe(component.allProjects.length);
  });

  it('should filter projects by category', () => {
    component.selectCategory('Datos & SQL');
    const filtered = component.filteredProjects();
    expect(filtered.length).toBeGreaterThan(0);
    expect(filtered.every((p) => p.category === 'Datos & SQL')).toBeTrue();
  });

  it('should filter projects by search query and reset filters', () => {
    component.onSearchChange('n8n');
    expect(component.filteredProjects().length).toBe(1);
    component.resetFilters();
    expect(component.filteredProjects().length).toBe(component.allProjects.length);
  });

  it('should open, navigate, and close project detail modal', () => {
    const first = component.allProjects[0];
    component.openProject(first);
    expect(component.activeProject()?.id).toBe(first.id);

    component.navigateModal(1);
    expect(component.activeProject()?.id).toBe(component.allProjects[1].id);

    component.closeProject();
    expect(component.activeProject()).toBeNull();
  });
});
