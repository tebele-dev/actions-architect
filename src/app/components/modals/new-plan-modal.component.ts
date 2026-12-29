import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { AutofocusDirective } from '../../directives/autofocus.directive';

@Component({
  selector: 'app-new-plan-modal',
  standalone: true,
  imports: [IconComponent, AutofocusDirective],
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
  template: `
    <div
      class="fixed inset-0 z-50 flex items-center justify-center p-s-16"
      style="background-color: rgba(26, 24, 20, 0.24)"
      (click)="onBackdropClick($event)"
    >
      <div
        role="dialog"
        aria-label="New Plan"
        class="w-full max-w-[560px] bg-bg-surface border border-border-subtle rounded-modal shadow-aa-md p-s-24 flex flex-col gap-s-20"
      >
        <div class="flex items-center justify-between">
          <h2 class="font-title text-modal-title text-text-primary">What are you planning?</h2>
          <button
            type="button"
            aria-label="Close modal"
            (click)="close.emit()"
            class="w-s-24 h-s-24 bg-transparent hover:bg-bg-subtle rounded-control flex items-center justify-center text-text-secondary cursor-pointer"
          >
            <app-icon name="X" [size]="14" />
          </button>
        </div>

        <form (submit)="onSubmit($event)" class="flex flex-col gap-s-20">
          <textarea
            rows="6"
            appAutofocus
            [value]="text"
            (input)="onTextInput($event)"
            placeholder="Describe what you want to accomplish..."
            class="w-full bg-bg-surface border border-border-default rounded-control p-s-12 text-body text-text-primary placeholder:text-text-tertiary focus:border-text-primary focus:outline-none resize-none"
          ></textarea>
          <div class="flex items-center justify-end gap-s-8">
            <button
              type="button"
              (click)="close.emit()"
              class="h-[36px] px-s-16 bg-transparent hover:bg-bg-subtle border border-border-subtle text-text-secondary text-body-medium font-body rounded-control cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="h-[36px] px-s-16 bg-accent-base hover:bg-accent-hover active:bg-accent-active text-text-primary text-body-medium font-body rounded-control cursor-pointer"
            >
              Start with Architect
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
})
export class NewPlanModalComponent {
  @Input({ required: true }) text!: string;

  @Output() readonly close = new EventEmitter<void>();
  @Output() readonly textChange = new EventEmitter<string>();
  @Output() readonly submitted = new EventEmitter<void>();

  onTextInput(event: Event): void {
    this.textChange.emit((event.target as HTMLTextAreaElement).value);
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.emit();
  }
}
