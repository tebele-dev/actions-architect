import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
  template: `
    <footer
      class="h-s-64 bg-bg-surface border-t border-border-subtle px-s-32 flex items-center justify-center"
    >
      <p class="text-caption text-text-tertiary text-center">
        © 2026 Actions Architect. All rights reserved.
      </p>
    </footer>
  `,
})
export class FooterComponent {}
