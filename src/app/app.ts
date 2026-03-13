import { Component, signal, VERSION } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { trigger, transition, style, animate } from '@angular/animations';
import { RouteTransitionService } from './core/services/route-transition.service';
import { RouteBlurDirective } from './shared/directives/route-blur.directive';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, RouteBlurDirective],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  animations: [
    trigger('routeTransition', [
      transition('* => leaving', [
        animate(
          '320ms ease-in',
          style({
            filter: 'blur(10px)',
            opacity: 0,
            transform: 'scale(1.03)'
          })
        )
      ]),
      transition('* => entering', [
        style({
          filter: 'blur(10px)',
          opacity: 0,
          transform: 'scale(0.98)'
        }),
        animate(
          '360ms ease-out',
          style({
            filter: 'blur(0)',
            opacity: 1,
            transform: 'scale(1)'
          })
        )
      ])
    ])
  ]
})
export class App {
  readonly showLoader = signal(true);
  readonly angularVersion = VERSION.full;

  constructor(readonly transition: RouteTransitionService) {
    setTimeout(() => this.showLoader.set(false), 2500);
  }
}
