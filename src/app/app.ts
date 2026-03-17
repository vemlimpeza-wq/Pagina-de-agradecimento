import {ChangeDetectionStrategy, Component, AfterViewInit, ElementRef, inject, PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {RouterOutlet} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [RouterOutlet, MatIconModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements AfterViewInit {
  private elementRef = inject(ElementRef);
  private platformId = inject(PLATFORM_ID);

  async ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      const { animate, stagger } = await import('motion');
      const fadeElements = this.elementRef.nativeElement.querySelectorAll('.animate-fade-in');
      
      animate(
        fadeElements,
        { opacity: [0, 1], y: [20, 0] },
        {
          delay: stagger(0.15),
          duration: 0.8,
          ease: 'easeOut'
        }
      );
    }
  }
}
