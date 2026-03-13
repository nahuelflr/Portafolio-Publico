import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface TechnologyItem {
  name: string;
  description: string;
  logo: string;
}

export type ControlPanelCategory = 'frontend' | 'backend' | 'data' | 'cicd';

const CATEGORIES: ControlPanelCategory[] = ['frontend', 'backend', 'data', 'cicd'];

@Component({
  selector: 'app-technologies',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './technologies.component.html',
  styleUrl: './technologies.component.scss'
})
export class TechnologiesComponent {
  readonly categories = CATEGORIES;
  readonly selectedCategory = signal<ControlPanelCategory>('frontend');
  readonly showSeeAlsoArrow = signal(true);

  readonly frontendApps: TechnologyItem[] = [
    { name: 'Angular', description: 'Frontend framework', logo: 'assets/Logo Angular.png' },
    { name: 'Bootstrap', description: 'CSS framework', logo: 'assets/Logo Bootstrap.png' },
    { name: 'CSS', description: 'Styles and layout', logo: 'assets/Logo css.png' },
    { name: 'TypeScript', description: 'Typed JavaScript', logo: 'assets/TypeScript Logo.png' },
    { name: 'Angular Material', description: 'UI components', logo: 'assets/Logo Angular Material.png' },
    { name: 'PrimeNG', description: 'Component library', logo: 'assets/Logo Prime NG.png' },
    { name: 'Tailwind', description: 'Utility-first CSS', logo: 'assets/Logo Tailwind.png' }
  ];

  readonly backendApps: TechnologyItem[] = [
    { name: '.NET CORE', description: 'APIs and backend', logo: 'assets/Logo .NET.png' }
  ];

  readonly dataApps: TechnologyItem[] = [
    { name: 'SQL Server', description: 'Database & queries', logo: 'assets/Logo SQL.png' },
    { name: 'Power BI', description: 'Data visualization', logo: 'assets/Logo PowerBI.png' }
  ];

  readonly cicdApps: TechnologyItem[] = [
    { name: 'GitHub', description: 'CI/CD and version control', logo: 'assets/Logo GitHub.png' }
  ];

  readonly currentApps = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'frontend') return this.frontendApps;
    if (cat === 'backend') return this.backendApps;
    if (cat === 'cicd') return this.cicdApps;
    return this.dataApps;
  });

  setCategory(cat: ControlPanelCategory): void {
    this.selectedCategory.set(cat);
    this.showSeeAlsoArrow.set(false);
  }

  getAppsFor(cat: ControlPanelCategory): TechnologyItem[] {
    if (cat === 'frontend') return this.frontendApps;
    if (cat === 'backend') return this.backendApps;
    if (cat === 'cicd') return this.cicdApps;
    return this.dataApps;
  }
}
