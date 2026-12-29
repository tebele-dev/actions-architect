import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  Plan,
  PlanStatus,
  PlanStep,
} from '../../models/actions-architect.model';
import { computePlanStatus } from '../../data/hardcoded-data';
import { IconComponent } from '../icon/icon.component';
import { StepRowComponent } from '../step-row/step-row.component';
import { AutofocusDirective } from '../../directives/autofocus.directive';

@Component({
  selector: 'app-plan-detail',
  standalone: true,
  imports: [IconComponent, StepRowComponent, AutofocusDirective],
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
  template: `
    @if (plan; as focusedPlan) {
      <div class="bg-bg-surface border border-border-subtle rounded-card p-s-24">
        <div
          class="flex items-start justify-between gap-s-16 pb-s-20 border-b border-border-subtle"
        >
          <div class="min-w-0 flex-1">
            @if (isEditingPlanTitle) {
              <input
                type="text"
                appAutofocus
                [value]="planTitleDraft"
                (input)="onTitleInput($event)"
                (blur)="titleSave.emit()"
                (keydown)="onTitleKeydown($event)"
                class="w-full font-title text-plan-title text-text-primary bg-bg-surface border border-text-primary rounded-control px-s-8 py-s-4 focus:outline-none"
              />
            } @else {
              <h2 class="font-title text-plan-title text-text-primary">
                {{ focusedPlan.description }}
              </h2>
            }
            <p class="mt-s-4 text-body-sm text-text-secondary tabular-nums">
              {{ focusedPlan.steps.length
              }}{{ focusedPlan.steps.length === 1 ? ' step' : ' steps' }} · {{ doneCount }} done ·
              {{ status }}
            </p>
          </div>

          <div class="flex items-center gap-s-8 shrink-0">
            <button
              type="button"
              aria-label="Edit plan title"
              (click)="titleEditStart.emit()"
              class="w-s-32 h-s-32 bg-bg-surface hover:bg-bg-subtle border border-border-subtle rounded-control flex items-center justify-center text-text-secondary cursor-pointer"
            >
              <app-icon name="Pencil" [size]="14" />
            </button>
            <button
              type="button"
              aria-label="Delete plan"
              (click)="deletePlan.emit()"
              class="w-s-32 h-s-32 bg-bg-surface hover:bg-bg-subtle border border-border-subtle rounded-control flex items-center justify-center text-text-secondary hover:text-danger-text cursor-pointer"
            >
              <app-icon name="Trash2" [size]="14" />
            </button>
          </div>
        </div>

        @if (focusedPlan.steps.length === 0) {
          <div class="py-s-32 text-body-sm text-text-tertiary">
            {{
              focusedPlan.status === 'DRAFT'
                ? 'This plan is a draft. Continue in the Architect drawer to structure its steps.'
                : 'No steps in this plan yet.'
            }}
          </div>
        } @else {
          <div class="divide-y divide-border-subtle">
            @for (step of focusedPlan.steps; track step.id; let index = $index) {
              <app-step-row
                [step]="step"
                [index]="index"
                [inlineEditing]="editingStepId === step.id"
                [inlineDraft]="stepDefinitionDraft"
                (toggle)="stepToggle.emit(step.id)"
                (startInlineEdit)="stepInlineEditStart.emit(step.id)"
                (inlineDraftChange)="stepInlineDraftChange.emit($event)"
                (inlineSave)="stepInlineSave.emit()"
                (inlineCancel)="stepInlineCancel.emit()"
                (editStep)="editStep.emit(step)"
                (deleteStep)="deleteStep.emit(step.id)"
              />
            }
          </div>
        }
      </div>
    } @else {
      <div
        class="min-h-[400px] bg-bg-surface border border-border-subtle rounded-card p-s-24 flex items-center justify-center"
      >
        <p class="text-body text-text-tertiary text-center">
          Select a plan to see its steps, or start a new one.
        </p>
      </div>
    }
  `,
})
export class PlanDetailComponent {
  @Input({ required: true }) plan!: Plan | null;
  @Input({ required: true }) isEditingPlanTitle!: boolean;
  @Input({ required: true }) planTitleDraft!: string;
  @Input({ required: true }) editingStepId!: string | null;
  @Input({ required: true }) stepDefinitionDraft!: string;

  @Output() readonly titleEditStart = new EventEmitter<void>();
  @Output() readonly titleDraftChange = new EventEmitter<string>();
  @Output() readonly titleSave = new EventEmitter<void>();
  @Output() readonly titleCancel = new EventEmitter<void>();
  @Output() readonly deletePlan = new EventEmitter<void>();
  @Output() readonly stepToggle = new EventEmitter<string>();
  @Output() readonly stepInlineEditStart = new EventEmitter<string>();
  @Output() readonly stepInlineDraftChange = new EventEmitter<string>();
  @Output() readonly stepInlineSave = new EventEmitter<void>();
  @Output() readonly stepInlineCancel = new EventEmitter<void>();
  @Output() readonly editStep = new EventEmitter<PlanStep>();
  @Output() readonly deleteStep = new EventEmitter<string>();

  get status(): PlanStatus {
    return this.plan ? computePlanStatus(this.plan) : 'Active';
  }

  get doneCount(): number {
    return this.plan ? this.plan.steps.filter((step) => step.done).length : 0;
  }

  onTitleInput(event: Event): void {
    this.titleDraftChange.emit((event.target as HTMLInputElement).value);
  }

  onTitleKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.titleSave.emit();
    } else if (event.key === 'Escape') {
      this.titleCancel.emit();
    }
  }
}
