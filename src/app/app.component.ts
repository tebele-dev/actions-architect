import { Component, HostListener } from '@angular/core';
import {
  ActiveView,
  AnalyticsSummary,
  AuthTab,
  ChatMessage,
  ConversationMap,
  DeleteModalState,
  EditStepModalState,
  PasswordFeedback,
  Plan,
  PlanStep,
  RefinementState,
  UserProfile,
} from './models/actions-architect.model';
import {
  ANALYTICS_FOLLOWUPS,
  computePlanStatus,
  DEFAULT_PLAN_FOLLOWUPS,
  generateRefinedSteps,
  INITIAL_PLAN_CONVERSATIONS,
  INITIAL_PLANS,
  INITIAL_USER,
  parseHours,
  PLAN_FOLLOWUPS,
  REFINEMENT_TURNS,
} from './data/hardcoded-data';
import { AuthViewComponent } from './components/auth-view/auth-view.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { AnalyticsSectionComponent } from './components/analytics-section/analytics-section.component';
import { PlansListComponent } from './components/plans-list/plans-list.component';
import { PlanDetailComponent } from './components/plan-detail/plan-detail.component';
import { SettingsViewComponent } from './components/settings-view/settings-view.component';
import { ArchitectDrawerComponent } from './components/architect-drawer/architect-drawer.component';
import { NewPlanModalComponent } from './components/modals/new-plan-modal.component';
import { EditStepModalComponent } from './components/modals/edit-step-modal.component';
import { DeleteConfirmationModalComponent } from './components/modals/delete-confirmation-modal.component';

function clonePlans(plans: Plan[]): Plan[] {
  return plans.map((plan) => ({
    ...plan,
    steps: plan.steps.map((step) => ({ ...step })),
  }));
}

function cloneConversations(conversations: ConversationMap): ConversationMap {
  const copy: ConversationMap = {};

  for (const [planId, messages] of Object.entries(conversations)) {
    copy[planId] = messages.map((message) => ({ ...message }));
  }

  return copy;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    AuthViewComponent,
    HeaderComponent,
    FooterComponent,
    AnalyticsSectionComponent,
    PlansListComponent,
    PlanDetailComponent,
    SettingsViewComponent,
    ArchitectDrawerComponent,
    NewPlanModalComponent,
    EditStepModalComponent,
    DeleteConfirmationModalComponent,
  ],
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
  template: `
    @if (!isAuthenticated) {
      <app-auth-view
        [tab]="authTab"
        [email]="authEmail"
        [password]="authPassword"
        [confirmPassword]="authConfirmPassword"
        [error]="authError"
        (tabChange)="onAuthTabChange($event)"
        (emailChange)="onAuthEmailChange($event)"
        (passwordChange)="onAuthPasswordChange($event)"
        (confirmPasswordChange)="onAuthConfirmPasswordChange($event)"
        (submitted)="onAuthSubmit()"
      />
    } @else {
      <div class="min-h-screen flex flex-col bg-bg-canvas text-text-primary">
        <app-header
          [activeView]="activeView"
          (wordmarkClick)="onWordmarkClick()"
          (architectClick)="onOpenArchitect()"
          (settingsClick)="onToggleSettings()"
          (signOutClick)="onSignOut()"
        />

        <main class="flex-1 w-full max-w-[1200px] mx-auto px-s-16 sm:px-s-32">
          @if (activeView === 'plans') {
            <app-analytics-section
              [summary]="analytics"
              (sectionClick)="onAnalyticsClick()"
            />

            <section class="py-s-32">
              <div
                class="grid grid-cols-1 min-[960px]:grid-cols-[320px_1fr] gap-s-24 items-start"
              >
                <app-plans-list
                  [plans]="plans"
                  [focusedPlanId]="focusedPlanId"
                  (newPlan)="onOpenNewPlanModal()"
                  (selectPlan)="onSelectPlan($event)"
                />

                <div class="w-full min-w-0">
                  <app-plan-detail
                    [plan]="focusedPlan"
                    [isEditingPlanTitle]="isEditingPlanTitle"
                    [planTitleDraft]="planTitleDraft"
                    [editingStepId]="editingStepId"
                    [stepDefinitionDraft]="stepDefinitionDraft"
                    (titleEditStart)="onEditPlanTitleStart()"
                    (titleDraftChange)="onPlanTitleDraftChange($event)"
                    (titleSave)="onSavePlanTitle()"
                    (titleCancel)="onCancelPlanTitle()"
                    (deletePlan)="onOpenDeletePlanModal()"
                    (stepToggle)="onToggleStep($event)"
                    (stepInlineEditStart)="onStepInlineEditStart($event)"
                    (stepInlineDraftChange)="onStepInlineDraftChange($event)"
                    (stepInlineSave)="onSaveInlineStep()"
                    (stepInlineCancel)="onCancelInlineStep()"
                    (editStep)="onOpenEditStepModal($event)"
                    (deleteStep)="onOpenDeleteStepModal($event)"
                  />
                </div>
              </div>
            </section>
          } @else {
            <app-settings-view
              [settingsName]="settingsName"
              [settingsEmail]="settingsEmail"
              [profileSavedMsg]="profileSavedMsg"
              [currentPw]="currentPw"
              [newPw]="newPw"
              [confirmNewPw]="confirmNewPw"
              [pwFeedback]="pwFeedback"
              [accountDeletedSimulated]="accountDeletedSimulated"
              (back)="onBackToPlans()"
              (nameChange)="onProfileNameChange($event)"
              (emailChange)="onProfileEmailChange($event)"
              (saveProfile)="onSaveProfile()"
              (currentPwChange)="onCurrentPwChange($event)"
              (newPwChange)="onNewPwChange($event)"
              (confirmNewPwChange)="onConfirmNewPwChange($event)"
              (updatePassword)="onUpdatePassword()"
              (deleteAccount)="onOpenDeleteAccountModal()"
            />
          }
        </main>

        <app-footer />

        <app-architect-drawer
          [open]="drawerOpen"
          [subtitle]="drawerSubtitle"
          [messages]="drawerMessages"
          [input]="drawerInput"
          (close)="onCloseDrawer()"
          (inputChange)="onDrawerInputChange($event)"
          (send)="onDrawerSend()"
        />

        @if (newPlanModalOpen) {
          <app-new-plan-modal
            [text]="newPlanText"
            (close)="onCloseNewPlanModal()"
            (textChange)="onNewPlanTextChange($event)"
            (submitted)="onCreatePlan()"
          />
        }

        @if (editStepModal; as editModal) {
          <app-edit-step-modal
            [state]="editModal"
            (close)="onCloseEditStepModal()"
            (stateChange)="onEditStepStateChange($event)"
            (submitted)="onSaveEditStepModal()"
          />
        }

        @if (deleteModal; as deleteState) {
          <app-delete-confirmation-modal
            [title]="deleteState.title"
            (cancel)="onCloseDeleteModal()"
            (confirm)="onConfirmDelete()"
          />
        }
      </div>
    }
  `,
})
export class AppComponent {
  // Core auth and navigation state
  isAuthenticated = true;
  activeView: ActiveView = 'plans';

  // Auth view state
  authTab: AuthTab = 'signin';
  authEmail = INITIAL_USER.email;
  authPassword = 'actionsarch1';
  authConfirmPassword = 'actionsarch1';
  authError = '';

  // User and plans state
  user: UserProfile = { ...INITIAL_USER };
  plans: Plan[] = clonePlans(INITIAL_PLANS);
  focusedPlanId: string | null = 'plan-1';

  // Inline editing state
  isEditingPlanTitle = false;
  planTitleDraft = '';
  editingStepId: string | null = null;
  stepDefinitionDraft = '';

  // Settings state
  settingsName = INITIAL_USER.name;
  settingsEmail = INITIAL_USER.email;
  profileSavedMsg = '';
  currentPw = '';
  newPw = '';
  confirmNewPw = '';
  pwFeedback: PasswordFeedback = { type: '', text: '' };
  accountDeletedSimulated = false;

  // Architect drawer state
  drawerOpen = false;
  drawerInput = '';
  analyticsMessages: ChatMessage[] = [];
  analyticsTurnIdx = 0;
  planConversations: ConversationMap = cloneConversations(INITIAL_PLAN_CONVERSATIONS);
  refinementState: Record<string, RefinementState> = {};
  planTurnIdx: Record<string, number> = {};

  // Modal state
  newPlanModalOpen = false;
  newPlanText = '';
  editStepModal: EditStepModalState | null = null;
  deleteModal: DeleteModalState | null = null;

  // Derived analytics
  analytics: AnalyticsSummary = this.computeAnalytics(this.plans);

  get focusedPlan(): Plan | null {
    return this.plans.find((plan) => plan.id === this.focusedPlanId) ?? null;
  }

  get drawerSubtitle(): string {
    const plan = this.focusedPlan;

    if (!plan) {
      return 'Analytics';
    }

    return plan.status === 'DRAFT' ? 'Refining your plan' : plan.description;
  }

  get drawerMessages(): ChatMessage[] {
    const plan = this.focusedPlan;

    if (!plan) {
      return this.analyticsMessages;
    }

    return this.planConversations[plan.id] ?? [];
  }

  @HostListener('window:keydown', ['$event'])
  onWindowKeyDown(event: KeyboardEvent): void {
    if (event.key !== 'Escape') {
      return;
    }

    if (this.deleteModal) {
      this.deleteModal = null;
    } else if (this.editStepModal) {
      this.editStepModal = null;
    } else if (this.newPlanModalOpen) {
      this.newPlanModalOpen = false;
    } else if (this.drawerOpen) {
      this.closeDrawer();
    }
  }

  // Auth handlers
  onAuthTabChange(tab: AuthTab): void {
    this.authTab = tab;
    this.authError = '';
  }

  onAuthEmailChange(email: string): void {
    this.authEmail = email;
  }

  onAuthPasswordChange(password: string): void {
    this.authPassword = password;
    this.authError = '';
  }

  onAuthConfirmPasswordChange(confirmPassword: string): void {
    this.authConfirmPassword = confirmPassword;
    this.authError = '';
  }

  onAuthSubmit(): void {
    if (this.authTab === 'signup' && this.authPassword !== this.authConfirmPassword) {
      this.authError = 'Passwords do not match.';
      return;
    }

    this.authError = '';
    this.isAuthenticated = true;
    this.activeView = 'plans';
  }

  // Header handlers
  onWordmarkClick(): void {
    this.activeView = 'plans';
  }

  onOpenArchitect(): void {
    this.openDrawer();
  }

  onToggleSettings(): void {
    this.activeView = this.activeView === 'settings' ? 'plans' : 'settings';
  }

  onSignOut(): void {
    this.drawerOpen = false;
    this.isAuthenticated = false;
  }

  // Analytics and plan selection handlers
  onAnalyticsClick(): void {
    this.focusedPlanId = null;
    this.isEditingPlanTitle = false;
    this.editingStepId = null;
    this.analyticsMessages = [this.getAnalyticsOpeningMessage()];
    this.analyticsTurnIdx = 0;
  }

  onSelectPlan(planId: string): void {
    this.focusedPlanId = planId;
    this.isEditingPlanTitle = false;
    this.editingStepId = null;
  }

  // Plan editing handlers
  onEditPlanTitleStart(): void {
    const plan = this.focusedPlan;

    if (!plan) {
      return;
    }

    this.planTitleDraft = plan.description;
    this.isEditingPlanTitle = true;
  }

  onPlanTitleDraftChange(draft: string): void {
    this.planTitleDraft = draft;
  }

  onSavePlanTitle(): void {
    if (!this.isEditingPlanTitle) {
      return;
    }

    const plan = this.focusedPlan;
    const trimmed = this.planTitleDraft.trim();

    if (plan && trimmed) {
      this.commitPlans(
        this.plans.map((candidate) =>
          candidate.id === plan.id ? { ...candidate, description: trimmed } : candidate,
        ),
      );
    }

    this.isEditingPlanTitle = false;
  }

  onCancelPlanTitle(): void {
    this.isEditingPlanTitle = false;
  }

  onToggleStep(stepId: string): void {
    const plan = this.focusedPlan;

    if (!plan) {
      return;
    }

    this.commitPlans(
      this.plans.map((candidate) => {
        if (candidate.id !== plan.id) {
          return candidate;
        }

        const nextSteps = candidate.steps.map((step) =>
          step.id === stepId ? { ...step, done: !step.done } : step,
        );
        const nextPlan: Plan = { ...candidate, steps: nextSteps };

        return { ...nextPlan, status: computePlanStatus(nextPlan) };
      }),
    );
  }

  onStepInlineEditStart(stepId: string): void {
    const step = this.focusedPlan?.steps.find((candidate) => candidate.id === stepId);

    if (!step) {
      return;
    }

    this.editingStepId = stepId;
    this.stepDefinitionDraft = step.definition;
  }

  onStepInlineDraftChange(draft: string): void {
    this.stepDefinitionDraft = draft;
  }

  onSaveInlineStep(): void {
    const stepId = this.editingStepId;

    if (!stepId) {
      return;
    }

    const plan = this.focusedPlan;
    const trimmed = this.stepDefinitionDraft.trim();

    if (plan && trimmed) {
      this.commitPlans(
        this.plans.map((candidate) => {
          if (candidate.id !== plan.id) {
            return candidate;
          }

          return {
            ...candidate,
            steps: candidate.steps.map((step) =>
              step.id === stepId ? { ...step, definition: trimmed } : step,
            ),
          };
        }),
      );
    }

    this.editingStepId = null;
  }

  onCancelInlineStep(): void {
    this.editingStepId = null;
  }

  onOpenEditStepModal(step: PlanStep): void {
    const plan = this.focusedPlan;

    if (!plan) {
      return;
    }

    this.editStepModal = {
      planId: plan.id,
      step: { ...step },
    };
  }

  onCloseEditStepModal(): void {
    this.editStepModal = null;
  }

  onEditStepStateChange(state: EditStepModalState): void {
    this.editStepModal = state;
  }

  onSaveEditStepModal(): void {
    const modal = this.editStepModal;

    if (!modal) {
      return;
    }

    const trimmedDefinition = modal.step.definition.trim();

    if (!trimmedDefinition) {
      return;
    }

    this.commitPlans(
      this.plans.map((plan) => {
        if (plan.id !== modal.planId) {
          return plan;
        }

        return {
          ...plan,
          steps: plan.steps.map((step) =>
            step.id === modal.step.id
              ? {
                  ...step,
                  definition: trimmedDefinition,
                  type: modal.step.type,
                  estimate: modal.step.estimate.trim() || '1h',
                }
              : step,
          ),
        };
      }),
    );

    this.editStepModal = null;
  }

  // New plan handlers
  onOpenNewPlanModal(): void {
    this.newPlanModalOpen = true;
  }

  onCloseNewPlanModal(): void {
    this.newPlanModalOpen = false;
  }

  onNewPlanTextChange(text: string): void {
    this.newPlanText = text;
  }

  onCreatePlan(): void {
    const trimmed = this.newPlanText.trim();

    if (!trimmed) {
      return;
    }

    const newId = 'plan-' + Date.now();
    const newPlan: Plan = {
      id: newId,
      description: trimmed,
      status: 'DRAFT',
      steps: [],
    };

    this.commitPlans([newPlan, ...this.plans]);
    this.focusedPlanId = newId;
    this.refinementState = {
      ...this.refinementState,
      [newId]: { turn: 0 },
    };
    this.planConversations = {
      ...this.planConversations,
      [newId]: [
        {
          role: 'architect',
          text:
            'You are starting a new plan: ' +
            trimmed +
            '.\n\n' +
            REFINEMENT_TURNS[0],
        },
      ],
    };
    this.newPlanText = '';
    this.newPlanModalOpen = false;
    this.drawerOpen = true;
  }

  // Delete confirmation handlers
  onOpenDeletePlanModal(): void {
    const plan = this.focusedPlan;

    if (!plan) {
      return;
    }

    this.deleteModal = {
      kind: 'plan',
      planId: plan.id,
      title: 'Delete plan?',
    };
  }

  onOpenDeleteStepModal(stepId: string): void {
    const plan = this.focusedPlan;

    if (!plan) {
      return;
    }

    this.deleteModal = {
      kind: 'step',
      planId: plan.id,
      stepId,
      title: 'Delete step?',
    };
  }

  onOpenDeleteAccountModal(): void {
    this.deleteModal = {
      kind: 'account',
      title: 'Delete account?',
    };
  }

  onCloseDeleteModal(): void {
    this.deleteModal = null;
  }

  onConfirmDelete(): void {
    const modal = this.deleteModal;

    if (!modal) {
      return;
    }

    if (modal.kind === 'plan') {
      const targetId = modal.planId;
      this.commitPlans(this.plans.filter((plan) => plan.id !== targetId));

      if (this.focusedPlanId === targetId) {
        this.focusedPlanId = null;
      }
    } else if (modal.kind === 'step') {
      const { planId, stepId } = modal;

      this.commitPlans(
        this.plans.map((plan) => {
          if (plan.id !== planId) {
            return plan;
          }

          const nextSteps = plan.steps.filter((step) => step.id !== stepId);
          const nextPlan: Plan = { ...plan, steps: nextSteps };

          return { ...nextPlan, status: computePlanStatus(nextPlan) };
        }),
      );
    } else if (modal.kind === 'account') {
      this.accountDeletedSimulated = true;
    }

    this.deleteModal = null;
  }

  // Settings handlers
  onBackToPlans(): void {
    this.activeView = 'plans';
  }

  onProfileNameChange(name: string): void {
    this.settingsName = name;
    this.profileSavedMsg = '';
  }

  onProfileEmailChange(email: string): void {
    this.settingsEmail = email;
    this.profileSavedMsg = '';
  }

  onSaveProfile(): void {
    this.user = {
      name: this.settingsName.trim() || 'Sam Rivera',
      email: this.settingsEmail.trim() || 'sam@actionsarchitect.app',
    };
    this.profileSavedMsg = 'Profile changes saved.';
  }

  onCurrentPwChange(currentPw: string): void {
    this.currentPw = currentPw;
    this.clearPwFeedback();
  }

  onNewPwChange(newPw: string): void {
    this.newPw = newPw;
    this.clearPwFeedback();
  }

  onConfirmNewPwChange(confirmNewPw: string): void {
    this.confirmNewPw = confirmNewPw;
    this.clearPwFeedback();
  }

  onUpdatePassword(): void {
    if (!this.currentPw.trim() || !this.newPw.trim() || !this.confirmNewPw.trim()) {
      this.pwFeedback = {
        type: 'error',
        text: 'All password fields are required.',
      };
      return;
    }

    if (this.newPw !== this.confirmNewPw) {
      this.pwFeedback = {
        type: 'error',
        text: 'New passwords do not match.',
      };
      return;
    }

    this.pwFeedback = {
      type: 'success',
      text: 'Password updated.',
    };
    this.currentPw = '';
    this.newPw = '';
    this.confirmNewPw = '';
  }

  // Architect drawer handlers
  onDrawerInputChange(value: string): void {
    this.drawerInput = value;
  }

  onCloseDrawer(): void {
    this.closeDrawer();
  }

  onDrawerSend(): void {
    const message = this.drawerInput.trim();

    if (!message) {
      return;
    }

    this.drawerInput = '';
    const focusedPlan = this.focusedPlan;

    if (!focusedPlan) {
      const reply = ANALYTICS_FOLLOWUPS[this.analyticsTurnIdx % ANALYTICS_FOLLOWUPS.length];
      this.analyticsMessages = [
        ...this.analyticsMessages,
        { role: 'you', text: message },
        { role: 'architect', text: reply },
      ];
      this.analyticsTurnIdx += 1;
      return;
    }

    const planId = focusedPlan.id;

    if (focusedPlan.status === 'DRAFT') {
      const currentTurn = this.refinementState[planId]?.turn ?? 0;
      const nextTurn = currentTurn + 1;
      const history = this.planConversations[planId] ?? [];

      if (nextTurn < 3) {
        this.planConversations = {
          ...this.planConversations,
          [planId]: [
            ...history,
            { role: 'you', text: message },
            { role: 'architect', text: REFINEMENT_TURNS[nextTurn] },
          ],
        };
        this.refinementState = {
          ...this.refinementState,
          [planId]: { turn: nextTurn },
        };
      } else {
        const generated = generateRefinedSteps(focusedPlan.description);
        this.commitPlans(
          this.plans.map((plan) =>
            plan.id === planId ? { ...plan, status: 'Active', steps: generated } : plan,
          ),
        );
        this.planConversations = {
          ...this.planConversations,
          [planId]: [
            ...history,
            { role: 'you', text: message },
            {
              role: 'architect',
              text:
                'I have converted this plan to Active and structured 5 steps for you.\n\nYou can check off steps, edit estimates inline, or continue discussing any step here.',
            },
          ],
        };
      }

      return;
    }

    const followups = PLAN_FOLLOWUPS[planId] ?? DEFAULT_PLAN_FOLLOWUPS;
    const turnIdx = this.planTurnIdx[planId] ?? 0;
    const reply = followups[turnIdx % followups.length];
    const history = this.planConversations[planId] ?? [];

    this.planConversations = {
      ...this.planConversations,
      [planId]: [
        ...history,
        { role: 'you', text: message },
        { role: 'architect', text: reply },
      ],
    };
    this.planTurnIdx = {
      ...this.planTurnIdx,
      [planId]: turnIdx + 1,
    };
  }

  private openDrawer(): void {
    if (!this.focusedPlan && this.analyticsMessages.length === 0) {
      this.analyticsMessages = [this.getAnalyticsOpeningMessage()];
    }

    this.drawerOpen = true;
  }

  private closeDrawer(): void {
    this.drawerOpen = false;

    if (!this.focusedPlan) {
      this.analyticsMessages = [];
      this.analyticsTurnIdx = 0;
    }
  }

  private getAnalyticsOpeningMessage(): ChatMessage {
    const analytics = this.analytics;

    return {
      role: 'architect',
      text:
        'Across ' +
        analytics.allPlansCount +
        ' plans, you have completed ' +
        analytics.doneSteps +
        ' of ' +
        analytics.totalSteps +
        ' steps (' +
        analytics.completionPct +
        '%) and ' +
        analytics.doneHours +
        'h of ' +
        analytics.totalHours +
        'h (' +
        analytics.hoursPct +
        '%).\n\nSelect any plan to review its steps with me, or ask a question about your overall workload.',
    };
  }

  private clearPwFeedback(): void {
    this.pwFeedback = { type: '', text: '' };
  }

  private commitPlans(plans: Plan[]): void {
    this.plans = plans;
    this.analytics = this.computeAnalytics(plans);
  }

  private computeAnalytics(plans: Plan[]): AnalyticsSummary {
    let totalSteps = 0;
    let doneSteps = 0;
    let totalHours = 0;
    let doneHours = 0;
    let completedPlansCount = 0;
    let completedPlansHours = 0;
    let notCompletedPlansCount = 0;
    let notCompletedPlansHours = 0;

    for (const plan of plans) {
      const planSteps = plan.steps.length;
      const planDoneSteps = plan.steps.filter((step) => step.done).length;
      const planHours = plan.steps.reduce(
        (total, step) => total + parseHours(step.estimate),
        0,
      );
      const planDoneHours = plan.steps.reduce(
        (total, step) => total + (step.done ? parseHours(step.estimate) : 0),
        0,
      );

      totalSteps += planSteps;
      doneSteps += planDoneSteps;
      totalHours += planHours;
      doneHours += planDoneHours;

      if (computePlanStatus(plan) === 'Completed') {
        completedPlansCount += 1;
        completedPlansHours += planHours;
      } else {
        notCompletedPlansCount += 1;
        notCompletedPlansHours += planHours;
      }
    }

    return {
      totalSteps,
      doneSteps,
      completionPct: totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0,
      totalHours,
      doneHours,
      hoursPct: totalHours > 0 ? Math.round((doneHours / totalHours) * 100) : 0,
      allPlansCount: plans.length,
      completedPlansCount,
      completedPlansHours,
      notCompletedPlansCount,
      notCompletedPlansHours,
    };
  }
}
