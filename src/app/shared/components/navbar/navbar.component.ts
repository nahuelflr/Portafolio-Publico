import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

export interface NavItem {
  label: string;
  path: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  readonly navItems: NavItem[] = [
    { label: 'Home', path: '/home' },
    { label: 'About Me', path: '/about' },
    { label: 'Technologies', path: '/technologies' },
    { label: 'Contact', path: '/contact' }
  ];
}
