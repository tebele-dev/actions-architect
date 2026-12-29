import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-delete-confirmation-modal',
  standalone: true,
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
        [attr.aria-label]="title"
        class="w-full max-w-[400px] bg-bg-surface border border-border-subtle rounded-modal shadow-aa-md p-s-24 flex flex-col gap-s-16"
      >
        <h2 class="font-title text-modal-title text-text-primary">{{ title }}</h2>
        <p class="text-body text-text-secondary">This can't be undone.</p>
        <div class="flex items-center justify-end gap-s-8 pt-s-4">
          <button
            type="button"
            (click)="cancel.emit()"
            class="h-[36px] px-s-16 bg-transparent hover:bg-bg-subtle border border-border-subtle text-text-secondary text-body-medium font-body rounded-control cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            (click)="confirm.emit()"
            class="h-[36px] px-s-16 bg-bg-surface hover:bg-bg-subtle border border-danger-border text-danger-text text-body-medium font-body rounded-control cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  `,
})
export class DeleteConfirmationModalComponent {
  @Input({ required: true }) title!: string;

  @Output() readonly cancel = new EventEmitter<void>();
  @Output() readonly confirm = new EventEmitter<void>();

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.cancel.emit();
    }
  }
}
