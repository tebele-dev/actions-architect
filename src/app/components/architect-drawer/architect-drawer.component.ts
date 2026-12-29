import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { NgClass } from '@angular/common';
import { ChatMessage } from '../../models/actions-architect.model';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-architect-drawer',
  standalone: true,
  imports: [NgClass, IconComponent],
  template: `
    <div
      class="fixed inset-0 z-40"
      [class.pointer-events-auto]="open"
      [class.pointer-events-none]="!open"
      [attr.aria-hidden]="!open"
    >
      <div
        (click)="close.emit()"
        style="background-color: rgba(26, 24, 20, 0.12)"
        class="drawer-backdrop fixed inset-0"
        [ngClass]="open ? 'opacity-100' : 'opacity-0'"
      ></div>

      <aside
        role="dialog"
        aria-label="Architect assistant"
        class="drawer-panel fixed top-0 right-0 bottom-0 w-full sm:w-[420px] bg-bg-surface border-l border-border-subtle rounded-none shadow-aa-md flex flex-col"
        [ngClass]="open ? 'translate-x-0' : 'translate-x-full'"
      >
        <div
          class="h-[56px] px-s-20 border-b border-border-subtle flex items-center justify-between gap-s-12 shrink-0"
        >
          <div class="flex items-baseline gap-s-12 min-w-0">
            <span class="font-display text-drawer-title text-text-primary shrink-0">
              Architect
            </span>
            <span class="text-body-sm text-text-tertiary truncate">{{ subtitle }}</span>
          </div>
          <button
            type="button"
            aria-label="Close Architect drawer"
            (click)="close.emit()"
            class="w-s-32 h-s-32 bg-transparent hover:bg-bg-subtle rounded-control flex items-center justify-center text-text-secondary cursor-pointer shrink-0"
          >
            <app-icon name="X" [size]="16" />
          </button>
        </div>

        <div
          #messagesViewport
          class="flex-1 overflow-y-auto p-s-20 flex flex-col gap-s-16 bg-bg-canvas"
        >
          @for (message of messages; track $index) {
            <div
              class="border border-border-subtle rounded-card p-s-16 flex flex-col gap-s-8"
              [ngClass]="message.role === 'architect' ? 'bg-bg-surface' : 'bg-bg-subtle'"
            >
              <span
                class="font-label uppercase text-[10px] leading-[1.4] tracking-[0.06em] text-text-tertiary"
              >
                {{ message.role === 'architect' ? 'ARCHITECT' : 'YOU' }}
              </span>
              <p class="text-body text-text-primary whitespace-pre-wrap">{{ message.text }}</p>
            </div>
          }
        </div>

        <form
          (submit)="onSubmit($event)"
          class="p-s-16 bg-bg-surface border-t border-border-subtle shrink-0"
        >
          <div
            class="flex items-end gap-s-8 border-b border-border-default focus-within:border-text-primary pb-s-8"
          >
            <textarea
              #drawerTextarea
              rows="1"
              [value]="input"
              placeholder="Ask Architect…"
              (input)="onInput($event)"
              (keydown)="onKeydown($event)"
              class="no-focus-outline flex-1 bg-transparent border-0 p-0 text-body text-text-primary placeholder:text-text-tertiary resize-none max-h-[120px] focus:ring-0 focus:outline-none"
            ></textarea>
            <button
              type="submit"
              aria-label="Send message"
              class="w-s-32 h-s-32 bg-accent-base hover:bg-accent-hover active:bg-accent-active text-text-primary rounded-control flex items-center justify-center shrink-0 cursor-pointer"
            >
              <app-icon name="Send" [size]="14" />
            </button>
          </div>
        </form>
      </aside>
    </div>
  `,
})
export class ArchitectDrawerComponent implements OnChanges, AfterViewInit {
  @Input({ required: true }) open!: boolean;
  @Input({ required: true }) subtitle!: string;
  @Input({ required: true }) messages!: ChatMessage[];
  @Input({ required: true }) input!: string;

  @Output() readonly close = new EventEmitter<void>();
  @Output() readonly inputChange = new EventEmitter<string>();
  @Output() readonly send = new EventEmitter<void>();

  @ViewChild('drawerTextarea')
  private readonly drawerTextarea?: ElementRef<HTMLTextAreaElement>;

  @ViewChild('messagesViewport')
  private readonly messagesViewport?: ElementRef<HTMLDivElement>;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['messages'] || changes['open'] || changes['subtitle']) {
      queueMicrotask(() => this.scrollMessagesToBottom());
    }

    if (changes['input']) {
      queueMicrotask(() => this.syncTextarea());
    }
  }

  ngAfterViewInit(): void {
    this.syncTextarea();
    this.scrollMessagesToBottom();
  }

  onInput(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;
    this.inputChange.emit(textarea.value);
    this.resizeTextarea(textarea);
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.submitMessage();
    }
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.submitMessage();
  }

  private submitMessage(): void {
    const textarea = this.drawerTextarea?.nativeElement;
    const hasMessage = !!textarea && textarea.value.trim().length > 0;

    this.send.emit();

    if (textarea && hasMessage) {
      textarea.value = '';
      textarea.style.height = 'auto';
    }
  }

  private resizeTextarea(textarea: HTMLTextAreaElement): void {
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
  }

  private syncTextarea(): void {
    const textarea = this.drawerTextarea?.nativeElement;
    if (!textarea) {
      return;
    }

    if (textarea.value !== this.input) {
      textarea.value = this.input;
    }

    if (!this.input) {
      textarea.style.height = 'auto';
    } else {
      this.resizeTextarea(textarea);
    }
  }

  private scrollMessagesToBottom(): void {
    const viewport = this.messagesViewport?.nativeElement;
    if (viewport) {
      viewport.scrollTop = viewport.scrollHeight;
    }
  }
}
