import { Injectable, signal, computed } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Observable, timer } from 'rxjs';
import { filter, take, map } from 'rxjs/operators';

export type RouteTransitionState = 'idle' | 'leaving' | 'entering';

const LEAVE_MS = 320;
const ENTER_MS = 360;

@Injectable({ providedIn: 'root' })
export class RouteTransitionService {
  private readonly state = signal<RouteTransitionState>('idle');

  readonly routeState = computed(() => this.state());

  constructor(private router: Router) {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(() => {
        this.state.set('entering');
        timer(ENTER_MS).pipe(take(1)).subscribe(() => this.state.set('idle'));
      });
  }

  leave(): Observable<void> {
    this.state.set('leaving');
    return timer(LEAVE_MS).pipe(take(1), map(() => undefined));
  }

  navigateByUrl(url: string): void {
    this.router.navigateByUrl(url);
  }
}
