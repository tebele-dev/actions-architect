import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';
import { PlanStep, StepType } from '../../models/actions-architect.model';
import { IconComponent } from '../icon/icon.component';
import { AutofocusDirective } from '../../directives/autofocus.directive';

@Component({
  selector: 'app-step-row',
  standalone: true,
  imports: [NgClass, IconComponent, AutofocusDirective],
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
  template: `
    <div
      class="group py-s-16 grid grid-cols-[20px_auto_1fr] sm:grid-cols-[20px_auto_1fr_auto_auto_auto] gap-x-s-12 gap-y-s-8 items-start sm:items-center"
    >
      <button
        type="button"
        role="checkbox"
        [attr.aria-checked]="step.done"
        [attr.aria-label]="checkboxLabel"
        (click)="toggle.emit()"
        [ngClass]="
          step.done
            ? 'bg-accent-base border-accent-base text-text-primary'
            : 'bg-bg-surface border-border-default hover:border-text-primary'
        "
        class="w-s-16 h-s-16 mt-[3px] sm:mt-0 rounded-card border flex items-center justify-center cursor-pointer"
      >
        @if (step.done) {
          <app-icon name="Check" [size]="12" />
        }
      </button>

      <span
        class="font-stat text-stat-small text-text-tertiary tabular-nums mt-[1px] sm:mt-0"
      >
        {{ stepNumber }}
      </span>

      @if (inlineEditing) {
        <textarea
          rows="2"
          appAutofocus
          [value]="inlineDraft"
          (input)="onInlineInput($event)"
          (blur)="onInlineBlur()"
          (keydown)="onInlineKeydown($event)"
          class="w-full text-body text-text-primary bg-bg-surface border border-text-primary rounded-control px-s-8 py-s-4 resize-none focus:outline-none"
        ></textarea>
      } @else {
        <button
          type="button"
          (click)="startInlineEdit.emit()"
          [ngClass]="
            step.done ? 'line-through text-text-tertiary' : 'text-text-primary'
          "
          class="text-left text-body bg-transparent border-0 p-0 cursor-text"
        >
          {{ step.definition }}
        </button>
      }

      <div class="col-start-3 sm:contents flex items-center flex-wrap gap-s-12">
        <span [ngClass]="tagClasses">{{ step.type }}</span>
        <span class="text-body-sm text-text-tertiary tabular-nums">{{ step.estimate }}</span>
        <div
          class="flex items-center gap-s-4 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100 ml-auto sm:ml-0"
        >
          <button
            type="button"
            aria-label="Edit step"
            (click)="editStep.emit()"
            class="w-s-24 h-s-24 bg-bg-surface hover:bg-bg-subtle border border-border-subtle rounded-control flex items-center justify-center text-text-secondary cursor-pointer"
          >
            <app-icon name="Pencil" [size]="12" />
          </button>
          <button
            type="button"
            aria-label="Delete step"
            (click)="deleteStep.emit()"
            class="w-s-24 h-s-24 bg-bg-surface hover:bg-bg-subtle border border-border-subtle rounded-control flex items-center justify-center text-text-secondary hover:text-danger-text cursor-pointer"
          >
            <app-icon name="Trash2" [size]="12" />
          </button>
        </div>
      </div>
    </div>
  `,
})
export class StepRowComponent {
  @Input({ required: true }) step!: PlanStep;
  @Input({ required: true }) index!: number;
  @Input({ required: true }) inlineDraft!: string;

  private inlineEditingState = false;
  private suppressInlineBlur = false;

  @Input({ required: true })
  set inlineEditing(value: boolean) {
    this.inlineEditingState = value;
    if (value) {
      this.suppressInlineBlur = false;
    }
  }

  get inlineEditing(): boolean {
    return this.inlineEditingState;
  }

  @Output() readonly toggle = new EventEmitter<void>();
  @Output() readonly startInlineEdit = new EventEmitter<void>();
  @Output() readonly inlineDraftChange = new EventEmitter<string>();
  @Output() readonly inlineSave = new EventEmitter<void>();
  @Output() readonly inlineCancel = new EventEmitter<void>();
  @Output() readonly editStep = new EventEmitter<void>();
  @Output() readonly deleteStep = new EventEmitter<void>();

  get stepNumber(): string {
    return String(this.index + 1).padStart(2, '0');
  }

  get checkboxLabel(): string {
    return 'Mark step ' + this.stepNumber + ' as ' + (this.step.done ? 'not done' : 'done');
  }

  get tagClasses(): string {
    const base =
      'inline-flex items-center px-[6px] py-[2px] rounded-control font-label text-label uppercase border text-[11px] leading-[1.4]';

    switch (this.step.type as StepType) {
      case 'delay':
        return base + ' border-dashed border-border-default text-text-secondary';
      case 'milestone':
        return base + ' border-solid border-accent-base text-text-primary';
      case 'decision':
        return base + ' border-solid border-text-primary text-text-primary';
      case 'task':
      default:
        return base + ' border-solid border-border-default text-text-secondary';
    }
  }

  onInlineInput(event: Event): void {
    this.inlineDraftChange.emit((event.target as HTMLTextAreaElement).value);
  }

  onInlineBlur(): void {
    if (this.suppressInlineBlur) {
      this.suppressInlineBlur = false;
      return;
    }
    this.inlineSave.emit();
  }

  onInlineKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.suppressInlineBlur = true;
      this.inlineSave.emit();
    } else if (event.key === 'Escape') {
      this.suppressInlineBlur = true;
      this.inlineCancel.emit();
    }
  }
}
