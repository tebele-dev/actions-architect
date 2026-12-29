export type StepType = 'task' | 'delay' | 'milestone' | 'decision';

export type PlanStatus = 'DRAFT' | 'Active' | 'Completed';

export interface PlanStep {
  id: string;
  definition: string;
  type: StepType;
  estimate: string;
  done: boolean;
}

export interface Plan {
  id: string;
  description: string;
  status: PlanStatus;
  steps: PlanStep[];
}

export interface UserProfile {
  name: string;
  email: string;
}

export interface ChatMessage {
  role: 'architect' | 'you';
  text: string;
}

export interface AnalyticsSummary {
  totalSteps: number;
  doneSteps: number;
  completionPct: number;
  totalHours: number;
  doneHours: number;
  hoursPct: number;
  allPlansCount: number;
  completedPlansCount: number;
  completedPlansHours: number;
  notCompletedPlansCount: number;
  notCompletedPlansHours: number;
}

export interface DeleteModalState {
  kind: 'plan' | 'step' | 'account';
  title: string;
  planId?: string;
  stepId?: string;
}

export interface EditStepModalState {
  planId: string;
  step: PlanStep;
}

export interface RefinementState {
  turn: number;
}

export interface PasswordFeedback {
  type: '' | 'error' | 'success';
  text: string;
}

export type ConversationMap = Record<string, ChatMessage[]>;

export type FollowupMap = Record<string, string[]>;

export type ActiveView = 'plans' | 'settings';

export type AuthTab = 'signin' | 'signup';

export type IconName = 'Plus' | 'X' | 'Check' | 'Pencil' | 'Trash2' | 'Send' | 'ChevronDown';
