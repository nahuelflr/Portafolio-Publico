import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  readonly sectionOpen = signal(true);
  readonly othersOpen = signal(false);

  toggleSection(): void {
    this.sectionOpen.update((v) => !v);
  }

  toggleOthers(): void {
    this.othersOpen.update((v) => !v);
  }
}
