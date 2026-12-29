import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';
import { PasswordFeedback } from '../../models/actions-architect.model';

@Component({
  selector: 'app-settings-view',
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
    <section class="py-s-32 max-w-[680px] flex flex-col gap-s-24">
      <div class="flex flex-col items-start gap-s-8">
        <button
          type="button"
          (click)="back.emit()"
          class="text-body-sm text-text-secondary hover:text-text-primary bg-transparent border-0 p-0 cursor-pointer"
        >
          Back to plans
        </button>
        <h1 class="font-display text-display text-text-primary">User profile settings</h1>
        <p class="text-body-sm text-text-secondary">
          Manage your account details and password.
        </p>
      </div>

      <form
        (submit)="onSaveProfile($event)"
        class="bg-bg-surface border border-border-subtle rounded-card p-s-24 flex flex-col gap-s-20"
      >
        <span class="font-label text-label uppercase text-text-tertiary">ACCOUNT</span>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-s-16">
          <div class="flex flex-col gap-s-8">
            <label
              for="settings-name"
              class="font-label text-label uppercase text-text-secondary"
            >
              FULL NAME
            </label>
            <input
              id="settings-name"
              type="text"
              [value]="settingsName"
              (input)="onNameInput($event)"
              class="h-s-40 bg-bg-surface border border-border-default rounded-control px-[14px] text-body text-text-primary focus:border-text-primary focus:outline-none"
            />
          </div>
          <div class="flex flex-col gap-s-8">
            <label
              for="settings-email"
              class="font-label text-label uppercase text-text-secondary"
            >
              EMAIL ADDRESS
            </label>
            <input
              id="settings-email"
              type="email"
              [value]="settingsEmail"
              (input)="onEmailInput($event)"
              class="h-s-40 bg-bg-surface border border-border-default rounded-control px-[14px] text-body text-text-primary focus:border-text-primary focus:outline-none"
            />
          </div>
        </div>
        <div class="flex items-center justify-between gap-s-16 pt-s-4">
          <span class="text-body-sm text-text-secondary">{{ profileSavedMsg }}</span>
          <button
            type="submit"
            class="h-[36px] px-s-16 bg-accent-base hover:bg-accent-hover active:bg-accent-active text-text-primary text-body-medium font-body rounded-control cursor-pointer"
          >
            Save changes
          </button>
        </div>
      </form>

      <form
        (submit)="onUpdatePassword($event)"
        class="bg-bg-surface border border-border-subtle rounded-card p-s-24 flex flex-col gap-s-20"
      >
        <span class="font-label text-label uppercase text-text-tertiary">PASSWORD</span>
        <div class="flex flex-col gap-s-16">
          <div class="flex flex-col gap-s-8">
            <label
              for="settings-current-pw"
              class="font-label text-label uppercase text-text-secondary"
            >
              CURRENT PASSWORD
            </label>
            <input
              id="settings-current-pw"
              type="password"
              [value]="currentPw"
              (input)="onCurrentPwInput($event)"
              class="h-s-40 bg-bg-surface border border-border-default rounded-control px-[14px] text-body text-text-primary focus:border-text-primary focus:outline-none"
            />
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-s-16">
            <div class="flex flex-col gap-s-8">
              <label
                for="settings-new-pw"
                class="font-label text-label uppercase text-text-secondary"
              >
                NEW PASSWORD
              </label>
              <input
                id="settings-new-pw"
                type="password"
                [value]="newPw"
                (input)="onNewPwInput($event)"
                class="h-s-40 bg-bg-surface border border-border-default rounded-control px-[14px] text-body text-text-primary focus:border-text-primary focus:outline-none"
              />
            </div>
            <div class="flex flex-col gap-s-8">
              <label
                for="settings-confirm-pw"
                class="font-label text-label uppercase text-text-secondary"
              >
                CONFIRM NEW PASSWORD
              </label>
              <input
                id="settings-confirm-pw"
                type="password"
                [value]="confirmNewPw"
                (input)="onConfirmNewPwInput($event)"
                class="h-s-40 bg-bg-surface border border-border-default rounded-control px-[14px] text-body text-text-primary focus:border-text-primary focus:outline-none"
              />
            </div>
          </div>
        </div>
        <div class="flex items-center justify-between gap-s-16 pt-s-4">
          <span
            [ngClass]="
              pwFeedback.type === 'error' ? 'text-danger-text' : 'text-text-secondary'
            "
            class="text-body-sm"
          >
            {{ pwFeedback.text }}
          </span>
          <button
            type="submit"
            class="h-[36px] px-s-16 bg-accent-base hover:bg-accent-hover active:bg-accent-active text-text-primary text-body-medium font-body rounded-control cursor-pointer"
          >
            Update password
          </button>
        </div>
      </form>

      <div
        class="bg-bg-surface border border-border-subtle rounded-card p-s-24 flex flex-col gap-s-16"
      >
        <span class="font-label text-label uppercase text-text-tertiary">DELETE ACCOUNT</span>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-s-16">
          <p class="text-body-sm text-text-secondary">{{ deleteAccountCopy }}</p>
          <button
            type="button"
            (click)="deleteAccount.emit()"
            class="h-[36px] px-s-16 bg-bg-surface hover:bg-bg-subtle border border-danger-border text-danger-text text-body-medium font-body rounded-control whitespace-nowrap shrink-0 cursor-pointer"
          >
            Delete account
          </button>
        </div>
      </div>
    </section>
  `,
})
export class SettingsViewComponent {
  @Input({ required: true }) settingsName!: string;
  @Input({ required: true }) settingsEmail!: string;
  @Input({ required: true }) profileSavedMsg!: string;
  @Input({ required: true }) currentPw!: string;
  @Input({ required: true }) newPw!: string;
  @Input({ required: true }) confirmNewPw!: string;
  @Input({ required: true }) pwFeedback!: PasswordFeedback;
  @Input({ required: true }) accountDeletedSimulated!: boolean;

  @Output() readonly back = new EventEmitter<void>();
  @Output() readonly nameChange = new EventEmitter<string>();
  @Output() readonly emailChange = new EventEmitter<string>();
  @Output() readonly saveProfile = new EventEmitter<void>();
  @Output() readonly currentPwChange = new EventEmitter<string>();
  @Output() readonly newPwChange = new EventEmitter<string>();
  @Output() readonly confirmNewPwChange = new EventEmitter<string>();
  @Output() readonly updatePassword = new EventEmitter<void>();
  @Output() readonly deleteAccount = new EventEmitter<void>();

  get deleteAccountCopy(): string {
    return this.accountDeletedSimulated
      ? 'Account deletion confirmed (simulated in frontend state).'
      : "Permanently remove your account and all action plans. This can't be undone.";
  }

  onNameInput(event: Event): void {
    this.nameChange.emit((event.target as HTMLInputElement).value);
  }

  onEmailInput(event: Event): void {
    this.emailChange.emit((event.target as HTMLInputElement).value);
  }

  onCurrentPwInput(event: Event): void {
    this.currentPwChange.emit((event.target as HTMLInputElement).value);
  }

  onNewPwInput(event: Event): void {
    this.newPwChange.emit((event.target as HTMLInputElement).value);
  }

  onConfirmNewPwInput(event: Event): void {
    this.confirmNewPwChange.emit((event.target as HTMLInputElement).value);
  }

  onSaveProfile(event: Event): void {
    event.preventDefault();
    this.saveProfile.emit();
  }

  onUpdatePassword(event: Event): void {
    event.preventDefault();
    this.updatePassword.emit();
  }
}
