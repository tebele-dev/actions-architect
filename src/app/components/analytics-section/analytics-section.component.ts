import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AnalyticsSummary } from '../../models/actions-architect.model';

@Component({
  selector: 'app-analytics-section',
  standalone: true,
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
  template: `
    <section
      (click)="sectionClick.emit()"
      class="py-s-32 border-b border-border-subtle cursor-pointer"
      aria-label="Plan analytics summary"
    >
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-s-16">
        <div
          class="bg-bg-surface border border-border-subtle rounded-card p-s-20 flex flex-col gap-s-8"
        >
          <span class="font-label text-label uppercase text-text-tertiary">COMPLETION</span>
          <span class="font-stat text-stat-big text-text-primary tabular-nums">
            {{ summary.completionPct }}%
          </span>
          <span class="text-body-sm text-text-secondary tabular-nums">
            {{ summary.doneSteps }} / {{ summary.totalSteps }} steps
          </span>
        </div>

        <div
          class="bg-bg-surface border border-border-subtle rounded-card p-s-20 flex flex-col gap-s-8"
        >
          <span class="font-label text-label uppercase text-text-tertiary">HOURS</span>
          <span class="font-stat text-stat-big text-text-primary tabular-nums">
            {{ summary.hoursPct }}%
          </span>
          <span class="text-body-sm text-text-secondary tabular-nums">
            {{ summary.doneHours }}h / {{ summary.totalHours }}h
          </span>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-s-16 mt-s-16">
        <div
          class="bg-bg-surface border border-border-subtle rounded-card p-s-20 flex flex-col gap-s-8"
        >
          <span class="font-label text-label uppercase text-text-tertiary">ALL</span>
          <div class="flex items-baseline gap-s-8 flex-wrap">
            <span class="font-stat text-stat-medium text-text-primary tabular-nums">
              {{ summary.allPlansCount }}
            </span>
            <span class="text-body-sm text-text-secondary">
              {{ summary.allPlansCount === 1 ? 'plan' : 'plans' }} /
            </span>
            <span class="font-stat text-stat-medium text-text-primary tabular-nums">
              {{ summary.totalHours }}
            </span>
            <span class="text-body-sm text-text-secondary">
              {{ summary.totalHours === 1 ? 'hour' : 'hours' }}
            </span>
          </div>
        </div>

        <div
          class="bg-bg-surface border border-border-subtle rounded-card p-s-20 flex flex-col gap-s-8"
        >
          <span class="font-label text-label uppercase text-text-tertiary">COMPLETED</span>
          <div class="flex items-baseline gap-s-8 flex-wrap">
            <span class="font-stat text-stat-medium text-text-primary tabular-nums">
              {{ summary.completedPlansCount }}
            </span>
            <span class="text-body-sm text-text-secondary">
              {{ summary.completedPlansCount === 1 ? 'plan' : 'plans' }} /
            </span>
            <span class="font-stat text-stat-medium text-text-primary tabular-nums">
              {{ summary.completedPlansHours }}
            </span>
            <span class="text-body-sm text-text-secondary">
              {{ summary.completedPlansHours === 1 ? 'hour' : 'hours' }}
            </span>
          </div>
        </div>

        <div
          class="bg-bg-surface border border-border-subtle rounded-card p-s-20 flex flex-col gap-s-8"
        >
          <span class="font-label text-label uppercase text-text-tertiary">NOT COMPLETED</span>
          <div class="flex items-baseline gap-s-8 flex-wrap">
            <span class="font-stat text-stat-medium text-text-primary tabular-nums">
              {{ summary.notCompletedPlansCount }}
            </span>
            <span class="text-body-sm text-text-secondary">
              {{ summary.notCompletedPlansCount === 1 ? 'plan' : 'plans' }} /
            </span>
            <span class="font-stat text-stat-medium text-text-primary tabular-nums">
              {{ summary.notCompletedPlansHours }}
            </span>
            <span class="text-body-sm text-text-secondary">
              {{ summary.notCompletedPlansHours === 1 ? 'hour' : 'hours' }}
            </span>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AnalyticsSectionComponent {
  @Input({ required: true }) summary!: AnalyticsSummary;

  @Output() readonly sectionClick = new EventEmitter<void>();
}
