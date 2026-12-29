import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  EditStepModalState,
  PlanStep,
  StepType,
} from '../../models/actions-architect.model';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-edit-step-modal',
  standalone: true,
  imports: [IconComponent],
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
        aria-label="Edit step"
        class="w-full max-w-[480px] bg-bg-surface border border-border-subtle rounded-modal shadow-aa-md p-s-24 flex flex-col gap-s-20"
      >
        <div class="flex items-center justify-between">
          <h2 class="font-title text-modal-title text-text-primary">Edit step</h2>
          <button
            type="button"
            aria-label="Close modal"
            (click)="close.emit()"
            class="w-s-24 h-s-24 bg-transparent hover:bg-bg-subtle rounded-control flex items-center justify-center text-text-secondary cursor-pointer"
          >
            <app-icon name="X" [size]="14" />
          </button>
        </div>

        <form (submit)="onSubmit($event)" class="flex flex-col gap-s-16">
          <div class="flex flex-col gap-s-8">
            <label
              for="edit-step-def"
              class="font-label text-label uppercase text-text-secondary"
            >
              DEFINITION
            </label>
            <textarea
              id="edit-step-def"
              rows="3"
              [value]="state.step.definition"
              (input)="onDefinitionInput($event)"
              class="w-full bg-bg-surface border border-border-default rounded-control p-s-12 text-body text-text-primary focus:border-text-primary focus:outline-none resize-none"
            ></textarea>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-s-16">
            <div class="flex flex-col gap-s-8">
              <label
                for="edit-step-type"
                class="font-label text-label uppercase text-text-secondary"
              >
                STEP TYPE
              </label>
              <div class="relative">
                <select
                  id="edit-step-type"
                  class="aa-select w-full h-s-40 bg-bg-surface border border-border-default rounded-control pl-[14px] pr-s-32 text-body text-text-primary focus:border-text-primary focus:outline-none cursor-pointer"
                  [value]="state.step.type"
                  (change)="onTypeChange($event)"
                >
                  <option value="task">task</option>
                  <option value="delay">delay</option>
                  <option value="milestone">milestone</option>
                  <option value="decision">decision</option>
                </select>
                <span
                  class="pointer-events-none absolute right-s-12 top-1/2 -translate-y-1/2 text-text-secondary"
                >
                  <app-icon name="ChevronDown" [size]="14" />
                </span>
              </div>
            </div>

            <div class="flex flex-col gap-s-8">
              <label
                for="edit-step-est"
                class="font-label text-label uppercase text-text-secondary"
              >
                TIME ESTIMATE
              </label>
              <input
                id="edit-step-est"
                type="text"
                [value]="state.step.estimate"
                (input)="onEstimateInput($event)"
                class="h-s-40 bg-bg-surface border border-border-default rounded-control px-[14px] text-body text-text-primary focus:border-text-primary focus:outline-none"
              />
            </div>
          </div>

          <div class="flex items-center justify-end gap-s-8 pt-s-4">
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
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
})
export class EditStepModalComponent {
  @Input({ required: true }) state!: EditStepModalState;

  @Output() readonly close = new EventEmitter<void>();
  @Output() readonly stateChange = new EventEmitter<EditStepModalState>();
  @Output() readonly submitted = new EventEmitter<void>();

  onDefinitionInput(event: Event): void {
    this.updateStep({ definition: (event.target as HTMLTextAreaElement).value });
  }

  onTypeChange(event: Event): void {
    this.updateStep({ type: (event.target as HTMLSelectElement).value as StepType });
  }

  onEstimateInput(event: Event): void {
    this.updateStep({ estimate: (event.target as HTMLInputElement).value });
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

  private updateStep(patch: Partial<PlanStep>): void {
    this.stateChange.emit({
      ...this.state,
      step: {
        ...this.state.step,
        ...patch,
      },
    });
  }
}
