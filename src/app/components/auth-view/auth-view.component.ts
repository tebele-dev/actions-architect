import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';
import { AuthTab } from '../../models/actions-architect.model';

@Component({
  selector: 'app-auth-view',
  standalone: true,
  imports: [NgClass],
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
  template: `
    <div
      class="min-h-screen bg-bg-canvas flex flex-col items-center justify-center px-s-16 py-s-32"
    >
      <div class="w-full max-w-[380px]">
        <h1 class="font-display text-display text-text-primary text-center mb-s-24">
          Actions Architect
        </h1>

        <div class="bg-bg-surface border border-border-subtle rounded-card p-s-32">
          <div class="flex border-b border-border-subtle mb-s-24">
            <button
              type="button"
              (click)="onTabSelect('signin')"
              [ngClass]="
                tab === 'signin'
                  ? 'text-text-primary border-text-primary -mb-px'
                  : 'text-text-tertiary border-transparent hover:text-text-secondary'
              "
              class="pb-s-12 mr-s-24 text-body-medium font-body cursor-pointer border-b"
            >
              Sign in
            </button>
            <button
              type="button"
              (click)="onTabSelect('signup')"
              [ngClass]="
                tab === 'signup'
                  ? 'text-text-primary border-text-primary -mb-px'
                  : 'text-text-tertiary border-transparent hover:text-text-secondary'
              "
              class="pb-s-12 text-body-medium font-body cursor-pointer border-b"
            >
              Sign up
            </button>
          </div>

          <form (submit)="onSubmit($event)" class="flex flex-col gap-s-16">
            <div class="flex flex-col gap-s-8">
              <label
                for="auth-email"
                class="font-label text-label uppercase text-text-secondary"
              >
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                [value]="email"
                (input)="onEmailInput($event)"
                class="h-s-40 bg-bg-surface border border-border-default rounded-control px-[14px] text-body text-text-primary focus:border-text-primary focus:outline-none"
              />
            </div>

            <div class="flex flex-col gap-s-8">
              <label
                for="auth-password"
                class="font-label text-label uppercase text-text-secondary"
              >
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                [value]="password"
                (input)="onPasswordInput($event)"
                class="h-s-40 bg-bg-surface border border-border-default rounded-control px-[14px] text-body text-text-primary focus:border-text-primary focus:outline-none"
              />
            </div>

            @if (tab === 'signup') {
              <div class="flex flex-col gap-s-8">
                <label
                  for="auth-confirm"
                  class="font-label text-label uppercase text-text-secondary"
                >
                  Confirm password
                </label>
                <input
                  id="auth-confirm"
                  type="password"
                  [value]="confirmPassword"
                  (input)="onConfirmPasswordInput($event)"
                  class="h-s-40 bg-bg-surface border border-border-default rounded-control px-[14px] text-body text-text-primary focus:border-text-primary focus:outline-none"
                />
              </div>
            }

            @if (error) {
              <p class="text-body-sm text-danger-text">{{ error }}</p>
            }

            <button
              type="submit"
              class="w-full h-s-40 mt-s-8 bg-accent-base hover:bg-accent-hover active:bg-accent-active text-text-primary text-body-medium font-body rounded-control cursor-pointer"
            >
              {{ tab === 'signin' ? 'Sign in' : 'Sign up' }}
            </button>
          </form>
        </div>
      </div>
    </div>
  `,
})
export class AuthViewComponent {
  @Input({ required: true }) tab!: AuthTab;
  @Input({ required: true }) email!: string;
  @Input({ required: true }) password!: string;
  @Input({ required: true }) confirmPassword!: string;
  @Input({ required: true }) error!: string;

  @Output() readonly tabChange = new EventEmitter<AuthTab>();
  @Output() readonly emailChange = new EventEmitter<string>();
  @Output() readonly passwordChange = new EventEmitter<string>();
  @Output() readonly confirmPasswordChange = new EventEmitter<string>();
  @Output() readonly submitted = new EventEmitter<void>();

  onTabSelect(tab: AuthTab): void {
    this.tabChange.emit(tab);
  }

  onEmailInput(event: Event): void {
    this.emailChange.emit((event.target as HTMLInputElement).value);
  }

  onPasswordInput(event: Event): void {
    this.passwordChange.emit((event.target as HTMLInputElement).value);
  }

  onConfirmPasswordInput(event: Event): void {
    this.confirmPasswordChange.emit((event.target as HTMLInputElement).value);
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.emit();
  }
}
