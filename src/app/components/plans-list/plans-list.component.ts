import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';
import { Plan, PlanStatus } from '../../models/actions-architect.model';
import { computePlanStatus } from '../../data/hardcoded-data';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-plans-list',
  standalone: true,
  imports: [NgClass, IconComponent],
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
  template: `
    <div class="w-full">
      <div class="flex items-center justify-between">
        <span class="font-label text-label uppercase text-text-tertiary">PLANS</span>
        <button
          type="button"
          (click)="newPlan.emit()"
          class="h-s-32 px-s-12 bg-accent-base hover:bg-accent-hover active:bg-accent-active text-text-primary text-body-sm-medium font-body rounded-control inline-flex items-center gap-[6px] cursor-pointer"
        >
          <app-icon name="Plus" [size]="14" />
          <span>New Plan</span>
        </button>
      </div>

      @if (plans.length === 0) {
        <div
          class="mt-s-12 border border-dashed border-border-subtle rounded-card p-s-16 text-body-sm text-text-tertiary"
        >
          No plans yet. Start one with New Plan.
        </div>
      } @else {
        <div
          class="mt-s-12 bg-bg-surface border border-border-subtle rounded-card overflow-hidden"
        >
          @for (plan of plans; track plan.id; let idx = $index, last = $last) {
            <button
              type="button"
              (click)="selectPlan.emit(plan.id)"
              [ngClass]="
                (!last ? 'border-b border-border-subtle ' : '') +
                (plan.id === focusedPlanId
                  ? 'plan-row-focused'
                  : 'bg-bg-surface hover:bg-bg-subtle')
              "
              class="w-full min-h-[48px] px-s-12 py-s-12 flex items-center justify-between gap-s-12 text-left cursor-pointer"
            >
              <div class="flex items-center gap-s-8 min-w-0 flex-1">
                <span class="text-body text-text-primary truncate">{{ plan.description }}</span>
                @if (statusFor(plan) === 'DRAFT') {
                  <span
                    class="shrink-0 px-[6px] py-[2px] border border-border-subtle rounded-control font-label uppercase text-[10px] leading-[1.4] tracking-[0.06em] text-text-secondary bg-bg-surface"
                  >
                    DRAFT
                  </span>
                }
              </div>
              <span class="shrink-0 text-caption text-text-tertiary tabular-nums">
                {{ plan.steps.length
                }}{{ plan.steps.length === 1 ? ' step' : ' steps' }}
              </span>
            </button>
          }
        </div>
      }
    </div>
  `,
})
export class PlansListComponent {
  @Input({ required: true }) plans!: Plan[];
  @Input({ required: true }) focusedPlanId!: string | null;

  @Output() readonly newPlan = new EventEmitter<void>();
  @Output() readonly selectPlan = new EventEmitter<string>();

  statusFor(plan: Plan): PlanStatus {
    return computePlanStatus(plan);
  }
}
