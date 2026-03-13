import { Directive, HostListener, Optional, Self } from '@angular/core';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { RouteTransitionService } from '../../core/services/route-transition.service';

@Directive({
  selector: 'a[routerLink][appRouteBlur]',
  standalone: true
})
export class RouteBlurDirective {
  constructor(
    @Optional() @Self() private routerLink: RouterLink | null,
    private transition: RouteTransitionService,
    private router: Router
  ) {}

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent): void {
    if (!this.routerLink?.urlTree) return;
    const currentUrl = this.router.url;
    const targetUrl = this.router.serializeUrl(this.routerLink.urlTree);
    if (currentUrl === targetUrl) return;
    event.preventDefault();
    this.transition.leave().subscribe(() => {
      this.transition.navigateByUrl(targetUrl);
    });
  }
}
