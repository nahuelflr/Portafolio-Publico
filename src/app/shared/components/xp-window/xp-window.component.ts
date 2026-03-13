import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-xp-window',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './xp-window.component.html',
  styleUrl: './xp-window.component.scss'
})
export class XpWindowComponent {
  readonly title = input<string>('');
  readonly showControls = input<boolean>(true);
  readonly minHeight = input<string>('auto');
  readonly minWidth = input<string>('auto');
}
