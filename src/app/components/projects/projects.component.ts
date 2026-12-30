import { Component, Input, HostListener, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  Project,
  ProjectCategory,
} from '../../data/projects.data';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {
  @Input() embedded = false;

  readonly categories = PROJECT_CATEGORIES;
  readonly allProjects = PROJECTS;

  readonly selectedCategory = signal<ProjectCategory>('Todos');
  readonly searchQuery = signal<string>('');
  readonly activeProject = signal<Project | null>(null);

  readonly filteredProjects = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchQuery().trim().toLowerCase();

    return this.allProjects.filter((project) => {
      const matchesCategory = category === 'Todos' || project.category === category;
      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        project.title,
        project.subtitle,
        project.summary,
        project.client,
        project.category,
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  });

  readonly categoryCounts = computed(() => {
    const counts: Record<ProjectCategory, number> = {
      Todos: this.allProjects.length,
      'Automatización & IA': 0,
      'Desarrollo Web': 0,
      'Datos & SQL': 0,
    };
    for (const project of this.allProjects) {
      counts[project.category] += 1;
    }
    return counts;
  });

  selectCategory(category: ProjectCategory): void {
    this.selectedCategory.set(category);
  }

  onSearchChange(value: string): void {
    this.searchQuery.set(value);
  }

  resetFilters(): void {
    this.selectedCategory.set('Todos');
    this.searchQuery.set('');
  }

  openProject(project: Project): void {
    this.activeProject.set(project);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  closeProject(): void {
    this.activeProject.set(null);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  navigateModal(direction: -1 | 1): void {
    const current = this.activeProject();
    const list = this.filteredProjects();
    if (!current || list.length === 0) return;

    const index = list.findIndex((p) => p.id === current.id);
    if (index === -1) {
      this.activeProject.set(list[0]);
      return;
    }
    const nextIndex = (index + direction + list.length) % list.length;
    this.activeProject.set(list[nextIndex]);
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.activeProject()) {
      this.closeProject();
    }
  }
}
