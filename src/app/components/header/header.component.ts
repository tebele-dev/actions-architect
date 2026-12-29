import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';
import { ActiveView } from '../../models/actions-architect.model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [NgClass],
  styles: [
    `
      :host {
        display: block;
        position: sticky;
        top: 0;
        z-index: 20;
      }
    `,
  ],
  template: `
    <header class="h-s-64 bg-bg-surface border-b border-border-subtle">
      <div
        class="max-w-[1200px] mx-auto h-full px-s-16 sm:px-s-32 flex items-center justify-between gap-s-8"
      >
        <button
          type="button"
          (click)="wordmarkClick.emit()"
          class="font-wordmark text-wordmark text-text-primary whitespace-nowrap cursor-pointer bg-transparent border-0 p-0"
        >
          Actions Architect
        </button>

        <div class="flex items-center gap-s-4 sm:gap-s-8">
          <button
            type="button"
            (click)="architectClick.emit()"
            class="h-[36px] px-s-8 sm:px-s-16 bg-accent-base hover:bg-accent-hover active:bg-accent-active text-text-primary text-body-sm-medium sm:text-body-medium font-body rounded-control whitespace-nowrap cursor-pointer"
          >
            Architect
          </button>
          <button
            type="button"
            (click)="settingsClick.emit()"
            [ngClass]="
              activeView === 'settings'
                ? 'bg-bg-subtle text-text-primary'
                : 'bg-transparent text-text-secondary hover:bg-bg-subtle'
            "
            class="h-[36px] px-s-8 sm:px-s-16 border border-border-subtle rounded-control text-body-sm-medium sm:text-body-medium font-body whitespace-nowrap cursor-pointer"
          >
            Settings
          </button>
          <button
            type="button"
            (click)="signOutClick.emit()"
            class="h-[36px] px-s-8 sm:px-s-16 bg-transparent hover:bg-bg-subtle border border-border-subtle text-text-secondary text-body-sm-medium sm:text-body-medium font-body rounded-control whitespace-nowrap cursor-pointer"
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  @Input({ required: true }) activeView!: ActiveView;

  @Output() readonly wordmarkClick = new EventEmitter<void>();
  @Output() readonly architectClick = new EventEmitter<void>();
  @Output() readonly settingsClick = new EventEmitter<void>();
  @Output() readonly signOutClick = new EventEmitter<void>();
}
