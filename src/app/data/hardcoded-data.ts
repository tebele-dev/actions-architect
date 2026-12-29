import {
  ConversationMap,
  FollowupMap,
  Plan,
  PlanStatus,
  PlanStep,
  UserProfile,
} from '../models/actions-architect.model';

export const INITIAL_USER: UserProfile = {
  name: 'Sam Rivera',
  email: 'sam@actionsarchitect.app',
};

export const INITIAL_PLANS: Plan[] = [
  {
    id: 'plan-1',
    description: 'Launch a personal portfolio site',
    status: 'Active',
    steps: [
      {
        id: 'p1-s1',
        definition: "Decide on portfolio's core purpose (job search or client work)",
        type: 'decision',
        estimate: '1h',
        done: true,
      },
      {
        id: 'p1-s2',
        definition: "Sketch the site's sitemap on paper",
        type: 'task',
        estimate: '2h',
        done: true,
      },
      {
        id: 'p1-s3',
        definition: 'Choose a stack (plain HTML or a framework)',
        type: 'decision',
        estimate: '1h',
        done: true,
      },
      {
        id: 'p1-s4',
        definition: 'Write first draft of the About page',
        type: 'task',
        estimate: '3h',
        done: false,
      },
      {
        id: 'p1-s5',
        definition: 'Wait 48h, then revise copy with fresh eyes',
        type: 'delay',
        estimate: '48h',
        done: false,
      },
      {
        id: 'p1-s6',
        definition: 'Ship v1 and share with 3 people',
        type: 'milestone',
        estimate: '4h',
        done: false,
      },
    ],
  },
  {
    id: 'plan-2',
    description: 'Learn conversational Spanish',
    status: 'Active',
    steps: [
      {
        id: 'p2-s1',
        definition: 'Pick a daily 15-minute slot for practice',
        type: 'decision',
        estimate: '1h',
        done: true,
      },
      {
        id: 'p2-s2',
        definition: 'Choose one main learning resource',
        type: 'decision',
        estimate: '1h',
        done: true,
      },
      {
        id: 'p2-s3',
        definition: 'Complete first 5 lessons',
        type: 'task',
        estimate: '5h',
        done: true,
      },
      {
        id: 'p2-s4',
        definition: 'Book a trial lesson with a tutor',
        type: 'task',
        estimate: '1h',
        done: false,
      },
      {
        id: 'p2-s5',
        definition: 'Have first 30-minute conversation',
        type: 'milestone',
        estimate: '1h',
        done: false,
      },
      {
        id: 'p2-s6',
        definition: 'Review progress and adjust plan',
        type: 'decision',
        estimate: '1h',
        done: false,
      },
    ],
  },
  {
    id: 'plan-3',
    description: 'Plan the Q3 team offsite',
    status: 'Completed',
    steps: [
      {
        id: 'p3-s1',
        definition: 'Collect date preferences from the team',
        type: 'task',
        estimate: '1h',
        done: true,
      },
      {
        id: 'p3-s2',
        definition: 'Set budget with finance',
        type: 'task',
        estimate: '2h',
        done: true,
      },
      {
        id: 'p3-s3',
        definition: 'Shortlist 3 venues',
        type: 'task',
        estimate: '3h',
        done: true,
      },
      {
        id: 'p3-s4',
        definition: 'Pick the venue and book',
        type: 'milestone',
        estimate: '1h',
        done: true,
      },
      {
        id: 'p3-s5',
        definition: 'Share final agenda',
        type: 'task',
        estimate: '1h',
        done: true,
      },
    ],
  },
];

export const INITIAL_PLAN_CONVERSATIONS: ConversationMap = {
  'plan-1': [
    {
      role: 'architect',
      text: "You are halfway through Launch a personal portfolio site with 3 of 6 steps complete.\n\nThe core decisions and sitemap are locked. Next up is drafting the About page (3h) before the 48h revision delay. What would you like to work through?",
    },
  ],
  'plan-2': [
    {
      role: 'architect',
      text: "You have completed the first 3 steps of Learn conversational Spanish, including the initial 5 lessons.\n\nBooking a trial tutor lesson (1h) is the next concrete step toward your first 30-minute conversation. Want to adjust the pace or prepare for that session?",
    },
  ],
  'plan-3': [
    {
      role: 'architect',
      text: 'Plan the Q3 team offsite is marked Completed with all 5 steps checked off.\n\nIf anything changed after sharing the final agenda, you can reopen a step or ask me to help review follow-up items.',
    },
  ],
};

export const ANALYTICS_FOLLOWUPS: string[] = [
  'Most of your remaining hours sit in the 48h copy-revision delay on your portfolio plan. Separating active work from wait time keeps your daily workload realistic.',
  'Your completion rate across active plans is steady. Focusing on the 3h About page draft will unlock the rest of your portfolio sequence.',
  'You have one completed plan and two active plans. Keeping active plans to two or three prevents context switching.',
];

export const PLAN_FOLLOWUPS: FollowupMap = {
  'plan-1': [
    'Keep the About page draft to three short paragraphs: what you build, who you have worked with, and how to reach you.',
    'Using the 48h delay step intentionally prevents over-editing in one sitting. Ship v1 once those three paragraphs read cleanly.',
  ],
  'plan-2': [
    'For your trial tutor lesson, prepare a 2-minute introduction about your work and ask the tutor to correct only major recurring errors.',
    'Consistency beats session length here. Protect the daily 15-minute slot even on busy days.',
  ],
  'plan-3': [
    'Since all 5 steps are complete, consider capturing a brief post-offsite note on what worked for Q4 planning.',
  ],
};

export const DEFAULT_PLAN_FOLLOWUPS: string[] = [
  'Focus on the next unchecked step in this plan and keep the scope small enough to finish in one sitting.',
  'If a step feels blocked, split the decision from the execution so you can move forward cleanly.',
];

export const REFINEMENT_TURNS: string[] = [
  'Got it. Before I break this into steps, what is the single concrete outcome that tells you this plan is done?',
  'Helpful. Are there any fixed deadlines, dependencies, or waiting periods we should account for?',
  'Understood. I have enough to structure this cleanly. Generating your 5-step action plan now and switching it to Active.',
];

export function parseHours(estimateStr: string): number {
  if (!estimateStr) {
    return 0;
  }

  const match = String(estimateStr).match(/(\d+(?:\.\d+)?)/);
  return match ? parseFloat(match[1]) : 0;
}

export function computePlanStatus(plan: Plan): PlanStatus {
  if (plan.status === 'DRAFT') {
    return 'DRAFT';
  }

  if (plan.steps.length > 0 && plan.steps.every((step) => step.done)) {
    return 'Completed';
  }

  return 'Active';
}

export function generateRefinedSteps(description: string): PlanStep[] {
  const cleanDesc = (description || 'this plan').trim();
  const shortTopic =
    cleanDesc.length > 48 ? cleanDesc.slice(0, 45) + '...' : cleanDesc;
  const stamp = Date.now();

  const generated: Array<Omit<PlanStep, 'id'>> = [
    {
      definition: 'Define scope and success criteria for: ' + shortTopic,
      type: 'decision',
      estimate: '1h',
      done: false,
    },
    {
      definition: 'Gather required materials, references, and constraints',
      type: 'task',
      estimate: '2h',
      done: false,
    },
    {
      definition: 'Complete the first working draft or core execution pass',
      type: 'task',
      estimate: '3h',
      done: false,
    },
    {
      definition: 'Pause 24h before final review with fresh eyes',
      type: 'delay',
      estimate: '24h',
      done: false,
    },
    {
      definition: 'Finalize and deliver completed outcome',
      type: 'milestone',
      estimate: '2h',
      done: false,
    },
  ];

  return generated.map((step, index) => ({
    id: 'gen-' + stamp + '-' + (index + 1),
    ...step,
  }));
}
