import { injectQuery as __vite__injectQuery } from "/@vite/client";import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/main.js");var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b ||= {})
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));

// src/main.ts
import { bootstrapApplication } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_platform-browser.js?v=7035c185";

// src/app/app.config.ts
import { provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
var appConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true })
  ]
};

// src/app/app.component.ts
import { Component as Component14, HostListener } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";

// src/app/data/hardcoded-data.ts
var INITIAL_USER = {
  name: "Sam Rivera",
  email: "sam@actionsarchitect.app"
};
var INITIAL_PLANS = [
  {
    id: "plan-1",
    description: "Launch a personal portfolio site",
    status: "Active",
    steps: [
      {
        id: "p1-s1",
        definition: "Decide on portfolio's core purpose (job search or client work)",
        type: "decision",
        estimate: "1h",
        done: true
      },
      {
        id: "p1-s2",
        definition: "Sketch the site's sitemap on paper",
        type: "task",
        estimate: "2h",
        done: true
      },
      {
        id: "p1-s3",
        definition: "Choose a stack (plain HTML or a framework)",
        type: "decision",
        estimate: "1h",
        done: true
      },
      {
        id: "p1-s4",
        definition: "Write first draft of the About page",
        type: "task",
        estimate: "3h",
        done: false
      },
      {
        id: "p1-s5",
        definition: "Wait 48h, then revise copy with fresh eyes",
        type: "delay",
        estimate: "48h",
        done: false
      },
      {
        id: "p1-s6",
        definition: "Ship v1 and share with 3 people",
        type: "milestone",
        estimate: "4h",
        done: false
      }
    ]
  },
  {
    id: "plan-2",
    description: "Learn conversational Spanish",
    status: "Active",
    steps: [
      {
        id: "p2-s1",
        definition: "Pick a daily 15-minute slot for practice",
        type: "decision",
        estimate: "1h",
        done: true
      },
      {
        id: "p2-s2",
        definition: "Choose one main learning resource",
        type: "decision",
        estimate: "1h",
        done: true
      },
      {
        id: "p2-s3",
        definition: "Complete first 5 lessons",
        type: "task",
        estimate: "5h",
        done: true
      },
      {
        id: "p2-s4",
        definition: "Book a trial lesson with a tutor",
        type: "task",
        estimate: "1h",
        done: false
      },
      {
        id: "p2-s5",
        definition: "Have first 30-minute conversation",
        type: "milestone",
        estimate: "1h",
        done: false
      },
      {
        id: "p2-s6",
        definition: "Review progress and adjust plan",
        type: "decision",
        estimate: "1h",
        done: false
      }
    ]
  },
  {
    id: "plan-3",
    description: "Plan the Q3 team offsite",
    status: "Completed",
    steps: [
      {
        id: "p3-s1",
        definition: "Collect date preferences from the team",
        type: "task",
        estimate: "1h",
        done: true
      },
      {
        id: "p3-s2",
        definition: "Set budget with finance",
        type: "task",
        estimate: "2h",
        done: true
      },
      {
        id: "p3-s3",
        definition: "Shortlist 3 venues",
        type: "task",
        estimate: "3h",
        done: true
      },
      {
        id: "p3-s4",
        definition: "Pick the venue and book",
        type: "milestone",
        estimate: "1h",
        done: true
      },
      {
        id: "p3-s5",
        definition: "Share final agenda",
        type: "task",
        estimate: "1h",
        done: true
      }
    ]
  }
];
var INITIAL_PLAN_CONVERSATIONS = {
  "plan-1": [
    {
      role: "architect",
      text: "You are halfway through Launch a personal portfolio site with 3 of 6 steps complete.\n\nThe core decisions and sitemap are locked. Next up is drafting the About page (3h) before the 48h revision delay. What would you like to work through?"
    }
  ],
  "plan-2": [
    {
      role: "architect",
      text: "You have completed the first 3 steps of Learn conversational Spanish, including the initial 5 lessons.\n\nBooking a trial tutor lesson (1h) is the next concrete step toward your first 30-minute conversation. Want to adjust the pace or prepare for that session?"
    }
  ],
  "plan-3": [
    {
      role: "architect",
      text: "Plan the Q3 team offsite is marked Completed with all 5 steps checked off.\n\nIf anything changed after sharing the final agenda, you can reopen a step or ask me to help review follow-up items."
    }
  ]
};
var ANALYTICS_FOLLOWUPS = [
  "Most of your remaining hours sit in the 48h copy-revision delay on your portfolio plan. Separating active work from wait time keeps your daily workload realistic.",
  "Your completion rate across active plans is steady. Focusing on the 3h About page draft will unlock the rest of your portfolio sequence.",
  "You have one completed plan and two active plans. Keeping active plans to two or three prevents context switching."
];
var PLAN_FOLLOWUPS = {
  "plan-1": [
    "Keep the About page draft to three short paragraphs: what you build, who you have worked with, and how to reach you.",
    "Using the 48h delay step intentionally prevents over-editing in one sitting. Ship v1 once those three paragraphs read cleanly."
  ],
  "plan-2": [
    "For your trial tutor lesson, prepare a 2-minute introduction about your work and ask the tutor to correct only major recurring errors.",
    "Consistency beats session length here. Protect the daily 15-minute slot even on busy days."
  ],
  "plan-3": [
    "Since all 5 steps are complete, consider capturing a brief post-offsite note on what worked for Q4 planning."
  ]
};
var DEFAULT_PLAN_FOLLOWUPS = [
  "Focus on the next unchecked step in this plan and keep the scope small enough to finish in one sitting.",
  "If a step feels blocked, split the decision from the execution so you can move forward cleanly."
];
var REFINEMENT_TURNS = [
  "Got it. Before I break this into steps, what is the single concrete outcome that tells you this plan is done?",
  "Helpful. Are there any fixed deadlines, dependencies, or waiting periods we should account for?",
  "Understood. I have enough to structure this cleanly. Generating your 5-step action plan now and switching it to Active."
];
function parseHours(estimateStr) {
  if (!estimateStr) {
    return 0;
  }
  const match = String(estimateStr).match(/(\d+(?:\.\d+)?)/);
  return match ? parseFloat(match[1]) : 0;
}
function computePlanStatus(plan) {
  if (plan.status === "DRAFT") {
    return "DRAFT";
  }
  if (plan.steps.length > 0 && plan.steps.every((step) => step.done)) {
    return "Completed";
  }
  return "Active";
}
function generateRefinedSteps(description) {
  const cleanDesc = (description || "this plan").trim();
  const shortTopic = cleanDesc.length > 48 ? cleanDesc.slice(0, 45) + "..." : cleanDesc;
  const stamp = Date.now();
  const generated = [
    {
      definition: "Define scope and success criteria for: " + shortTopic,
      type: "decision",
      estimate: "1h",
      done: false
    },
    {
      definition: "Gather required materials, references, and constraints",
      type: "task",
      estimate: "2h",
      done: false
    },
    {
      definition: "Complete the first working draft or core execution pass",
      type: "task",
      estimate: "3h",
      done: false
    },
    {
      definition: "Pause 24h before final review with fresh eyes",
      type: "delay",
      estimate: "24h",
      done: false
    },
    {
      definition: "Finalize and deliver completed outcome",
      type: "milestone",
      estimate: "2h",
      done: false
    }
  ];
  return generated.map((step, index) => __spreadValues({
    id: "gen-" + stamp + "-" + (index + 1)
  }, step));
}

// src/app/components/auth-view/auth-view.component.ts
import { Component, EventEmitter, Input, Output } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
import { NgClass } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_common.js?v=7035c185";
import * as i0 from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
function AuthViewComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i0.\u0275\u0275getCurrentView();
    i0.\u0275\u0275elementStart(0, "div", 8)(1, "label", 15);
    i0.\u0275\u0275text(2, " Confirm password ");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(3, "input", 16);
    i0.\u0275\u0275listener("input", function AuthViewComponent_Conditional_19_Template_input_input_3_listener($event) {
      i0.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.onConfirmPasswordInput($event));
    });
    i0.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = i0.\u0275\u0275nextContext();
    i0.\u0275\u0275advance(3);
    i0.\u0275\u0275property("value", ctx_r1.confirmPassword);
  }
}
function AuthViewComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    i0.\u0275\u0275elementStart(0, "p", 13);
    i0.\u0275\u0275text(1);
    i0.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i0.\u0275\u0275nextContext();
    i0.\u0275\u0275advance();
    i0.\u0275\u0275textInterpolate(ctx_r1.error);
  }
}
var AuthViewComponent = class _AuthViewComponent {
  tab;
  email;
  password;
  confirmPassword;
  error;
  tabChange = new EventEmitter();
  emailChange = new EventEmitter();
  passwordChange = new EventEmitter();
  confirmPasswordChange = new EventEmitter();
  submitted = new EventEmitter();
  onTabSelect(tab) {
    this.tabChange.emit(tab);
  }
  onEmailInput(event) {
    this.emailChange.emit(event.target.value);
  }
  onPasswordInput(event) {
    this.passwordChange.emit(event.target.value);
  }
  onConfirmPasswordInput(event) {
    this.confirmPasswordChange.emit(event.target.value);
  }
  onSubmit(event) {
    event.preventDefault();
    this.submitted.emit();
  }
  static \u0275fac = function AuthViewComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthViewComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({ type: _AuthViewComponent, selectors: [["app-auth-view"]], inputs: { tab: "tab", email: "email", password: "password", confirmPassword: "confirmPassword", error: "error" }, outputs: { tabChange: "tabChange", emailChange: "emailChange", passwordChange: "passwordChange", confirmPasswordChange: "confirmPasswordChange", submitted: "submitted" }, decls: 23, vars: 7, consts: [[1, "min-h-screen", "bg-bg-canvas", "flex", "flex-col", "items-center", "justify-center", "px-s-16", "py-s-32"], [1, "w-full", "max-w-[380px]"], [1, "font-display", "text-display", "text-text-primary", "text-center", "mb-s-24"], [1, "bg-bg-surface", "border", "border-border-subtle", "rounded-card", "p-s-32"], [1, "flex", "border-b", "border-border-subtle", "mb-s-24"], ["type", "button", 1, "pb-s-12", "mr-s-24", "text-body-medium", "font-body", "cursor-pointer", "border-b", 3, "click", "ngClass"], ["type", "button", 1, "pb-s-12", "text-body-medium", "font-body", "cursor-pointer", "border-b", 3, "click", "ngClass"], [1, "flex", "flex-col", "gap-s-16", 3, "submit"], [1, "flex", "flex-col", "gap-s-8"], ["for", "auth-email", 1, "font-label", "text-label", "uppercase", "text-text-secondary"], ["id", "auth-email", "type", "email", 1, "h-s-40", "bg-bg-surface", "border", "border-border-default", "rounded-control", "px-[14px]", "text-body", "text-text-primary", "focus:border-text-primary", "focus:outline-none", 3, "input", "value"], ["for", "auth-password", 1, "font-label", "text-label", "uppercase", "text-text-secondary"], ["id", "auth-password", "type", "password", 1, "h-s-40", "bg-bg-surface", "border", "border-border-default", "rounded-control", "px-[14px]", "text-body", "text-text-primary", "focus:border-text-primary", "focus:outline-none", 3, "input", "value"], [1, "text-body-sm", "text-danger-text"], ["type", "submit", 1, "w-full", "h-s-40", "mt-s-8", "bg-accent-base", "hover:bg-accent-hover", "active:bg-accent-active", "text-text-primary", "text-body-medium", "font-body", "rounded-control", "cursor-pointer"], ["for", "auth-confirm", 1, "font-label", "text-label", "uppercase", "text-text-secondary"], ["id", "auth-confirm", "type", "password", 1, "h-s-40", "bg-bg-surface", "border", "border-border-default", "rounded-control", "px-[14px]", "text-body", "text-text-primary", "focus:border-text-primary", "focus:outline-none", 3, "input", "value"]], template: function AuthViewComponent_Template(rf, ctx) {
    if (rf & 1) {
      i0.\u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h1", 2);
      i0.\u0275\u0275text(3, " Actions Architect ");
      i0.\u0275\u0275elementEnd();
      i0.\u0275\u0275elementStart(4, "div", 3)(5, "div", 4)(6, "button", 5);
      i0.\u0275\u0275listener("click", function AuthViewComponent_Template_button_click_6_listener() {
        return ctx.onTabSelect("signin");
      });
      i0.\u0275\u0275text(7, " Sign in ");
      i0.\u0275\u0275elementEnd();
      i0.\u0275\u0275elementStart(8, "button", 6);
      i0.\u0275\u0275listener("click", function AuthViewComponent_Template_button_click_8_listener() {
        return ctx.onTabSelect("signup");
      });
      i0.\u0275\u0275text(9, " Sign up ");
      i0.\u0275\u0275elementEnd()();
      i0.\u0275\u0275elementStart(10, "form", 7);
      i0.\u0275\u0275listener("submit", function AuthViewComponent_Template_form_submit_10_listener($event) {
        return ctx.onSubmit($event);
      });
      i0.\u0275\u0275elementStart(11, "div", 8)(12, "label", 9);
      i0.\u0275\u0275text(13, " Email ");
      i0.\u0275\u0275elementEnd();
      i0.\u0275\u0275elementStart(14, "input", 10);
      i0.\u0275\u0275listener("input", function AuthViewComponent_Template_input_input_14_listener($event) {
        return ctx.onEmailInput($event);
      });
      i0.\u0275\u0275elementEnd()();
      i0.\u0275\u0275elementStart(15, "div", 8)(16, "label", 11);
      i0.\u0275\u0275text(17, " Password ");
      i0.\u0275\u0275elementEnd();
      i0.\u0275\u0275elementStart(18, "input", 12);
      i0.\u0275\u0275listener("input", function AuthViewComponent_Template_input_input_18_listener($event) {
        return ctx.onPasswordInput($event);
      });
      i0.\u0275\u0275elementEnd()();
      i0.\u0275\u0275conditionalCreate(19, AuthViewComponent_Conditional_19_Template, 4, 1, "div", 8);
      i0.\u0275\u0275conditionalCreate(20, AuthViewComponent_Conditional_20_Template, 2, 1, "p", 13);
      i0.\u0275\u0275elementStart(21, "button", 14);
      i0.\u0275\u0275text(22);
      i0.\u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      i0.\u0275\u0275advance(6);
      i0.\u0275\u0275property("ngClass", ctx.tab === "signin" ? "text-text-primary border-text-primary -mb-px" : "text-text-tertiary border-transparent hover:text-text-secondary");
      i0.\u0275\u0275advance(2);
      i0.\u0275\u0275property("ngClass", ctx.tab === "signup" ? "text-text-primary border-text-primary -mb-px" : "text-text-tertiary border-transparent hover:text-text-secondary");
      i0.\u0275\u0275advance(6);
      i0.\u0275\u0275property("value", ctx.email);
      i0.\u0275\u0275advance(4);
      i0.\u0275\u0275property("value", ctx.password);
      i0.\u0275\u0275advance();
      i0.\u0275\u0275conditional(ctx.tab === "signup" ? 19 : -1);
      i0.\u0275\u0275advance();
      i0.\u0275\u0275conditional(ctx.error ? 20 : -1);
      i0.\u0275\u0275advance(2);
      i0.\u0275\u0275textInterpolate1(" ", ctx.tab === "signin" ? "Sign in" : "Sign up", " ");
    }
  }, dependencies: [NgClass], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=auth-view.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(AuthViewComponent, [{
    type: Component,
    args: [{ selector: "app-auth-view", standalone: true, imports: [NgClass], template: `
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
  `, styles: ["/* angular:styles/component:css;7f43ff1825ad05d68e14cc46aa4157d1978629e507df9ccdf9f54268a878a284;C:/Workspace/actions-architect/src/app/components/auth-view/auth-view.component.ts */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=auth-view.component.css.map */\n"] }]
  }], null, { tab: [{
    type: Input,
    args: [{ required: true }]
  }], email: [{
    type: Input,
    args: [{ required: true }]
  }], password: [{
    type: Input,
    args: [{ required: true }]
  }], confirmPassword: [{
    type: Input,
    args: [{ required: true }]
  }], error: [{
    type: Input,
    args: [{ required: true }]
  }], tabChange: [{
    type: Output
  }], emailChange: [{
    type: Output
  }], passwordChange: [{
    type: Output
  }], confirmPasswordChange: [{
    type: Output
  }], submitted: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassDebugInfo(AuthViewComponent, { className: "AuthViewComponent", filePath: "src/app/components/auth-view/auth-view.component.ts", lineNumber: 120 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fauth-view%2Fauth-view.component.ts%40AuthViewComponent";
  function AuthViewComponent_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i0.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i0.\u0275\u0275replaceMetadata(AuthViewComponent, m.default, [i0], [NgClass, Component, Input, Output], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && AuthViewComponent_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && AuthViewComponent_HmrLoad(d.timestamp)));
})();

// src/app/components/header/header.component.ts
import { Component as Component2, EventEmitter as EventEmitter2, Input as Input2, Output as Output2 } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
import { NgClass as NgClass2 } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_common.js?v=7035c185";
import * as i02 from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
var HeaderComponent = class _HeaderComponent {
  activeView;
  wordmarkClick = new EventEmitter2();
  architectClick = new EventEmitter2();
  settingsClick = new EventEmitter2();
  signOutClick = new EventEmitter2();
  static \u0275fac = function HeaderComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HeaderComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _HeaderComponent, selectors: [["app-header"]], inputs: { activeView: "activeView" }, outputs: { wordmarkClick: "wordmarkClick", architectClick: "architectClick", settingsClick: "settingsClick", signOutClick: "signOutClick" }, decls: 11, vars: 1, consts: [[1, "h-s-64", "bg-bg-surface", "border-b", "border-border-subtle"], [1, "max-w-[1200px]", "mx-auto", "h-full", "px-s-16", "sm:px-s-32", "flex", "items-center", "justify-between", "gap-s-8"], ["type", "button", 1, "font-wordmark", "text-wordmark", "text-text-primary", "whitespace-nowrap", "cursor-pointer", "bg-transparent", "border-0", "p-0", 3, "click"], [1, "flex", "items-center", "gap-s-4", "sm:gap-s-8"], ["type", "button", 1, "h-[36px]", "px-s-8", "sm:px-s-16", "bg-accent-base", "hover:bg-accent-hover", "active:bg-accent-active", "text-text-primary", "text-body-sm-medium", "sm:text-body-medium", "font-body", "rounded-control", "whitespace-nowrap", "cursor-pointer", 3, "click"], ["type", "button", 1, "h-[36px]", "px-s-8", "sm:px-s-16", "border", "border-border-subtle", "rounded-control", "text-body-sm-medium", "sm:text-body-medium", "font-body", "whitespace-nowrap", "cursor-pointer", 3, "click", "ngClass"], ["type", "button", 1, "h-[36px]", "px-s-8", "sm:px-s-16", "bg-transparent", "hover:bg-bg-subtle", "border", "border-border-subtle", "text-text-secondary", "text-body-sm-medium", "sm:text-body-medium", "font-body", "rounded-control", "whitespace-nowrap", "cursor-pointer", 3, "click"]], template: function HeaderComponent_Template(rf, ctx) {
    if (rf & 1) {
      i02.\u0275\u0275elementStart(0, "header", 0)(1, "div", 1)(2, "button", 2);
      i02.\u0275\u0275listener("click", function HeaderComponent_Template_button_click_2_listener() {
        return ctx.wordmarkClick.emit();
      });
      i02.\u0275\u0275text(3, " Actions Architect ");
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275elementStart(4, "div", 3)(5, "button", 4);
      i02.\u0275\u0275listener("click", function HeaderComponent_Template_button_click_5_listener() {
        return ctx.architectClick.emit();
      });
      i02.\u0275\u0275text(6, " Architect ");
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275elementStart(7, "button", 5);
      i02.\u0275\u0275listener("click", function HeaderComponent_Template_button_click_7_listener() {
        return ctx.settingsClick.emit();
      });
      i02.\u0275\u0275text(8, " Settings ");
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275elementStart(9, "button", 6);
      i02.\u0275\u0275listener("click", function HeaderComponent_Template_button_click_9_listener() {
        return ctx.signOutClick.emit();
      });
      i02.\u0275\u0275text(10, " Sign out ");
      i02.\u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      i02.\u0275\u0275advance(7);
      i02.\u0275\u0275property("ngClass", ctx.activeView === "settings" ? "bg-bg-subtle text-text-primary" : "bg-transparent text-text-secondary hover:bg-bg-subtle");
    }
  }, dependencies: [NgClass2], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  position: sticky;\n  top: 0;\n  z-index: 20;\n}\n/*# sourceMappingURL=header.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(HeaderComponent, [{
    type: Component2,
    args: [{ selector: "app-header", standalone: true, imports: [NgClass2], template: `
    <header class="h-s-64 bg-bg-surface border-b border-border-subtle">
      <div
        class="max-w-[1200px] mx-auto h-full px-s-16 sm:px-s-32 flex items-center justify-between gap-s-8"
      >
        <button
          type="button"
          (click)="wordmarkClick.emit()"
          class="font-wordmark text-wordmark text-text-primary whitespace-nowrap cursor-pointer bg-transparent border-0 p-0"
        >
          Actions Architect
        </button>

        <div class="flex items-center gap-s-4 sm:gap-s-8">
          <button
            type="button"
            (click)="architectClick.emit()"
            class="h-[36px] px-s-8 sm:px-s-16 bg-accent-base hover:bg-accent-hover active:bg-accent-active text-text-primary text-body-sm-medium sm:text-body-medium font-body rounded-control whitespace-nowrap cursor-pointer"
          >
            Architect
          </button>
          <button
            type="button"
            (click)="settingsClick.emit()"
            [ngClass]="
              activeView === 'settings'
                ? 'bg-bg-subtle text-text-primary'
                : 'bg-transparent text-text-secondary hover:bg-bg-subtle'
            "
            class="h-[36px] px-s-8 sm:px-s-16 border border-border-subtle rounded-control text-body-sm-medium sm:text-body-medium font-body whitespace-nowrap cursor-pointer"
          >
            Settings
          </button>
          <button
            type="button"
            (click)="signOutClick.emit()"
            class="h-[36px] px-s-8 sm:px-s-16 bg-transparent hover:bg-bg-subtle border border-border-subtle text-text-secondary text-body-sm-medium sm:text-body-medium font-body rounded-control whitespace-nowrap cursor-pointer"
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  `, styles: ["/* angular:styles/component:css;e2d979a817bfb7af55eccd3a5a958999737da1a09b64519032e6baabf720ac74;C:/Workspace/actions-architect/src/app/components/header/header.component.ts */\n:host {\n  display: block;\n  position: sticky;\n  top: 0;\n  z-index: 20;\n}\n/*# sourceMappingURL=header.component.css.map */\n"] }]
  }], null, { activeView: [{
    type: Input2,
    args: [{ required: true }]
  }], wordmarkClick: [{
    type: Output2
  }], architectClick: [{
    type: Output2
  }], settingsClick: [{
    type: Output2
  }], signOutClick: [{
    type: Output2
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(HeaderComponent, { className: "HeaderComponent", filePath: "src/app/components/header/header.component.ts", lineNumber: 64 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fheader%2Fheader.component.ts%40HeaderComponent";
  function HeaderComponent_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i02.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i02.\u0275\u0275replaceMetadata(HeaderComponent, m.default, [i02], [NgClass2, Component2, Input2, Output2], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && HeaderComponent_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && HeaderComponent_HmrLoad(d.timestamp)));
})();

// src/app/components/footer/footer.component.ts
import { Component as Component3 } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
import * as i03 from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
var FooterComponent = class _FooterComponent {
  static \u0275fac = function FooterComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FooterComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _FooterComponent, selectors: [["app-footer"]], decls: 3, vars: 0, consts: [[1, "h-s-64", "bg-bg-surface", "border-t", "border-border-subtle", "px-s-32", "flex", "items-center", "justify-center"], [1, "text-caption", "text-text-tertiary", "text-center"]], template: function FooterComponent_Template(rf, ctx) {
    if (rf & 1) {
      i03.\u0275\u0275domElementStart(0, "footer", 0)(1, "p", 1);
      i03.\u0275\u0275text(2, " \xA9 2026 Actions Architect. All rights reserved. ");
      i03.\u0275\u0275domElementEnd()();
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=footer.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(FooterComponent, [{
    type: Component3,
    args: [{ selector: "app-footer", standalone: true, template: `
    <footer
      class="h-s-64 bg-bg-surface border-t border-border-subtle px-s-32 flex items-center justify-center"
    >
      <p class="text-caption text-text-tertiary text-center">
        \xA9 2026 Actions Architect. All rights reserved.
      </p>
    </footer>
  `, styles: ["/* angular:styles/component:css;7f43ff1825ad05d68e14cc46aa4157d1978629e507df9ccdf9f54268a878a284;C:/Workspace/actions-architect/src/app/components/footer/footer.component.ts */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=footer.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(FooterComponent, { className: "FooterComponent", filePath: "src/app/components/footer/footer.component.ts", lineNumber: 23 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Ffooter%2Ffooter.component.ts%40FooterComponent";
  function FooterComponent_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i03.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i03.\u0275\u0275replaceMetadata(FooterComponent, m.default, [i03], [Component3], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && FooterComponent_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && FooterComponent_HmrLoad(d.timestamp)));
})();

// src/app/components/analytics-section/analytics-section.component.ts
import { Component as Component4, EventEmitter as EventEmitter3, Input as Input3, Output as Output3 } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
import * as i04 from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
var AnalyticsSectionComponent = class _AnalyticsSectionComponent {
  summary;
  sectionClick = new EventEmitter3();
  static \u0275fac = function AnalyticsSectionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AnalyticsSectionComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i04.\u0275\u0275defineComponent({ type: _AnalyticsSectionComponent, selectors: [["app-analytics-section"]], inputs: { summary: "summary" }, outputs: { sectionClick: "sectionClick" }, decls: 53, vars: 18, consts: [["aria-label", "Plan analytics summary", 1, "py-s-32", "border-b", "border-border-subtle", "cursor-pointer", 3, "click"], [1, "grid", "grid-cols-1", "sm:grid-cols-2", "gap-s-16"], [1, "bg-bg-surface", "border", "border-border-subtle", "rounded-card", "p-s-20", "flex", "flex-col", "gap-s-8"], [1, "font-label", "text-label", "uppercase", "text-text-tertiary"], [1, "font-stat", "text-stat-big", "text-text-primary", "tabular-nums"], [1, "text-body-sm", "text-text-secondary", "tabular-nums"], [1, "grid", "grid-cols-1", "sm:grid-cols-3", "gap-s-16", "mt-s-16"], [1, "flex", "items-baseline", "gap-s-8", "flex-wrap"], [1, "font-stat", "text-stat-medium", "text-text-primary", "tabular-nums"], [1, "text-body-sm", "text-text-secondary"]], template: function AnalyticsSectionComponent_Template(rf, ctx) {
    if (rf & 1) {
      i04.\u0275\u0275domElementStart(0, "section", 0);
      i04.\u0275\u0275domListener("click", function AnalyticsSectionComponent_Template_section_click_0_listener() {
        return ctx.sectionClick.emit();
      });
      i04.\u0275\u0275domElementStart(1, "div", 1)(2, "div", 2)(3, "span", 3);
      i04.\u0275\u0275text(4, "COMPLETION");
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(5, "span", 4);
      i04.\u0275\u0275text(6);
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(7, "span", 5);
      i04.\u0275\u0275text(8);
      i04.\u0275\u0275domElementEnd()();
      i04.\u0275\u0275domElementStart(9, "div", 2)(10, "span", 3);
      i04.\u0275\u0275text(11, "HOURS");
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(12, "span", 4);
      i04.\u0275\u0275text(13);
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(14, "span", 5);
      i04.\u0275\u0275text(15);
      i04.\u0275\u0275domElementEnd()()();
      i04.\u0275\u0275domElementStart(16, "div", 6)(17, "div", 2)(18, "span", 3);
      i04.\u0275\u0275text(19, "ALL");
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(20, "div", 7)(21, "span", 8);
      i04.\u0275\u0275text(22);
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(23, "span", 9);
      i04.\u0275\u0275text(24);
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(25, "span", 8);
      i04.\u0275\u0275text(26);
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(27, "span", 9);
      i04.\u0275\u0275text(28);
      i04.\u0275\u0275domElementEnd()()();
      i04.\u0275\u0275domElementStart(29, "div", 2)(30, "span", 3);
      i04.\u0275\u0275text(31, "COMPLETED");
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(32, "div", 7)(33, "span", 8);
      i04.\u0275\u0275text(34);
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(35, "span", 9);
      i04.\u0275\u0275text(36);
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(37, "span", 8);
      i04.\u0275\u0275text(38);
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(39, "span", 9);
      i04.\u0275\u0275text(40);
      i04.\u0275\u0275domElementEnd()()();
      i04.\u0275\u0275domElementStart(41, "div", 2)(42, "span", 3);
      i04.\u0275\u0275text(43, "NOT COMPLETED");
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(44, "div", 7)(45, "span", 8);
      i04.\u0275\u0275text(46);
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(47, "span", 9);
      i04.\u0275\u0275text(48);
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(49, "span", 8);
      i04.\u0275\u0275text(50);
      i04.\u0275\u0275domElementEnd();
      i04.\u0275\u0275domElementStart(51, "span", 9);
      i04.\u0275\u0275text(52);
      i04.\u0275\u0275domElementEnd()()()()();
    }
    if (rf & 2) {
      i04.\u0275\u0275advance(6);
      i04.\u0275\u0275textInterpolate1(" ", ctx.summary.completionPct, "% ");
      i04.\u0275\u0275advance(2);
      i04.\u0275\u0275textInterpolate2(" ", ctx.summary.doneSteps, " / ", ctx.summary.totalSteps, " steps ");
      i04.\u0275\u0275advance(5);
      i04.\u0275\u0275textInterpolate1(" ", ctx.summary.hoursPct, "% ");
      i04.\u0275\u0275advance(2);
      i04.\u0275\u0275textInterpolate2(" ", ctx.summary.doneHours, "h / ", ctx.summary.totalHours, "h ");
      i04.\u0275\u0275advance(7);
      i04.\u0275\u0275textInterpolate1(" ", ctx.summary.allPlansCount, " ");
      i04.\u0275\u0275advance(2);
      i04.\u0275\u0275textInterpolate1(" ", ctx.summary.allPlansCount === 1 ? "plan" : "plans", " / ");
      i04.\u0275\u0275advance(2);
      i04.\u0275\u0275textInterpolate1(" ", ctx.summary.totalHours, " ");
      i04.\u0275\u0275advance(2);
      i04.\u0275\u0275textInterpolate1(" ", ctx.summary.totalHours === 1 ? "hour" : "hours", " ");
      i04.\u0275\u0275advance(6);
      i04.\u0275\u0275textInterpolate1(" ", ctx.summary.completedPlansCount, " ");
      i04.\u0275\u0275advance(2);
      i04.\u0275\u0275textInterpolate1(" ", ctx.summary.completedPlansCount === 1 ? "plan" : "plans", " / ");
      i04.\u0275\u0275advance(2);
      i04.\u0275\u0275textInterpolate1(" ", ctx.summary.completedPlansHours, " ");
      i04.\u0275\u0275advance(2);
      i04.\u0275\u0275textInterpolate1(" ", ctx.summary.completedPlansHours === 1 ? "hour" : "hours", " ");
      i04.\u0275\u0275advance(6);
      i04.\u0275\u0275textInterpolate1(" ", ctx.summary.notCompletedPlansCount, " ");
      i04.\u0275\u0275advance(2);
      i04.\u0275\u0275textInterpolate1(" ", ctx.summary.notCompletedPlansCount === 1 ? "plan" : "plans", " / ");
      i04.\u0275\u0275advance(2);
      i04.\u0275\u0275textInterpolate1(" ", ctx.summary.notCompletedPlansHours, " ");
      i04.\u0275\u0275advance(2);
      i04.\u0275\u0275textInterpolate1(" ", ctx.summary.notCompletedPlansHours === 1 ? "hour" : "hours", " ");
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=analytics-section.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassMetadata(AnalyticsSectionComponent, [{
    type: Component4,
    args: [{ selector: "app-analytics-section", standalone: true, template: `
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
  `, styles: ["/* angular:styles/component:css;7f43ff1825ad05d68e14cc46aa4157d1978629e507df9ccdf9f54268a878a284;C:/Workspace/actions-architect/src/app/components/analytics-section/analytics-section.component.ts */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=analytics-section.component.css.map */\n"] }]
  }], null, { summary: [{
    type: Input3,
    args: [{ required: true }]
  }], sectionClick: [{
    type: Output3
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassDebugInfo(AnalyticsSectionComponent, { className: "AnalyticsSectionComponent", filePath: "src/app/components/analytics-section/analytics-section.component.ts", lineNumber: 110 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fanalytics-section%2Fanalytics-section.component.ts%40AnalyticsSectionComponent";
  function AnalyticsSectionComponent_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i04.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i04.\u0275\u0275replaceMetadata(AnalyticsSectionComponent, m.default, [i04], [Component4, Input3, Output3], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && AnalyticsSectionComponent_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && AnalyticsSectionComponent_HmrLoad(d.timestamp)));
})();

// src/app/components/plans-list/plans-list.component.ts
import { Component as Component6, EventEmitter as EventEmitter4, Input as Input5, Output as Output4 } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
import { NgClass as NgClass3 } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_common.js?v=7035c185";

// src/app/components/icon/icon.component.ts
import { Component as Component5, Input as Input4 } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
import * as i05 from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
function IconComponent_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    i05.\u0275\u0275namespaceSVG();
    i05.\u0275\u0275domElement(0, "path", 3)(1, "path", 4);
  }
}
function IconComponent_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    i05.\u0275\u0275namespaceSVG();
    i05.\u0275\u0275domElement(0, "path", 5)(1, "path", 6);
  }
}
function IconComponent_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    i05.\u0275\u0275namespaceSVG();
    i05.\u0275\u0275domElement(0, "path", 1);
  }
}
function IconComponent_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    i05.\u0275\u0275namespaceSVG();
    i05.\u0275\u0275domElement(0, "path", 7)(1, "path", 8);
  }
}
function IconComponent_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    i05.\u0275\u0275namespaceSVG();
    i05.\u0275\u0275domElement(0, "path", 9)(1, "path", 10)(2, "path", 11)(3, "line", 12)(4, "line", 13);
  }
}
function IconComponent_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    i05.\u0275\u0275namespaceSVG();
    i05.\u0275\u0275domElement(0, "path", 14)(1, "path", 15);
  }
}
function IconComponent_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    i05.\u0275\u0275namespaceSVG();
    i05.\u0275\u0275domElement(0, "path", 2);
  }
}
var IconComponent = class _IconComponent {
  name;
  size = 16;
  static \u0275fac = function IconComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _IconComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i05.\u0275\u0275defineComponent({ type: _IconComponent, selectors: [["app-icon"]], inputs: { name: "name", size: "size" }, decls: 8, vars: 3, consts: [["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.75", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true"], ["d", "M20 6 9 17l-5-5"], ["d", "m6 9 6 6 6-6"], ["d", "M5 12h14"], ["d", "M12 5v14"], ["d", "M18 6 6 18"], ["d", "m6 6 12 12"], ["d", "M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"], ["d", "m15 5 4 4"], ["d", "M3 6h18"], ["d", "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"], ["d", "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"], ["x1", "10", "x2", "10", "y1", "11", "y2", "17"], ["x1", "14", "x2", "14", "y1", "11", "y2", "17"], ["d", "m22 2-7 20-4-9-9-4Z"], ["d", "M22 2 11 13"]], template: function IconComponent_Template(rf, ctx) {
    if (rf & 1) {
      i05.\u0275\u0275namespaceSVG();
      i05.\u0275\u0275domElementStart(0, "svg", 0);
      i05.\u0275\u0275conditionalCreate(1, IconComponent_Case_1_Template, 2, 0)(2, IconComponent_Case_2_Template, 2, 0)(3, IconComponent_Case_3_Template, 1, 0, ":svg:path", 1)(4, IconComponent_Case_4_Template, 2, 0)(5, IconComponent_Case_5_Template, 5, 0)(6, IconComponent_Case_6_Template, 2, 0)(7, IconComponent_Case_7_Template, 1, 0, ":svg:path", 2);
      i05.\u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      let tmp_2_0;
      i05.\u0275\u0275attribute("width", ctx.size)("height", ctx.size);
      i05.\u0275\u0275advance();
      i05.\u0275\u0275conditional((tmp_2_0 = ctx.name) === "Plus" ? 1 : tmp_2_0 === "X" ? 2 : tmp_2_0 === "Check" ? 3 : tmp_2_0 === "Pencil" ? 4 : tmp_2_0 === "Trash2" ? 5 : tmp_2_0 === "Send" ? 6 : tmp_2_0 === "ChevronDown" ? 7 : -1);
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  display: inline-flex;\n  line-height: 0;\n}\n/*# sourceMappingURL=icon.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i05.\u0275setClassMetadata(IconComponent, [{
    type: Component5,
    args: [{ selector: "app-icon", standalone: true, template: `
    <svg
      [attr.width]="size"
      [attr.height]="size"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      @switch (name) {
        @case ('Plus') {
          <path d="M5 12h14" />
          <path d="M12 5v14" />
        }
        @case ('X') {
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        }
        @case ('Check') {
          <path d="M20 6 9 17l-5-5" />
        }
        @case ('Pencil') {
          <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
          <path d="m15 5 4 4" />
        }
        @case ('Trash2') {
          <path d="M3 6h18" />
          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
          <line x1="10" x2="10" y1="11" y2="17" />
          <line x1="14" x2="14" y1="11" y2="17" />
        }
        @case ('Send') {
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        }
        @case ('ChevronDown') {
          <path d="m6 9 6 6 6-6" />
        }
      }
    </svg>
  `, styles: ["/* angular:styles/component:css;2dc769061e2832d7fed7b674d21d9c237dd017c3fbed06580996efe47986f2cc;C:/Workspace/actions-architect/src/app/components/icon/icon.component.ts */\n:host {\n  display: inline-flex;\n  line-height: 0;\n}\n/*# sourceMappingURL=icon.component.css.map */\n"] }]
  }], null, { name: [{
    type: Input4,
    args: [{ required: true }]
  }], size: [{
    type: Input4
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i05.\u0275setClassDebugInfo(IconComponent, { className: "IconComponent", filePath: "src/app/components/icon/icon.component.ts", lineNumber: 61 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Ficon%2Ficon.component.ts%40IconComponent";
  function IconComponent_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i05.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i05.\u0275\u0275replaceMetadata(IconComponent, m.default, [i05], [Component5, Input4], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && IconComponent_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && IconComponent_HmrLoad(d.timestamp)));
})();

// src/app/components/plans-list/plans-list.component.ts
import * as i06 from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
var _forTrack0 = ($index, $item) => $item.id;
function PlansListComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    i06.\u0275\u0275elementStart(0, "div", 5);
    i06.\u0275\u0275text(1, " No plans yet. Start one with New Plan. ");
    i06.\u0275\u0275elementEnd();
  }
}
function PlansListComponent_Conditional_9_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    i06.\u0275\u0275elementStart(0, "span", 11);
    i06.\u0275\u0275text(1, " DRAFT ");
    i06.\u0275\u0275elementEnd();
  }
}
function PlansListComponent_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i06.\u0275\u0275getCurrentView();
    i06.\u0275\u0275elementStart(0, "button", 8);
    i06.\u0275\u0275listener("click", function PlansListComponent_Conditional_9_For_2_Template_button_click_0_listener() {
      const plan_r2 = i06.\u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = i06.\u0275\u0275nextContext(2);
      return i06.\u0275\u0275resetView(ctx_r2.selectPlan.emit(plan_r2.id));
    });
    i06.\u0275\u0275elementStart(1, "div", 9)(2, "span", 10);
    i06.\u0275\u0275text(3);
    i06.\u0275\u0275elementEnd();
    i06.\u0275\u0275conditionalCreate(4, PlansListComponent_Conditional_9_For_2_Conditional_4_Template, 2, 0, "span", 11);
    i06.\u0275\u0275elementEnd();
    i06.\u0275\u0275elementStart(5, "span", 12);
    i06.\u0275\u0275text(6);
    i06.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const plan_r2 = ctx.$implicit;
    const \u0275$index_22_r4 = ctx.$index;
    const \u0275$count_22_r5 = ctx.$count;
    const ctx_r2 = i06.\u0275\u0275nextContext(2);
    i06.\u0275\u0275property("ngClass", (!(\u0275$index_22_r4 === \u0275$count_22_r5 - 1) ? "border-b border-border-subtle " : "") + (plan_r2.id === ctx_r2.focusedPlanId ? "plan-row-focused" : "bg-bg-surface hover:bg-bg-subtle"));
    i06.\u0275\u0275advance(3);
    i06.\u0275\u0275textInterpolate(plan_r2.description);
    i06.\u0275\u0275advance();
    i06.\u0275\u0275conditional(ctx_r2.statusFor(plan_r2) === "DRAFT" ? 4 : -1);
    i06.\u0275\u0275advance(2);
    i06.\u0275\u0275textInterpolate2(" ", plan_r2.steps.length, "", plan_r2.steps.length === 1 ? " step" : " steps", " ");
  }
}
function PlansListComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    i06.\u0275\u0275elementStart(0, "div", 6);
    i06.\u0275\u0275repeaterCreate(1, PlansListComponent_Conditional_9_For_2_Template, 7, 5, "button", 7, _forTrack0);
    i06.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = i06.\u0275\u0275nextContext();
    i06.\u0275\u0275advance();
    i06.\u0275\u0275repeater(ctx_r2.plans);
  }
}
var PlansListComponent = class _PlansListComponent {
  plans;
  focusedPlanId;
  newPlan = new EventEmitter4();
  selectPlan = new EventEmitter4();
  statusFor(plan) {
    return computePlanStatus(plan);
  }
  static \u0275fac = function PlansListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PlansListComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i06.\u0275\u0275defineComponent({ type: _PlansListComponent, selectors: [["app-plans-list"]], inputs: { plans: "plans", focusedPlanId: "focusedPlanId" }, outputs: { newPlan: "newPlan", selectPlan: "selectPlan" }, decls: 10, vars: 2, consts: [[1, "w-full"], [1, "flex", "items-center", "justify-between"], [1, "font-label", "text-label", "uppercase", "text-text-tertiary"], ["type", "button", 1, "h-s-32", "px-s-12", "bg-accent-base", "hover:bg-accent-hover", "active:bg-accent-active", "text-text-primary", "text-body-sm-medium", "font-body", "rounded-control", "inline-flex", "items-center", "gap-[6px]", "cursor-pointer", 3, "click"], ["name", "Plus", 3, "size"], [1, "mt-s-12", "border", "border-dashed", "border-border-subtle", "rounded-card", "p-s-16", "text-body-sm", "text-text-tertiary"], [1, "mt-s-12", "bg-bg-surface", "border", "border-border-subtle", "rounded-card", "overflow-hidden"], ["type", "button", 1, "w-full", "min-h-[48px]", "px-s-12", "py-s-12", "flex", "items-center", "justify-between", "gap-s-12", "text-left", "cursor-pointer", 3, "ngClass"], ["type", "button", 1, "w-full", "min-h-[48px]", "px-s-12", "py-s-12", "flex", "items-center", "justify-between", "gap-s-12", "text-left", "cursor-pointer", 3, "click", "ngClass"], [1, "flex", "items-center", "gap-s-8", "min-w-0", "flex-1"], [1, "text-body", "text-text-primary", "truncate"], [1, "shrink-0", "px-[6px]", "py-[2px]", "border", "border-border-subtle", "rounded-control", "font-label", "uppercase", "text-[10px]", "leading-[1.4]", "tracking-[0.06em]", "text-text-secondary", "bg-bg-surface"], [1, "shrink-0", "text-caption", "text-text-tertiary", "tabular-nums"]], template: function PlansListComponent_Template(rf, ctx) {
    if (rf & 1) {
      i06.\u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "span", 2);
      i06.\u0275\u0275text(3, "PLANS");
      i06.\u0275\u0275elementEnd();
      i06.\u0275\u0275elementStart(4, "button", 3);
      i06.\u0275\u0275listener("click", function PlansListComponent_Template_button_click_4_listener() {
        return ctx.newPlan.emit();
      });
      i06.\u0275\u0275element(5, "app-icon", 4);
      i06.\u0275\u0275elementStart(6, "span");
      i06.\u0275\u0275text(7, "New Plan");
      i06.\u0275\u0275elementEnd()()();
      i06.\u0275\u0275conditionalCreate(8, PlansListComponent_Conditional_8_Template, 2, 0, "div", 5)(9, PlansListComponent_Conditional_9_Template, 3, 0, "div", 6);
      i06.\u0275\u0275elementEnd();
    }
    if (rf & 2) {
      i06.\u0275\u0275advance(5);
      i06.\u0275\u0275property("size", 14);
      i06.\u0275\u0275advance(3);
      i06.\u0275\u0275conditional(ctx.plans.length === 0 ? 8 : 9);
    }
  }, dependencies: [NgClass3, IconComponent], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=plans-list.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i06.\u0275setClassMetadata(PlansListComponent, [{
    type: Component6,
    args: [{ selector: "app-plans-list", standalone: true, imports: [NgClass3, IconComponent], template: `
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
  `, styles: ["/* angular:styles/component:css;7f43ff1825ad05d68e14cc46aa4157d1978629e507df9ccdf9f54268a878a284;C:/Workspace/actions-architect/src/app/components/plans-list/plans-list.component.ts */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=plans-list.component.css.map */\n"] }]
  }], null, { plans: [{
    type: Input5,
    args: [{ required: true }]
  }], focusedPlanId: [{
    type: Input5,
    args: [{ required: true }]
  }], newPlan: [{
    type: Output4
  }], selectPlan: [{
    type: Output4
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i06.\u0275setClassDebugInfo(PlansListComponent, { className: "PlansListComponent", filePath: "src/app/components/plans-list/plans-list.component.ts", lineNumber: 75 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fplans-list%2Fplans-list.component.ts%40PlansListComponent";
  function PlansListComponent_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i06.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i06.\u0275\u0275replaceMetadata(PlansListComponent, m.default, [i06], [NgClass3, IconComponent, Component6, Input5, Output4], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && PlansListComponent_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && PlansListComponent_HmrLoad(d.timestamp)));
})();

// src/app/components/plan-detail/plan-detail.component.ts
import { Component as Component8, EventEmitter as EventEmitter6, Input as Input7, Output as Output6 } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";

// src/app/components/step-row/step-row.component.ts
import { Component as Component7, EventEmitter as EventEmitter5, Input as Input6, Output as Output5 } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
import { NgClass as NgClass4 } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_common.js?v=7035c185";

// src/app/directives/autofocus.directive.ts
import { Directive } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
import * as i07 from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
var AutofocusDirective = class _AutofocusDirective {
  elementRef;
  constructor(elementRef) {
    this.elementRef = elementRef;
  }
  ngAfterViewInit() {
    this.elementRef.nativeElement.focus();
  }
  static \u0275fac = function AutofocusDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AutofocusDirective)(i07.\u0275\u0275directiveInject(i07.ElementRef));
  };
  static \u0275dir = /* @__PURE__ */ i07.\u0275\u0275defineDirective({ type: _AutofocusDirective, selectors: [["", "appAutofocus", ""]] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i07.\u0275setClassMetadata(AutofocusDirective, [{
    type: Directive,
    args: [{
      selector: "[appAutofocus]",
      standalone: true
    }]
  }], () => [{ type: i07.ElementRef }], null);
})();

// src/app/components/step-row/step-row.component.ts
import * as i08 from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
function StepRowComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    i08.\u0275\u0275element(0, "app-icon", 2);
  }
  if (rf & 2) {
    i08.\u0275\u0275property("size", 12);
  }
}
function StepRowComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i08.\u0275\u0275getCurrentView();
    i08.\u0275\u0275elementStart(0, "textarea", 14);
    i08.\u0275\u0275listener("input", function StepRowComponent_Conditional_5_Template_textarea_input_0_listener($event) {
      i08.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i08.\u0275\u0275nextContext();
      return i08.\u0275\u0275resetView(ctx_r1.onInlineInput($event));
    })("blur", function StepRowComponent_Conditional_5_Template_textarea_blur_0_listener() {
      i08.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i08.\u0275\u0275nextContext();
      return i08.\u0275\u0275resetView(ctx_r1.onInlineBlur());
    })("keydown", function StepRowComponent_Conditional_5_Template_textarea_keydown_0_listener($event) {
      i08.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i08.\u0275\u0275nextContext();
      return i08.\u0275\u0275resetView(ctx_r1.onInlineKeydown($event));
    });
    i08.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i08.\u0275\u0275nextContext();
    i08.\u0275\u0275property("value", ctx_r1.inlineDraft);
  }
}
function StepRowComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i08.\u0275\u0275getCurrentView();
    i08.\u0275\u0275elementStart(0, "button", 15);
    i08.\u0275\u0275listener("click", function StepRowComponent_Conditional_6_Template_button_click_0_listener() {
      i08.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i08.\u0275\u0275nextContext();
      return i08.\u0275\u0275resetView(ctx_r1.startInlineEdit.emit());
    });
    i08.\u0275\u0275text(1);
    i08.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i08.\u0275\u0275nextContext();
    i08.\u0275\u0275property("ngClass", ctx_r1.step.done ? "line-through text-text-tertiary" : "text-text-primary");
    i08.\u0275\u0275advance();
    i08.\u0275\u0275textInterpolate1(" ", ctx_r1.step.definition, " ");
  }
}
var StepRowComponent = class _StepRowComponent {
  step;
  index;
  inlineDraft;
  inlineEditingState = false;
  suppressInlineBlur = false;
  set inlineEditing(value) {
    this.inlineEditingState = value;
    if (value) {
      this.suppressInlineBlur = false;
    }
  }
  get inlineEditing() {
    return this.inlineEditingState;
  }
  toggle = new EventEmitter5();
  startInlineEdit = new EventEmitter5();
  inlineDraftChange = new EventEmitter5();
  inlineSave = new EventEmitter5();
  inlineCancel = new EventEmitter5();
  editStep = new EventEmitter5();
  deleteStep = new EventEmitter5();
  get stepNumber() {
    return String(this.index + 1).padStart(2, "0");
  }
  get checkboxLabel() {
    return "Mark step " + this.stepNumber + " as " + (this.step.done ? "not done" : "done");
  }
  get tagClasses() {
    const base = "inline-flex items-center px-[6px] py-[2px] rounded-control font-label text-label uppercase border text-[11px] leading-[1.4]";
    switch (this.step.type) {
      case "delay":
        return base + " border-dashed border-border-default text-text-secondary";
      case "milestone":
        return base + " border-solid border-accent-base text-text-primary";
      case "decision":
        return base + " border-solid border-text-primary text-text-primary";
      case "task":
      default:
        return base + " border-solid border-border-default text-text-secondary";
    }
  }
  onInlineInput(event) {
    this.inlineDraftChange.emit(event.target.value);
  }
  onInlineBlur() {
    if (this.suppressInlineBlur) {
      this.suppressInlineBlur = false;
      return;
    }
    this.inlineSave.emit();
  }
  onInlineKeydown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      this.suppressInlineBlur = true;
      this.inlineSave.emit();
    } else if (event.key === "Escape") {
      this.suppressInlineBlur = true;
      this.inlineCancel.emit();
    }
  }
  static \u0275fac = function StepRowComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StepRowComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i08.\u0275\u0275defineComponent({ type: _StepRowComponent, selectors: [["app-step-row"]], inputs: { step: "step", index: "index", inlineDraft: "inlineDraft", inlineEditing: "inlineEditing" }, outputs: { toggle: "toggle", startInlineEdit: "startInlineEdit", inlineDraftChange: "inlineDraftChange", inlineSave: "inlineSave", inlineCancel: "inlineCancel", editStep: "editStep", deleteStep: "deleteStep" }, decls: 17, vars: 11, consts: [[1, "group", "py-s-16", "grid", "grid-cols-[20px_auto_1fr]", "sm:grid-cols-[20px_auto_1fr_auto_auto_auto]", "gap-x-s-12", "gap-y-s-8", "items-start", "sm:items-center"], ["type", "button", "role", "checkbox", 1, "w-s-16", "h-s-16", "mt-[3px]", "sm:mt-0", "rounded-card", "border", "flex", "items-center", "justify-center", "cursor-pointer", 3, "click", "ngClass"], ["name", "Check", 3, "size"], [1, "font-stat", "text-stat-small", "text-text-tertiary", "tabular-nums", "mt-[1px]", "sm:mt-0"], ["rows", "2", "appAutofocus", "", 1, "w-full", "text-body", "text-text-primary", "bg-bg-surface", "border", "border-text-primary", "rounded-control", "px-s-8", "py-s-4", "resize-none", "focus:outline-none", 3, "value"], ["type", "button", 1, "text-left", "text-body", "bg-transparent", "border-0", "p-0", "cursor-text", 3, "ngClass"], [1, "col-start-3", "sm:contents", "flex", "items-center", "flex-wrap", "gap-s-12"], [3, "ngClass"], [1, "text-body-sm", "text-text-tertiary", "tabular-nums"], [1, "flex", "items-center", "gap-s-4", "sm:opacity-0", "sm:group-hover:opacity-100", "sm:focus-within:opacity-100", "ml-auto", "sm:ml-0"], ["type", "button", "aria-label", "Edit step", 1, "w-s-24", "h-s-24", "bg-bg-surface", "hover:bg-bg-subtle", "border", "border-border-subtle", "rounded-control", "flex", "items-center", "justify-center", "text-text-secondary", "cursor-pointer", 3, "click"], ["name", "Pencil", 3, "size"], ["type", "button", "aria-label", "Delete step", 1, "w-s-24", "h-s-24", "bg-bg-surface", "hover:bg-bg-subtle", "border", "border-border-subtle", "rounded-control", "flex", "items-center", "justify-center", "text-text-secondary", "hover:text-danger-text", "cursor-pointer", 3, "click"], ["name", "Trash2", 3, "size"], ["rows", "2", "appAutofocus", "", 1, "w-full", "text-body", "text-text-primary", "bg-bg-surface", "border", "border-text-primary", "rounded-control", "px-s-8", "py-s-4", "resize-none", "focus:outline-none", 3, "input", "blur", "keydown", "value"], ["type", "button", 1, "text-left", "text-body", "bg-transparent", "border-0", "p-0", "cursor-text", 3, "click", "ngClass"]], template: function StepRowComponent_Template(rf, ctx) {
    if (rf & 1) {
      i08.\u0275\u0275elementStart(0, "div", 0)(1, "button", 1);
      i08.\u0275\u0275listener("click", function StepRowComponent_Template_button_click_1_listener() {
        return ctx.toggle.emit();
      });
      i08.\u0275\u0275conditionalCreate(2, StepRowComponent_Conditional_2_Template, 1, 1, "app-icon", 2);
      i08.\u0275\u0275elementEnd();
      i08.\u0275\u0275elementStart(3, "span", 3);
      i08.\u0275\u0275text(4);
      i08.\u0275\u0275elementEnd();
      i08.\u0275\u0275conditionalCreate(5, StepRowComponent_Conditional_5_Template, 1, 1, "textarea", 4)(6, StepRowComponent_Conditional_6_Template, 2, 2, "button", 5);
      i08.\u0275\u0275elementStart(7, "div", 6)(8, "span", 7);
      i08.\u0275\u0275text(9);
      i08.\u0275\u0275elementEnd();
      i08.\u0275\u0275elementStart(10, "span", 8);
      i08.\u0275\u0275text(11);
      i08.\u0275\u0275elementEnd();
      i08.\u0275\u0275elementStart(12, "div", 9)(13, "button", 10);
      i08.\u0275\u0275listener("click", function StepRowComponent_Template_button_click_13_listener() {
        return ctx.editStep.emit();
      });
      i08.\u0275\u0275element(14, "app-icon", 11);
      i08.\u0275\u0275elementEnd();
      i08.\u0275\u0275elementStart(15, "button", 12);
      i08.\u0275\u0275listener("click", function StepRowComponent_Template_button_click_15_listener() {
        return ctx.deleteStep.emit();
      });
      i08.\u0275\u0275element(16, "app-icon", 13);
      i08.\u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      i08.\u0275\u0275advance();
      i08.\u0275\u0275property("ngClass", ctx.step.done ? "bg-accent-base border-accent-base text-text-primary" : "bg-bg-surface border-border-default hover:border-text-primary");
      i08.\u0275\u0275attribute("aria-checked", ctx.step.done)("aria-label", ctx.checkboxLabel);
      i08.\u0275\u0275advance();
      i08.\u0275\u0275conditional(ctx.step.done ? 2 : -1);
      i08.\u0275\u0275advance(2);
      i08.\u0275\u0275textInterpolate1(" ", ctx.stepNumber, " ");
      i08.\u0275\u0275advance();
      i08.\u0275\u0275conditional(ctx.inlineEditing ? 5 : 6);
      i08.\u0275\u0275advance(3);
      i08.\u0275\u0275property("ngClass", ctx.tagClasses);
      i08.\u0275\u0275advance();
      i08.\u0275\u0275textInterpolate(ctx.step.type);
      i08.\u0275\u0275advance(2);
      i08.\u0275\u0275textInterpolate(ctx.step.estimate);
      i08.\u0275\u0275advance(3);
      i08.\u0275\u0275property("size", 12);
      i08.\u0275\u0275advance(2);
      i08.\u0275\u0275property("size", 12);
    }
  }, dependencies: [NgClass4, IconComponent, AutofocusDirective], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=step-row.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i08.\u0275setClassMetadata(StepRowComponent, [{
    type: Component7,
    args: [{ selector: "app-step-row", standalone: true, imports: [NgClass4, IconComponent, AutofocusDirective], template: `
    <div
      class="group py-s-16 grid grid-cols-[20px_auto_1fr] sm:grid-cols-[20px_auto_1fr_auto_auto_auto] gap-x-s-12 gap-y-s-8 items-start sm:items-center"
    >
      <button
        type="button"
        role="checkbox"
        [attr.aria-checked]="step.done"
        [attr.aria-label]="checkboxLabel"
        (click)="toggle.emit()"
        [ngClass]="
          step.done
            ? 'bg-accent-base border-accent-base text-text-primary'
            : 'bg-bg-surface border-border-default hover:border-text-primary'
        "
        class="w-s-16 h-s-16 mt-[3px] sm:mt-0 rounded-card border flex items-center justify-center cursor-pointer"
      >
        @if (step.done) {
          <app-icon name="Check" [size]="12" />
        }
      </button>

      <span
        class="font-stat text-stat-small text-text-tertiary tabular-nums mt-[1px] sm:mt-0"
      >
        {{ stepNumber }}
      </span>

      @if (inlineEditing) {
        <textarea
          rows="2"
          appAutofocus
          [value]="inlineDraft"
          (input)="onInlineInput($event)"
          (blur)="onInlineBlur()"
          (keydown)="onInlineKeydown($event)"
          class="w-full text-body text-text-primary bg-bg-surface border border-text-primary rounded-control px-s-8 py-s-4 resize-none focus:outline-none"
        ></textarea>
      } @else {
        <button
          type="button"
          (click)="startInlineEdit.emit()"
          [ngClass]="
            step.done ? 'line-through text-text-tertiary' : 'text-text-primary'
          "
          class="text-left text-body bg-transparent border-0 p-0 cursor-text"
        >
          {{ step.definition }}
        </button>
      }

      <div class="col-start-3 sm:contents flex items-center flex-wrap gap-s-12">
        <span [ngClass]="tagClasses">{{ step.type }}</span>
        <span class="text-body-sm text-text-tertiary tabular-nums">{{ step.estimate }}</span>
        <div
          class="flex items-center gap-s-4 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100 ml-auto sm:ml-0"
        >
          <button
            type="button"
            aria-label="Edit step"
            (click)="editStep.emit()"
            class="w-s-24 h-s-24 bg-bg-surface hover:bg-bg-subtle border border-border-subtle rounded-control flex items-center justify-center text-text-secondary cursor-pointer"
          >
            <app-icon name="Pencil" [size]="12" />
          </button>
          <button
            type="button"
            aria-label="Delete step"
            (click)="deleteStep.emit()"
            class="w-s-24 h-s-24 bg-bg-surface hover:bg-bg-subtle border border-border-subtle rounded-control flex items-center justify-center text-text-secondary hover:text-danger-text cursor-pointer"
          >
            <app-icon name="Trash2" [size]="12" />
          </button>
        </div>
      </div>
    </div>
  `, styles: ["/* angular:styles/component:css;7f43ff1825ad05d68e14cc46aa4157d1978629e507df9ccdf9f54268a878a284;C:/Workspace/actions-architect/src/app/components/step-row/step-row.component.ts */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=step-row.component.css.map */\n"] }]
  }], null, { step: [{
    type: Input6,
    args: [{ required: true }]
  }], index: [{
    type: Input6,
    args: [{ required: true }]
  }], inlineDraft: [{
    type: Input6,
    args: [{ required: true }]
  }], inlineEditing: [{
    type: Input6,
    args: [{ required: true }]
  }], toggle: [{
    type: Output5
  }], startInlineEdit: [{
    type: Output5
  }], inlineDraftChange: [{
    type: Output5
  }], inlineSave: [{
    type: Output5
  }], inlineCancel: [{
    type: Output5
  }], editStep: [{
    type: Output5
  }], deleteStep: [{
    type: Output5
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i08.\u0275setClassDebugInfo(StepRowComponent, { className: "StepRowComponent", filePath: "src/app/components/step-row/step-row.component.ts", lineNumber: 96 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fstep-row%2Fstep-row.component.ts%40StepRowComponent";
  function StepRowComponent_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i08.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i08.\u0275\u0275replaceMetadata(StepRowComponent, m.default, [i08], [NgClass4, IconComponent, AutofocusDirective, Component7, Input6, Output5], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && StepRowComponent_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && StepRowComponent_HmrLoad(d.timestamp)));
})();

// src/app/components/plan-detail/plan-detail.component.ts
import * as i09 from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
var _forTrack02 = ($index, $item) => $item.id;
function PlanDetailComponent_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = i09.\u0275\u0275getCurrentView();
    i09.\u0275\u0275elementStart(0, "input", 14);
    i09.\u0275\u0275listener("input", function PlanDetailComponent_Conditional_0_Conditional_3_Template_input_input_0_listener($event) {
      i09.\u0275\u0275restoreView(_r2);
      const ctx_r2 = i09.\u0275\u0275nextContext(2);
      return i09.\u0275\u0275resetView(ctx_r2.onTitleInput($event));
    })("blur", function PlanDetailComponent_Conditional_0_Conditional_3_Template_input_blur_0_listener() {
      i09.\u0275\u0275restoreView(_r2);
      const ctx_r2 = i09.\u0275\u0275nextContext(2);
      return i09.\u0275\u0275resetView(ctx_r2.titleSave.emit());
    })("keydown", function PlanDetailComponent_Conditional_0_Conditional_3_Template_input_keydown_0_listener($event) {
      i09.\u0275\u0275restoreView(_r2);
      const ctx_r2 = i09.\u0275\u0275nextContext(2);
      return i09.\u0275\u0275resetView(ctx_r2.onTitleKeydown($event));
    });
    i09.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = i09.\u0275\u0275nextContext(2);
    i09.\u0275\u0275property("value", ctx_r2.planTitleDraft);
  }
}
function PlanDetailComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    i09.\u0275\u0275elementStart(0, "h2", 5);
    i09.\u0275\u0275text(1);
    i09.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const focusedPlan_r4 = i09.\u0275\u0275nextContext();
    i09.\u0275\u0275advance();
    i09.\u0275\u0275textInterpolate1(" ", focusedPlan_r4.description, " ");
  }
}
function PlanDetailComponent_Conditional_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    i09.\u0275\u0275elementStart(0, "div", 12);
    i09.\u0275\u0275text(1);
    i09.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const focusedPlan_r4 = i09.\u0275\u0275nextContext();
    i09.\u0275\u0275advance();
    i09.\u0275\u0275textInterpolate1(" ", focusedPlan_r4.status === "DRAFT" ? "This plan is a draft. Continue in the Architect drawer to structure its steps." : "No steps in this plan yet.", " ");
  }
}
function PlanDetailComponent_Conditional_0_Conditional_13_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = i09.\u0275\u0275getCurrentView();
    i09.\u0275\u0275elementStart(0, "app-step-row", 16);
    i09.\u0275\u0275listener("toggle", function PlanDetailComponent_Conditional_0_Conditional_13_For_2_Template_app_step_row_toggle_0_listener() {
      const step_r6 = i09.\u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = i09.\u0275\u0275nextContext(3);
      return i09.\u0275\u0275resetView(ctx_r2.stepToggle.emit(step_r6.id));
    })("startInlineEdit", function PlanDetailComponent_Conditional_0_Conditional_13_For_2_Template_app_step_row_startInlineEdit_0_listener() {
      const step_r6 = i09.\u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = i09.\u0275\u0275nextContext(3);
      return i09.\u0275\u0275resetView(ctx_r2.stepInlineEditStart.emit(step_r6.id));
    })("inlineDraftChange", function PlanDetailComponent_Conditional_0_Conditional_13_For_2_Template_app_step_row_inlineDraftChange_0_listener($event) {
      i09.\u0275\u0275restoreView(_r5);
      const ctx_r2 = i09.\u0275\u0275nextContext(3);
      return i09.\u0275\u0275resetView(ctx_r2.stepInlineDraftChange.emit($event));
    })("inlineSave", function PlanDetailComponent_Conditional_0_Conditional_13_For_2_Template_app_step_row_inlineSave_0_listener() {
      i09.\u0275\u0275restoreView(_r5);
      const ctx_r2 = i09.\u0275\u0275nextContext(3);
      return i09.\u0275\u0275resetView(ctx_r2.stepInlineSave.emit());
    })("inlineCancel", function PlanDetailComponent_Conditional_0_Conditional_13_For_2_Template_app_step_row_inlineCancel_0_listener() {
      i09.\u0275\u0275restoreView(_r5);
      const ctx_r2 = i09.\u0275\u0275nextContext(3);
      return i09.\u0275\u0275resetView(ctx_r2.stepInlineCancel.emit());
    })("editStep", function PlanDetailComponent_Conditional_0_Conditional_13_For_2_Template_app_step_row_editStep_0_listener() {
      const step_r6 = i09.\u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = i09.\u0275\u0275nextContext(3);
      return i09.\u0275\u0275resetView(ctx_r2.editStep.emit(step_r6));
    })("deleteStep", function PlanDetailComponent_Conditional_0_Conditional_13_For_2_Template_app_step_row_deleteStep_0_listener() {
      const step_r6 = i09.\u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = i09.\u0275\u0275nextContext(3);
      return i09.\u0275\u0275resetView(ctx_r2.deleteStep.emit(step_r6.id));
    });
    i09.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const step_r6 = ctx.$implicit;
    const \u0275$index_35_r7 = ctx.$index;
    const ctx_r2 = i09.\u0275\u0275nextContext(3);
    i09.\u0275\u0275property("step", step_r6)("index", \u0275$index_35_r7)("inlineEditing", ctx_r2.editingStepId === step_r6.id)("inlineDraft", ctx_r2.stepDefinitionDraft);
  }
}
function PlanDetailComponent_Conditional_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    i09.\u0275\u0275elementStart(0, "div", 13);
    i09.\u0275\u0275repeaterCreate(1, PlanDetailComponent_Conditional_0_Conditional_13_For_2_Template, 1, 4, "app-step-row", 15, _forTrack02);
    i09.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const focusedPlan_r4 = i09.\u0275\u0275nextContext();
    i09.\u0275\u0275advance();
    i09.\u0275\u0275repeater(focusedPlan_r4.steps);
  }
}
function PlanDetailComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i09.\u0275\u0275getCurrentView();
    i09.\u0275\u0275elementStart(0, "div", 0)(1, "div", 2)(2, "div", 3);
    i09.\u0275\u0275conditionalCreate(3, PlanDetailComponent_Conditional_0_Conditional_3_Template, 1, 1, "input", 4)(4, PlanDetailComponent_Conditional_0_Conditional_4_Template, 2, 1, "h2", 5);
    i09.\u0275\u0275elementStart(5, "p", 6);
    i09.\u0275\u0275text(6);
    i09.\u0275\u0275elementEnd()();
    i09.\u0275\u0275elementStart(7, "div", 7)(8, "button", 8);
    i09.\u0275\u0275listener("click", function PlanDetailComponent_Conditional_0_Template_button_click_8_listener() {
      i09.\u0275\u0275restoreView(_r1);
      const ctx_r2 = i09.\u0275\u0275nextContext();
      return i09.\u0275\u0275resetView(ctx_r2.titleEditStart.emit());
    });
    i09.\u0275\u0275element(9, "app-icon", 9);
    i09.\u0275\u0275elementEnd();
    i09.\u0275\u0275elementStart(10, "button", 10);
    i09.\u0275\u0275listener("click", function PlanDetailComponent_Conditional_0_Template_button_click_10_listener() {
      i09.\u0275\u0275restoreView(_r1);
      const ctx_r2 = i09.\u0275\u0275nextContext();
      return i09.\u0275\u0275resetView(ctx_r2.deletePlan.emit());
    });
    i09.\u0275\u0275element(11, "app-icon", 11);
    i09.\u0275\u0275elementEnd()()();
    i09.\u0275\u0275conditionalCreate(12, PlanDetailComponent_Conditional_0_Conditional_12_Template, 2, 1, "div", 12)(13, PlanDetailComponent_Conditional_0_Conditional_13_Template, 3, 0, "div", 13);
    i09.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const focusedPlan_r4 = ctx;
    const ctx_r2 = i09.\u0275\u0275nextContext();
    i09.\u0275\u0275advance(3);
    i09.\u0275\u0275conditional(ctx_r2.isEditingPlanTitle ? 3 : 4);
    i09.\u0275\u0275advance(3);
    i09.\u0275\u0275textInterpolate4(" ", focusedPlan_r4.steps.length, "", focusedPlan_r4.steps.length === 1 ? " step" : " steps", " \xB7 ", ctx_r2.doneCount, " done \xB7 ", ctx_r2.status, " ");
    i09.\u0275\u0275advance(3);
    i09.\u0275\u0275property("size", 14);
    i09.\u0275\u0275advance(2);
    i09.\u0275\u0275property("size", 14);
    i09.\u0275\u0275advance();
    i09.\u0275\u0275conditional(focusedPlan_r4.steps.length === 0 ? 12 : 13);
  }
}
function PlanDetailComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    i09.\u0275\u0275elementStart(0, "div", 1)(1, "p", 17);
    i09.\u0275\u0275text(2, " Select a plan to see its steps, or start a new one. ");
    i09.\u0275\u0275elementEnd()();
  }
}
var PlanDetailComponent = class _PlanDetailComponent {
  plan;
  isEditingPlanTitle;
  planTitleDraft;
  editingStepId;
  stepDefinitionDraft;
  titleEditStart = new EventEmitter6();
  titleDraftChange = new EventEmitter6();
  titleSave = new EventEmitter6();
  titleCancel = new EventEmitter6();
  deletePlan = new EventEmitter6();
  stepToggle = new EventEmitter6();
  stepInlineEditStart = new EventEmitter6();
  stepInlineDraftChange = new EventEmitter6();
  stepInlineSave = new EventEmitter6();
  stepInlineCancel = new EventEmitter6();
  editStep = new EventEmitter6();
  deleteStep = new EventEmitter6();
  get status() {
    return this.plan ? computePlanStatus(this.plan) : "Active";
  }
  get doneCount() {
    return this.plan ? this.plan.steps.filter((step) => step.done).length : 0;
  }
  onTitleInput(event) {
    this.titleDraftChange.emit(event.target.value);
  }
  onTitleKeydown(event) {
    if (event.key === "Enter") {
      this.titleSave.emit();
    } else if (event.key === "Escape") {
      this.titleCancel.emit();
    }
  }
  static \u0275fac = function PlanDetailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PlanDetailComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i09.\u0275\u0275defineComponent({ type: _PlanDetailComponent, selectors: [["app-plan-detail"]], inputs: { plan: "plan", isEditingPlanTitle: "isEditingPlanTitle", planTitleDraft: "planTitleDraft", editingStepId: "editingStepId", stepDefinitionDraft: "stepDefinitionDraft" }, outputs: { titleEditStart: "titleEditStart", titleDraftChange: "titleDraftChange", titleSave: "titleSave", titleCancel: "titleCancel", deletePlan: "deletePlan", stepToggle: "stepToggle", stepInlineEditStart: "stepInlineEditStart", stepInlineDraftChange: "stepInlineDraftChange", stepInlineSave: "stepInlineSave", stepInlineCancel: "stepInlineCancel", editStep: "editStep", deleteStep: "deleteStep" }, decls: 2, vars: 1, consts: [[1, "bg-bg-surface", "border", "border-border-subtle", "rounded-card", "p-s-24"], [1, "min-h-[400px]", "bg-bg-surface", "border", "border-border-subtle", "rounded-card", "p-s-24", "flex", "items-center", "justify-center"], [1, "flex", "items-start", "justify-between", "gap-s-16", "pb-s-20", "border-b", "border-border-subtle"], [1, "min-w-0", "flex-1"], ["type", "text", "appAutofocus", "", 1, "w-full", "font-title", "text-plan-title", "text-text-primary", "bg-bg-surface", "border", "border-text-primary", "rounded-control", "px-s-8", "py-s-4", "focus:outline-none", 3, "value"], [1, "font-title", "text-plan-title", "text-text-primary"], [1, "mt-s-4", "text-body-sm", "text-text-secondary", "tabular-nums"], [1, "flex", "items-center", "gap-s-8", "shrink-0"], ["type", "button", "aria-label", "Edit plan title", 1, "w-s-32", "h-s-32", "bg-bg-surface", "hover:bg-bg-subtle", "border", "border-border-subtle", "rounded-control", "flex", "items-center", "justify-center", "text-text-secondary", "cursor-pointer", 3, "click"], ["name", "Pencil", 3, "size"], ["type", "button", "aria-label", "Delete plan", 1, "w-s-32", "h-s-32", "bg-bg-surface", "hover:bg-bg-subtle", "border", "border-border-subtle", "rounded-control", "flex", "items-center", "justify-center", "text-text-secondary", "hover:text-danger-text", "cursor-pointer", 3, "click"], ["name", "Trash2", 3, "size"], [1, "py-s-32", "text-body-sm", "text-text-tertiary"], [1, "divide-y", "divide-border-subtle"], ["type", "text", "appAutofocus", "", 1, "w-full", "font-title", "text-plan-title", "text-text-primary", "bg-bg-surface", "border", "border-text-primary", "rounded-control", "px-s-8", "py-s-4", "focus:outline-none", 3, "input", "blur", "keydown", "value"], [3, "step", "index", "inlineEditing", "inlineDraft"], [3, "toggle", "startInlineEdit", "inlineDraftChange", "inlineSave", "inlineCancel", "editStep", "deleteStep", "step", "index", "inlineEditing", "inlineDraft"], [1, "text-body", "text-text-tertiary", "text-center"]], template: function PlanDetailComponent_Template(rf, ctx) {
    if (rf & 1) {
      i09.\u0275\u0275conditionalCreate(0, PlanDetailComponent_Conditional_0_Template, 14, 8, "div", 0)(1, PlanDetailComponent_Conditional_1_Template, 3, 0, "div", 1);
    }
    if (rf & 2) {
      let tmp_0_0;
      i09.\u0275\u0275conditional((tmp_0_0 = ctx.plan) ? 0 : 1, tmp_0_0);
    }
  }, dependencies: [IconComponent, StepRowComponent, AutofocusDirective], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=plan-detail.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i09.\u0275setClassMetadata(PlanDetailComponent, [{
    type: Component8,
    args: [{ selector: "app-plan-detail", standalone: true, imports: [IconComponent, StepRowComponent, AutofocusDirective], template: `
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
              }}{{ focusedPlan.steps.length === 1 ? ' step' : ' steps' }} \xB7 {{ doneCount }} done \xB7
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
  `, styles: ["/* angular:styles/component:css;7f43ff1825ad05d68e14cc46aa4157d1978629e507df9ccdf9f54268a878a284;C:/Workspace/actions-architect/src/app/components/plan-detail/plan-detail.component.ts */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=plan-detail.component.css.map */\n"] }]
  }], null, { plan: [{
    type: Input7,
    args: [{ required: true }]
  }], isEditingPlanTitle: [{
    type: Input7,
    args: [{ required: true }]
  }], planTitleDraft: [{
    type: Input7,
    args: [{ required: true }]
  }], editingStepId: [{
    type: Input7,
    args: [{ required: true }]
  }], stepDefinitionDraft: [{
    type: Input7,
    args: [{ required: true }]
  }], titleEditStart: [{
    type: Output6
  }], titleDraftChange: [{
    type: Output6
  }], titleSave: [{
    type: Output6
  }], titleCancel: [{
    type: Output6
  }], deletePlan: [{
    type: Output6
  }], stepToggle: [{
    type: Output6
  }], stepInlineEditStart: [{
    type: Output6
  }], stepInlineDraftChange: [{
    type: Output6
  }], stepInlineSave: [{
    type: Output6
  }], stepInlineCancel: [{
    type: Output6
  }], editStep: [{
    type: Output6
  }], deleteStep: [{
    type: Output6
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i09.\u0275setClassDebugInfo(PlanDetailComponent, { className: "PlanDetailComponent", filePath: "src/app/components/plan-detail/plan-detail.component.ts", lineNumber: 111 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fplan-detail%2Fplan-detail.component.ts%40PlanDetailComponent";
  function PlanDetailComponent_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i09.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i09.\u0275\u0275replaceMetadata(PlanDetailComponent, m.default, [i09], [IconComponent, StepRowComponent, AutofocusDirective, Component8, Input7, Output6], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && PlanDetailComponent_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && PlanDetailComponent_HmrLoad(d.timestamp)));
})();

// src/app/components/settings-view/settings-view.component.ts
import { Component as Component9, EventEmitter as EventEmitter7, Input as Input8, Output as Output7 } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
import { NgClass as NgClass5 } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_common.js?v=7035c185";
import * as i010 from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
var SettingsViewComponent = class _SettingsViewComponent {
  settingsName;
  settingsEmail;
  profileSavedMsg;
  currentPw;
  newPw;
  confirmNewPw;
  pwFeedback;
  accountDeletedSimulated;
  back = new EventEmitter7();
  nameChange = new EventEmitter7();
  emailChange = new EventEmitter7();
  saveProfile = new EventEmitter7();
  currentPwChange = new EventEmitter7();
  newPwChange = new EventEmitter7();
  confirmNewPwChange = new EventEmitter7();
  updatePassword = new EventEmitter7();
  deleteAccount = new EventEmitter7();
  get deleteAccountCopy() {
    return this.accountDeletedSimulated ? "Account deletion confirmed (simulated in frontend state)." : "Permanently remove your account and all action plans. This can't be undone.";
  }
  onNameInput(event) {
    this.nameChange.emit(event.target.value);
  }
  onEmailInput(event) {
    this.emailChange.emit(event.target.value);
  }
  onCurrentPwInput(event) {
    this.currentPwChange.emit(event.target.value);
  }
  onNewPwInput(event) {
    this.newPwChange.emit(event.target.value);
  }
  onConfirmNewPwInput(event) {
    this.confirmNewPwChange.emit(event.target.value);
  }
  onSaveProfile(event) {
    event.preventDefault();
    this.saveProfile.emit();
  }
  onUpdatePassword(event) {
    event.preventDefault();
    this.updatePassword.emit();
  }
  static \u0275fac = function SettingsViewComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SettingsViewComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i010.\u0275\u0275defineComponent({ type: _SettingsViewComponent, selectors: [["app-settings-view"]], inputs: { settingsName: "settingsName", settingsEmail: "settingsEmail", profileSavedMsg: "profileSavedMsg", currentPw: "currentPw", newPw: "newPw", confirmNewPw: "confirmNewPw", pwFeedback: "pwFeedback", accountDeletedSimulated: "accountDeletedSimulated" }, outputs: { back: "back", nameChange: "nameChange", emailChange: "emailChange", saveProfile: "saveProfile", currentPwChange: "currentPwChange", newPwChange: "newPwChange", confirmNewPwChange: "confirmNewPwChange", updatePassword: "updatePassword", deleteAccount: "deleteAccount" }, decls: 55, vars: 9, consts: [[1, "py-s-32", "max-w-[680px]", "flex", "flex-col", "gap-s-24"], [1, "flex", "flex-col", "items-start", "gap-s-8"], ["type", "button", 1, "text-body-sm", "text-text-secondary", "hover:text-text-primary", "bg-transparent", "border-0", "p-0", "cursor-pointer", 3, "click"], [1, "font-display", "text-display", "text-text-primary"], [1, "text-body-sm", "text-text-secondary"], [1, "bg-bg-surface", "border", "border-border-subtle", "rounded-card", "p-s-24", "flex", "flex-col", "gap-s-20", 3, "submit"], [1, "font-label", "text-label", "uppercase", "text-text-tertiary"], [1, "grid", "grid-cols-1", "sm:grid-cols-2", "gap-s-16"], [1, "flex", "flex-col", "gap-s-8"], ["for", "settings-name", 1, "font-label", "text-label", "uppercase", "text-text-secondary"], ["id", "settings-name", "type", "text", 1, "h-s-40", "bg-bg-surface", "border", "border-border-default", "rounded-control", "px-[14px]", "text-body", "text-text-primary", "focus:border-text-primary", "focus:outline-none", 3, "input", "value"], ["for", "settings-email", 1, "font-label", "text-label", "uppercase", "text-text-secondary"], ["id", "settings-email", "type", "email", 1, "h-s-40", "bg-bg-surface", "border", "border-border-default", "rounded-control", "px-[14px]", "text-body", "text-text-primary", "focus:border-text-primary", "focus:outline-none", 3, "input", "value"], [1, "flex", "items-center", "justify-between", "gap-s-16", "pt-s-4"], ["type", "submit", 1, "h-[36px]", "px-s-16", "bg-accent-base", "hover:bg-accent-hover", "active:bg-accent-active", "text-text-primary", "text-body-medium", "font-body", "rounded-control", "cursor-pointer"], [1, "flex", "flex-col", "gap-s-16"], ["for", "settings-current-pw", 1, "font-label", "text-label", "uppercase", "text-text-secondary"], ["id", "settings-current-pw", "type", "password", 1, "h-s-40", "bg-bg-surface", "border", "border-border-default", "rounded-control", "px-[14px]", "text-body", "text-text-primary", "focus:border-text-primary", "focus:outline-none", 3, "input", "value"], ["for", "settings-new-pw", 1, "font-label", "text-label", "uppercase", "text-text-secondary"], ["id", "settings-new-pw", "type", "password", 1, "h-s-40", "bg-bg-surface", "border", "border-border-default", "rounded-control", "px-[14px]", "text-body", "text-text-primary", "focus:border-text-primary", "focus:outline-none", 3, "input", "value"], ["for", "settings-confirm-pw", 1, "font-label", "text-label", "uppercase", "text-text-secondary"], ["id", "settings-confirm-pw", "type", "password", 1, "h-s-40", "bg-bg-surface", "border", "border-border-default", "rounded-control", "px-[14px]", "text-body", "text-text-primary", "focus:border-text-primary", "focus:outline-none", 3, "input", "value"], [1, "text-body-sm", 3, "ngClass"], [1, "bg-bg-surface", "border", "border-border-subtle", "rounded-card", "p-s-24", "flex", "flex-col", "gap-s-16"], [1, "flex", "flex-col", "sm:flex-row", "sm:items-center", "justify-between", "gap-s-16"], ["type", "button", 1, "h-[36px]", "px-s-16", "bg-bg-surface", "hover:bg-bg-subtle", "border", "border-danger-border", "text-danger-text", "text-body-medium", "font-body", "rounded-control", "whitespace-nowrap", "shrink-0", "cursor-pointer", 3, "click"]], template: function SettingsViewComponent_Template(rf, ctx) {
    if (rf & 1) {
      i010.\u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "button", 2);
      i010.\u0275\u0275listener("click", function SettingsViewComponent_Template_button_click_2_listener() {
        return ctx.back.emit();
      });
      i010.\u0275\u0275text(3, " Back to plans ");
      i010.\u0275\u0275elementEnd();
      i010.\u0275\u0275elementStart(4, "h1", 3);
      i010.\u0275\u0275text(5, "User profile settings");
      i010.\u0275\u0275elementEnd();
      i010.\u0275\u0275elementStart(6, "p", 4);
      i010.\u0275\u0275text(7, " Manage your account details and password. ");
      i010.\u0275\u0275elementEnd()();
      i010.\u0275\u0275elementStart(8, "form", 5);
      i010.\u0275\u0275listener("submit", function SettingsViewComponent_Template_form_submit_8_listener($event) {
        return ctx.onSaveProfile($event);
      });
      i010.\u0275\u0275elementStart(9, "span", 6);
      i010.\u0275\u0275text(10, "ACCOUNT");
      i010.\u0275\u0275elementEnd();
      i010.\u0275\u0275elementStart(11, "div", 7)(12, "div", 8)(13, "label", 9);
      i010.\u0275\u0275text(14, " FULL NAME ");
      i010.\u0275\u0275elementEnd();
      i010.\u0275\u0275elementStart(15, "input", 10);
      i010.\u0275\u0275listener("input", function SettingsViewComponent_Template_input_input_15_listener($event) {
        return ctx.onNameInput($event);
      });
      i010.\u0275\u0275elementEnd()();
      i010.\u0275\u0275elementStart(16, "div", 8)(17, "label", 11);
      i010.\u0275\u0275text(18, " EMAIL ADDRESS ");
      i010.\u0275\u0275elementEnd();
      i010.\u0275\u0275elementStart(19, "input", 12);
      i010.\u0275\u0275listener("input", function SettingsViewComponent_Template_input_input_19_listener($event) {
        return ctx.onEmailInput($event);
      });
      i010.\u0275\u0275elementEnd()()();
      i010.\u0275\u0275elementStart(20, "div", 13)(21, "span", 4);
      i010.\u0275\u0275text(22);
      i010.\u0275\u0275elementEnd();
      i010.\u0275\u0275elementStart(23, "button", 14);
      i010.\u0275\u0275text(24, " Save changes ");
      i010.\u0275\u0275elementEnd()()();
      i010.\u0275\u0275elementStart(25, "form", 5);
      i010.\u0275\u0275listener("submit", function SettingsViewComponent_Template_form_submit_25_listener($event) {
        return ctx.onUpdatePassword($event);
      });
      i010.\u0275\u0275elementStart(26, "span", 6);
      i010.\u0275\u0275text(27, "PASSWORD");
      i010.\u0275\u0275elementEnd();
      i010.\u0275\u0275elementStart(28, "div", 15)(29, "div", 8)(30, "label", 16);
      i010.\u0275\u0275text(31, " CURRENT PASSWORD ");
      i010.\u0275\u0275elementEnd();
      i010.\u0275\u0275elementStart(32, "input", 17);
      i010.\u0275\u0275listener("input", function SettingsViewComponent_Template_input_input_32_listener($event) {
        return ctx.onCurrentPwInput($event);
      });
      i010.\u0275\u0275elementEnd()();
      i010.\u0275\u0275elementStart(33, "div", 7)(34, "div", 8)(35, "label", 18);
      i010.\u0275\u0275text(36, " NEW PASSWORD ");
      i010.\u0275\u0275elementEnd();
      i010.\u0275\u0275elementStart(37, "input", 19);
      i010.\u0275\u0275listener("input", function SettingsViewComponent_Template_input_input_37_listener($event) {
        return ctx.onNewPwInput($event);
      });
      i010.\u0275\u0275elementEnd()();
      i010.\u0275\u0275elementStart(38, "div", 8)(39, "label", 20);
      i010.\u0275\u0275text(40, " CONFIRM NEW PASSWORD ");
      i010.\u0275\u0275elementEnd();
      i010.\u0275\u0275elementStart(41, "input", 21);
      i010.\u0275\u0275listener("input", function SettingsViewComponent_Template_input_input_41_listener($event) {
        return ctx.onConfirmNewPwInput($event);
      });
      i010.\u0275\u0275elementEnd()()()();
      i010.\u0275\u0275elementStart(42, "div", 13)(43, "span", 22);
      i010.\u0275\u0275text(44);
      i010.\u0275\u0275elementEnd();
      i010.\u0275\u0275elementStart(45, "button", 14);
      i010.\u0275\u0275text(46, " Update password ");
      i010.\u0275\u0275elementEnd()()();
      i010.\u0275\u0275elementStart(47, "div", 23)(48, "span", 6);
      i010.\u0275\u0275text(49, "DELETE ACCOUNT");
      i010.\u0275\u0275elementEnd();
      i010.\u0275\u0275elementStart(50, "div", 24)(51, "p", 4);
      i010.\u0275\u0275text(52);
      i010.\u0275\u0275elementEnd();
      i010.\u0275\u0275elementStart(53, "button", 25);
      i010.\u0275\u0275listener("click", function SettingsViewComponent_Template_button_click_53_listener() {
        return ctx.deleteAccount.emit();
      });
      i010.\u0275\u0275text(54, " Delete account ");
      i010.\u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      i010.\u0275\u0275advance(15);
      i010.\u0275\u0275property("value", ctx.settingsName);
      i010.\u0275\u0275advance(4);
      i010.\u0275\u0275property("value", ctx.settingsEmail);
      i010.\u0275\u0275advance(3);
      i010.\u0275\u0275textInterpolate(ctx.profileSavedMsg);
      i010.\u0275\u0275advance(10);
      i010.\u0275\u0275property("value", ctx.currentPw);
      i010.\u0275\u0275advance(5);
      i010.\u0275\u0275property("value", ctx.newPw);
      i010.\u0275\u0275advance(4);
      i010.\u0275\u0275property("value", ctx.confirmNewPw);
      i010.\u0275\u0275advance(2);
      i010.\u0275\u0275property("ngClass", ctx.pwFeedback.type === "error" ? "text-danger-text" : "text-text-secondary");
      i010.\u0275\u0275advance();
      i010.\u0275\u0275textInterpolate1(" ", ctx.pwFeedback.text, " ");
      i010.\u0275\u0275advance(8);
      i010.\u0275\u0275textInterpolate(ctx.deleteAccountCopy);
    }
  }, dependencies: [NgClass5], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=settings-view.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i010.\u0275setClassMetadata(SettingsViewComponent, [{
    type: Component9,
    args: [{ selector: "app-settings-view", standalone: true, imports: [NgClass5], template: `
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
  `, styles: ["/* angular:styles/component:css;7f43ff1825ad05d68e14cc46aa4157d1978629e507df9ccdf9f54268a878a284;C:/Workspace/actions-architect/src/app/components/settings-view/settings-view.component.ts */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=settings-view.component.css.map */\n"] }]
  }], null, { settingsName: [{
    type: Input8,
    args: [{ required: true }]
  }], settingsEmail: [{
    type: Input8,
    args: [{ required: true }]
  }], profileSavedMsg: [{
    type: Input8,
    args: [{ required: true }]
  }], currentPw: [{
    type: Input8,
    args: [{ required: true }]
  }], newPw: [{
    type: Input8,
    args: [{ required: true }]
  }], confirmNewPw: [{
    type: Input8,
    args: [{ required: true }]
  }], pwFeedback: [{
    type: Input8,
    args: [{ required: true }]
  }], accountDeletedSimulated: [{
    type: Input8,
    args: [{ required: true }]
  }], back: [{
    type: Output7
  }], nameChange: [{
    type: Output7
  }], emailChange: [{
    type: Output7
  }], saveProfile: [{
    type: Output7
  }], currentPwChange: [{
    type: Output7
  }], newPwChange: [{
    type: Output7
  }], confirmNewPwChange: [{
    type: Output7
  }], updatePassword: [{
    type: Output7
  }], deleteAccount: [{
    type: Output7
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i010.\u0275setClassDebugInfo(SettingsViewComponent, { className: "SettingsViewComponent", filePath: "src/app/components/settings-view/settings-view.component.ts", lineNumber: 170 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fsettings-view%2Fsettings-view.component.ts%40SettingsViewComponent";
  function SettingsViewComponent_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i010.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i010.\u0275\u0275replaceMetadata(SettingsViewComponent, m.default, [i010], [NgClass5, Component9, Input8, Output7], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && SettingsViewComponent_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && SettingsViewComponent_HmrLoad(d.timestamp)));
})();

// src/app/components/architect-drawer/architect-drawer.component.ts
import { Component as Component10, EventEmitter as EventEmitter8, Input as Input9, Output as Output8, ViewChild } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
import { NgClass as NgClass6 } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_common.js?v=7035c185";
import * as i011 from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
var _c0 = ["drawerTextarea"];
var _c1 = ["messagesViewport"];
function ArchitectDrawerComponent_For_14_Template(rf, ctx) {
  if (rf & 1) {
    i011.\u0275\u0275elementStart(0, "div", 12)(1, "span", 18);
    i011.\u0275\u0275text(2);
    i011.\u0275\u0275elementEnd();
    i011.\u0275\u0275elementStart(3, "p", 19);
    i011.\u0275\u0275text(4);
    i011.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const message_r1 = ctx.$implicit;
    i011.\u0275\u0275property("ngClass", message_r1.role === "architect" ? "bg-bg-surface" : "bg-bg-subtle");
    i011.\u0275\u0275advance(2);
    i011.\u0275\u0275textInterpolate1(" ", message_r1.role === "architect" ? "ARCHITECT" : "YOU", " ");
    i011.\u0275\u0275advance(2);
    i011.\u0275\u0275textInterpolate(message_r1.text);
  }
}
var ArchitectDrawerComponent = class _ArchitectDrawerComponent {
  open;
  subtitle;
  messages;
  input;
  close = new EventEmitter8();
  inputChange = new EventEmitter8();
  send = new EventEmitter8();
  drawerTextarea;
  messagesViewport;
  ngOnChanges(changes) {
    if (changes["messages"] || changes["open"] || changes["subtitle"]) {
      queueMicrotask(() => this.scrollMessagesToBottom());
    }
    if (changes["input"]) {
      queueMicrotask(() => this.syncTextarea());
    }
  }
  ngAfterViewInit() {
    this.syncTextarea();
    this.scrollMessagesToBottom();
  }
  onInput(event) {
    const textarea = event.target;
    this.inputChange.emit(textarea.value);
    this.resizeTextarea(textarea);
  }
  onKeydown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      this.send.emit();
    }
  }
  onSubmit(event) {
    event.preventDefault();
    this.send.emit();
  }
  resizeTextarea(textarea) {
    textarea.style.height = "auto";
    textarea.style.height = Math.min(textarea.scrollHeight, 120) + "px";
  }
  syncTextarea() {
    const textarea = this.drawerTextarea?.nativeElement;
    if (!textarea) {
      return;
    }
    if (textarea.value !== this.input) {
      textarea.value = this.input;
    }
    if (!this.input) {
      textarea.style.height = "auto";
    } else {
      this.resizeTextarea(textarea);
    }
  }
  scrollMessagesToBottom() {
    const viewport = this.messagesViewport?.nativeElement;
    if (viewport) {
      viewport.scrollTop = viewport.scrollHeight;
    }
  }
  static \u0275fac = function ArchitectDrawerComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ArchitectDrawerComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i011.\u0275\u0275defineComponent({ type: _ArchitectDrawerComponent, selectors: [["app-architect-drawer"]], viewQuery: function ArchitectDrawerComponent_Query(rf, ctx) {
    if (rf & 1) {
      i011.\u0275\u0275viewQuery(_c0, 5)(_c1, 5);
    }
    if (rf & 2) {
      let _t;
      i011.\u0275\u0275queryRefresh(_t = i011.\u0275\u0275loadQuery()) && (ctx.drawerTextarea = _t.first);
      i011.\u0275\u0275queryRefresh(_t = i011.\u0275\u0275loadQuery()) && (ctx.messagesViewport = _t.first);
    }
  }, inputs: { open: "open", subtitle: "subtitle", messages: "messages", input: "input" }, outputs: { close: "close", inputChange: "inputChange", send: "send" }, features: [i011.\u0275\u0275NgOnChangesFeature], decls: 21, vars: 11, consts: [["messagesViewport", ""], ["drawerTextarea", ""], [1, "fixed", "inset-0", "z-40"], [1, "drawer-backdrop", "fixed", "inset-0", 2, "background-color", "rgba(26, 24, 20, 0.12)", 3, "click", "ngClass"], ["role", "dialog", "aria-label", "Architect assistant", 1, "drawer-panel", "fixed", "top-0", "right-0", "bottom-0", "w-full", "sm:w-[420px]", "bg-bg-surface", "border-l", "border-border-subtle", "rounded-none", "shadow-aa-md", "flex", "flex-col", 3, "ngClass"], [1, "h-[56px]", "px-s-20", "border-b", "border-border-subtle", "flex", "items-center", "justify-between", "gap-s-12", "shrink-0"], [1, "flex", "items-baseline", "gap-s-12", "min-w-0"], [1, "font-display", "text-drawer-title", "text-text-primary", "shrink-0"], [1, "text-body-sm", "text-text-tertiary", "truncate"], ["type", "button", "aria-label", "Close Architect drawer", 1, "w-s-32", "h-s-32", "bg-transparent", "hover:bg-bg-subtle", "rounded-control", "flex", "items-center", "justify-center", "text-text-secondary", "cursor-pointer", "shrink-0", 3, "click"], ["name", "X", 3, "size"], [1, "flex-1", "overflow-y-auto", "p-s-20", "flex", "flex-col", "gap-s-16", "bg-bg-canvas"], [1, "border", "border-border-subtle", "rounded-card", "p-s-16", "flex", "flex-col", "gap-s-8", 3, "ngClass"], [1, "p-s-16", "bg-bg-surface", "border-t", "border-border-subtle", "shrink-0", 3, "submit"], [1, "flex", "items-end", "gap-s-8", "border-b", "border-border-default", "focus-within:border-text-primary", "pb-s-8"], ["rows", "1", "placeholder", "Ask Architect\u2026", 1, "no-focus-outline", "flex-1", "bg-transparent", "border-0", "p-0", "text-body", "text-text-primary", "placeholder:text-text-tertiary", "resize-none", "max-h-[120px]", "focus:ring-0", "focus:outline-none", 3, "input", "keydown", "value"], ["type", "submit", "aria-label", "Send message", 1, "w-s-32", "h-s-32", "bg-accent-base", "hover:bg-accent-hover", "active:bg-accent-active", "text-text-primary", "rounded-control", "flex", "items-center", "justify-center", "shrink-0", "cursor-pointer"], ["name", "Send", 3, "size"], [1, "font-label", "uppercase", "text-[10px]", "leading-[1.4]", "tracking-[0.06em]", "text-text-tertiary"], [1, "text-body", "text-text-primary", "whitespace-pre-wrap"]], template: function ArchitectDrawerComponent_Template(rf, ctx) {
    if (rf & 1) {
      i011.\u0275\u0275elementStart(0, "div", 2)(1, "div", 3);
      i011.\u0275\u0275listener("click", function ArchitectDrawerComponent_Template_div_click_1_listener() {
        return ctx.close.emit();
      });
      i011.\u0275\u0275elementEnd();
      i011.\u0275\u0275elementStart(2, "aside", 4)(3, "div", 5)(4, "div", 6)(5, "span", 7);
      i011.\u0275\u0275text(6, " Architect ");
      i011.\u0275\u0275elementEnd();
      i011.\u0275\u0275elementStart(7, "span", 8);
      i011.\u0275\u0275text(8);
      i011.\u0275\u0275elementEnd()();
      i011.\u0275\u0275elementStart(9, "button", 9);
      i011.\u0275\u0275listener("click", function ArchitectDrawerComponent_Template_button_click_9_listener() {
        return ctx.close.emit();
      });
      i011.\u0275\u0275element(10, "app-icon", 10);
      i011.\u0275\u0275elementEnd()();
      i011.\u0275\u0275elementStart(11, "div", 11, 0);
      i011.\u0275\u0275repeaterCreate(13, ArchitectDrawerComponent_For_14_Template, 5, 3, "div", 12, i011.\u0275\u0275repeaterTrackByIndex);
      i011.\u0275\u0275elementEnd();
      i011.\u0275\u0275elementStart(15, "form", 13);
      i011.\u0275\u0275listener("submit", function ArchitectDrawerComponent_Template_form_submit_15_listener($event) {
        return ctx.onSubmit($event);
      });
      i011.\u0275\u0275elementStart(16, "div", 14)(17, "textarea", 15, 1);
      i011.\u0275\u0275listener("input", function ArchitectDrawerComponent_Template_textarea_input_17_listener($event) {
        return ctx.onInput($event);
      })("keydown", function ArchitectDrawerComponent_Template_textarea_keydown_17_listener($event) {
        return ctx.onKeydown($event);
      });
      i011.\u0275\u0275elementEnd();
      i011.\u0275\u0275elementStart(19, "button", 16);
      i011.\u0275\u0275element(20, "app-icon", 17);
      i011.\u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      i011.\u0275\u0275classProp("pointer-events-auto", ctx.open)("pointer-events-none", !ctx.open);
      i011.\u0275\u0275attribute("aria-hidden", !ctx.open);
      i011.\u0275\u0275advance();
      i011.\u0275\u0275property("ngClass", ctx.open ? "opacity-100" : "opacity-0");
      i011.\u0275\u0275advance();
      i011.\u0275\u0275property("ngClass", ctx.open ? "translate-x-0" : "translate-x-full");
      i011.\u0275\u0275advance(6);
      i011.\u0275\u0275textInterpolate(ctx.subtitle);
      i011.\u0275\u0275advance(2);
      i011.\u0275\u0275property("size", 16);
      i011.\u0275\u0275advance(3);
      i011.\u0275\u0275repeater(ctx.messages);
      i011.\u0275\u0275advance(4);
      i011.\u0275\u0275property("value", ctx.input);
      i011.\u0275\u0275advance(3);
      i011.\u0275\u0275property("size", 14);
    }
  }, dependencies: [NgClass6, IconComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i011.\u0275setClassMetadata(ArchitectDrawerComponent, [{
    type: Component10,
    args: [{
      selector: "app-architect-drawer",
      standalone: true,
      imports: [NgClass6, IconComponent],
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
              placeholder="Ask Architect\u2026"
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
  `
    }]
  }], null, { open: [{
    type: Input9,
    args: [{ required: true }]
  }], subtitle: [{
    type: Input9,
    args: [{ required: true }]
  }], messages: [{
    type: Input9,
    args: [{ required: true }]
  }], input: [{
    type: Input9,
    args: [{ required: true }]
  }], close: [{
    type: Output8
  }], inputChange: [{
    type: Output8
  }], send: [{
    type: Output8
  }], drawerTextarea: [{
    type: ViewChild,
    args: ["drawerTextarea"]
  }], messagesViewport: [{
    type: ViewChild,
    args: ["messagesViewport"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i011.\u0275setClassDebugInfo(ArchitectDrawerComponent, { className: "ArchitectDrawerComponent", filePath: "src/app/components/architect-drawer/architect-drawer.component.ts", lineNumber: 107 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Farchitect-drawer%2Farchitect-drawer.component.ts%40ArchitectDrawerComponent";
  function ArchitectDrawerComponent_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i011.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i011.\u0275\u0275replaceMetadata(ArchitectDrawerComponent, m.default, [i011], [NgClass6, IconComponent, Component10, Input9, Output8, ViewChild], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && ArchitectDrawerComponent_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && ArchitectDrawerComponent_HmrLoad(d.timestamp)));
})();

// src/app/components/modals/new-plan-modal.component.ts
import { Component as Component11, EventEmitter as EventEmitter9, Input as Input10, Output as Output9 } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
import * as i012 from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
var NewPlanModalComponent = class _NewPlanModalComponent {
  text;
  close = new EventEmitter9();
  textChange = new EventEmitter9();
  submitted = new EventEmitter9();
  onTextInput(event) {
    this.textChange.emit(event.target.value);
  }
  onBackdropClick(event) {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }
  onSubmit(event) {
    event.preventDefault();
    this.submitted.emit();
  }
  static \u0275fac = function NewPlanModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NewPlanModalComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i012.\u0275\u0275defineComponent({ type: _NewPlanModalComponent, selectors: [["app-new-plan-modal"]], inputs: { text: "text" }, outputs: { close: "close", textChange: "textChange", submitted: "submitted" }, decls: 14, vars: 2, consts: [[1, "fixed", "inset-0", "z-50", "flex", "items-center", "justify-center", "p-s-16", 2, "background-color", "rgba(26, 24, 20, 0.24)", 3, "click"], ["role", "dialog", "aria-label", "New Plan", 1, "w-full", "max-w-[560px]", "bg-bg-surface", "border", "border-border-subtle", "rounded-modal", "shadow-aa-md", "p-s-24", "flex", "flex-col", "gap-s-20"], [1, "flex", "items-center", "justify-between"], [1, "font-title", "text-modal-title", "text-text-primary"], ["type", "button", "aria-label", "Close modal", 1, "w-s-24", "h-s-24", "bg-transparent", "hover:bg-bg-subtle", "rounded-control", "flex", "items-center", "justify-center", "text-text-secondary", "cursor-pointer", 3, "click"], ["name", "X", 3, "size"], [1, "flex", "flex-col", "gap-s-20", 3, "submit"], ["rows", "6", "appAutofocus", "", "placeholder", "Describe what you want to accomplish...", 1, "w-full", "bg-bg-surface", "border", "border-border-default", "rounded-control", "p-s-12", "text-body", "text-text-primary", "placeholder:text-text-tertiary", "focus:border-text-primary", "focus:outline-none", "resize-none", 3, "input", "value"], [1, "flex", "items-center", "justify-end", "gap-s-8"], ["type", "button", 1, "h-[36px]", "px-s-16", "bg-transparent", "hover:bg-bg-subtle", "border", "border-border-subtle", "text-text-secondary", "text-body-medium", "font-body", "rounded-control", "cursor-pointer", 3, "click"], ["type", "submit", 1, "h-[36px]", "px-s-16", "bg-accent-base", "hover:bg-accent-hover", "active:bg-accent-active", "text-text-primary", "text-body-medium", "font-body", "rounded-control", "cursor-pointer"]], template: function NewPlanModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      i012.\u0275\u0275elementStart(0, "div", 0);
      i012.\u0275\u0275listener("click", function NewPlanModalComponent_Template_div_click_0_listener($event) {
        return ctx.onBackdropClick($event);
      });
      i012.\u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "h2", 3);
      i012.\u0275\u0275text(4, "What are you planning?");
      i012.\u0275\u0275elementEnd();
      i012.\u0275\u0275elementStart(5, "button", 4);
      i012.\u0275\u0275listener("click", function NewPlanModalComponent_Template_button_click_5_listener() {
        return ctx.close.emit();
      });
      i012.\u0275\u0275element(6, "app-icon", 5);
      i012.\u0275\u0275elementEnd()();
      i012.\u0275\u0275elementStart(7, "form", 6);
      i012.\u0275\u0275listener("submit", function NewPlanModalComponent_Template_form_submit_7_listener($event) {
        return ctx.onSubmit($event);
      });
      i012.\u0275\u0275elementStart(8, "textarea", 7);
      i012.\u0275\u0275listener("input", function NewPlanModalComponent_Template_textarea_input_8_listener($event) {
        return ctx.onTextInput($event);
      });
      i012.\u0275\u0275elementEnd();
      i012.\u0275\u0275elementStart(9, "div", 8)(10, "button", 9);
      i012.\u0275\u0275listener("click", function NewPlanModalComponent_Template_button_click_10_listener() {
        return ctx.close.emit();
      });
      i012.\u0275\u0275text(11, " Cancel ");
      i012.\u0275\u0275elementEnd();
      i012.\u0275\u0275elementStart(12, "button", 10);
      i012.\u0275\u0275text(13, " Start with Architect ");
      i012.\u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      i012.\u0275\u0275advance(6);
      i012.\u0275\u0275property("size", 14);
      i012.\u0275\u0275advance(2);
      i012.\u0275\u0275property("value", ctx.text);
    }
  }, dependencies: [IconComponent, AutofocusDirective], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=new-plan-modal.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i012.\u0275setClassMetadata(NewPlanModalComponent, [{
    type: Component11,
    args: [{ selector: "app-new-plan-modal", standalone: true, imports: [IconComponent, AutofocusDirective], template: `
    <div
      class="fixed inset-0 z-50 flex items-center justify-center p-s-16"
      style="background-color: rgba(26, 24, 20, 0.24)"
      (click)="onBackdropClick($event)"
    >
      <div
        role="dialog"
        aria-label="New Plan"
        class="w-full max-w-[560px] bg-bg-surface border border-border-subtle rounded-modal shadow-aa-md p-s-24 flex flex-col gap-s-20"
      >
        <div class="flex items-center justify-between">
          <h2 class="font-title text-modal-title text-text-primary">What are you planning?</h2>
          <button
            type="button"
            aria-label="Close modal"
            (click)="close.emit()"
            class="w-s-24 h-s-24 bg-transparent hover:bg-bg-subtle rounded-control flex items-center justify-center text-text-secondary cursor-pointer"
          >
            <app-icon name="X" [size]="14" />
          </button>
        </div>

        <form (submit)="onSubmit($event)" class="flex flex-col gap-s-20">
          <textarea
            rows="6"
            appAutofocus
            [value]="text"
            (input)="onTextInput($event)"
            placeholder="Describe what you want to accomplish..."
            class="w-full bg-bg-surface border border-border-default rounded-control p-s-12 text-body text-text-primary placeholder:text-text-tertiary focus:border-text-primary focus:outline-none resize-none"
          ></textarea>
          <div class="flex items-center justify-end gap-s-8">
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
              Start with Architect
            </button>
          </div>
        </form>
      </div>
    </div>
  `, styles: ["/* angular:styles/component:css;7f43ff1825ad05d68e14cc46aa4157d1978629e507df9ccdf9f54268a878a284;C:/Workspace/actions-architect/src/app/components/modals/new-plan-modal.component.ts */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=new-plan-modal.component.css.map */\n"] }]
  }], null, { text: [{
    type: Input10,
    args: [{ required: true }]
  }], close: [{
    type: Output9
  }], textChange: [{
    type: Output9
  }], submitted: [{
    type: Output9
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i012.\u0275setClassDebugInfo(NewPlanModalComponent, { className: "NewPlanModalComponent", filePath: "src/app/components/modals/new-plan-modal.component.ts", lineNumber: 68 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fmodals%2Fnew-plan-modal.component.ts%40NewPlanModalComponent";
  function NewPlanModalComponent_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i012.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i012.\u0275\u0275replaceMetadata(NewPlanModalComponent, m.default, [i012], [IconComponent, AutofocusDirective, Component11, Input10, Output9], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && NewPlanModalComponent_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && NewPlanModalComponent_HmrLoad(d.timestamp)));
})();

// src/app/components/modals/edit-step-modal.component.ts
import { Component as Component12, EventEmitter as EventEmitter10, Input as Input11, Output as Output10 } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
import * as i013 from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
var EditStepModalComponent = class _EditStepModalComponent {
  state;
  close = new EventEmitter10();
  stateChange = new EventEmitter10();
  submitted = new EventEmitter10();
  onDefinitionInput(event) {
    this.updateStep({ definition: event.target.value });
  }
  onTypeChange(event) {
    this.updateStep({ type: event.target.value });
  }
  onEstimateInput(event) {
    this.updateStep({ estimate: event.target.value });
  }
  onBackdropClick(event) {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }
  onSubmit(event) {
    event.preventDefault();
    this.submitted.emit();
  }
  updateStep(patch) {
    this.stateChange.emit(__spreadProps(__spreadValues({}, this.state), {
      step: __spreadValues(__spreadValues({}, this.state.step), patch)
    }));
  }
  static \u0275fac = function EditStepModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EditStepModalComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i013.\u0275\u0275defineComponent({ type: _EditStepModalComponent, selectors: [["app-edit-step-modal"]], inputs: { state: "state" }, outputs: { close: "close", stateChange: "stateChange", submitted: "submitted" }, decls: 37, vars: 5, consts: [[1, "fixed", "inset-0", "z-50", "flex", "items-center", "justify-center", "p-s-16", 2, "background-color", "rgba(26, 24, 20, 0.24)", 3, "click"], ["role", "dialog", "aria-label", "Edit step", 1, "w-full", "max-w-[480px]", "bg-bg-surface", "border", "border-border-subtle", "rounded-modal", "shadow-aa-md", "p-s-24", "flex", "flex-col", "gap-s-20"], [1, "flex", "items-center", "justify-between"], [1, "font-title", "text-modal-title", "text-text-primary"], ["type", "button", "aria-label", "Close modal", 1, "w-s-24", "h-s-24", "bg-transparent", "hover:bg-bg-subtle", "rounded-control", "flex", "items-center", "justify-center", "text-text-secondary", "cursor-pointer", 3, "click"], ["name", "X", 3, "size"], [1, "flex", "flex-col", "gap-s-16", 3, "submit"], [1, "flex", "flex-col", "gap-s-8"], ["for", "edit-step-def", 1, "font-label", "text-label", "uppercase", "text-text-secondary"], ["id", "edit-step-def", "rows", "3", 1, "w-full", "bg-bg-surface", "border", "border-border-default", "rounded-control", "p-s-12", "text-body", "text-text-primary", "focus:border-text-primary", "focus:outline-none", "resize-none", 3, "input", "value"], [1, "grid", "grid-cols-1", "sm:grid-cols-2", "gap-s-16"], ["for", "edit-step-type", 1, "font-label", "text-label", "uppercase", "text-text-secondary"], [1, "relative"], ["id", "edit-step-type", 1, "aa-select", "w-full", "h-s-40", "bg-bg-surface", "border", "border-border-default", "rounded-control", "pl-[14px]", "pr-s-32", "text-body", "text-text-primary", "focus:border-text-primary", "focus:outline-none", "cursor-pointer", 3, "change", "value"], ["value", "task"], ["value", "delay"], ["value", "milestone"], ["value", "decision"], [1, "pointer-events-none", "absolute", "right-s-12", "top-1/2", "-translate-y-1/2", "text-text-secondary"], ["name", "ChevronDown", 3, "size"], ["for", "edit-step-est", 1, "font-label", "text-label", "uppercase", "text-text-secondary"], ["id", "edit-step-est", "type", "text", 1, "h-s-40", "bg-bg-surface", "border", "border-border-default", "rounded-control", "px-[14px]", "text-body", "text-text-primary", "focus:border-text-primary", "focus:outline-none", 3, "input", "value"], [1, "flex", "items-center", "justify-end", "gap-s-8", "pt-s-4"], ["type", "button", 1, "h-[36px]", "px-s-16", "bg-transparent", "hover:bg-bg-subtle", "border", "border-border-subtle", "text-text-secondary", "text-body-medium", "font-body", "rounded-control", "cursor-pointer", 3, "click"], ["type", "submit", 1, "h-[36px]", "px-s-16", "bg-accent-base", "hover:bg-accent-hover", "active:bg-accent-active", "text-text-primary", "text-body-medium", "font-body", "rounded-control", "cursor-pointer"]], template: function EditStepModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      i013.\u0275\u0275elementStart(0, "div", 0);
      i013.\u0275\u0275listener("click", function EditStepModalComponent_Template_div_click_0_listener($event) {
        return ctx.onBackdropClick($event);
      });
      i013.\u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "h2", 3);
      i013.\u0275\u0275text(4, "Edit step");
      i013.\u0275\u0275elementEnd();
      i013.\u0275\u0275elementStart(5, "button", 4);
      i013.\u0275\u0275listener("click", function EditStepModalComponent_Template_button_click_5_listener() {
        return ctx.close.emit();
      });
      i013.\u0275\u0275element(6, "app-icon", 5);
      i013.\u0275\u0275elementEnd()();
      i013.\u0275\u0275elementStart(7, "form", 6);
      i013.\u0275\u0275listener("submit", function EditStepModalComponent_Template_form_submit_7_listener($event) {
        return ctx.onSubmit($event);
      });
      i013.\u0275\u0275elementStart(8, "div", 7)(9, "label", 8);
      i013.\u0275\u0275text(10, " DEFINITION ");
      i013.\u0275\u0275elementEnd();
      i013.\u0275\u0275elementStart(11, "textarea", 9);
      i013.\u0275\u0275listener("input", function EditStepModalComponent_Template_textarea_input_11_listener($event) {
        return ctx.onDefinitionInput($event);
      });
      i013.\u0275\u0275elementEnd()();
      i013.\u0275\u0275elementStart(12, "div", 10)(13, "div", 7)(14, "label", 11);
      i013.\u0275\u0275text(15, " STEP TYPE ");
      i013.\u0275\u0275elementEnd();
      i013.\u0275\u0275elementStart(16, "div", 12)(17, "select", 13);
      i013.\u0275\u0275listener("change", function EditStepModalComponent_Template_select_change_17_listener($event) {
        return ctx.onTypeChange($event);
      });
      i013.\u0275\u0275elementStart(18, "option", 14);
      i013.\u0275\u0275text(19, "task");
      i013.\u0275\u0275elementEnd();
      i013.\u0275\u0275elementStart(20, "option", 15);
      i013.\u0275\u0275text(21, "delay");
      i013.\u0275\u0275elementEnd();
      i013.\u0275\u0275elementStart(22, "option", 16);
      i013.\u0275\u0275text(23, "milestone");
      i013.\u0275\u0275elementEnd();
      i013.\u0275\u0275elementStart(24, "option", 17);
      i013.\u0275\u0275text(25, "decision");
      i013.\u0275\u0275elementEnd()();
      i013.\u0275\u0275elementStart(26, "span", 18);
      i013.\u0275\u0275element(27, "app-icon", 19);
      i013.\u0275\u0275elementEnd()()();
      i013.\u0275\u0275elementStart(28, "div", 7)(29, "label", 20);
      i013.\u0275\u0275text(30, " TIME ESTIMATE ");
      i013.\u0275\u0275elementEnd();
      i013.\u0275\u0275elementStart(31, "input", 21);
      i013.\u0275\u0275listener("input", function EditStepModalComponent_Template_input_input_31_listener($event) {
        return ctx.onEstimateInput($event);
      });
      i013.\u0275\u0275elementEnd()()();
      i013.\u0275\u0275elementStart(32, "div", 22)(33, "button", 23);
      i013.\u0275\u0275listener("click", function EditStepModalComponent_Template_button_click_33_listener() {
        return ctx.close.emit();
      });
      i013.\u0275\u0275text(34, " Cancel ");
      i013.\u0275\u0275elementEnd();
      i013.\u0275\u0275elementStart(35, "button", 24);
      i013.\u0275\u0275text(36, " Save ");
      i013.\u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      i013.\u0275\u0275advance(6);
      i013.\u0275\u0275property("size", 14);
      i013.\u0275\u0275advance(5);
      i013.\u0275\u0275property("value", ctx.state.step.definition);
      i013.\u0275\u0275advance(6);
      i013.\u0275\u0275property("value", ctx.state.step.type);
      i013.\u0275\u0275advance(10);
      i013.\u0275\u0275property("size", 14);
      i013.\u0275\u0275advance(4);
      i013.\u0275\u0275property("value", ctx.state.step.estimate);
    }
  }, dependencies: [IconComponent], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=edit-step-modal.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i013.\u0275setClassMetadata(EditStepModalComponent, [{
    type: Component12,
    args: [{ selector: "app-edit-step-modal", standalone: true, imports: [IconComponent], template: `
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
  `, styles: ["/* angular:styles/component:css;7f43ff1825ad05d68e14cc46aa4157d1978629e507df9ccdf9f54268a878a284;C:/Workspace/actions-architect/src/app/components/modals/edit-step-modal.component.ts */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=edit-step-modal.component.css.map */\n"] }]
  }], null, { state: [{
    type: Input11,
    args: [{ required: true }]
  }], close: [{
    type: Output10
  }], stateChange: [{
    type: Output10
  }], submitted: [{
    type: Output10
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i013.\u0275setClassDebugInfo(EditStepModalComponent, { className: "EditStepModalComponent", filePath: "src/app/components/modals/edit-step-modal.component.ts", lineNumber: 125 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fmodals%2Fedit-step-modal.component.ts%40EditStepModalComponent";
  function EditStepModalComponent_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i013.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i013.\u0275\u0275replaceMetadata(EditStepModalComponent, m.default, [i013], [IconComponent, Component12, Input11, Output10], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && EditStepModalComponent_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && EditStepModalComponent_HmrLoad(d.timestamp)));
})();

// src/app/components/modals/delete-confirmation-modal.component.ts
import { Component as Component13, EventEmitter as EventEmitter11, Input as Input12, Output as Output11 } from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
import * as i014 from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
var DeleteConfirmationModalComponent = class _DeleteConfirmationModalComponent {
  title;
  cancel = new EventEmitter11();
  confirm = new EventEmitter11();
  onBackdropClick(event) {
    if (event.target === event.currentTarget) {
      this.cancel.emit();
    }
  }
  static \u0275fac = function DeleteConfirmationModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DeleteConfirmationModalComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i014.\u0275\u0275defineComponent({ type: _DeleteConfirmationModalComponent, selectors: [["app-delete-confirmation-modal"]], inputs: { title: "title" }, outputs: { cancel: "cancel", confirm: "confirm" }, decls: 11, vars: 2, consts: [[1, "fixed", "inset-0", "z-50", "flex", "items-center", "justify-center", "p-s-16", 2, "background-color", "rgba(26, 24, 20, 0.24)", 3, "click"], ["role", "dialog", 1, "w-full", "max-w-[400px]", "bg-bg-surface", "border", "border-border-subtle", "rounded-modal", "shadow-aa-md", "p-s-24", "flex", "flex-col", "gap-s-16"], [1, "font-title", "text-modal-title", "text-text-primary"], [1, "text-body", "text-text-secondary"], [1, "flex", "items-center", "justify-end", "gap-s-8", "pt-s-4"], ["type", "button", 1, "h-[36px]", "px-s-16", "bg-transparent", "hover:bg-bg-subtle", "border", "border-border-subtle", "text-text-secondary", "text-body-medium", "font-body", "rounded-control", "cursor-pointer", 3, "click"], ["type", "button", 1, "h-[36px]", "px-s-16", "bg-bg-surface", "hover:bg-bg-subtle", "border", "border-danger-border", "text-danger-text", "text-body-medium", "font-body", "rounded-control", "cursor-pointer", 3, "click"]], template: function DeleteConfirmationModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      i014.\u0275\u0275domElementStart(0, "div", 0);
      i014.\u0275\u0275domListener("click", function DeleteConfirmationModalComponent_Template_div_click_0_listener($event) {
        return ctx.onBackdropClick($event);
      });
      i014.\u0275\u0275domElementStart(1, "div", 1)(2, "h2", 2);
      i014.\u0275\u0275text(3);
      i014.\u0275\u0275domElementEnd();
      i014.\u0275\u0275domElementStart(4, "p", 3);
      i014.\u0275\u0275text(5, "This can't be undone.");
      i014.\u0275\u0275domElementEnd();
      i014.\u0275\u0275domElementStart(6, "div", 4)(7, "button", 5);
      i014.\u0275\u0275domListener("click", function DeleteConfirmationModalComponent_Template_button_click_7_listener() {
        return ctx.cancel.emit();
      });
      i014.\u0275\u0275text(8, " Cancel ");
      i014.\u0275\u0275domElementEnd();
      i014.\u0275\u0275domElementStart(9, "button", 6);
      i014.\u0275\u0275domListener("click", function DeleteConfirmationModalComponent_Template_button_click_9_listener() {
        return ctx.confirm.emit();
      });
      i014.\u0275\u0275text(10, " Delete ");
      i014.\u0275\u0275domElementEnd()()()();
    }
    if (rf & 2) {
      i014.\u0275\u0275advance();
      i014.\u0275\u0275attribute("aria-label", ctx.title);
      i014.\u0275\u0275advance(2);
      i014.\u0275\u0275textInterpolate(ctx.title);
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=delete-confirmation-modal.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i014.\u0275setClassMetadata(DeleteConfirmationModalComponent, [{
    type: Component13,
    args: [{ selector: "app-delete-confirmation-modal", standalone: true, template: `
    <div
      class="fixed inset-0 z-50 flex items-center justify-center p-s-16"
      style="background-color: rgba(26, 24, 20, 0.24)"
      (click)="onBackdropClick($event)"
    >
      <div
        role="dialog"
        [attr.aria-label]="title"
        class="w-full max-w-[400px] bg-bg-surface border border-border-subtle rounded-modal shadow-aa-md p-s-24 flex flex-col gap-s-16"
      >
        <h2 class="font-title text-modal-title text-text-primary">{{ title }}</h2>
        <p class="text-body text-text-secondary">This can't be undone.</p>
        <div class="flex items-center justify-end gap-s-8 pt-s-4">
          <button
            type="button"
            (click)="cancel.emit()"
            class="h-[36px] px-s-16 bg-transparent hover:bg-bg-subtle border border-border-subtle text-text-secondary text-body-medium font-body rounded-control cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            (click)="confirm.emit()"
            class="h-[36px] px-s-16 bg-bg-surface hover:bg-bg-subtle border border-danger-border text-danger-text text-body-medium font-body rounded-control cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  `, styles: ["/* angular:styles/component:css;7f43ff1825ad05d68e14cc46aa4157d1978629e507df9ccdf9f54268a878a284;C:/Workspace/actions-architect/src/app/components/modals/delete-confirmation-modal.component.ts */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=delete-confirmation-modal.component.css.map */\n"] }]
  }], null, { title: [{
    type: Input12,
    args: [{ required: true }]
  }], cancel: [{
    type: Output11
  }], confirm: [{
    type: Output11
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i014.\u0275setClassDebugInfo(DeleteConfirmationModalComponent, { className: "DeleteConfirmationModalComponent", filePath: "src/app/components/modals/delete-confirmation-modal.component.ts", lineNumber: 46 });
})();
(() => {
  const id = "src%2Fapp%2Fcomponents%2Fmodals%2Fdelete-confirmation-modal.component.ts%40DeleteConfirmationModalComponent";
  function DeleteConfirmationModalComponent_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i014.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i014.\u0275\u0275replaceMetadata(DeleteConfirmationModalComponent, m.default, [i014], [Component13, Input12, Output11], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && DeleteConfirmationModalComponent_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && DeleteConfirmationModalComponent_HmrLoad(d.timestamp)));
})();

// src/app/app.component.ts
import * as i015 from "/@fs/C:/Workspace/actions-architect/.angular/cache/21.2.34/actions-architect/vite/deps/@angular_core.js?v=7035c185";
function AppComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i015.\u0275\u0275getCurrentView();
    i015.\u0275\u0275elementStart(0, "app-auth-view", 2);
    i015.\u0275\u0275listener("tabChange", function AppComponent_Conditional_0_Template_app_auth_view_tabChange_0_listener($event) {
      i015.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i015.\u0275\u0275nextContext();
      return i015.\u0275\u0275resetView(ctx_r1.onAuthTabChange($event));
    })("emailChange", function AppComponent_Conditional_0_Template_app_auth_view_emailChange_0_listener($event) {
      i015.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i015.\u0275\u0275nextContext();
      return i015.\u0275\u0275resetView(ctx_r1.onAuthEmailChange($event));
    })("passwordChange", function AppComponent_Conditional_0_Template_app_auth_view_passwordChange_0_listener($event) {
      i015.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i015.\u0275\u0275nextContext();
      return i015.\u0275\u0275resetView(ctx_r1.onAuthPasswordChange($event));
    })("confirmPasswordChange", function AppComponent_Conditional_0_Template_app_auth_view_confirmPasswordChange_0_listener($event) {
      i015.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i015.\u0275\u0275nextContext();
      return i015.\u0275\u0275resetView(ctx_r1.onAuthConfirmPasswordChange($event));
    })("submitted", function AppComponent_Conditional_0_Template_app_auth_view_submitted_0_listener() {
      i015.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i015.\u0275\u0275nextContext();
      return i015.\u0275\u0275resetView(ctx_r1.onAuthSubmit());
    });
    i015.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i015.\u0275\u0275nextContext();
    i015.\u0275\u0275property("tab", ctx_r1.authTab)("email", ctx_r1.authEmail)("password", ctx_r1.authPassword)("confirmPassword", ctx_r1.authConfirmPassword)("error", ctx_r1.authError);
  }
}
function AppComponent_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = i015.\u0275\u0275getCurrentView();
    i015.\u0275\u0275elementStart(0, "app-analytics-section", 10);
    i015.\u0275\u0275listener("sectionClick", function AppComponent_Conditional_1_Conditional_3_Template_app_analytics_section_sectionClick_0_listener() {
      i015.\u0275\u0275restoreView(_r4);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onAnalyticsClick());
    });
    i015.\u0275\u0275elementEnd();
    i015.\u0275\u0275elementStart(1, "section", 11)(2, "div", 12)(3, "app-plans-list", 13);
    i015.\u0275\u0275listener("newPlan", function AppComponent_Conditional_1_Conditional_3_Template_app_plans_list_newPlan_3_listener() {
      i015.\u0275\u0275restoreView(_r4);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onOpenNewPlanModal());
    })("selectPlan", function AppComponent_Conditional_1_Conditional_3_Template_app_plans_list_selectPlan_3_listener($event) {
      i015.\u0275\u0275restoreView(_r4);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onSelectPlan($event));
    });
    i015.\u0275\u0275elementEnd();
    i015.\u0275\u0275elementStart(4, "div", 14)(5, "app-plan-detail", 15);
    i015.\u0275\u0275listener("titleEditStart", function AppComponent_Conditional_1_Conditional_3_Template_app_plan_detail_titleEditStart_5_listener() {
      i015.\u0275\u0275restoreView(_r4);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onEditPlanTitleStart());
    })("titleDraftChange", function AppComponent_Conditional_1_Conditional_3_Template_app_plan_detail_titleDraftChange_5_listener($event) {
      i015.\u0275\u0275restoreView(_r4);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onPlanTitleDraftChange($event));
    })("titleSave", function AppComponent_Conditional_1_Conditional_3_Template_app_plan_detail_titleSave_5_listener() {
      i015.\u0275\u0275restoreView(_r4);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onSavePlanTitle());
    })("titleCancel", function AppComponent_Conditional_1_Conditional_3_Template_app_plan_detail_titleCancel_5_listener() {
      i015.\u0275\u0275restoreView(_r4);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onCancelPlanTitle());
    })("deletePlan", function AppComponent_Conditional_1_Conditional_3_Template_app_plan_detail_deletePlan_5_listener() {
      i015.\u0275\u0275restoreView(_r4);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onOpenDeletePlanModal());
    })("stepToggle", function AppComponent_Conditional_1_Conditional_3_Template_app_plan_detail_stepToggle_5_listener($event) {
      i015.\u0275\u0275restoreView(_r4);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onToggleStep($event));
    })("stepInlineEditStart", function AppComponent_Conditional_1_Conditional_3_Template_app_plan_detail_stepInlineEditStart_5_listener($event) {
      i015.\u0275\u0275restoreView(_r4);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onStepInlineEditStart($event));
    })("stepInlineDraftChange", function AppComponent_Conditional_1_Conditional_3_Template_app_plan_detail_stepInlineDraftChange_5_listener($event) {
      i015.\u0275\u0275restoreView(_r4);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onStepInlineDraftChange($event));
    })("stepInlineSave", function AppComponent_Conditional_1_Conditional_3_Template_app_plan_detail_stepInlineSave_5_listener() {
      i015.\u0275\u0275restoreView(_r4);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onSaveInlineStep());
    })("stepInlineCancel", function AppComponent_Conditional_1_Conditional_3_Template_app_plan_detail_stepInlineCancel_5_listener() {
      i015.\u0275\u0275restoreView(_r4);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onCancelInlineStep());
    })("editStep", function AppComponent_Conditional_1_Conditional_3_Template_app_plan_detail_editStep_5_listener($event) {
      i015.\u0275\u0275restoreView(_r4);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onOpenEditStepModal($event));
    })("deleteStep", function AppComponent_Conditional_1_Conditional_3_Template_app_plan_detail_deleteStep_5_listener($event) {
      i015.\u0275\u0275restoreView(_r4);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onOpenDeleteStepModal($event));
    });
    i015.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = i015.\u0275\u0275nextContext(2);
    i015.\u0275\u0275property("summary", ctx_r1.analytics);
    i015.\u0275\u0275advance(3);
    i015.\u0275\u0275property("plans", ctx_r1.plans)("focusedPlanId", ctx_r1.focusedPlanId);
    i015.\u0275\u0275advance(2);
    i015.\u0275\u0275property("plan", ctx_r1.focusedPlan)("isEditingPlanTitle", ctx_r1.isEditingPlanTitle)("planTitleDraft", ctx_r1.planTitleDraft)("editingStepId", ctx_r1.editingStepId)("stepDefinitionDraft", ctx_r1.stepDefinitionDraft);
  }
}
function AppComponent_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = i015.\u0275\u0275getCurrentView();
    i015.\u0275\u0275elementStart(0, "app-settings-view", 16);
    i015.\u0275\u0275listener("back", function AppComponent_Conditional_1_Conditional_4_Template_app_settings_view_back_0_listener() {
      i015.\u0275\u0275restoreView(_r5);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onBackToPlans());
    })("nameChange", function AppComponent_Conditional_1_Conditional_4_Template_app_settings_view_nameChange_0_listener($event) {
      i015.\u0275\u0275restoreView(_r5);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onProfileNameChange($event));
    })("emailChange", function AppComponent_Conditional_1_Conditional_4_Template_app_settings_view_emailChange_0_listener($event) {
      i015.\u0275\u0275restoreView(_r5);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onProfileEmailChange($event));
    })("saveProfile", function AppComponent_Conditional_1_Conditional_4_Template_app_settings_view_saveProfile_0_listener() {
      i015.\u0275\u0275restoreView(_r5);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onSaveProfile());
    })("currentPwChange", function AppComponent_Conditional_1_Conditional_4_Template_app_settings_view_currentPwChange_0_listener($event) {
      i015.\u0275\u0275restoreView(_r5);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onCurrentPwChange($event));
    })("newPwChange", function AppComponent_Conditional_1_Conditional_4_Template_app_settings_view_newPwChange_0_listener($event) {
      i015.\u0275\u0275restoreView(_r5);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onNewPwChange($event));
    })("confirmNewPwChange", function AppComponent_Conditional_1_Conditional_4_Template_app_settings_view_confirmNewPwChange_0_listener($event) {
      i015.\u0275\u0275restoreView(_r5);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onConfirmNewPwChange($event));
    })("updatePassword", function AppComponent_Conditional_1_Conditional_4_Template_app_settings_view_updatePassword_0_listener() {
      i015.\u0275\u0275restoreView(_r5);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onUpdatePassword());
    })("deleteAccount", function AppComponent_Conditional_1_Conditional_4_Template_app_settings_view_deleteAccount_0_listener() {
      i015.\u0275\u0275restoreView(_r5);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onOpenDeleteAccountModal());
    });
    i015.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i015.\u0275\u0275nextContext(2);
    i015.\u0275\u0275property("settingsName", ctx_r1.settingsName)("settingsEmail", ctx_r1.settingsEmail)("profileSavedMsg", ctx_r1.profileSavedMsg)("currentPw", ctx_r1.currentPw)("newPw", ctx_r1.newPw)("confirmNewPw", ctx_r1.confirmNewPw)("pwFeedback", ctx_r1.pwFeedback)("accountDeletedSimulated", ctx_r1.accountDeletedSimulated);
  }
}
function AppComponent_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = i015.\u0275\u0275getCurrentView();
    i015.\u0275\u0275elementStart(0, "app-new-plan-modal", 17);
    i015.\u0275\u0275listener("close", function AppComponent_Conditional_1_Conditional_7_Template_app_new_plan_modal_close_0_listener() {
      i015.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onCloseNewPlanModal());
    })("textChange", function AppComponent_Conditional_1_Conditional_7_Template_app_new_plan_modal_textChange_0_listener($event) {
      i015.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onNewPlanTextChange($event));
    })("submitted", function AppComponent_Conditional_1_Conditional_7_Template_app_new_plan_modal_submitted_0_listener() {
      i015.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onCreatePlan());
    });
    i015.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i015.\u0275\u0275nextContext(2);
    i015.\u0275\u0275property("text", ctx_r1.newPlanText);
  }
}
function AppComponent_Conditional_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = i015.\u0275\u0275getCurrentView();
    i015.\u0275\u0275elementStart(0, "app-edit-step-modal", 18);
    i015.\u0275\u0275listener("close", function AppComponent_Conditional_1_Conditional_8_Template_app_edit_step_modal_close_0_listener() {
      i015.\u0275\u0275restoreView(_r7);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onCloseEditStepModal());
    })("stateChange", function AppComponent_Conditional_1_Conditional_8_Template_app_edit_step_modal_stateChange_0_listener($event) {
      i015.\u0275\u0275restoreView(_r7);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onEditStepStateChange($event));
    })("submitted", function AppComponent_Conditional_1_Conditional_8_Template_app_edit_step_modal_submitted_0_listener() {
      i015.\u0275\u0275restoreView(_r7);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onSaveEditStepModal());
    });
    i015.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    i015.\u0275\u0275property("state", ctx);
  }
}
function AppComponent_Conditional_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = i015.\u0275\u0275getCurrentView();
    i015.\u0275\u0275elementStart(0, "app-delete-confirmation-modal", 19);
    i015.\u0275\u0275listener("cancel", function AppComponent_Conditional_1_Conditional_9_Template_app_delete_confirmation_modal_cancel_0_listener() {
      i015.\u0275\u0275restoreView(_r8);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onCloseDeleteModal());
    })("confirm", function AppComponent_Conditional_1_Conditional_9_Template_app_delete_confirmation_modal_confirm_0_listener() {
      i015.\u0275\u0275restoreView(_r8);
      const ctx_r1 = i015.\u0275\u0275nextContext(2);
      return i015.\u0275\u0275resetView(ctx_r1.onConfirmDelete());
    });
    i015.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    i015.\u0275\u0275property("title", ctx.title);
  }
}
function AppComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i015.\u0275\u0275getCurrentView();
    i015.\u0275\u0275elementStart(0, "div", 1)(1, "app-header", 3);
    i015.\u0275\u0275listener("wordmarkClick", function AppComponent_Conditional_1_Template_app_header_wordmarkClick_1_listener() {
      i015.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i015.\u0275\u0275nextContext();
      return i015.\u0275\u0275resetView(ctx_r1.onWordmarkClick());
    })("architectClick", function AppComponent_Conditional_1_Template_app_header_architectClick_1_listener() {
      i015.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i015.\u0275\u0275nextContext();
      return i015.\u0275\u0275resetView(ctx_r1.onOpenArchitect());
    })("settingsClick", function AppComponent_Conditional_1_Template_app_header_settingsClick_1_listener() {
      i015.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i015.\u0275\u0275nextContext();
      return i015.\u0275\u0275resetView(ctx_r1.onToggleSettings());
    })("signOutClick", function AppComponent_Conditional_1_Template_app_header_signOutClick_1_listener() {
      i015.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i015.\u0275\u0275nextContext();
      return i015.\u0275\u0275resetView(ctx_r1.onSignOut());
    });
    i015.\u0275\u0275elementEnd();
    i015.\u0275\u0275elementStart(2, "main", 4);
    i015.\u0275\u0275conditionalCreate(3, AppComponent_Conditional_1_Conditional_3_Template, 6, 8)(4, AppComponent_Conditional_1_Conditional_4_Template, 1, 8, "app-settings-view", 5);
    i015.\u0275\u0275elementEnd();
    i015.\u0275\u0275element(5, "app-footer");
    i015.\u0275\u0275elementStart(6, "app-architect-drawer", 6);
    i015.\u0275\u0275listener("close", function AppComponent_Conditional_1_Template_app_architect_drawer_close_6_listener() {
      i015.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i015.\u0275\u0275nextContext();
      return i015.\u0275\u0275resetView(ctx_r1.onCloseDrawer());
    })("inputChange", function AppComponent_Conditional_1_Template_app_architect_drawer_inputChange_6_listener($event) {
      i015.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i015.\u0275\u0275nextContext();
      return i015.\u0275\u0275resetView(ctx_r1.onDrawerInputChange($event));
    })("send", function AppComponent_Conditional_1_Template_app_architect_drawer_send_6_listener() {
      i015.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i015.\u0275\u0275nextContext();
      return i015.\u0275\u0275resetView(ctx_r1.onDrawerSend());
    });
    i015.\u0275\u0275elementEnd();
    i015.\u0275\u0275conditionalCreate(7, AppComponent_Conditional_1_Conditional_7_Template, 1, 1, "app-new-plan-modal", 7);
    i015.\u0275\u0275conditionalCreate(8, AppComponent_Conditional_1_Conditional_8_Template, 1, 1, "app-edit-step-modal", 8);
    i015.\u0275\u0275conditionalCreate(9, AppComponent_Conditional_1_Conditional_9_Template, 1, 1, "app-delete-confirmation-modal", 9);
    i015.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_8_0;
    let tmp_9_0;
    const ctx_r1 = i015.\u0275\u0275nextContext();
    i015.\u0275\u0275advance();
    i015.\u0275\u0275property("activeView", ctx_r1.activeView);
    i015.\u0275\u0275advance(2);
    i015.\u0275\u0275conditional(ctx_r1.activeView === "plans" ? 3 : 4);
    i015.\u0275\u0275advance(3);
    i015.\u0275\u0275property("open", ctx_r1.drawerOpen)("subtitle", ctx_r1.drawerSubtitle)("messages", ctx_r1.drawerMessages)("input", ctx_r1.drawerInput);
    i015.\u0275\u0275advance();
    i015.\u0275\u0275conditional(ctx_r1.newPlanModalOpen ? 7 : -1);
    i015.\u0275\u0275advance();
    i015.\u0275\u0275conditional((tmp_8_0 = ctx_r1.editStepModal) ? 8 : -1, tmp_8_0);
    i015.\u0275\u0275advance();
    i015.\u0275\u0275conditional((tmp_9_0 = ctx_r1.deleteModal) ? 9 : -1, tmp_9_0);
  }
}
function clonePlans(plans) {
  return plans.map((plan) => __spreadProps(__spreadValues({}, plan), {
    steps: plan.steps.map((step) => __spreadValues({}, step))
  }));
}
function cloneConversations(conversations) {
  const copy = {};
  for (const [planId, messages] of Object.entries(conversations)) {
    copy[planId] = messages.map((message) => __spreadValues({}, message));
  }
  return copy;
}
var AppComponent = class _AppComponent {
  // Core auth and navigation state
  isAuthenticated = true;
  activeView = "plans";
  // Auth view state
  authTab = "signin";
  authEmail = INITIAL_USER.email;
  authPassword = "actionsarch1";
  authConfirmPassword = "actionsarch1";
  authError = "";
  // User and plans state
  user = __spreadValues({}, INITIAL_USER);
  plans = clonePlans(INITIAL_PLANS);
  focusedPlanId = "plan-1";
  // Inline editing state
  isEditingPlanTitle = false;
  planTitleDraft = "";
  editingStepId = null;
  stepDefinitionDraft = "";
  // Settings state
  settingsName = INITIAL_USER.name;
  settingsEmail = INITIAL_USER.email;
  profileSavedMsg = "";
  currentPw = "";
  newPw = "";
  confirmNewPw = "";
  pwFeedback = { type: "", text: "" };
  accountDeletedSimulated = false;
  // Architect drawer state
  drawerOpen = false;
  drawerInput = "";
  analyticsMessages = [];
  analyticsTurnIdx = 0;
  planConversations = cloneConversations(INITIAL_PLAN_CONVERSATIONS);
  refinementState = {};
  planTurnIdx = {};
  // Modal state
  newPlanModalOpen = false;
  newPlanText = "";
  editStepModal = null;
  deleteModal = null;
  // Derived analytics
  analytics = this.computeAnalytics(this.plans);
  get focusedPlan() {
    return this.plans.find((plan) => plan.id === this.focusedPlanId) ?? null;
  }
  get drawerSubtitle() {
    const plan = this.focusedPlan;
    if (!plan) {
      return "Analytics";
    }
    return plan.status === "DRAFT" ? "Refining your plan" : plan.description;
  }
  get drawerMessages() {
    const plan = this.focusedPlan;
    if (!plan) {
      return this.analyticsMessages;
    }
    return this.planConversations[plan.id] ?? [];
  }
  onWindowKeyDown(event) {
    if (event.key !== "Escape") {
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
  onAuthTabChange(tab) {
    this.authTab = tab;
    this.authError = "";
  }
  onAuthEmailChange(email) {
    this.authEmail = email;
  }
  onAuthPasswordChange(password) {
    this.authPassword = password;
    this.authError = "";
  }
  onAuthConfirmPasswordChange(confirmPassword) {
    this.authConfirmPassword = confirmPassword;
    this.authError = "";
  }
  onAuthSubmit() {
    if (this.authTab === "signup" && this.authPassword !== this.authConfirmPassword) {
      this.authError = "Passwords do not match.";
      return;
    }
    this.authError = "";
    this.isAuthenticated = true;
    this.activeView = "plans";
  }
  // Header handlers
  onWordmarkClick() {
    this.activeView = "plans";
  }
  onOpenArchitect() {
    this.openDrawer();
  }
  onToggleSettings() {
    this.activeView = this.activeView === "settings" ? "plans" : "settings";
  }
  onSignOut() {
    this.drawerOpen = false;
    this.isAuthenticated = false;
  }
  // Analytics and plan selection handlers
  onAnalyticsClick() {
    this.focusedPlanId = null;
    this.isEditingPlanTitle = false;
    this.editingStepId = null;
    this.analyticsMessages = [this.getAnalyticsOpeningMessage()];
    this.analyticsTurnIdx = 0;
  }
  onSelectPlan(planId) {
    this.focusedPlanId = planId;
    this.isEditingPlanTitle = false;
    this.editingStepId = null;
  }
  // Plan editing handlers
  onEditPlanTitleStart() {
    const plan = this.focusedPlan;
    if (!plan) {
      return;
    }
    this.planTitleDraft = plan.description;
    this.isEditingPlanTitle = true;
  }
  onPlanTitleDraftChange(draft) {
    this.planTitleDraft = draft;
  }
  onSavePlanTitle() {
    if (!this.isEditingPlanTitle) {
      return;
    }
    const plan = this.focusedPlan;
    const trimmed = this.planTitleDraft.trim();
    if (plan && trimmed) {
      this.commitPlans(this.plans.map((candidate) => candidate.id === plan.id ? __spreadProps(__spreadValues({}, candidate), { description: trimmed }) : candidate));
    }
    this.isEditingPlanTitle = false;
  }
  onCancelPlanTitle() {
    this.isEditingPlanTitle = false;
  }
  onToggleStep(stepId) {
    const plan = this.focusedPlan;
    if (!plan) {
      return;
    }
    this.commitPlans(this.plans.map((candidate) => {
      if (candidate.id !== plan.id) {
        return candidate;
      }
      const nextSteps = candidate.steps.map((step) => step.id === stepId ? __spreadProps(__spreadValues({}, step), { done: !step.done }) : step);
      const nextPlan = __spreadProps(__spreadValues({}, candidate), { steps: nextSteps });
      return __spreadProps(__spreadValues({}, nextPlan), { status: computePlanStatus(nextPlan) });
    }));
  }
  onStepInlineEditStart(stepId) {
    const step = this.focusedPlan?.steps.find((candidate) => candidate.id === stepId);
    if (!step) {
      return;
    }
    this.editingStepId = stepId;
    this.stepDefinitionDraft = step.definition;
  }
  onStepInlineDraftChange(draft) {
    this.stepDefinitionDraft = draft;
  }
  onSaveInlineStep() {
    const stepId = this.editingStepId;
    if (!stepId) {
      return;
    }
    const plan = this.focusedPlan;
    const trimmed = this.stepDefinitionDraft.trim();
    if (plan && trimmed) {
      this.commitPlans(this.plans.map((candidate) => {
        if (candidate.id !== plan.id) {
          return candidate;
        }
        return __spreadProps(__spreadValues({}, candidate), {
          steps: candidate.steps.map((step) => step.id === stepId ? __spreadProps(__spreadValues({}, step), { definition: trimmed }) : step)
        });
      }));
    }
    this.editingStepId = null;
  }
  onCancelInlineStep() {
    this.editingStepId = null;
  }
  onOpenEditStepModal(step) {
    const plan = this.focusedPlan;
    if (!plan) {
      return;
    }
    this.editStepModal = {
      planId: plan.id,
      step: __spreadValues({}, step)
    };
  }
  onCloseEditStepModal() {
    this.editStepModal = null;
  }
  onEditStepStateChange(state) {
    this.editStepModal = state;
  }
  onSaveEditStepModal() {
    const modal = this.editStepModal;
    if (!modal) {
      return;
    }
    const trimmedDefinition = modal.step.definition.trim();
    if (!trimmedDefinition) {
      return;
    }
    this.commitPlans(this.plans.map((plan) => {
      if (plan.id !== modal.planId) {
        return plan;
      }
      return __spreadProps(__spreadValues({}, plan), {
        steps: plan.steps.map((step) => step.id === modal.step.id ? __spreadProps(__spreadValues({}, step), {
          definition: trimmedDefinition,
          type: modal.step.type,
          estimate: modal.step.estimate.trim() || "1h"
        }) : step)
      });
    }));
    this.editStepModal = null;
  }
  // New plan handlers
  onOpenNewPlanModal() {
    this.newPlanModalOpen = true;
  }
  onCloseNewPlanModal() {
    this.newPlanModalOpen = false;
  }
  onNewPlanTextChange(text) {
    this.newPlanText = text;
  }
  onCreatePlan() {
    const trimmed = this.newPlanText.trim();
    if (!trimmed) {
      return;
    }
    const newId = "plan-" + Date.now();
    const newPlan = {
      id: newId,
      description: trimmed,
      status: "DRAFT",
      steps: []
    };
    this.commitPlans([newPlan, ...this.plans]);
    this.focusedPlanId = newId;
    this.refinementState = __spreadProps(__spreadValues({}, this.refinementState), {
      [newId]: { turn: 0 }
    });
    this.planConversations = __spreadProps(__spreadValues({}, this.planConversations), {
      [newId]: [
        {
          role: "architect",
          text: "You are starting a new plan: " + trimmed + ".\n\n" + REFINEMENT_TURNS[0]
        }
      ]
    });
    this.newPlanText = "";
    this.newPlanModalOpen = false;
    this.drawerOpen = true;
  }
  // Delete confirmation handlers
  onOpenDeletePlanModal() {
    const plan = this.focusedPlan;
    if (!plan) {
      return;
    }
    this.deleteModal = {
      kind: "plan",
      planId: plan.id,
      title: "Delete plan?"
    };
  }
  onOpenDeleteStepModal(stepId) {
    const plan = this.focusedPlan;
    if (!plan) {
      return;
    }
    this.deleteModal = {
      kind: "step",
      planId: plan.id,
      stepId,
      title: "Delete step?"
    };
  }
  onOpenDeleteAccountModal() {
    this.deleteModal = {
      kind: "account",
      title: "Delete account?"
    };
  }
  onCloseDeleteModal() {
    this.deleteModal = null;
  }
  onConfirmDelete() {
    const modal = this.deleteModal;
    if (!modal) {
      return;
    }
    if (modal.kind === "plan") {
      const targetId = modal.planId;
      this.commitPlans(this.plans.filter((plan) => plan.id !== targetId));
      if (this.focusedPlanId === targetId) {
        this.focusedPlanId = null;
      }
    } else if (modal.kind === "step") {
      const { planId, stepId } = modal;
      this.commitPlans(this.plans.map((plan) => {
        if (plan.id !== planId) {
          return plan;
        }
        const nextSteps = plan.steps.filter((step) => step.id !== stepId);
        const nextPlan = __spreadProps(__spreadValues({}, plan), { steps: nextSteps });
        return __spreadProps(__spreadValues({}, nextPlan), { status: computePlanStatus(nextPlan) });
      }));
    } else if (modal.kind === "account") {
      this.accountDeletedSimulated = true;
    }
    this.deleteModal = null;
  }
  // Settings handlers
  onBackToPlans() {
    this.activeView = "plans";
  }
  onProfileNameChange(name) {
    this.settingsName = name;
    this.profileSavedMsg = "";
  }
  onProfileEmailChange(email) {
    this.settingsEmail = email;
    this.profileSavedMsg = "";
  }
  onSaveProfile() {
    this.user = {
      name: this.settingsName.trim() || "Sam Rivera",
      email: this.settingsEmail.trim() || "sam@actionsarchitect.app"
    };
    this.profileSavedMsg = "Profile changes saved.";
  }
  onCurrentPwChange(currentPw) {
    this.currentPw = currentPw;
    this.clearPwFeedback();
  }
  onNewPwChange(newPw) {
    this.newPw = newPw;
    this.clearPwFeedback();
  }
  onConfirmNewPwChange(confirmNewPw) {
    this.confirmNewPw = confirmNewPw;
    this.clearPwFeedback();
  }
  onUpdatePassword() {
    if (!this.currentPw.trim() || !this.newPw.trim() || !this.confirmNewPw.trim()) {
      this.pwFeedback = {
        type: "error",
        text: "All password fields are required."
      };
      return;
    }
    if (this.newPw !== this.confirmNewPw) {
      this.pwFeedback = {
        type: "error",
        text: "New passwords do not match."
      };
      return;
    }
    this.pwFeedback = {
      type: "success",
      text: "Password updated."
    };
    this.currentPw = "";
    this.newPw = "";
    this.confirmNewPw = "";
  }
  // Architect drawer handlers
  onDrawerInputChange(value) {
    this.drawerInput = value;
  }
  onCloseDrawer() {
    this.closeDrawer();
  }
  onDrawerSend() {
    const message = this.drawerInput.trim();
    if (!message) {
      return;
    }
    this.drawerInput = "";
    const focusedPlan = this.focusedPlan;
    if (!focusedPlan) {
      const reply2 = ANALYTICS_FOLLOWUPS[this.analyticsTurnIdx % ANALYTICS_FOLLOWUPS.length];
      this.analyticsMessages = [
        ...this.analyticsMessages,
        { role: "you", text: message },
        { role: "architect", text: reply2 }
      ];
      this.analyticsTurnIdx += 1;
      return;
    }
    const planId = focusedPlan.id;
    if (focusedPlan.status === "DRAFT") {
      const currentTurn = this.refinementState[planId]?.turn ?? 0;
      const nextTurn = currentTurn + 1;
      const history2 = this.planConversations[planId] ?? [];
      if (nextTurn < 3) {
        this.planConversations = __spreadProps(__spreadValues({}, this.planConversations), {
          [planId]: [
            ...history2,
            { role: "you", text: message },
            { role: "architect", text: REFINEMENT_TURNS[nextTurn] }
          ]
        });
        this.refinementState = __spreadProps(__spreadValues({}, this.refinementState), {
          [planId]: { turn: nextTurn }
        });
      } else {
        const generated = generateRefinedSteps(focusedPlan.description);
        this.commitPlans(this.plans.map((plan) => plan.id === planId ? __spreadProps(__spreadValues({}, plan), { status: "Active", steps: generated }) : plan));
        this.planConversations = __spreadProps(__spreadValues({}, this.planConversations), {
          [planId]: [
            ...history2,
            { role: "you", text: message },
            {
              role: "architect",
              text: "I have converted this plan to Active and structured 5 steps for you.\n\nYou can check off steps, edit estimates inline, or continue discussing any step here."
            }
          ]
        });
      }
      return;
    }
    const followups = PLAN_FOLLOWUPS[planId] ?? DEFAULT_PLAN_FOLLOWUPS;
    const turnIdx = this.planTurnIdx[planId] ?? 0;
    const reply = followups[turnIdx % followups.length];
    const history = this.planConversations[planId] ?? [];
    this.planConversations = __spreadProps(__spreadValues({}, this.planConversations), {
      [planId]: [
        ...history,
        { role: "you", text: message },
        { role: "architect", text: reply }
      ]
    });
    this.planTurnIdx = __spreadProps(__spreadValues({}, this.planTurnIdx), {
      [planId]: turnIdx + 1
    });
  }
  openDrawer() {
    if (!this.focusedPlan && this.analyticsMessages.length === 0) {
      this.analyticsMessages = [this.getAnalyticsOpeningMessage()];
    }
    this.drawerOpen = true;
  }
  closeDrawer() {
    this.drawerOpen = false;
    if (!this.focusedPlan) {
      this.analyticsMessages = [];
      this.analyticsTurnIdx = 0;
    }
  }
  getAnalyticsOpeningMessage() {
    const analytics = this.analytics;
    return {
      role: "architect",
      text: "Across " + analytics.allPlansCount + " plans, you have completed " + analytics.doneSteps + " of " + analytics.totalSteps + " steps (" + analytics.completionPct + "%) and " + analytics.doneHours + "h of " + analytics.totalHours + "h (" + analytics.hoursPct + "%).\n\nSelect any plan to review its steps with me, or ask a question about your overall workload."
    };
  }
  clearPwFeedback() {
    this.pwFeedback = { type: "", text: "" };
  }
  commitPlans(plans) {
    this.plans = plans;
    this.analytics = this.computeAnalytics(plans);
  }
  computeAnalytics(plans) {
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
      const planHours = plan.steps.reduce((total, step) => total + parseHours(step.estimate), 0);
      const planDoneHours = plan.steps.reduce((total, step) => total + (step.done ? parseHours(step.estimate) : 0), 0);
      totalSteps += planSteps;
      doneSteps += planDoneSteps;
      totalHours += planHours;
      doneHours += planDoneHours;
      if (computePlanStatus(plan) === "Completed") {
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
      completionPct: totalSteps > 0 ? Math.round(doneSteps / totalSteps * 100) : 0,
      totalHours,
      doneHours,
      hoursPct: totalHours > 0 ? Math.round(doneHours / totalHours * 100) : 0,
      allPlansCount: plans.length,
      completedPlansCount,
      completedPlansHours,
      notCompletedPlansCount,
      notCompletedPlansHours
    };
  }
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ i015.\u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], hostBindings: function AppComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      i015.\u0275\u0275listener("keydown", function AppComponent_keydown_HostBindingHandler($event) {
        return ctx.onWindowKeyDown($event);
      }, i015.\u0275\u0275resolveWindow);
    }
  }, decls: 2, vars: 1, consts: [[3, "tab", "email", "password", "confirmPassword", "error"], [1, "min-h-screen", "flex", "flex-col", "bg-bg-canvas", "text-text-primary"], [3, "tabChange", "emailChange", "passwordChange", "confirmPasswordChange", "submitted", "tab", "email", "password", "confirmPassword", "error"], [3, "wordmarkClick", "architectClick", "settingsClick", "signOutClick", "activeView"], [1, "flex-1", "w-full", "max-w-[1200px]", "mx-auto", "px-s-16", "sm:px-s-32"], [3, "settingsName", "settingsEmail", "profileSavedMsg", "currentPw", "newPw", "confirmNewPw", "pwFeedback", "accountDeletedSimulated"], [3, "close", "inputChange", "send", "open", "subtitle", "messages", "input"], [3, "text"], [3, "state"], [3, "title"], [3, "sectionClick", "summary"], [1, "py-s-32"], [1, "grid", "grid-cols-1", "min-[960px]:grid-cols-[320px_1fr]", "gap-s-24", "items-start"], [3, "newPlan", "selectPlan", "plans", "focusedPlanId"], [1, "w-full", "min-w-0"], [3, "titleEditStart", "titleDraftChange", "titleSave", "titleCancel", "deletePlan", "stepToggle", "stepInlineEditStart", "stepInlineDraftChange", "stepInlineSave", "stepInlineCancel", "editStep", "deleteStep", "plan", "isEditingPlanTitle", "planTitleDraft", "editingStepId", "stepDefinitionDraft"], [3, "back", "nameChange", "emailChange", "saveProfile", "currentPwChange", "newPwChange", "confirmNewPwChange", "updatePassword", "deleteAccount", "settingsName", "settingsEmail", "profileSavedMsg", "currentPw", "newPw", "confirmNewPw", "pwFeedback", "accountDeletedSimulated"], [3, "close", "textChange", "submitted", "text"], [3, "close", "stateChange", "submitted", "state"], [3, "cancel", "confirm", "title"]], template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      i015.\u0275\u0275conditionalCreate(0, AppComponent_Conditional_0_Template, 1, 5, "app-auth-view", 0)(1, AppComponent_Conditional_1_Template, 10, 9, "div", 1);
    }
    if (rf & 2) {
      i015.\u0275\u0275conditional(!ctx.isAuthenticated ? 0 : 1);
    }
  }, dependencies: [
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
    DeleteConfirmationModalComponent
  ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=app.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i015.\u0275setClassMetadata(AppComponent, [{
    type: Component14,
    args: [{ selector: "app-root", standalone: true, imports: [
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
      DeleteConfirmationModalComponent
    ], template: `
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
  `, styles: ["/* angular:styles/component:css;7f43ff1825ad05d68e14cc46aa4157d1978629e507df9ccdf9f54268a878a284;C:/Workspace/actions-architect/src/app/app.component.ts */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=app.component.css.map */\n"] }]
  }], null, { onWindowKeyDown: [{
    type: HostListener,
    args: ["window:keydown", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i015.\u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.component.ts", lineNumber: 209 });
})();
(() => {
  const id = "src%2Fapp%2Fapp.component.ts%40AppComponent";
  function AppComponent_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i015.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i015.\u0275\u0275replaceMetadata(AppComponent, m.default, [i015], [AuthViewComponent, HeaderComponent, FooterComponent, AnalyticsSectionComponent, PlansListComponent, PlanDetailComponent, SettingsViewComponent, ArchitectDrawerComponent, NewPlanModalComponent, EditStepModalComponent, DeleteConfirmationModalComponent, Component14, HostListener], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && AppComponent_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && AppComponent_HmrLoad(d.timestamp)));
})();

// src/main.ts
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9tYWluLnRzIiwic3JjL2FwcC9hcHAuY29uZmlnLnRzIiwic3JjL2FwcC9hcHAuY29tcG9uZW50LnRzIiwic3JjL2FwcC9kYXRhL2hhcmRjb2RlZC1kYXRhLnRzIiwic3JjL2FwcC9jb21wb25lbnRzL2F1dGgtdmlldy9hdXRoLXZpZXcuY29tcG9uZW50LnRzIiwic3JjL2FwcC9jb21wb25lbnRzL2hlYWRlci9oZWFkZXIuY29tcG9uZW50LnRzIiwic3JjL2FwcC9jb21wb25lbnRzL2Zvb3Rlci9mb290ZXIuY29tcG9uZW50LnRzIiwic3JjL2FwcC9jb21wb25lbnRzL2FuYWx5dGljcy1zZWN0aW9uL2FuYWx5dGljcy1zZWN0aW9uLmNvbXBvbmVudC50cyIsInNyYy9hcHAvY29tcG9uZW50cy9wbGFucy1saXN0L3BsYW5zLWxpc3QuY29tcG9uZW50LnRzIiwic3JjL2FwcC9jb21wb25lbnRzL2ljb24vaWNvbi5jb21wb25lbnQudHMiLCJzcmMvYXBwL2NvbXBvbmVudHMvcGxhbi1kZXRhaWwvcGxhbi1kZXRhaWwuY29tcG9uZW50LnRzIiwic3JjL2FwcC9jb21wb25lbnRzL3N0ZXAtcm93L3N0ZXAtcm93LmNvbXBvbmVudC50cyIsInNyYy9hcHAvZGlyZWN0aXZlcy9hdXRvZm9jdXMuZGlyZWN0aXZlLnRzIiwic3JjL2FwcC9jb21wb25lbnRzL3NldHRpbmdzLXZpZXcvc2V0dGluZ3Mtdmlldy5jb21wb25lbnQudHMiLCJzcmMvYXBwL2NvbXBvbmVudHMvYXJjaGl0ZWN0LWRyYXdlci9hcmNoaXRlY3QtZHJhd2VyLmNvbXBvbmVudC50cyIsInNyYy9hcHAvY29tcG9uZW50cy9tb2RhbHMvbmV3LXBsYW4tbW9kYWwuY29tcG9uZW50LnRzIiwic3JjL2FwcC9jb21wb25lbnRzL21vZGFscy9lZGl0LXN0ZXAtbW9kYWwuY29tcG9uZW50LnRzIiwic3JjL2FwcC9jb21wb25lbnRzL21vZGFscy9kZWxldGUtY29uZmlybWF0aW9uLW1vZGFsLmNvbXBvbmVudC50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBib290c3RyYXBBcHBsaWNhdGlvbiB9IGZyb20gJ0Bhbmd1bGFyL3BsYXRmb3JtLWJyb3dzZXInO1xuaW1wb3J0IHsgYXBwQ29uZmlnIH0gZnJvbSAnLi9hcHAvYXBwLmNvbmZpZyc7XG5pbXBvcnQgeyBBcHBDb21wb25lbnQgfSBmcm9tICcuL2FwcC9hcHAuY29tcG9uZW50JztcblxuYm9vdHN0cmFwQXBwbGljYXRpb24oQXBwQ29tcG9uZW50LCBhcHBDb25maWcpLmNhdGNoKChlcnIpID0+IGNvbnNvbGUuZXJyb3IoZXJyKSk7XG4iLCJpbXBvcnQge1xuICBBcHBsaWNhdGlvbkNvbmZpZyxcbiAgcHJvdmlkZUJyb3dzZXJHbG9iYWxFcnJvckxpc3RlbmVycyxcbiAgcHJvdmlkZVpvbmVDaGFuZ2VEZXRlY3Rpb24sXG59IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuXG5leHBvcnQgY29uc3QgYXBwQ29uZmlnOiBBcHBsaWNhdGlvbkNvbmZpZyA9IHtcbiAgcHJvdmlkZXJzOiBbXG4gICAgcHJvdmlkZUJyb3dzZXJHbG9iYWxFcnJvckxpc3RlbmVycygpLFxuICAgIHByb3ZpZGVab25lQ2hhbmdlRGV0ZWN0aW9uKHsgZXZlbnRDb2FsZXNjaW5nOiB0cnVlIH0pLFxuICBdLFxufTtcbiIsImltcG9ydCB7IENvbXBvbmVudCwgSG9zdExpc3RlbmVyIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQge1xuICBBY3RpdmVWaWV3LFxuICBBbmFseXRpY3NTdW1tYXJ5LFxuICBBdXRoVGFiLFxuICBDaGF0TWVzc2FnZSxcbiAgQ29udmVyc2F0aW9uTWFwLFxuICBEZWxldGVNb2RhbFN0YXRlLFxuICBFZGl0U3RlcE1vZGFsU3RhdGUsXG4gIFBhc3N3b3JkRmVlZGJhY2ssXG4gIFBsYW4sXG4gIFBsYW5TdGVwLFxuICBSZWZpbmVtZW50U3RhdGUsXG4gIFVzZXJQcm9maWxlLFxufSBmcm9tICcuL21vZGVscy9hY3Rpb25zLWFyY2hpdGVjdC5tb2RlbCc7XG5pbXBvcnQge1xuICBBTkFMWVRJQ1NfRk9MTE9XVVBTLFxuICBjb21wdXRlUGxhblN0YXR1cyxcbiAgREVGQVVMVF9QTEFOX0ZPTExPV1VQUyxcbiAgZ2VuZXJhdGVSZWZpbmVkU3RlcHMsXG4gIElOSVRJQUxfUExBTl9DT05WRVJTQVRJT05TLFxuICBJTklUSUFMX1BMQU5TLFxuICBJTklUSUFMX1VTRVIsXG4gIHBhcnNlSG91cnMsXG4gIFBMQU5fRk9MTE9XVVBTLFxuICBSRUZJTkVNRU5UX1RVUk5TLFxufSBmcm9tICcuL2RhdGEvaGFyZGNvZGVkLWRhdGEnO1xuaW1wb3J0IHsgQXV0aFZpZXdDb21wb25lbnQgfSBmcm9tICcuL2NvbXBvbmVudHMvYXV0aC12aWV3L2F1dGgtdmlldy5jb21wb25lbnQnO1xuaW1wb3J0IHsgSGVhZGVyQ29tcG9uZW50IH0gZnJvbSAnLi9jb21wb25lbnRzL2hlYWRlci9oZWFkZXIuY29tcG9uZW50JztcbmltcG9ydCB7IEZvb3RlckNvbXBvbmVudCB9IGZyb20gJy4vY29tcG9uZW50cy9mb290ZXIvZm9vdGVyLmNvbXBvbmVudCc7XG5pbXBvcnQgeyBBbmFseXRpY3NTZWN0aW9uQ29tcG9uZW50IH0gZnJvbSAnLi9jb21wb25lbnRzL2FuYWx5dGljcy1zZWN0aW9uL2FuYWx5dGljcy1zZWN0aW9uLmNvbXBvbmVudCc7XG5pbXBvcnQgeyBQbGFuc0xpc3RDb21wb25lbnQgfSBmcm9tICcuL2NvbXBvbmVudHMvcGxhbnMtbGlzdC9wbGFucy1saXN0LmNvbXBvbmVudCc7XG5pbXBvcnQgeyBQbGFuRGV0YWlsQ29tcG9uZW50IH0gZnJvbSAnLi9jb21wb25lbnRzL3BsYW4tZGV0YWlsL3BsYW4tZGV0YWlsLmNvbXBvbmVudCc7XG5pbXBvcnQgeyBTZXR0aW5nc1ZpZXdDb21wb25lbnQgfSBmcm9tICcuL2NvbXBvbmVudHMvc2V0dGluZ3Mtdmlldy9zZXR0aW5ncy12aWV3LmNvbXBvbmVudCc7XG5pbXBvcnQgeyBBcmNoaXRlY3REcmF3ZXJDb21wb25lbnQgfSBmcm9tICcuL2NvbXBvbmVudHMvYXJjaGl0ZWN0LWRyYXdlci9hcmNoaXRlY3QtZHJhd2VyLmNvbXBvbmVudCc7XG5pbXBvcnQgeyBOZXdQbGFuTW9kYWxDb21wb25lbnQgfSBmcm9tICcuL2NvbXBvbmVudHMvbW9kYWxzL25ldy1wbGFuLW1vZGFsLmNvbXBvbmVudCc7XG5pbXBvcnQgeyBFZGl0U3RlcE1vZGFsQ29tcG9uZW50IH0gZnJvbSAnLi9jb21wb25lbnRzL21vZGFscy9lZGl0LXN0ZXAtbW9kYWwuY29tcG9uZW50JztcbmltcG9ydCB7IERlbGV0ZUNvbmZpcm1hdGlvbk1vZGFsQ29tcG9uZW50IH0gZnJvbSAnLi9jb21wb25lbnRzL21vZGFscy9kZWxldGUtY29uZmlybWF0aW9uLW1vZGFsLmNvbXBvbmVudCc7XG5cbmZ1bmN0aW9uIGNsb25lUGxhbnMocGxhbnM6IFBsYW5bXSk6IFBsYW5bXSB7XG4gIHJldHVybiBwbGFucy5tYXAoKHBsYW4pID0+ICh7XG4gICAgLi4ucGxhbixcbiAgICBzdGVwczogcGxhbi5zdGVwcy5tYXAoKHN0ZXApID0+ICh7IC4uLnN0ZXAgfSkpLFxuICB9KSk7XG59XG5cbmZ1bmN0aW9uIGNsb25lQ29udmVyc2F0aW9ucyhjb252ZXJzYXRpb25zOiBDb252ZXJzYXRpb25NYXApOiBDb252ZXJzYXRpb25NYXAge1xuICBjb25zdCBjb3B5OiBDb252ZXJzYXRpb25NYXAgPSB7fTtcblxuICBmb3IgKGNvbnN0IFtwbGFuSWQsIG1lc3NhZ2VzXSBvZiBPYmplY3QuZW50cmllcyhjb252ZXJzYXRpb25zKSkge1xuICAgIGNvcHlbcGxhbklkXSA9IG1lc3NhZ2VzLm1hcCgobWVzc2FnZSkgPT4gKHsgLi4ubWVzc2FnZSB9KSk7XG4gIH1cblxuICByZXR1cm4gY29weTtcbn1cblxuQENvbXBvbmVudCh7XG4gIHNlbGVjdG9yOiAnYXBwLXJvb3QnLFxuICBzdGFuZGFsb25lOiB0cnVlLFxuICBpbXBvcnRzOiBbXG4gICAgQXV0aFZpZXdDb21wb25lbnQsXG4gICAgSGVhZGVyQ29tcG9uZW50LFxuICAgIEZvb3RlckNvbXBvbmVudCxcbiAgICBBbmFseXRpY3NTZWN0aW9uQ29tcG9uZW50LFxuICAgIFBsYW5zTGlzdENvbXBvbmVudCxcbiAgICBQbGFuRGV0YWlsQ29tcG9uZW50LFxuICAgIFNldHRpbmdzVmlld0NvbXBvbmVudCxcbiAgICBBcmNoaXRlY3REcmF3ZXJDb21wb25lbnQsXG4gICAgTmV3UGxhbk1vZGFsQ29tcG9uZW50LFxuICAgIEVkaXRTdGVwTW9kYWxDb21wb25lbnQsXG4gICAgRGVsZXRlQ29uZmlybWF0aW9uTW9kYWxDb21wb25lbnQsXG4gIF0sXG4gIHN0eWxlczogW1xuICAgIGBcbiAgICAgIDpob3N0IHtcbiAgICAgICAgZGlzcGxheTogYmxvY2s7XG4gICAgICB9XG4gICAgYCxcbiAgXSxcbiAgdGVtcGxhdGU6IGBcbiAgICBAaWYgKCFpc0F1dGhlbnRpY2F0ZWQpIHtcbiAgICAgIDxhcHAtYXV0aC12aWV3XG4gICAgICAgIFt0YWJdPVwiYXV0aFRhYlwiXG4gICAgICAgIFtlbWFpbF09XCJhdXRoRW1haWxcIlxuICAgICAgICBbcGFzc3dvcmRdPVwiYXV0aFBhc3N3b3JkXCJcbiAgICAgICAgW2NvbmZpcm1QYXNzd29yZF09XCJhdXRoQ29uZmlybVBhc3N3b3JkXCJcbiAgICAgICAgW2Vycm9yXT1cImF1dGhFcnJvclwiXG4gICAgICAgICh0YWJDaGFuZ2UpPVwib25BdXRoVGFiQ2hhbmdlKCRldmVudClcIlxuICAgICAgICAoZW1haWxDaGFuZ2UpPVwib25BdXRoRW1haWxDaGFuZ2UoJGV2ZW50KVwiXG4gICAgICAgIChwYXNzd29yZENoYW5nZSk9XCJvbkF1dGhQYXNzd29yZENoYW5nZSgkZXZlbnQpXCJcbiAgICAgICAgKGNvbmZpcm1QYXNzd29yZENoYW5nZSk9XCJvbkF1dGhDb25maXJtUGFzc3dvcmRDaGFuZ2UoJGV2ZW50KVwiXG4gICAgICAgIChzdWJtaXR0ZWQpPVwib25BdXRoU3VibWl0KClcIlxuICAgICAgLz5cbiAgICB9IEBlbHNlIHtcbiAgICAgIDxkaXYgY2xhc3M9XCJtaW4taC1zY3JlZW4gZmxleCBmbGV4LWNvbCBiZy1iZy1jYW52YXMgdGV4dC10ZXh0LXByaW1hcnlcIj5cbiAgICAgICAgPGFwcC1oZWFkZXJcbiAgICAgICAgICBbYWN0aXZlVmlld109XCJhY3RpdmVWaWV3XCJcbiAgICAgICAgICAod29yZG1hcmtDbGljayk9XCJvbldvcmRtYXJrQ2xpY2soKVwiXG4gICAgICAgICAgKGFyY2hpdGVjdENsaWNrKT1cIm9uT3BlbkFyY2hpdGVjdCgpXCJcbiAgICAgICAgICAoc2V0dGluZ3NDbGljayk9XCJvblRvZ2dsZVNldHRpbmdzKClcIlxuICAgICAgICAgIChzaWduT3V0Q2xpY2spPVwib25TaWduT3V0KClcIlxuICAgICAgICAvPlxuXG4gICAgICAgIDxtYWluIGNsYXNzPVwiZmxleC0xIHctZnVsbCBtYXgtdy1bMTIwMHB4XSBteC1hdXRvIHB4LXMtMTYgc206cHgtcy0zMlwiPlxuICAgICAgICAgIEBpZiAoYWN0aXZlVmlldyA9PT0gJ3BsYW5zJykge1xuICAgICAgICAgICAgPGFwcC1hbmFseXRpY3Mtc2VjdGlvblxuICAgICAgICAgICAgICBbc3VtbWFyeV09XCJhbmFseXRpY3NcIlxuICAgICAgICAgICAgICAoc2VjdGlvbkNsaWNrKT1cIm9uQW5hbHl0aWNzQ2xpY2soKVwiXG4gICAgICAgICAgICAvPlxuXG4gICAgICAgICAgICA8c2VjdGlvbiBjbGFzcz1cInB5LXMtMzJcIj5cbiAgICAgICAgICAgICAgPGRpdlxuICAgICAgICAgICAgICAgIGNsYXNzPVwiZ3JpZCBncmlkLWNvbHMtMSBtaW4tWzk2MHB4XTpncmlkLWNvbHMtWzMyMHB4XzFmcl0gZ2FwLXMtMjQgaXRlbXMtc3RhcnRcIlxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgPGFwcC1wbGFucy1saXN0XG4gICAgICAgICAgICAgICAgICBbcGxhbnNdPVwicGxhbnNcIlxuICAgICAgICAgICAgICAgICAgW2ZvY3VzZWRQbGFuSWRdPVwiZm9jdXNlZFBsYW5JZFwiXG4gICAgICAgICAgICAgICAgICAobmV3UGxhbik9XCJvbk9wZW5OZXdQbGFuTW9kYWwoKVwiXG4gICAgICAgICAgICAgICAgICAoc2VsZWN0UGxhbik9XCJvblNlbGVjdFBsYW4oJGV2ZW50KVwiXG4gICAgICAgICAgICAgICAgLz5cblxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ3LWZ1bGwgbWluLXctMFwiPlxuICAgICAgICAgICAgICAgICAgPGFwcC1wbGFuLWRldGFpbFxuICAgICAgICAgICAgICAgICAgICBbcGxhbl09XCJmb2N1c2VkUGxhblwiXG4gICAgICAgICAgICAgICAgICAgIFtpc0VkaXRpbmdQbGFuVGl0bGVdPVwiaXNFZGl0aW5nUGxhblRpdGxlXCJcbiAgICAgICAgICAgICAgICAgICAgW3BsYW5UaXRsZURyYWZ0XT1cInBsYW5UaXRsZURyYWZ0XCJcbiAgICAgICAgICAgICAgICAgICAgW2VkaXRpbmdTdGVwSWRdPVwiZWRpdGluZ1N0ZXBJZFwiXG4gICAgICAgICAgICAgICAgICAgIFtzdGVwRGVmaW5pdGlvbkRyYWZ0XT1cInN0ZXBEZWZpbml0aW9uRHJhZnRcIlxuICAgICAgICAgICAgICAgICAgICAodGl0bGVFZGl0U3RhcnQpPVwib25FZGl0UGxhblRpdGxlU3RhcnQoKVwiXG4gICAgICAgICAgICAgICAgICAgICh0aXRsZURyYWZ0Q2hhbmdlKT1cIm9uUGxhblRpdGxlRHJhZnRDaGFuZ2UoJGV2ZW50KVwiXG4gICAgICAgICAgICAgICAgICAgICh0aXRsZVNhdmUpPVwib25TYXZlUGxhblRpdGxlKClcIlxuICAgICAgICAgICAgICAgICAgICAodGl0bGVDYW5jZWwpPVwib25DYW5jZWxQbGFuVGl0bGUoKVwiXG4gICAgICAgICAgICAgICAgICAgIChkZWxldGVQbGFuKT1cIm9uT3BlbkRlbGV0ZVBsYW5Nb2RhbCgpXCJcbiAgICAgICAgICAgICAgICAgICAgKHN0ZXBUb2dnbGUpPVwib25Ub2dnbGVTdGVwKCRldmVudClcIlxuICAgICAgICAgICAgICAgICAgICAoc3RlcElubGluZUVkaXRTdGFydCk9XCJvblN0ZXBJbmxpbmVFZGl0U3RhcnQoJGV2ZW50KVwiXG4gICAgICAgICAgICAgICAgICAgIChzdGVwSW5saW5lRHJhZnRDaGFuZ2UpPVwib25TdGVwSW5saW5lRHJhZnRDaGFuZ2UoJGV2ZW50KVwiXG4gICAgICAgICAgICAgICAgICAgIChzdGVwSW5saW5lU2F2ZSk9XCJvblNhdmVJbmxpbmVTdGVwKClcIlxuICAgICAgICAgICAgICAgICAgICAoc3RlcElubGluZUNhbmNlbCk9XCJvbkNhbmNlbElubGluZVN0ZXAoKVwiXG4gICAgICAgICAgICAgICAgICAgIChlZGl0U3RlcCk9XCJvbk9wZW5FZGl0U3RlcE1vZGFsKCRldmVudClcIlxuICAgICAgICAgICAgICAgICAgICAoZGVsZXRlU3RlcCk9XCJvbk9wZW5EZWxldGVTdGVwTW9kYWwoJGV2ZW50KVwiXG4gICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvc2VjdGlvbj5cbiAgICAgICAgICB9IEBlbHNlIHtcbiAgICAgICAgICAgIDxhcHAtc2V0dGluZ3Mtdmlld1xuICAgICAgICAgICAgICBbc2V0dGluZ3NOYW1lXT1cInNldHRpbmdzTmFtZVwiXG4gICAgICAgICAgICAgIFtzZXR0aW5nc0VtYWlsXT1cInNldHRpbmdzRW1haWxcIlxuICAgICAgICAgICAgICBbcHJvZmlsZVNhdmVkTXNnXT1cInByb2ZpbGVTYXZlZE1zZ1wiXG4gICAgICAgICAgICAgIFtjdXJyZW50UHddPVwiY3VycmVudFB3XCJcbiAgICAgICAgICAgICAgW25ld1B3XT1cIm5ld1B3XCJcbiAgICAgICAgICAgICAgW2NvbmZpcm1OZXdQd109XCJjb25maXJtTmV3UHdcIlxuICAgICAgICAgICAgICBbcHdGZWVkYmFja109XCJwd0ZlZWRiYWNrXCJcbiAgICAgICAgICAgICAgW2FjY291bnREZWxldGVkU2ltdWxhdGVkXT1cImFjY291bnREZWxldGVkU2ltdWxhdGVkXCJcbiAgICAgICAgICAgICAgKGJhY2spPVwib25CYWNrVG9QbGFucygpXCJcbiAgICAgICAgICAgICAgKG5hbWVDaGFuZ2UpPVwib25Qcm9maWxlTmFtZUNoYW5nZSgkZXZlbnQpXCJcbiAgICAgICAgICAgICAgKGVtYWlsQ2hhbmdlKT1cIm9uUHJvZmlsZUVtYWlsQ2hhbmdlKCRldmVudClcIlxuICAgICAgICAgICAgICAoc2F2ZVByb2ZpbGUpPVwib25TYXZlUHJvZmlsZSgpXCJcbiAgICAgICAgICAgICAgKGN1cnJlbnRQd0NoYW5nZSk9XCJvbkN1cnJlbnRQd0NoYW5nZSgkZXZlbnQpXCJcbiAgICAgICAgICAgICAgKG5ld1B3Q2hhbmdlKT1cIm9uTmV3UHdDaGFuZ2UoJGV2ZW50KVwiXG4gICAgICAgICAgICAgIChjb25maXJtTmV3UHdDaGFuZ2UpPVwib25Db25maXJtTmV3UHdDaGFuZ2UoJGV2ZW50KVwiXG4gICAgICAgICAgICAgICh1cGRhdGVQYXNzd29yZCk9XCJvblVwZGF0ZVBhc3N3b3JkKClcIlxuICAgICAgICAgICAgICAoZGVsZXRlQWNjb3VudCk9XCJvbk9wZW5EZWxldGVBY2NvdW50TW9kYWwoKVwiXG4gICAgICAgICAgICAvPlxuICAgICAgICAgIH1cbiAgICAgICAgPC9tYWluPlxuXG4gICAgICAgIDxhcHAtZm9vdGVyIC8+XG5cbiAgICAgICAgPGFwcC1hcmNoaXRlY3QtZHJhd2VyXG4gICAgICAgICAgW29wZW5dPVwiZHJhd2VyT3BlblwiXG4gICAgICAgICAgW3N1YnRpdGxlXT1cImRyYXdlclN1YnRpdGxlXCJcbiAgICAgICAgICBbbWVzc2FnZXNdPVwiZHJhd2VyTWVzc2FnZXNcIlxuICAgICAgICAgIFtpbnB1dF09XCJkcmF3ZXJJbnB1dFwiXG4gICAgICAgICAgKGNsb3NlKT1cIm9uQ2xvc2VEcmF3ZXIoKVwiXG4gICAgICAgICAgKGlucHV0Q2hhbmdlKT1cIm9uRHJhd2VySW5wdXRDaGFuZ2UoJGV2ZW50KVwiXG4gICAgICAgICAgKHNlbmQpPVwib25EcmF3ZXJTZW5kKClcIlxuICAgICAgICAvPlxuXG4gICAgICAgIEBpZiAobmV3UGxhbk1vZGFsT3Blbikge1xuICAgICAgICAgIDxhcHAtbmV3LXBsYW4tbW9kYWxcbiAgICAgICAgICAgIFt0ZXh0XT1cIm5ld1BsYW5UZXh0XCJcbiAgICAgICAgICAgIChjbG9zZSk9XCJvbkNsb3NlTmV3UGxhbk1vZGFsKClcIlxuICAgICAgICAgICAgKHRleHRDaGFuZ2UpPVwib25OZXdQbGFuVGV4dENoYW5nZSgkZXZlbnQpXCJcbiAgICAgICAgICAgIChzdWJtaXR0ZWQpPVwib25DcmVhdGVQbGFuKClcIlxuICAgICAgICAgIC8+XG4gICAgICAgIH1cblxuICAgICAgICBAaWYgKGVkaXRTdGVwTW9kYWw7IGFzIGVkaXRNb2RhbCkge1xuICAgICAgICAgIDxhcHAtZWRpdC1zdGVwLW1vZGFsXG4gICAgICAgICAgICBbc3RhdGVdPVwiZWRpdE1vZGFsXCJcbiAgICAgICAgICAgIChjbG9zZSk9XCJvbkNsb3NlRWRpdFN0ZXBNb2RhbCgpXCJcbiAgICAgICAgICAgIChzdGF0ZUNoYW5nZSk9XCJvbkVkaXRTdGVwU3RhdGVDaGFuZ2UoJGV2ZW50KVwiXG4gICAgICAgICAgICAoc3VibWl0dGVkKT1cIm9uU2F2ZUVkaXRTdGVwTW9kYWwoKVwiXG4gICAgICAgICAgLz5cbiAgICAgICAgfVxuXG4gICAgICAgIEBpZiAoZGVsZXRlTW9kYWw7IGFzIGRlbGV0ZVN0YXRlKSB7XG4gICAgICAgICAgPGFwcC1kZWxldGUtY29uZmlybWF0aW9uLW1vZGFsXG4gICAgICAgICAgICBbdGl0bGVdPVwiZGVsZXRlU3RhdGUudGl0bGVcIlxuICAgICAgICAgICAgKGNhbmNlbCk9XCJvbkNsb3NlRGVsZXRlTW9kYWwoKVwiXG4gICAgICAgICAgICAoY29uZmlybSk9XCJvbkNvbmZpcm1EZWxldGUoKVwiXG4gICAgICAgICAgLz5cbiAgICAgICAgfVxuICAgICAgPC9kaXY+XG4gICAgfVxuICBgLFxufSlcbmV4cG9ydCBjbGFzcyBBcHBDb21wb25lbnQge1xuICAvLyBDb3JlIGF1dGggYW5kIG5hdmlnYXRpb24gc3RhdGVcbiAgaXNBdXRoZW50aWNhdGVkID0gdHJ1ZTtcbiAgYWN0aXZlVmlldzogQWN0aXZlVmlldyA9ICdwbGFucyc7XG5cbiAgLy8gQXV0aCB2aWV3IHN0YXRlXG4gIGF1dGhUYWI6IEF1dGhUYWIgPSAnc2lnbmluJztcbiAgYXV0aEVtYWlsID0gSU5JVElBTF9VU0VSLmVtYWlsO1xuICBhdXRoUGFzc3dvcmQgPSAnYWN0aW9uc2FyY2gxJztcbiAgYXV0aENvbmZpcm1QYXNzd29yZCA9ICdhY3Rpb25zYXJjaDEnO1xuICBhdXRoRXJyb3IgPSAnJztcblxuICAvLyBVc2VyIGFuZCBwbGFucyBzdGF0ZVxuICB1c2VyOiBVc2VyUHJvZmlsZSA9IHsgLi4uSU5JVElBTF9VU0VSIH07XG4gIHBsYW5zOiBQbGFuW10gPSBjbG9uZVBsYW5zKElOSVRJQUxfUExBTlMpO1xuICBmb2N1c2VkUGxhbklkOiBzdHJpbmcgfCBudWxsID0gJ3BsYW4tMSc7XG5cbiAgLy8gSW5saW5lIGVkaXRpbmcgc3RhdGVcbiAgaXNFZGl0aW5nUGxhblRpdGxlID0gZmFsc2U7XG4gIHBsYW5UaXRsZURyYWZ0ID0gJyc7XG4gIGVkaXRpbmdTdGVwSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBzdGVwRGVmaW5pdGlvbkRyYWZ0ID0gJyc7XG5cbiAgLy8gU2V0dGluZ3Mgc3RhdGVcbiAgc2V0dGluZ3NOYW1lID0gSU5JVElBTF9VU0VSLm5hbWU7XG4gIHNldHRpbmdzRW1haWwgPSBJTklUSUFMX1VTRVIuZW1haWw7XG4gIHByb2ZpbGVTYXZlZE1zZyA9ICcnO1xuICBjdXJyZW50UHcgPSAnJztcbiAgbmV3UHcgPSAnJztcbiAgY29uZmlybU5ld1B3ID0gJyc7XG4gIHB3RmVlZGJhY2s6IFBhc3N3b3JkRmVlZGJhY2sgPSB7IHR5cGU6ICcnLCB0ZXh0OiAnJyB9O1xuICBhY2NvdW50RGVsZXRlZFNpbXVsYXRlZCA9IGZhbHNlO1xuXG4gIC8vIEFyY2hpdGVjdCBkcmF3ZXIgc3RhdGVcbiAgZHJhd2VyT3BlbiA9IGZhbHNlO1xuICBkcmF3ZXJJbnB1dCA9ICcnO1xuICBhbmFseXRpY3NNZXNzYWdlczogQ2hhdE1lc3NhZ2VbXSA9IFtdO1xuICBhbmFseXRpY3NUdXJuSWR4ID0gMDtcbiAgcGxhbkNvbnZlcnNhdGlvbnM6IENvbnZlcnNhdGlvbk1hcCA9IGNsb25lQ29udmVyc2F0aW9ucyhJTklUSUFMX1BMQU5fQ09OVkVSU0FUSU9OUyk7XG4gIHJlZmluZW1lbnRTdGF0ZTogUmVjb3JkPHN0cmluZywgUmVmaW5lbWVudFN0YXRlPiA9IHt9O1xuICBwbGFuVHVybklkeDogUmVjb3JkPHN0cmluZywgbnVtYmVyPiA9IHt9O1xuXG4gIC8vIE1vZGFsIHN0YXRlXG4gIG5ld1BsYW5Nb2RhbE9wZW4gPSBmYWxzZTtcbiAgbmV3UGxhblRleHQgPSAnJztcbiAgZWRpdFN0ZXBNb2RhbDogRWRpdFN0ZXBNb2RhbFN0YXRlIHwgbnVsbCA9IG51bGw7XG4gIGRlbGV0ZU1vZGFsOiBEZWxldGVNb2RhbFN0YXRlIHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gRGVyaXZlZCBhbmFseXRpY3NcbiAgYW5hbHl0aWNzOiBBbmFseXRpY3NTdW1tYXJ5ID0gdGhpcy5jb21wdXRlQW5hbHl0aWNzKHRoaXMucGxhbnMpO1xuXG4gIGdldCBmb2N1c2VkUGxhbigpOiBQbGFuIHwgbnVsbCB7XG4gICAgcmV0dXJuIHRoaXMucGxhbnMuZmluZCgocGxhbikgPT4gcGxhbi5pZCA9PT0gdGhpcy5mb2N1c2VkUGxhbklkKSA/PyBudWxsO1xuICB9XG5cbiAgZ2V0IGRyYXdlclN1YnRpdGxlKCk6IHN0cmluZyB7XG4gICAgY29uc3QgcGxhbiA9IHRoaXMuZm9jdXNlZFBsYW47XG5cbiAgICBpZiAoIXBsYW4pIHtcbiAgICAgIHJldHVybiAnQW5hbHl0aWNzJztcbiAgICB9XG5cbiAgICByZXR1cm4gcGxhbi5zdGF0dXMgPT09ICdEUkFGVCcgPyAnUmVmaW5pbmcgeW91ciBwbGFuJyA6IHBsYW4uZGVzY3JpcHRpb247XG4gIH1cblxuICBnZXQgZHJhd2VyTWVzc2FnZXMoKTogQ2hhdE1lc3NhZ2VbXSB7XG4gICAgY29uc3QgcGxhbiA9IHRoaXMuZm9jdXNlZFBsYW47XG5cbiAgICBpZiAoIXBsYW4pIHtcbiAgICAgIHJldHVybiB0aGlzLmFuYWx5dGljc01lc3NhZ2VzO1xuICAgIH1cblxuICAgIHJldHVybiB0aGlzLnBsYW5Db252ZXJzYXRpb25zW3BsYW4uaWRdID8/IFtdO1xuICB9XG5cbiAgQEhvc3RMaXN0ZW5lcignd2luZG93OmtleWRvd24nLCBbJyRldmVudCddKVxuICBvbldpbmRvd0tleURvd24oZXZlbnQ6IEtleWJvYXJkRXZlbnQpOiB2b2lkIHtcbiAgICBpZiAoZXZlbnQua2V5ICE9PSAnRXNjYXBlJykge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmRlbGV0ZU1vZGFsKSB7XG4gICAgICB0aGlzLmRlbGV0ZU1vZGFsID0gbnVsbDtcbiAgICB9IGVsc2UgaWYgKHRoaXMuZWRpdFN0ZXBNb2RhbCkge1xuICAgICAgdGhpcy5lZGl0U3RlcE1vZGFsID0gbnVsbDtcbiAgICB9IGVsc2UgaWYgKHRoaXMubmV3UGxhbk1vZGFsT3Blbikge1xuICAgICAgdGhpcy5uZXdQbGFuTW9kYWxPcGVuID0gZmFsc2U7XG4gICAgfSBlbHNlIGlmICh0aGlzLmRyYXdlck9wZW4pIHtcbiAgICAgIHRoaXMuY2xvc2VEcmF3ZXIoKTtcbiAgICB9XG4gIH1cblxuICAvLyBBdXRoIGhhbmRsZXJzXG4gIG9uQXV0aFRhYkNoYW5nZSh0YWI6IEF1dGhUYWIpOiB2b2lkIHtcbiAgICB0aGlzLmF1dGhUYWIgPSB0YWI7XG4gICAgdGhpcy5hdXRoRXJyb3IgPSAnJztcbiAgfVxuXG4gIG9uQXV0aEVtYWlsQ2hhbmdlKGVtYWlsOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLmF1dGhFbWFpbCA9IGVtYWlsO1xuICB9XG5cbiAgb25BdXRoUGFzc3dvcmRDaGFuZ2UocGFzc3dvcmQ6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuYXV0aFBhc3N3b3JkID0gcGFzc3dvcmQ7XG4gICAgdGhpcy5hdXRoRXJyb3IgPSAnJztcbiAgfVxuXG4gIG9uQXV0aENvbmZpcm1QYXNzd29yZENoYW5nZShjb25maXJtUGFzc3dvcmQ6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuYXV0aENvbmZpcm1QYXNzd29yZCA9IGNvbmZpcm1QYXNzd29yZDtcbiAgICB0aGlzLmF1dGhFcnJvciA9ICcnO1xuICB9XG5cbiAgb25BdXRoU3VibWl0KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmF1dGhUYWIgPT09ICdzaWdudXAnICYmIHRoaXMuYXV0aFBhc3N3b3JkICE9PSB0aGlzLmF1dGhDb25maXJtUGFzc3dvcmQpIHtcbiAgICAgIHRoaXMuYXV0aEVycm9yID0gJ1Bhc3N3b3JkcyBkbyBub3QgbWF0Y2guJztcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmF1dGhFcnJvciA9ICcnO1xuICAgIHRoaXMuaXNBdXRoZW50aWNhdGVkID0gdHJ1ZTtcbiAgICB0aGlzLmFjdGl2ZVZpZXcgPSAncGxhbnMnO1xuICB9XG5cbiAgLy8gSGVhZGVyIGhhbmRsZXJzXG4gIG9uV29yZG1hcmtDbGljaygpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZVZpZXcgPSAncGxhbnMnO1xuICB9XG5cbiAgb25PcGVuQXJjaGl0ZWN0KCk6IHZvaWQge1xuICAgIHRoaXMub3BlbkRyYXdlcigpO1xuICB9XG5cbiAgb25Ub2dnbGVTZXR0aW5ncygpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZVZpZXcgPSB0aGlzLmFjdGl2ZVZpZXcgPT09ICdzZXR0aW5ncycgPyAncGxhbnMnIDogJ3NldHRpbmdzJztcbiAgfVxuXG4gIG9uU2lnbk91dCgpOiB2b2lkIHtcbiAgICB0aGlzLmRyYXdlck9wZW4gPSBmYWxzZTtcbiAgICB0aGlzLmlzQXV0aGVudGljYXRlZCA9IGZhbHNlO1xuICB9XG5cbiAgLy8gQW5hbHl0aWNzIGFuZCBwbGFuIHNlbGVjdGlvbiBoYW5kbGVyc1xuICBvbkFuYWx5dGljc0NsaWNrKCk6IHZvaWQge1xuICAgIHRoaXMuZm9jdXNlZFBsYW5JZCA9IG51bGw7XG4gICAgdGhpcy5pc0VkaXRpbmdQbGFuVGl0bGUgPSBmYWxzZTtcbiAgICB0aGlzLmVkaXRpbmdTdGVwSWQgPSBudWxsO1xuICAgIHRoaXMuYW5hbHl0aWNzTWVzc2FnZXMgPSBbdGhpcy5nZXRBbmFseXRpY3NPcGVuaW5nTWVzc2FnZSgpXTtcbiAgICB0aGlzLmFuYWx5dGljc1R1cm5JZHggPSAwO1xuICB9XG5cbiAgb25TZWxlY3RQbGFuKHBsYW5JZDogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5mb2N1c2VkUGxhbklkID0gcGxhbklkO1xuICAgIHRoaXMuaXNFZGl0aW5nUGxhblRpdGxlID0gZmFsc2U7XG4gICAgdGhpcy5lZGl0aW5nU3RlcElkID0gbnVsbDtcbiAgfVxuXG4gIC8vIFBsYW4gZWRpdGluZyBoYW5kbGVyc1xuICBvbkVkaXRQbGFuVGl0bGVTdGFydCgpOiB2b2lkIHtcbiAgICBjb25zdCBwbGFuID0gdGhpcy5mb2N1c2VkUGxhbjtcblxuICAgIGlmICghcGxhbikge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMucGxhblRpdGxlRHJhZnQgPSBwbGFuLmRlc2NyaXB0aW9uO1xuICAgIHRoaXMuaXNFZGl0aW5nUGxhblRpdGxlID0gdHJ1ZTtcbiAgfVxuXG4gIG9uUGxhblRpdGxlRHJhZnRDaGFuZ2UoZHJhZnQ6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMucGxhblRpdGxlRHJhZnQgPSBkcmFmdDtcbiAgfVxuXG4gIG9uU2F2ZVBsYW5UaXRsZSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuaXNFZGl0aW5nUGxhblRpdGxlKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgcGxhbiA9IHRoaXMuZm9jdXNlZFBsYW47XG4gICAgY29uc3QgdHJpbW1lZCA9IHRoaXMucGxhblRpdGxlRHJhZnQudHJpbSgpO1xuXG4gICAgaWYgKHBsYW4gJiYgdHJpbW1lZCkge1xuICAgICAgdGhpcy5jb21taXRQbGFucyhcbiAgICAgICAgdGhpcy5wbGFucy5tYXAoKGNhbmRpZGF0ZSkgPT5cbiAgICAgICAgICBjYW5kaWRhdGUuaWQgPT09IHBsYW4uaWQgPyB7IC4uLmNhbmRpZGF0ZSwgZGVzY3JpcHRpb246IHRyaW1tZWQgfSA6IGNhbmRpZGF0ZSxcbiAgICAgICAgKSxcbiAgICAgICk7XG4gICAgfVxuXG4gICAgdGhpcy5pc0VkaXRpbmdQbGFuVGl0bGUgPSBmYWxzZTtcbiAgfVxuXG4gIG9uQ2FuY2VsUGxhblRpdGxlKCk6IHZvaWQge1xuICAgIHRoaXMuaXNFZGl0aW5nUGxhblRpdGxlID0gZmFsc2U7XG4gIH1cblxuICBvblRvZ2dsZVN0ZXAoc3RlcElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBwbGFuID0gdGhpcy5mb2N1c2VkUGxhbjtcblxuICAgIGlmICghcGxhbikge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuY29tbWl0UGxhbnMoXG4gICAgICB0aGlzLnBsYW5zLm1hcCgoY2FuZGlkYXRlKSA9PiB7XG4gICAgICAgIGlmIChjYW5kaWRhdGUuaWQgIT09IHBsYW4uaWQpIHtcbiAgICAgICAgICByZXR1cm4gY2FuZGlkYXRlO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgbmV4dFN0ZXBzID0gY2FuZGlkYXRlLnN0ZXBzLm1hcCgoc3RlcCkgPT5cbiAgICAgICAgICBzdGVwLmlkID09PSBzdGVwSWQgPyB7IC4uLnN0ZXAsIGRvbmU6ICFzdGVwLmRvbmUgfSA6IHN0ZXAsXG4gICAgICAgICk7XG4gICAgICAgIGNvbnN0IG5leHRQbGFuOiBQbGFuID0geyAuLi5jYW5kaWRhdGUsIHN0ZXBzOiBuZXh0U3RlcHMgfTtcblxuICAgICAgICByZXR1cm4geyAuLi5uZXh0UGxhbiwgc3RhdHVzOiBjb21wdXRlUGxhblN0YXR1cyhuZXh0UGxhbikgfTtcbiAgICAgIH0pLFxuICAgICk7XG4gIH1cblxuICBvblN0ZXBJbmxpbmVFZGl0U3RhcnQoc3RlcElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBzdGVwID0gdGhpcy5mb2N1c2VkUGxhbj8uc3RlcHMuZmluZCgoY2FuZGlkYXRlKSA9PiBjYW5kaWRhdGUuaWQgPT09IHN0ZXBJZCk7XG5cbiAgICBpZiAoIXN0ZXApIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmVkaXRpbmdTdGVwSWQgPSBzdGVwSWQ7XG4gICAgdGhpcy5zdGVwRGVmaW5pdGlvbkRyYWZ0ID0gc3RlcC5kZWZpbml0aW9uO1xuICB9XG5cbiAgb25TdGVwSW5saW5lRHJhZnRDaGFuZ2UoZHJhZnQ6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuc3RlcERlZmluaXRpb25EcmFmdCA9IGRyYWZ0O1xuICB9XG5cbiAgb25TYXZlSW5saW5lU3RlcCgpOiB2b2lkIHtcbiAgICBjb25zdCBzdGVwSWQgPSB0aGlzLmVkaXRpbmdTdGVwSWQ7XG5cbiAgICBpZiAoIXN0ZXBJZCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHBsYW4gPSB0aGlzLmZvY3VzZWRQbGFuO1xuICAgIGNvbnN0IHRyaW1tZWQgPSB0aGlzLnN0ZXBEZWZpbml0aW9uRHJhZnQudHJpbSgpO1xuXG4gICAgaWYgKHBsYW4gJiYgdHJpbW1lZCkge1xuICAgICAgdGhpcy5jb21taXRQbGFucyhcbiAgICAgICAgdGhpcy5wbGFucy5tYXAoKGNhbmRpZGF0ZSkgPT4ge1xuICAgICAgICAgIGlmIChjYW5kaWRhdGUuaWQgIT09IHBsYW4uaWQpIHtcbiAgICAgICAgICAgIHJldHVybiBjYW5kaWRhdGU7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIC4uLmNhbmRpZGF0ZSxcbiAgICAgICAgICAgIHN0ZXBzOiBjYW5kaWRhdGUuc3RlcHMubWFwKChzdGVwKSA9PlxuICAgICAgICAgICAgICBzdGVwLmlkID09PSBzdGVwSWQgPyB7IC4uLnN0ZXAsIGRlZmluaXRpb246IHRyaW1tZWQgfSA6IHN0ZXAsXG4gICAgICAgICAgICApLFxuICAgICAgICAgIH07XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICB9XG5cbiAgICB0aGlzLmVkaXRpbmdTdGVwSWQgPSBudWxsO1xuICB9XG5cbiAgb25DYW5jZWxJbmxpbmVTdGVwKCk6IHZvaWQge1xuICAgIHRoaXMuZWRpdGluZ1N0ZXBJZCA9IG51bGw7XG4gIH1cblxuICBvbk9wZW5FZGl0U3RlcE1vZGFsKHN0ZXA6IFBsYW5TdGVwKTogdm9pZCB7XG4gICAgY29uc3QgcGxhbiA9IHRoaXMuZm9jdXNlZFBsYW47XG5cbiAgICBpZiAoIXBsYW4pIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmVkaXRTdGVwTW9kYWwgPSB7XG4gICAgICBwbGFuSWQ6IHBsYW4uaWQsXG4gICAgICBzdGVwOiB7IC4uLnN0ZXAgfSxcbiAgICB9O1xuICB9XG5cbiAgb25DbG9zZUVkaXRTdGVwTW9kYWwoKTogdm9pZCB7XG4gICAgdGhpcy5lZGl0U3RlcE1vZGFsID0gbnVsbDtcbiAgfVxuXG4gIG9uRWRpdFN0ZXBTdGF0ZUNoYW5nZShzdGF0ZTogRWRpdFN0ZXBNb2RhbFN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy5lZGl0U3RlcE1vZGFsID0gc3RhdGU7XG4gIH1cblxuICBvblNhdmVFZGl0U3RlcE1vZGFsKCk6IHZvaWQge1xuICAgIGNvbnN0IG1vZGFsID0gdGhpcy5lZGl0U3RlcE1vZGFsO1xuXG4gICAgaWYgKCFtb2RhbCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHRyaW1tZWREZWZpbml0aW9uID0gbW9kYWwuc3RlcC5kZWZpbml0aW9uLnRyaW0oKTtcblxuICAgIGlmICghdHJpbW1lZERlZmluaXRpb24pIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmNvbW1pdFBsYW5zKFxuICAgICAgdGhpcy5wbGFucy5tYXAoKHBsYW4pID0+IHtcbiAgICAgICAgaWYgKHBsYW4uaWQgIT09IG1vZGFsLnBsYW5JZCkge1xuICAgICAgICAgIHJldHVybiBwbGFuO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAuLi5wbGFuLFxuICAgICAgICAgIHN0ZXBzOiBwbGFuLnN0ZXBzLm1hcCgoc3RlcCkgPT5cbiAgICAgICAgICAgIHN0ZXAuaWQgPT09IG1vZGFsLnN0ZXAuaWRcbiAgICAgICAgICAgICAgPyB7XG4gICAgICAgICAgICAgICAgICAuLi5zdGVwLFxuICAgICAgICAgICAgICAgICAgZGVmaW5pdGlvbjogdHJpbW1lZERlZmluaXRpb24sXG4gICAgICAgICAgICAgICAgICB0eXBlOiBtb2RhbC5zdGVwLnR5cGUsXG4gICAgICAgICAgICAgICAgICBlc3RpbWF0ZTogbW9kYWwuc3RlcC5lc3RpbWF0ZS50cmltKCkgfHwgJzFoJyxcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIDogc3RlcCxcbiAgICAgICAgICApLFxuICAgICAgICB9O1xuICAgICAgfSksXG4gICAgKTtcblxuICAgIHRoaXMuZWRpdFN0ZXBNb2RhbCA9IG51bGw7XG4gIH1cblxuICAvLyBOZXcgcGxhbiBoYW5kbGVyc1xuICBvbk9wZW5OZXdQbGFuTW9kYWwoKTogdm9pZCB7XG4gICAgdGhpcy5uZXdQbGFuTW9kYWxPcGVuID0gdHJ1ZTtcbiAgfVxuXG4gIG9uQ2xvc2VOZXdQbGFuTW9kYWwoKTogdm9pZCB7XG4gICAgdGhpcy5uZXdQbGFuTW9kYWxPcGVuID0gZmFsc2U7XG4gIH1cblxuICBvbk5ld1BsYW5UZXh0Q2hhbmdlKHRleHQ6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMubmV3UGxhblRleHQgPSB0ZXh0O1xuICB9XG5cbiAgb25DcmVhdGVQbGFuKCk6IHZvaWQge1xuICAgIGNvbnN0IHRyaW1tZWQgPSB0aGlzLm5ld1BsYW5UZXh0LnRyaW0oKTtcblxuICAgIGlmICghdHJpbW1lZCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IG5ld0lkID0gJ3BsYW4tJyArIERhdGUubm93KCk7XG4gICAgY29uc3QgbmV3UGxhbjogUGxhbiA9IHtcbiAgICAgIGlkOiBuZXdJZCxcbiAgICAgIGRlc2NyaXB0aW9uOiB0cmltbWVkLFxuICAgICAgc3RhdHVzOiAnRFJBRlQnLFxuICAgICAgc3RlcHM6IFtdLFxuICAgIH07XG5cbiAgICB0aGlzLmNvbW1pdFBsYW5zKFtuZXdQbGFuLCAuLi50aGlzLnBsYW5zXSk7XG4gICAgdGhpcy5mb2N1c2VkUGxhbklkID0gbmV3SWQ7XG4gICAgdGhpcy5yZWZpbmVtZW50U3RhdGUgPSB7XG4gICAgICAuLi50aGlzLnJlZmluZW1lbnRTdGF0ZSxcbiAgICAgIFtuZXdJZF06IHsgdHVybjogMCB9LFxuICAgIH07XG4gICAgdGhpcy5wbGFuQ29udmVyc2F0aW9ucyA9IHtcbiAgICAgIC4uLnRoaXMucGxhbkNvbnZlcnNhdGlvbnMsXG4gICAgICBbbmV3SWRdOiBbXG4gICAgICAgIHtcbiAgICAgICAgICByb2xlOiAnYXJjaGl0ZWN0JyxcbiAgICAgICAgICB0ZXh0OlxuICAgICAgICAgICAgJ1lvdSBhcmUgc3RhcnRpbmcgYSBuZXcgcGxhbjogJyArXG4gICAgICAgICAgICB0cmltbWVkICtcbiAgICAgICAgICAgICcuXFxuXFxuJyArXG4gICAgICAgICAgICBSRUZJTkVNRU5UX1RVUk5TWzBdLFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9O1xuICAgIHRoaXMubmV3UGxhblRleHQgPSAnJztcbiAgICB0aGlzLm5ld1BsYW5Nb2RhbE9wZW4gPSBmYWxzZTtcbiAgICB0aGlzLmRyYXdlck9wZW4gPSB0cnVlO1xuICB9XG5cbiAgLy8gRGVsZXRlIGNvbmZpcm1hdGlvbiBoYW5kbGVyc1xuICBvbk9wZW5EZWxldGVQbGFuTW9kYWwoKTogdm9pZCB7XG4gICAgY29uc3QgcGxhbiA9IHRoaXMuZm9jdXNlZFBsYW47XG5cbiAgICBpZiAoIXBsYW4pIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmRlbGV0ZU1vZGFsID0ge1xuICAgICAga2luZDogJ3BsYW4nLFxuICAgICAgcGxhbklkOiBwbGFuLmlkLFxuICAgICAgdGl0bGU6ICdEZWxldGUgcGxhbj8nLFxuICAgIH07XG4gIH1cblxuICBvbk9wZW5EZWxldGVTdGVwTW9kYWwoc3RlcElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBwbGFuID0gdGhpcy5mb2N1c2VkUGxhbjtcblxuICAgIGlmICghcGxhbikge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZGVsZXRlTW9kYWwgPSB7XG4gICAgICBraW5kOiAnc3RlcCcsXG4gICAgICBwbGFuSWQ6IHBsYW4uaWQsXG4gICAgICBzdGVwSWQsXG4gICAgICB0aXRsZTogJ0RlbGV0ZSBzdGVwPycsXG4gICAgfTtcbiAgfVxuXG4gIG9uT3BlbkRlbGV0ZUFjY291bnRNb2RhbCgpOiB2b2lkIHtcbiAgICB0aGlzLmRlbGV0ZU1vZGFsID0ge1xuICAgICAga2luZDogJ2FjY291bnQnLFxuICAgICAgdGl0bGU6ICdEZWxldGUgYWNjb3VudD8nLFxuICAgIH07XG4gIH1cblxuICBvbkNsb3NlRGVsZXRlTW9kYWwoKTogdm9pZCB7XG4gICAgdGhpcy5kZWxldGVNb2RhbCA9IG51bGw7XG4gIH1cblxuICBvbkNvbmZpcm1EZWxldGUoKTogdm9pZCB7XG4gICAgY29uc3QgbW9kYWwgPSB0aGlzLmRlbGV0ZU1vZGFsO1xuXG4gICAgaWYgKCFtb2RhbCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChtb2RhbC5raW5kID09PSAncGxhbicpIHtcbiAgICAgIGNvbnN0IHRhcmdldElkID0gbW9kYWwucGxhbklkO1xuICAgICAgdGhpcy5jb21taXRQbGFucyh0aGlzLnBsYW5zLmZpbHRlcigocGxhbikgPT4gcGxhbi5pZCAhPT0gdGFyZ2V0SWQpKTtcblxuICAgICAgaWYgKHRoaXMuZm9jdXNlZFBsYW5JZCA9PT0gdGFyZ2V0SWQpIHtcbiAgICAgICAgdGhpcy5mb2N1c2VkUGxhbklkID0gbnVsbDtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKG1vZGFsLmtpbmQgPT09ICdzdGVwJykge1xuICAgICAgY29uc3QgeyBwbGFuSWQsIHN0ZXBJZCB9ID0gbW9kYWw7XG5cbiAgICAgIHRoaXMuY29tbWl0UGxhbnMoXG4gICAgICAgIHRoaXMucGxhbnMubWFwKChwbGFuKSA9PiB7XG4gICAgICAgICAgaWYgKHBsYW4uaWQgIT09IHBsYW5JZCkge1xuICAgICAgICAgICAgcmV0dXJuIHBsYW47XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgY29uc3QgbmV4dFN0ZXBzID0gcGxhbi5zdGVwcy5maWx0ZXIoKHN0ZXApID0+IHN0ZXAuaWQgIT09IHN0ZXBJZCk7XG4gICAgICAgICAgY29uc3QgbmV4dFBsYW46IFBsYW4gPSB7IC4uLnBsYW4sIHN0ZXBzOiBuZXh0U3RlcHMgfTtcblxuICAgICAgICAgIHJldHVybiB7IC4uLm5leHRQbGFuLCBzdGF0dXM6IGNvbXB1dGVQbGFuU3RhdHVzKG5leHRQbGFuKSB9O1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgfSBlbHNlIGlmIChtb2RhbC5raW5kID09PSAnYWNjb3VudCcpIHtcbiAgICAgIHRoaXMuYWNjb3VudERlbGV0ZWRTaW11bGF0ZWQgPSB0cnVlO1xuICAgIH1cblxuICAgIHRoaXMuZGVsZXRlTW9kYWwgPSBudWxsO1xuICB9XG5cbiAgLy8gU2V0dGluZ3MgaGFuZGxlcnNcbiAgb25CYWNrVG9QbGFucygpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZVZpZXcgPSAncGxhbnMnO1xuICB9XG5cbiAgb25Qcm9maWxlTmFtZUNoYW5nZShuYW1lOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnNldHRpbmdzTmFtZSA9IG5hbWU7XG4gICAgdGhpcy5wcm9maWxlU2F2ZWRNc2cgPSAnJztcbiAgfVxuXG4gIG9uUHJvZmlsZUVtYWlsQ2hhbmdlKGVtYWlsOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnNldHRpbmdzRW1haWwgPSBlbWFpbDtcbiAgICB0aGlzLnByb2ZpbGVTYXZlZE1zZyA9ICcnO1xuICB9XG5cbiAgb25TYXZlUHJvZmlsZSgpOiB2b2lkIHtcbiAgICB0aGlzLnVzZXIgPSB7XG4gICAgICBuYW1lOiB0aGlzLnNldHRpbmdzTmFtZS50cmltKCkgfHwgJ1NhbSBSaXZlcmEnLFxuICAgICAgZW1haWw6IHRoaXMuc2V0dGluZ3NFbWFpbC50cmltKCkgfHwgJ3NhbUBhY3Rpb25zYXJjaGl0ZWN0LmFwcCcsXG4gICAgfTtcbiAgICB0aGlzLnByb2ZpbGVTYXZlZE1zZyA9ICdQcm9maWxlIGNoYW5nZXMgc2F2ZWQuJztcbiAgfVxuXG4gIG9uQ3VycmVudFB3Q2hhbmdlKGN1cnJlbnRQdzogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5jdXJyZW50UHcgPSBjdXJyZW50UHc7XG4gICAgdGhpcy5jbGVhclB3RmVlZGJhY2soKTtcbiAgfVxuXG4gIG9uTmV3UHdDaGFuZ2UobmV3UHc6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMubmV3UHcgPSBuZXdQdztcbiAgICB0aGlzLmNsZWFyUHdGZWVkYmFjaygpO1xuICB9XG5cbiAgb25Db25maXJtTmV3UHdDaGFuZ2UoY29uZmlybU5ld1B3OiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLmNvbmZpcm1OZXdQdyA9IGNvbmZpcm1OZXdQdztcbiAgICB0aGlzLmNsZWFyUHdGZWVkYmFjaygpO1xuICB9XG5cbiAgb25VcGRhdGVQYXNzd29yZCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY3VycmVudFB3LnRyaW0oKSB8fCAhdGhpcy5uZXdQdy50cmltKCkgfHwgIXRoaXMuY29uZmlybU5ld1B3LnRyaW0oKSkge1xuICAgICAgdGhpcy5wd0ZlZWRiYWNrID0ge1xuICAgICAgICB0eXBlOiAnZXJyb3InLFxuICAgICAgICB0ZXh0OiAnQWxsIHBhc3N3b3JkIGZpZWxkcyBhcmUgcmVxdWlyZWQuJyxcbiAgICAgIH07XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMubmV3UHcgIT09IHRoaXMuY29uZmlybU5ld1B3KSB7XG4gICAgICB0aGlzLnB3RmVlZGJhY2sgPSB7XG4gICAgICAgIHR5cGU6ICdlcnJvcicsXG4gICAgICAgIHRleHQ6ICdOZXcgcGFzc3dvcmRzIGRvIG5vdCBtYXRjaC4nLFxuICAgICAgfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnB3RmVlZGJhY2sgPSB7XG4gICAgICB0eXBlOiAnc3VjY2VzcycsXG4gICAgICB0ZXh0OiAnUGFzc3dvcmQgdXBkYXRlZC4nLFxuICAgIH07XG4gICAgdGhpcy5jdXJyZW50UHcgPSAnJztcbiAgICB0aGlzLm5ld1B3ID0gJyc7XG4gICAgdGhpcy5jb25maXJtTmV3UHcgPSAnJztcbiAgfVxuXG4gIC8vIEFyY2hpdGVjdCBkcmF3ZXIgaGFuZGxlcnNcbiAgb25EcmF3ZXJJbnB1dENoYW5nZSh2YWx1ZTogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5kcmF3ZXJJbnB1dCA9IHZhbHVlO1xuICB9XG5cbiAgb25DbG9zZURyYXdlcigpOiB2b2lkIHtcbiAgICB0aGlzLmNsb3NlRHJhd2VyKCk7XG4gIH1cblxuICBvbkRyYXdlclNlbmQoKTogdm9pZCB7XG4gICAgY29uc3QgbWVzc2FnZSA9IHRoaXMuZHJhd2VySW5wdXQudHJpbSgpO1xuXG4gICAgaWYgKCFtZXNzYWdlKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5kcmF3ZXJJbnB1dCA9ICcnO1xuICAgIGNvbnN0IGZvY3VzZWRQbGFuID0gdGhpcy5mb2N1c2VkUGxhbjtcblxuICAgIGlmICghZm9jdXNlZFBsYW4pIHtcbiAgICAgIGNvbnN0IHJlcGx5ID0gQU5BTFlUSUNTX0ZPTExPV1VQU1t0aGlzLmFuYWx5dGljc1R1cm5JZHggJSBBTkFMWVRJQ1NfRk9MTE9XVVBTLmxlbmd0aF07XG4gICAgICB0aGlzLmFuYWx5dGljc01lc3NhZ2VzID0gW1xuICAgICAgICAuLi50aGlzLmFuYWx5dGljc01lc3NhZ2VzLFxuICAgICAgICB7IHJvbGU6ICd5b3UnLCB0ZXh0OiBtZXNzYWdlIH0sXG4gICAgICAgIHsgcm9sZTogJ2FyY2hpdGVjdCcsIHRleHQ6IHJlcGx5IH0sXG4gICAgICBdO1xuICAgICAgdGhpcy5hbmFseXRpY3NUdXJuSWR4ICs9IDE7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgcGxhbklkID0gZm9jdXNlZFBsYW4uaWQ7XG5cbiAgICBpZiAoZm9jdXNlZFBsYW4uc3RhdHVzID09PSAnRFJBRlQnKSB7XG4gICAgICBjb25zdCBjdXJyZW50VHVybiA9IHRoaXMucmVmaW5lbWVudFN0YXRlW3BsYW5JZF0/LnR1cm4gPz8gMDtcbiAgICAgIGNvbnN0IG5leHRUdXJuID0gY3VycmVudFR1cm4gKyAxO1xuICAgICAgY29uc3QgaGlzdG9yeSA9IHRoaXMucGxhbkNvbnZlcnNhdGlvbnNbcGxhbklkXSA/PyBbXTtcblxuICAgICAgaWYgKG5leHRUdXJuIDwgMykge1xuICAgICAgICB0aGlzLnBsYW5Db252ZXJzYXRpb25zID0ge1xuICAgICAgICAgIC4uLnRoaXMucGxhbkNvbnZlcnNhdGlvbnMsXG4gICAgICAgICAgW3BsYW5JZF06IFtcbiAgICAgICAgICAgIC4uLmhpc3RvcnksXG4gICAgICAgICAgICB7IHJvbGU6ICd5b3UnLCB0ZXh0OiBtZXNzYWdlIH0sXG4gICAgICAgICAgICB7IHJvbGU6ICdhcmNoaXRlY3QnLCB0ZXh0OiBSRUZJTkVNRU5UX1RVUk5TW25leHRUdXJuXSB9LFxuICAgICAgICAgIF0sXG4gICAgICAgIH07XG4gICAgICAgIHRoaXMucmVmaW5lbWVudFN0YXRlID0ge1xuICAgICAgICAgIC4uLnRoaXMucmVmaW5lbWVudFN0YXRlLFxuICAgICAgICAgIFtwbGFuSWRdOiB7IHR1cm46IG5leHRUdXJuIH0sXG4gICAgICAgIH07XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBnZW5lcmF0ZWQgPSBnZW5lcmF0ZVJlZmluZWRTdGVwcyhmb2N1c2VkUGxhbi5kZXNjcmlwdGlvbik7XG4gICAgICAgIHRoaXMuY29tbWl0UGxhbnMoXG4gICAgICAgICAgdGhpcy5wbGFucy5tYXAoKHBsYW4pID0+XG4gICAgICAgICAgICBwbGFuLmlkID09PSBwbGFuSWQgPyB7IC4uLnBsYW4sIHN0YXR1czogJ0FjdGl2ZScsIHN0ZXBzOiBnZW5lcmF0ZWQgfSA6IHBsYW4sXG4gICAgICAgICAgKSxcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5wbGFuQ29udmVyc2F0aW9ucyA9IHtcbiAgICAgICAgICAuLi50aGlzLnBsYW5Db252ZXJzYXRpb25zLFxuICAgICAgICAgIFtwbGFuSWRdOiBbXG4gICAgICAgICAgICAuLi5oaXN0b3J5LFxuICAgICAgICAgICAgeyByb2xlOiAneW91JywgdGV4dDogbWVzc2FnZSB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICByb2xlOiAnYXJjaGl0ZWN0JyxcbiAgICAgICAgICAgICAgdGV4dDpcbiAgICAgICAgICAgICAgICAnSSBoYXZlIGNvbnZlcnRlZCB0aGlzIHBsYW4gdG8gQWN0aXZlIGFuZCBzdHJ1Y3R1cmVkIDUgc3RlcHMgZm9yIHlvdS5cXG5cXG5Zb3UgY2FuIGNoZWNrIG9mZiBzdGVwcywgZWRpdCBlc3RpbWF0ZXMgaW5saW5lLCBvciBjb250aW51ZSBkaXNjdXNzaW5nIGFueSBzdGVwIGhlcmUuJyxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgXSxcbiAgICAgICAgfTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGZvbGxvd3VwcyA9IFBMQU5fRk9MTE9XVVBTW3BsYW5JZF0gPz8gREVGQVVMVF9QTEFOX0ZPTExPV1VQUztcbiAgICBjb25zdCB0dXJuSWR4ID0gdGhpcy5wbGFuVHVybklkeFtwbGFuSWRdID8/IDA7XG4gICAgY29uc3QgcmVwbHkgPSBmb2xsb3d1cHNbdHVybklkeCAlIGZvbGxvd3Vwcy5sZW5ndGhdO1xuICAgIGNvbnN0IGhpc3RvcnkgPSB0aGlzLnBsYW5Db252ZXJzYXRpb25zW3BsYW5JZF0gPz8gW107XG5cbiAgICB0aGlzLnBsYW5Db252ZXJzYXRpb25zID0ge1xuICAgICAgLi4udGhpcy5wbGFuQ29udmVyc2F0aW9ucyxcbiAgICAgIFtwbGFuSWRdOiBbXG4gICAgICAgIC4uLmhpc3RvcnksXG4gICAgICAgIHsgcm9sZTogJ3lvdScsIHRleHQ6IG1lc3NhZ2UgfSxcbiAgICAgICAgeyByb2xlOiAnYXJjaGl0ZWN0JywgdGV4dDogcmVwbHkgfSxcbiAgICAgIF0sXG4gICAgfTtcbiAgICB0aGlzLnBsYW5UdXJuSWR4ID0ge1xuICAgICAgLi4udGhpcy5wbGFuVHVybklkeCxcbiAgICAgIFtwbGFuSWRdOiB0dXJuSWR4ICsgMSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuRHJhd2VyKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5mb2N1c2VkUGxhbiAmJiB0aGlzLmFuYWx5dGljc01lc3NhZ2VzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgdGhpcy5hbmFseXRpY3NNZXNzYWdlcyA9IFt0aGlzLmdldEFuYWx5dGljc09wZW5pbmdNZXNzYWdlKCldO1xuICAgIH1cblxuICAgIHRoaXMuZHJhd2VyT3BlbiA9IHRydWU7XG4gIH1cblxuICBwcml2YXRlIGNsb3NlRHJhd2VyKCk6IHZvaWQge1xuICAgIHRoaXMuZHJhd2VyT3BlbiA9IGZhbHNlO1xuXG4gICAgaWYgKCF0aGlzLmZvY3VzZWRQbGFuKSB7XG4gICAgICB0aGlzLmFuYWx5dGljc01lc3NhZ2VzID0gW107XG4gICAgICB0aGlzLmFuYWx5dGljc1R1cm5JZHggPSAwO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZ2V0QW5hbHl0aWNzT3BlbmluZ01lc3NhZ2UoKTogQ2hhdE1lc3NhZ2Uge1xuICAgIGNvbnN0IGFuYWx5dGljcyA9IHRoaXMuYW5hbHl0aWNzO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIHJvbGU6ICdhcmNoaXRlY3QnLFxuICAgICAgdGV4dDpcbiAgICAgICAgJ0Fjcm9zcyAnICtcbiAgICAgICAgYW5hbHl0aWNzLmFsbFBsYW5zQ291bnQgK1xuICAgICAgICAnIHBsYW5zLCB5b3UgaGF2ZSBjb21wbGV0ZWQgJyArXG4gICAgICAgIGFuYWx5dGljcy5kb25lU3RlcHMgK1xuICAgICAgICAnIG9mICcgK1xuICAgICAgICBhbmFseXRpY3MudG90YWxTdGVwcyArXG4gICAgICAgICcgc3RlcHMgKCcgK1xuICAgICAgICBhbmFseXRpY3MuY29tcGxldGlvblBjdCArXG4gICAgICAgICclKSBhbmQgJyArXG4gICAgICAgIGFuYWx5dGljcy5kb25lSG91cnMgK1xuICAgICAgICAnaCBvZiAnICtcbiAgICAgICAgYW5hbHl0aWNzLnRvdGFsSG91cnMgK1xuICAgICAgICAnaCAoJyArXG4gICAgICAgIGFuYWx5dGljcy5ob3Vyc1BjdCArXG4gICAgICAgICclKS5cXG5cXG5TZWxlY3QgYW55IHBsYW4gdG8gcmV2aWV3IGl0cyBzdGVwcyB3aXRoIG1lLCBvciBhc2sgYSBxdWVzdGlvbiBhYm91dCB5b3VyIG92ZXJhbGwgd29ya2xvYWQuJyxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBjbGVhclB3RmVlZGJhY2soKTogdm9pZCB7XG4gICAgdGhpcy5wd0ZlZWRiYWNrID0geyB0eXBlOiAnJywgdGV4dDogJycgfTtcbiAgfVxuXG4gIHByaXZhdGUgY29tbWl0UGxhbnMocGxhbnM6IFBsYW5bXSk6IHZvaWQge1xuICAgIHRoaXMucGxhbnMgPSBwbGFucztcbiAgICB0aGlzLmFuYWx5dGljcyA9IHRoaXMuY29tcHV0ZUFuYWx5dGljcyhwbGFucyk7XG4gIH1cblxuICBwcml2YXRlIGNvbXB1dGVBbmFseXRpY3MocGxhbnM6IFBsYW5bXSk6IEFuYWx5dGljc1N1bW1hcnkge1xuICAgIGxldCB0b3RhbFN0ZXBzID0gMDtcbiAgICBsZXQgZG9uZVN0ZXBzID0gMDtcbiAgICBsZXQgdG90YWxIb3VycyA9IDA7XG4gICAgbGV0IGRvbmVIb3VycyA9IDA7XG4gICAgbGV0IGNvbXBsZXRlZFBsYW5zQ291bnQgPSAwO1xuICAgIGxldCBjb21wbGV0ZWRQbGFuc0hvdXJzID0gMDtcbiAgICBsZXQgbm90Q29tcGxldGVkUGxhbnNDb3VudCA9IDA7XG4gICAgbGV0IG5vdENvbXBsZXRlZFBsYW5zSG91cnMgPSAwO1xuXG4gICAgZm9yIChjb25zdCBwbGFuIG9mIHBsYW5zKSB7XG4gICAgICBjb25zdCBwbGFuU3RlcHMgPSBwbGFuLnN0ZXBzLmxlbmd0aDtcbiAgICAgIGNvbnN0IHBsYW5Eb25lU3RlcHMgPSBwbGFuLnN0ZXBzLmZpbHRlcigoc3RlcCkgPT4gc3RlcC5kb25lKS5sZW5ndGg7XG4gICAgICBjb25zdCBwbGFuSG91cnMgPSBwbGFuLnN0ZXBzLnJlZHVjZShcbiAgICAgICAgKHRvdGFsLCBzdGVwKSA9PiB0b3RhbCArIHBhcnNlSG91cnMoc3RlcC5lc3RpbWF0ZSksXG4gICAgICAgIDAsXG4gICAgICApO1xuICAgICAgY29uc3QgcGxhbkRvbmVIb3VycyA9IHBsYW4uc3RlcHMucmVkdWNlKFxuICAgICAgICAodG90YWwsIHN0ZXApID0+IHRvdGFsICsgKHN0ZXAuZG9uZSA/IHBhcnNlSG91cnMoc3RlcC5lc3RpbWF0ZSkgOiAwKSxcbiAgICAgICAgMCxcbiAgICAgICk7XG5cbiAgICAgIHRvdGFsU3RlcHMgKz0gcGxhblN0ZXBzO1xuICAgICAgZG9uZVN0ZXBzICs9IHBsYW5Eb25lU3RlcHM7XG4gICAgICB0b3RhbEhvdXJzICs9IHBsYW5Ib3VycztcbiAgICAgIGRvbmVIb3VycyArPSBwbGFuRG9uZUhvdXJzO1xuXG4gICAgICBpZiAoY29tcHV0ZVBsYW5TdGF0dXMocGxhbikgPT09ICdDb21wbGV0ZWQnKSB7XG4gICAgICAgIGNvbXBsZXRlZFBsYW5zQ291bnQgKz0gMTtcbiAgICAgICAgY29tcGxldGVkUGxhbnNIb3VycyArPSBwbGFuSG91cnM7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBub3RDb21wbGV0ZWRQbGFuc0NvdW50ICs9IDE7XG4gICAgICAgIG5vdENvbXBsZXRlZFBsYW5zSG91cnMgKz0gcGxhbkhvdXJzO1xuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiB7XG4gICAgICB0b3RhbFN0ZXBzLFxuICAgICAgZG9uZVN0ZXBzLFxuICAgICAgY29tcGxldGlvblBjdDogdG90YWxTdGVwcyA+IDAgPyBNYXRoLnJvdW5kKChkb25lU3RlcHMgLyB0b3RhbFN0ZXBzKSAqIDEwMCkgOiAwLFxuICAgICAgdG90YWxIb3VycyxcbiAgICAgIGRvbmVIb3VycyxcbiAgICAgIGhvdXJzUGN0OiB0b3RhbEhvdXJzID4gMCA/IE1hdGgucm91bmQoKGRvbmVIb3VycyAvIHRvdGFsSG91cnMpICogMTAwKSA6IDAsXG4gICAgICBhbGxQbGFuc0NvdW50OiBwbGFucy5sZW5ndGgsXG4gICAgICBjb21wbGV0ZWRQbGFuc0NvdW50LFxuICAgICAgY29tcGxldGVkUGxhbnNIb3VycyxcbiAgICAgIG5vdENvbXBsZXRlZFBsYW5zQ291bnQsXG4gICAgICBub3RDb21wbGV0ZWRQbGFuc0hvdXJzLFxuICAgIH07XG4gIH1cbn1cbiIsImltcG9ydCB7XG4gIENvbnZlcnNhdGlvbk1hcCxcbiAgRm9sbG93dXBNYXAsXG4gIFBsYW4sXG4gIFBsYW5TdGF0dXMsXG4gIFBsYW5TdGVwLFxuICBVc2VyUHJvZmlsZSxcbn0gZnJvbSAnLi4vbW9kZWxzL2FjdGlvbnMtYXJjaGl0ZWN0Lm1vZGVsJztcblxuZXhwb3J0IGNvbnN0IElOSVRJQUxfVVNFUjogVXNlclByb2ZpbGUgPSB7XG4gIG5hbWU6ICdTYW0gUml2ZXJhJyxcbiAgZW1haWw6ICdzYW1AYWN0aW9uc2FyY2hpdGVjdC5hcHAnLFxufTtcblxuZXhwb3J0IGNvbnN0IElOSVRJQUxfUExBTlM6IFBsYW5bXSA9IFtcbiAge1xuICAgIGlkOiAncGxhbi0xJyxcbiAgICBkZXNjcmlwdGlvbjogJ0xhdW5jaCBhIHBlcnNvbmFsIHBvcnRmb2xpbyBzaXRlJyxcbiAgICBzdGF0dXM6ICdBY3RpdmUnLFxuICAgIHN0ZXBzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAncDEtczEnLFxuICAgICAgICBkZWZpbml0aW9uOiBcIkRlY2lkZSBvbiBwb3J0Zm9saW8ncyBjb3JlIHB1cnBvc2UgKGpvYiBzZWFyY2ggb3IgY2xpZW50IHdvcmspXCIsXG4gICAgICAgIHR5cGU6ICdkZWNpc2lvbicsXG4gICAgICAgIGVzdGltYXRlOiAnMWgnLFxuICAgICAgICBkb25lOiB0cnVlLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdwMS1zMicsXG4gICAgICAgIGRlZmluaXRpb246IFwiU2tldGNoIHRoZSBzaXRlJ3Mgc2l0ZW1hcCBvbiBwYXBlclwiLFxuICAgICAgICB0eXBlOiAndGFzaycsXG4gICAgICAgIGVzdGltYXRlOiAnMmgnLFxuICAgICAgICBkb25lOiB0cnVlLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdwMS1zMycsXG4gICAgICAgIGRlZmluaXRpb246ICdDaG9vc2UgYSBzdGFjayAocGxhaW4gSFRNTCBvciBhIGZyYW1ld29yayknLFxuICAgICAgICB0eXBlOiAnZGVjaXNpb24nLFxuICAgICAgICBlc3RpbWF0ZTogJzFoJyxcbiAgICAgICAgZG9uZTogdHJ1ZSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncDEtczQnLFxuICAgICAgICBkZWZpbml0aW9uOiAnV3JpdGUgZmlyc3QgZHJhZnQgb2YgdGhlIEFib3V0IHBhZ2UnLFxuICAgICAgICB0eXBlOiAndGFzaycsXG4gICAgICAgIGVzdGltYXRlOiAnM2gnLFxuICAgICAgICBkb25lOiBmYWxzZSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncDEtczUnLFxuICAgICAgICBkZWZpbml0aW9uOiAnV2FpdCA0OGgsIHRoZW4gcmV2aXNlIGNvcHkgd2l0aCBmcmVzaCBleWVzJyxcbiAgICAgICAgdHlwZTogJ2RlbGF5JyxcbiAgICAgICAgZXN0aW1hdGU6ICc0OGgnLFxuICAgICAgICBkb25lOiBmYWxzZSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncDEtczYnLFxuICAgICAgICBkZWZpbml0aW9uOiAnU2hpcCB2MSBhbmQgc2hhcmUgd2l0aCAzIHBlb3BsZScsXG4gICAgICAgIHR5cGU6ICdtaWxlc3RvbmUnLFxuICAgICAgICBlc3RpbWF0ZTogJzRoJyxcbiAgICAgICAgZG9uZTogZmFsc2UsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3BsYW4tMicsXG4gICAgZGVzY3JpcHRpb246ICdMZWFybiBjb252ZXJzYXRpb25hbCBTcGFuaXNoJyxcbiAgICBzdGF0dXM6ICdBY3RpdmUnLFxuICAgIHN0ZXBzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAncDItczEnLFxuICAgICAgICBkZWZpbml0aW9uOiAnUGljayBhIGRhaWx5IDE1LW1pbnV0ZSBzbG90IGZvciBwcmFjdGljZScsXG4gICAgICAgIHR5cGU6ICdkZWNpc2lvbicsXG4gICAgICAgIGVzdGltYXRlOiAnMWgnLFxuICAgICAgICBkb25lOiB0cnVlLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdwMi1zMicsXG4gICAgICAgIGRlZmluaXRpb246ICdDaG9vc2Ugb25lIG1haW4gbGVhcm5pbmcgcmVzb3VyY2UnLFxuICAgICAgICB0eXBlOiAnZGVjaXNpb24nLFxuICAgICAgICBlc3RpbWF0ZTogJzFoJyxcbiAgICAgICAgZG9uZTogdHJ1ZSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncDItczMnLFxuICAgICAgICBkZWZpbml0aW9uOiAnQ29tcGxldGUgZmlyc3QgNSBsZXNzb25zJyxcbiAgICAgICAgdHlwZTogJ3Rhc2snLFxuICAgICAgICBlc3RpbWF0ZTogJzVoJyxcbiAgICAgICAgZG9uZTogdHJ1ZSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncDItczQnLFxuICAgICAgICBkZWZpbml0aW9uOiAnQm9vayBhIHRyaWFsIGxlc3NvbiB3aXRoIGEgdHV0b3InLFxuICAgICAgICB0eXBlOiAndGFzaycsXG4gICAgICAgIGVzdGltYXRlOiAnMWgnLFxuICAgICAgICBkb25lOiBmYWxzZSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncDItczUnLFxuICAgICAgICBkZWZpbml0aW9uOiAnSGF2ZSBmaXJzdCAzMC1taW51dGUgY29udmVyc2F0aW9uJyxcbiAgICAgICAgdHlwZTogJ21pbGVzdG9uZScsXG4gICAgICAgIGVzdGltYXRlOiAnMWgnLFxuICAgICAgICBkb25lOiBmYWxzZSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncDItczYnLFxuICAgICAgICBkZWZpbml0aW9uOiAnUmV2aWV3IHByb2dyZXNzIGFuZCBhZGp1c3QgcGxhbicsXG4gICAgICAgIHR5cGU6ICdkZWNpc2lvbicsXG4gICAgICAgIGVzdGltYXRlOiAnMWgnLFxuICAgICAgICBkb25lOiBmYWxzZSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAncGxhbi0zJyxcbiAgICBkZXNjcmlwdGlvbjogJ1BsYW4gdGhlIFEzIHRlYW0gb2Zmc2l0ZScsXG4gICAgc3RhdHVzOiAnQ29tcGxldGVkJyxcbiAgICBzdGVwczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3AzLXMxJyxcbiAgICAgICAgZGVmaW5pdGlvbjogJ0NvbGxlY3QgZGF0ZSBwcmVmZXJlbmNlcyBmcm9tIHRoZSB0ZWFtJyxcbiAgICAgICAgdHlwZTogJ3Rhc2snLFxuICAgICAgICBlc3RpbWF0ZTogJzFoJyxcbiAgICAgICAgZG9uZTogdHJ1ZSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncDMtczInLFxuICAgICAgICBkZWZpbml0aW9uOiAnU2V0IGJ1ZGdldCB3aXRoIGZpbmFuY2UnLFxuICAgICAgICB0eXBlOiAndGFzaycsXG4gICAgICAgIGVzdGltYXRlOiAnMmgnLFxuICAgICAgICBkb25lOiB0cnVlLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdwMy1zMycsXG4gICAgICAgIGRlZmluaXRpb246ICdTaG9ydGxpc3QgMyB2ZW51ZXMnLFxuICAgICAgICB0eXBlOiAndGFzaycsXG4gICAgICAgIGVzdGltYXRlOiAnM2gnLFxuICAgICAgICBkb25lOiB0cnVlLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdwMy1zNCcsXG4gICAgICAgIGRlZmluaXRpb246ICdQaWNrIHRoZSB2ZW51ZSBhbmQgYm9vaycsXG4gICAgICAgIHR5cGU6ICdtaWxlc3RvbmUnLFxuICAgICAgICBlc3RpbWF0ZTogJzFoJyxcbiAgICAgICAgZG9uZTogdHJ1ZSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncDMtczUnLFxuICAgICAgICBkZWZpbml0aW9uOiAnU2hhcmUgZmluYWwgYWdlbmRhJyxcbiAgICAgICAgdHlwZTogJ3Rhc2snLFxuICAgICAgICBlc3RpbWF0ZTogJzFoJyxcbiAgICAgICAgZG9uZTogdHJ1ZSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBJTklUSUFMX1BMQU5fQ09OVkVSU0FUSU9OUzogQ29udmVyc2F0aW9uTWFwID0ge1xuICAncGxhbi0xJzogW1xuICAgIHtcbiAgICAgIHJvbGU6ICdhcmNoaXRlY3QnLFxuICAgICAgdGV4dDogXCJZb3UgYXJlIGhhbGZ3YXkgdGhyb3VnaCBMYXVuY2ggYSBwZXJzb25hbCBwb3J0Zm9saW8gc2l0ZSB3aXRoIDMgb2YgNiBzdGVwcyBjb21wbGV0ZS5cXG5cXG5UaGUgY29yZSBkZWNpc2lvbnMgYW5kIHNpdGVtYXAgYXJlIGxvY2tlZC4gTmV4dCB1cCBpcyBkcmFmdGluZyB0aGUgQWJvdXQgcGFnZSAoM2gpIGJlZm9yZSB0aGUgNDhoIHJldmlzaW9uIGRlbGF5LiBXaGF0IHdvdWxkIHlvdSBsaWtlIHRvIHdvcmsgdGhyb3VnaD9cIixcbiAgICB9LFxuICBdLFxuICAncGxhbi0yJzogW1xuICAgIHtcbiAgICAgIHJvbGU6ICdhcmNoaXRlY3QnLFxuICAgICAgdGV4dDogXCJZb3UgaGF2ZSBjb21wbGV0ZWQgdGhlIGZpcnN0IDMgc3RlcHMgb2YgTGVhcm4gY29udmVyc2F0aW9uYWwgU3BhbmlzaCwgaW5jbHVkaW5nIHRoZSBpbml0aWFsIDUgbGVzc29ucy5cXG5cXG5Cb29raW5nIGEgdHJpYWwgdHV0b3IgbGVzc29uICgxaCkgaXMgdGhlIG5leHQgY29uY3JldGUgc3RlcCB0b3dhcmQgeW91ciBmaXJzdCAzMC1taW51dGUgY29udmVyc2F0aW9uLiBXYW50IHRvIGFkanVzdCB0aGUgcGFjZSBvciBwcmVwYXJlIGZvciB0aGF0IHNlc3Npb24/XCIsXG4gICAgfSxcbiAgXSxcbiAgJ3BsYW4tMyc6IFtcbiAgICB7XG4gICAgICByb2xlOiAnYXJjaGl0ZWN0JyxcbiAgICAgIHRleHQ6ICdQbGFuIHRoZSBRMyB0ZWFtIG9mZnNpdGUgaXMgbWFya2VkIENvbXBsZXRlZCB3aXRoIGFsbCA1IHN0ZXBzIGNoZWNrZWQgb2ZmLlxcblxcbklmIGFueXRoaW5nIGNoYW5nZWQgYWZ0ZXIgc2hhcmluZyB0aGUgZmluYWwgYWdlbmRhLCB5b3UgY2FuIHJlb3BlbiBhIHN0ZXAgb3IgYXNrIG1lIHRvIGhlbHAgcmV2aWV3IGZvbGxvdy11cCBpdGVtcy4nLFxuICAgIH0sXG4gIF0sXG59O1xuXG5leHBvcnQgY29uc3QgQU5BTFlUSUNTX0ZPTExPV1VQUzogc3RyaW5nW10gPSBbXG4gICdNb3N0IG9mIHlvdXIgcmVtYWluaW5nIGhvdXJzIHNpdCBpbiB0aGUgNDhoIGNvcHktcmV2aXNpb24gZGVsYXkgb24geW91ciBwb3J0Zm9saW8gcGxhbi4gU2VwYXJhdGluZyBhY3RpdmUgd29yayBmcm9tIHdhaXQgdGltZSBrZWVwcyB5b3VyIGRhaWx5IHdvcmtsb2FkIHJlYWxpc3RpYy4nLFxuICAnWW91ciBjb21wbGV0aW9uIHJhdGUgYWNyb3NzIGFjdGl2ZSBwbGFucyBpcyBzdGVhZHkuIEZvY3VzaW5nIG9uIHRoZSAzaCBBYm91dCBwYWdlIGRyYWZ0IHdpbGwgdW5sb2NrIHRoZSByZXN0IG9mIHlvdXIgcG9ydGZvbGlvIHNlcXVlbmNlLicsXG4gICdZb3UgaGF2ZSBvbmUgY29tcGxldGVkIHBsYW4gYW5kIHR3byBhY3RpdmUgcGxhbnMuIEtlZXBpbmcgYWN0aXZlIHBsYW5zIHRvIHR3byBvciB0aHJlZSBwcmV2ZW50cyBjb250ZXh0IHN3aXRjaGluZy4nLFxuXTtcblxuZXhwb3J0IGNvbnN0IFBMQU5fRk9MTE9XVVBTOiBGb2xsb3d1cE1hcCA9IHtcbiAgJ3BsYW4tMSc6IFtcbiAgICAnS2VlcCB0aGUgQWJvdXQgcGFnZSBkcmFmdCB0byB0aHJlZSBzaG9ydCBwYXJhZ3JhcGhzOiB3aGF0IHlvdSBidWlsZCwgd2hvIHlvdSBoYXZlIHdvcmtlZCB3aXRoLCBhbmQgaG93IHRvIHJlYWNoIHlvdS4nLFxuICAgICdVc2luZyB0aGUgNDhoIGRlbGF5IHN0ZXAgaW50ZW50aW9uYWxseSBwcmV2ZW50cyBvdmVyLWVkaXRpbmcgaW4gb25lIHNpdHRpbmcuIFNoaXAgdjEgb25jZSB0aG9zZSB0aHJlZSBwYXJhZ3JhcGhzIHJlYWQgY2xlYW5seS4nLFxuICBdLFxuICAncGxhbi0yJzogW1xuICAgICdGb3IgeW91ciB0cmlhbCB0dXRvciBsZXNzb24sIHByZXBhcmUgYSAyLW1pbnV0ZSBpbnRyb2R1Y3Rpb24gYWJvdXQgeW91ciB3b3JrIGFuZCBhc2sgdGhlIHR1dG9yIHRvIGNvcnJlY3Qgb25seSBtYWpvciByZWN1cnJpbmcgZXJyb3JzLicsXG4gICAgJ0NvbnNpc3RlbmN5IGJlYXRzIHNlc3Npb24gbGVuZ3RoIGhlcmUuIFByb3RlY3QgdGhlIGRhaWx5IDE1LW1pbnV0ZSBzbG90IGV2ZW4gb24gYnVzeSBkYXlzLicsXG4gIF0sXG4gICdwbGFuLTMnOiBbXG4gICAgJ1NpbmNlIGFsbCA1IHN0ZXBzIGFyZSBjb21wbGV0ZSwgY29uc2lkZXIgY2FwdHVyaW5nIGEgYnJpZWYgcG9zdC1vZmZzaXRlIG5vdGUgb24gd2hhdCB3b3JrZWQgZm9yIFE0IHBsYW5uaW5nLicsXG4gIF0sXG59O1xuXG5leHBvcnQgY29uc3QgREVGQVVMVF9QTEFOX0ZPTExPV1VQUzogc3RyaW5nW10gPSBbXG4gICdGb2N1cyBvbiB0aGUgbmV4dCB1bmNoZWNrZWQgc3RlcCBpbiB0aGlzIHBsYW4gYW5kIGtlZXAgdGhlIHNjb3BlIHNtYWxsIGVub3VnaCB0byBmaW5pc2ggaW4gb25lIHNpdHRpbmcuJyxcbiAgJ0lmIGEgc3RlcCBmZWVscyBibG9ja2VkLCBzcGxpdCB0aGUgZGVjaXNpb24gZnJvbSB0aGUgZXhlY3V0aW9uIHNvIHlvdSBjYW4gbW92ZSBmb3J3YXJkIGNsZWFubHkuJyxcbl07XG5cbmV4cG9ydCBjb25zdCBSRUZJTkVNRU5UX1RVUk5TOiBzdHJpbmdbXSA9IFtcbiAgJ0dvdCBpdC4gQmVmb3JlIEkgYnJlYWsgdGhpcyBpbnRvIHN0ZXBzLCB3aGF0IGlzIHRoZSBzaW5nbGUgY29uY3JldGUgb3V0Y29tZSB0aGF0IHRlbGxzIHlvdSB0aGlzIHBsYW4gaXMgZG9uZT8nLFxuICAnSGVscGZ1bC4gQXJlIHRoZXJlIGFueSBmaXhlZCBkZWFkbGluZXMsIGRlcGVuZGVuY2llcywgb3Igd2FpdGluZyBwZXJpb2RzIHdlIHNob3VsZCBhY2NvdW50IGZvcj8nLFxuICAnVW5kZXJzdG9vZC4gSSBoYXZlIGVub3VnaCB0byBzdHJ1Y3R1cmUgdGhpcyBjbGVhbmx5LiBHZW5lcmF0aW5nIHlvdXIgNS1zdGVwIGFjdGlvbiBwbGFuIG5vdyBhbmQgc3dpdGNoaW5nIGl0IHRvIEFjdGl2ZS4nLFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIHBhcnNlSG91cnMoZXN0aW1hdGVTdHI6IHN0cmluZyk6IG51bWJlciB7XG4gIGlmICghZXN0aW1hdGVTdHIpIHtcbiAgICByZXR1cm4gMDtcbiAgfVxuXG4gIGNvbnN0IG1hdGNoID0gU3RyaW5nKGVzdGltYXRlU3RyKS5tYXRjaCgvKFxcZCsoPzpcXC5cXGQrKT8pLyk7XG4gIHJldHVybiBtYXRjaCA/IHBhcnNlRmxvYXQobWF0Y2hbMV0pIDogMDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNvbXB1dGVQbGFuU3RhdHVzKHBsYW46IFBsYW4pOiBQbGFuU3RhdHVzIHtcbiAgaWYgKHBsYW4uc3RhdHVzID09PSAnRFJBRlQnKSB7XG4gICAgcmV0dXJuICdEUkFGVCc7XG4gIH1cblxuICBpZiAocGxhbi5zdGVwcy5sZW5ndGggPiAwICYmIHBsYW4uc3RlcHMuZXZlcnkoKHN0ZXApID0+IHN0ZXAuZG9uZSkpIHtcbiAgICByZXR1cm4gJ0NvbXBsZXRlZCc7XG4gIH1cblxuICByZXR1cm4gJ0FjdGl2ZSc7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZW5lcmF0ZVJlZmluZWRTdGVwcyhkZXNjcmlwdGlvbjogc3RyaW5nKTogUGxhblN0ZXBbXSB7XG4gIGNvbnN0IGNsZWFuRGVzYyA9IChkZXNjcmlwdGlvbiB8fCAndGhpcyBwbGFuJykudHJpbSgpO1xuICBjb25zdCBzaG9ydFRvcGljID1cbiAgICBjbGVhbkRlc2MubGVuZ3RoID4gNDggPyBjbGVhbkRlc2Muc2xpY2UoMCwgNDUpICsgJy4uLicgOiBjbGVhbkRlc2M7XG4gIGNvbnN0IHN0YW1wID0gRGF0ZS5ub3coKTtcblxuICBjb25zdCBnZW5lcmF0ZWQ6IEFycmF5PE9taXQ8UGxhblN0ZXAsICdpZCc+PiA9IFtcbiAgICB7XG4gICAgICBkZWZpbml0aW9uOiAnRGVmaW5lIHNjb3BlIGFuZCBzdWNjZXNzIGNyaXRlcmlhIGZvcjogJyArIHNob3J0VG9waWMsXG4gICAgICB0eXBlOiAnZGVjaXNpb24nLFxuICAgICAgZXN0aW1hdGU6ICcxaCcsXG4gICAgICBkb25lOiBmYWxzZSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGRlZmluaXRpb246ICdHYXRoZXIgcmVxdWlyZWQgbWF0ZXJpYWxzLCByZWZlcmVuY2VzLCBhbmQgY29uc3RyYWludHMnLFxuICAgICAgdHlwZTogJ3Rhc2snLFxuICAgICAgZXN0aW1hdGU6ICcyaCcsXG4gICAgICBkb25lOiBmYWxzZSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGRlZmluaXRpb246ICdDb21wbGV0ZSB0aGUgZmlyc3Qgd29ya2luZyBkcmFmdCBvciBjb3JlIGV4ZWN1dGlvbiBwYXNzJyxcbiAgICAgIHR5cGU6ICd0YXNrJyxcbiAgICAgIGVzdGltYXRlOiAnM2gnLFxuICAgICAgZG9uZTogZmFsc2UsXG4gICAgfSxcbiAgICB7XG4gICAgICBkZWZpbml0aW9uOiAnUGF1c2UgMjRoIGJlZm9yZSBmaW5hbCByZXZpZXcgd2l0aCBmcmVzaCBleWVzJyxcbiAgICAgIHR5cGU6ICdkZWxheScsXG4gICAgICBlc3RpbWF0ZTogJzI0aCcsXG4gICAgICBkb25lOiBmYWxzZSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGRlZmluaXRpb246ICdGaW5hbGl6ZSBhbmQgZGVsaXZlciBjb21wbGV0ZWQgb3V0Y29tZScsXG4gICAgICB0eXBlOiAnbWlsZXN0b25lJyxcbiAgICAgIGVzdGltYXRlOiAnMmgnLFxuICAgICAgZG9uZTogZmFsc2UsXG4gICAgfSxcbiAgXTtcblxuICByZXR1cm4gZ2VuZXJhdGVkLm1hcCgoc3RlcCwgaW5kZXgpID0+ICh7XG4gICAgaWQ6ICdnZW4tJyArIHN0YW1wICsgJy0nICsgKGluZGV4ICsgMSksXG4gICAgLi4uc3RlcCxcbiAgfSkpO1xufVxuIiwiaW1wb3J0IHsgQ29tcG9uZW50LCBFdmVudEVtaXR0ZXIsIElucHV0LCBPdXRwdXQgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcbmltcG9ydCB7IE5nQ2xhc3MgfSBmcm9tICdAYW5ndWxhci9jb21tb24nO1xuaW1wb3J0IHsgQXV0aFRhYiB9IGZyb20gJy4uLy4uL21vZGVscy9hY3Rpb25zLWFyY2hpdGVjdC5tb2RlbCc7XG5cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ2FwcC1hdXRoLXZpZXcnLFxuICBzdGFuZGFsb25lOiB0cnVlLFxuICBpbXBvcnRzOiBbTmdDbGFzc10sXG4gIHN0eWxlczogW1xuICAgIGBcbiAgICAgIDpob3N0IHtcbiAgICAgICAgZGlzcGxheTogYmxvY2s7XG4gICAgICB9XG4gICAgYCxcbiAgXSxcbiAgdGVtcGxhdGU6IGBcbiAgICA8ZGl2XG4gICAgICBjbGFzcz1cIm1pbi1oLXNjcmVlbiBiZy1iZy1jYW52YXMgZmxleCBmbGV4LWNvbCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgcHgtcy0xNiBweS1zLTMyXCJcbiAgICA+XG4gICAgICA8ZGl2IGNsYXNzPVwidy1mdWxsIG1heC13LVszODBweF1cIj5cbiAgICAgICAgPGgxIGNsYXNzPVwiZm9udC1kaXNwbGF5IHRleHQtZGlzcGxheSB0ZXh0LXRleHQtcHJpbWFyeSB0ZXh0LWNlbnRlciBtYi1zLTI0XCI+XG4gICAgICAgICAgQWN0aW9ucyBBcmNoaXRlY3RcbiAgICAgICAgPC9oMT5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwiYmctYmctc3VyZmFjZSBib3JkZXIgYm9yZGVyLWJvcmRlci1zdWJ0bGUgcm91bmRlZC1jYXJkIHAtcy0zMlwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGJvcmRlci1iIGJvcmRlci1ib3JkZXItc3VidGxlIG1iLXMtMjRcIj5cbiAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAgIChjbGljayk9XCJvblRhYlNlbGVjdCgnc2lnbmluJylcIlxuICAgICAgICAgICAgICBbbmdDbGFzc109XCJcbiAgICAgICAgICAgICAgICB0YWIgPT09ICdzaWduaW4nXG4gICAgICAgICAgICAgICAgICA/ICd0ZXh0LXRleHQtcHJpbWFyeSBib3JkZXItdGV4dC1wcmltYXJ5IC1tYi1weCdcbiAgICAgICAgICAgICAgICAgIDogJ3RleHQtdGV4dC10ZXJ0aWFyeSBib3JkZXItdHJhbnNwYXJlbnQgaG92ZXI6dGV4dC10ZXh0LXNlY29uZGFyeSdcbiAgICAgICAgICAgICAgXCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJwYi1zLTEyIG1yLXMtMjQgdGV4dC1ib2R5LW1lZGl1bSBmb250LWJvZHkgY3Vyc29yLXBvaW50ZXIgYm9yZGVyLWJcIlxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICBTaWduIGluXG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAgIChjbGljayk9XCJvblRhYlNlbGVjdCgnc2lnbnVwJylcIlxuICAgICAgICAgICAgICBbbmdDbGFzc109XCJcbiAgICAgICAgICAgICAgICB0YWIgPT09ICdzaWdudXAnXG4gICAgICAgICAgICAgICAgICA/ICd0ZXh0LXRleHQtcHJpbWFyeSBib3JkZXItdGV4dC1wcmltYXJ5IC1tYi1weCdcbiAgICAgICAgICAgICAgICAgIDogJ3RleHQtdGV4dC10ZXJ0aWFyeSBib3JkZXItdHJhbnNwYXJlbnQgaG92ZXI6dGV4dC10ZXh0LXNlY29uZGFyeSdcbiAgICAgICAgICAgICAgXCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJwYi1zLTEyIHRleHQtYm9keS1tZWRpdW0gZm9udC1ib2R5IGN1cnNvci1wb2ludGVyIGJvcmRlci1iXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgU2lnbiB1cFxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8Zm9ybSAoc3VibWl0KT1cIm9uU3VibWl0KCRldmVudClcIiBjbGFzcz1cImZsZXggZmxleC1jb2wgZ2FwLXMtMTZcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGZsZXgtY29sIGdhcC1zLThcIj5cbiAgICAgICAgICAgICAgPGxhYmVsXG4gICAgICAgICAgICAgICAgZm9yPVwiYXV0aC1lbWFpbFwiXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJmb250LWxhYmVsIHRleHQtbGFiZWwgdXBwZXJjYXNlIHRleHQtdGV4dC1zZWNvbmRhcnlcIlxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgRW1haWxcbiAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgaWQ9XCJhdXRoLWVtYWlsXCJcbiAgICAgICAgICAgICAgICB0eXBlPVwiZW1haWxcIlxuICAgICAgICAgICAgICAgIFt2YWx1ZV09XCJlbWFpbFwiXG4gICAgICAgICAgICAgICAgKGlucHV0KT1cIm9uRW1haWxJbnB1dCgkZXZlbnQpXCJcbiAgICAgICAgICAgICAgICBjbGFzcz1cImgtcy00MCBiZy1iZy1zdXJmYWNlIGJvcmRlciBib3JkZXItYm9yZGVyLWRlZmF1bHQgcm91bmRlZC1jb250cm9sIHB4LVsxNHB4XSB0ZXh0LWJvZHkgdGV4dC10ZXh0LXByaW1hcnkgZm9jdXM6Ym9yZGVyLXRleHQtcHJpbWFyeSBmb2N1czpvdXRsaW5lLW5vbmVcIlxuICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGZsZXgtY29sIGdhcC1zLThcIj5cbiAgICAgICAgICAgICAgPGxhYmVsXG4gICAgICAgICAgICAgICAgZm9yPVwiYXV0aC1wYXNzd29yZFwiXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJmb250LWxhYmVsIHRleHQtbGFiZWwgdXBwZXJjYXNlIHRleHQtdGV4dC1zZWNvbmRhcnlcIlxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgUGFzc3dvcmRcbiAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgaWQ9XCJhdXRoLXBhc3N3b3JkXCJcbiAgICAgICAgICAgICAgICB0eXBlPVwicGFzc3dvcmRcIlxuICAgICAgICAgICAgICAgIFt2YWx1ZV09XCJwYXNzd29yZFwiXG4gICAgICAgICAgICAgICAgKGlucHV0KT1cIm9uUGFzc3dvcmRJbnB1dCgkZXZlbnQpXCJcbiAgICAgICAgICAgICAgICBjbGFzcz1cImgtcy00MCBiZy1iZy1zdXJmYWNlIGJvcmRlciBib3JkZXItYm9yZGVyLWRlZmF1bHQgcm91bmRlZC1jb250cm9sIHB4LVsxNHB4XSB0ZXh0LWJvZHkgdGV4dC10ZXh0LXByaW1hcnkgZm9jdXM6Ym9yZGVyLXRleHQtcHJpbWFyeSBmb2N1czpvdXRsaW5lLW5vbmVcIlxuICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIEBpZiAodGFiID09PSAnc2lnbnVwJykge1xuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBmbGV4LWNvbCBnYXAtcy04XCI+XG4gICAgICAgICAgICAgICAgPGxhYmVsXG4gICAgICAgICAgICAgICAgICBmb3I9XCJhdXRoLWNvbmZpcm1cIlxuICAgICAgICAgICAgICAgICAgY2xhc3M9XCJmb250LWxhYmVsIHRleHQtbGFiZWwgdXBwZXJjYXNlIHRleHQtdGV4dC1zZWNvbmRhcnlcIlxuICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgIENvbmZpcm0gcGFzc3dvcmRcbiAgICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgaWQ9XCJhdXRoLWNvbmZpcm1cIlxuICAgICAgICAgICAgICAgICAgdHlwZT1cInBhc3N3b3JkXCJcbiAgICAgICAgICAgICAgICAgIFt2YWx1ZV09XCJjb25maXJtUGFzc3dvcmRcIlxuICAgICAgICAgICAgICAgICAgKGlucHV0KT1cIm9uQ29uZmlybVBhc3N3b3JkSW5wdXQoJGV2ZW50KVwiXG4gICAgICAgICAgICAgICAgICBjbGFzcz1cImgtcy00MCBiZy1iZy1zdXJmYWNlIGJvcmRlciBib3JkZXItYm9yZGVyLWRlZmF1bHQgcm91bmRlZC1jb250cm9sIHB4LVsxNHB4XSB0ZXh0LWJvZHkgdGV4dC10ZXh0LXByaW1hcnkgZm9jdXM6Ym9yZGVyLXRleHQtcHJpbWFyeSBmb2N1czpvdXRsaW5lLW5vbmVcIlxuICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBAaWYgKGVycm9yKSB7XG4gICAgICAgICAgICAgIDxwIGNsYXNzPVwidGV4dC1ib2R5LXNtIHRleHQtZGFuZ2VyLXRleHRcIj57eyBlcnJvciB9fTwvcD5cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgICB0eXBlPVwic3VibWl0XCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJ3LWZ1bGwgaC1zLTQwIG10LXMtOCBiZy1hY2NlbnQtYmFzZSBob3ZlcjpiZy1hY2NlbnQtaG92ZXIgYWN0aXZlOmJnLWFjY2VudC1hY3RpdmUgdGV4dC10ZXh0LXByaW1hcnkgdGV4dC1ib2R5LW1lZGl1bSBmb250LWJvZHkgcm91bmRlZC1jb250cm9sIGN1cnNvci1wb2ludGVyXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAge3sgdGFiID09PSAnc2lnbmluJyA/ICdTaWduIGluJyA6ICdTaWduIHVwJyB9fVxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPC9mb3JtPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICBgLFxufSlcbmV4cG9ydCBjbGFzcyBBdXRoVmlld0NvbXBvbmVudCB7XG4gIEBJbnB1dCh7IHJlcXVpcmVkOiB0cnVlIH0pIHRhYiE6IEF1dGhUYWI7XG4gIEBJbnB1dCh7IHJlcXVpcmVkOiB0cnVlIH0pIGVtYWlsITogc3RyaW5nO1xuICBASW5wdXQoeyByZXF1aXJlZDogdHJ1ZSB9KSBwYXNzd29yZCE6IHN0cmluZztcbiAgQElucHV0KHsgcmVxdWlyZWQ6IHRydWUgfSkgY29uZmlybVBhc3N3b3JkITogc3RyaW5nO1xuICBASW5wdXQoeyByZXF1aXJlZDogdHJ1ZSB9KSBlcnJvciE6IHN0cmluZztcblxuICBAT3V0cHV0KCkgcmVhZG9ubHkgdGFiQ2hhbmdlID0gbmV3IEV2ZW50RW1pdHRlcjxBdXRoVGFiPigpO1xuICBAT3V0cHV0KCkgcmVhZG9ubHkgZW1haWxDaGFuZ2UgPSBuZXcgRXZlbnRFbWl0dGVyPHN0cmluZz4oKTtcbiAgQE91dHB1dCgpIHJlYWRvbmx5IHBhc3N3b3JkQ2hhbmdlID0gbmV3IEV2ZW50RW1pdHRlcjxzdHJpbmc+KCk7XG4gIEBPdXRwdXQoKSByZWFkb25seSBjb25maXJtUGFzc3dvcmRDaGFuZ2UgPSBuZXcgRXZlbnRFbWl0dGVyPHN0cmluZz4oKTtcbiAgQE91dHB1dCgpIHJlYWRvbmx5IHN1Ym1pdHRlZCA9IG5ldyBFdmVudEVtaXR0ZXI8dm9pZD4oKTtcblxuICBvblRhYlNlbGVjdCh0YWI6IEF1dGhUYWIpOiB2b2lkIHtcbiAgICB0aGlzLnRhYkNoYW5nZS5lbWl0KHRhYik7XG4gIH1cblxuICBvbkVtYWlsSW5wdXQoZXZlbnQ6IEV2ZW50KTogdm9pZCB7XG4gICAgdGhpcy5lbWFpbENoYW5nZS5lbWl0KChldmVudC50YXJnZXQgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUpO1xuICB9XG5cbiAgb25QYXNzd29yZElucHV0KGV2ZW50OiBFdmVudCk6IHZvaWQge1xuICAgIHRoaXMucGFzc3dvcmRDaGFuZ2UuZW1pdCgoZXZlbnQudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlKTtcbiAgfVxuXG4gIG9uQ29uZmlybVBhc3N3b3JkSW5wdXQoZXZlbnQ6IEV2ZW50KTogdm9pZCB7XG4gICAgdGhpcy5jb25maXJtUGFzc3dvcmRDaGFuZ2UuZW1pdCgoZXZlbnQudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlKTtcbiAgfVxuXG4gIG9uU3VibWl0KGV2ZW50OiBFdmVudCk6IHZvaWQge1xuICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgdGhpcy5zdWJtaXR0ZWQuZW1pdCgpO1xuICB9XG59XG4iLCJpbXBvcnQgeyBDb21wb25lbnQsIEV2ZW50RW1pdHRlciwgSW5wdXQsIE91dHB1dCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgTmdDbGFzcyB9IGZyb20gJ0Bhbmd1bGFyL2NvbW1vbic7XG5pbXBvcnQgeyBBY3RpdmVWaWV3IH0gZnJvbSAnLi4vLi4vbW9kZWxzL2FjdGlvbnMtYXJjaGl0ZWN0Lm1vZGVsJztcblxuQENvbXBvbmVudCh7XG4gIHNlbGVjdG9yOiAnYXBwLWhlYWRlcicsXG4gIHN0YW5kYWxvbmU6IHRydWUsXG4gIGltcG9ydHM6IFtOZ0NsYXNzXSxcbiAgc3R5bGVzOiBbXG4gICAgYFxuICAgICAgOmhvc3Qge1xuICAgICAgICBkaXNwbGF5OiBibG9jaztcbiAgICAgICAgcG9zaXRpb246IHN0aWNreTtcbiAgICAgICAgdG9wOiAwO1xuICAgICAgICB6LWluZGV4OiAyMDtcbiAgICAgIH1cbiAgICBgLFxuICBdLFxuICB0ZW1wbGF0ZTogYFxuICAgIDxoZWFkZXIgY2xhc3M9XCJoLXMtNjQgYmctYmctc3VyZmFjZSBib3JkZXItYiBib3JkZXItYm9yZGVyLXN1YnRsZVwiPlxuICAgICAgPGRpdlxuICAgICAgICBjbGFzcz1cIm1heC13LVsxMjAwcHhdIG14LWF1dG8gaC1mdWxsIHB4LXMtMTYgc206cHgtcy0zMiBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gZ2FwLXMtOFwiXG4gICAgICA+XG4gICAgICAgIDxidXR0b25cbiAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAoY2xpY2spPVwid29yZG1hcmtDbGljay5lbWl0KClcIlxuICAgICAgICAgIGNsYXNzPVwiZm9udC13b3JkbWFyayB0ZXh0LXdvcmRtYXJrIHRleHQtdGV4dC1wcmltYXJ5IHdoaXRlc3BhY2Utbm93cmFwIGN1cnNvci1wb2ludGVyIGJnLXRyYW5zcGFyZW50IGJvcmRlci0wIHAtMFwiXG4gICAgICAgID5cbiAgICAgICAgICBBY3Rpb25zIEFyY2hpdGVjdFxuICAgICAgICA8L2J1dHRvbj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBpdGVtcy1jZW50ZXIgZ2FwLXMtNCBzbTpnYXAtcy04XCI+XG4gICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAoY2xpY2spPVwiYXJjaGl0ZWN0Q2xpY2suZW1pdCgpXCJcbiAgICAgICAgICAgIGNsYXNzPVwiaC1bMzZweF0gcHgtcy04IHNtOnB4LXMtMTYgYmctYWNjZW50LWJhc2UgaG92ZXI6YmctYWNjZW50LWhvdmVyIGFjdGl2ZTpiZy1hY2NlbnQtYWN0aXZlIHRleHQtdGV4dC1wcmltYXJ5IHRleHQtYm9keS1zbS1tZWRpdW0gc206dGV4dC1ib2R5LW1lZGl1bSBmb250LWJvZHkgcm91bmRlZC1jb250cm9sIHdoaXRlc3BhY2Utbm93cmFwIGN1cnNvci1wb2ludGVyXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICBBcmNoaXRlY3RcbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgIChjbGljayk9XCJzZXR0aW5nc0NsaWNrLmVtaXQoKVwiXG4gICAgICAgICAgICBbbmdDbGFzc109XCJcbiAgICAgICAgICAgICAgYWN0aXZlVmlldyA9PT0gJ3NldHRpbmdzJ1xuICAgICAgICAgICAgICAgID8gJ2JnLWJnLXN1YnRsZSB0ZXh0LXRleHQtcHJpbWFyeSdcbiAgICAgICAgICAgICAgICA6ICdiZy10cmFuc3BhcmVudCB0ZXh0LXRleHQtc2Vjb25kYXJ5IGhvdmVyOmJnLWJnLXN1YnRsZSdcbiAgICAgICAgICAgIFwiXG4gICAgICAgICAgICBjbGFzcz1cImgtWzM2cHhdIHB4LXMtOCBzbTpweC1zLTE2IGJvcmRlciBib3JkZXItYm9yZGVyLXN1YnRsZSByb3VuZGVkLWNvbnRyb2wgdGV4dC1ib2R5LXNtLW1lZGl1bSBzbTp0ZXh0LWJvZHktbWVkaXVtIGZvbnQtYm9keSB3aGl0ZXNwYWNlLW5vd3JhcCBjdXJzb3ItcG9pbnRlclwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAgU2V0dGluZ3NcbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgIChjbGljayk9XCJzaWduT3V0Q2xpY2suZW1pdCgpXCJcbiAgICAgICAgICAgIGNsYXNzPVwiaC1bMzZweF0gcHgtcy04IHNtOnB4LXMtMTYgYmctdHJhbnNwYXJlbnQgaG92ZXI6YmctYmctc3VidGxlIGJvcmRlciBib3JkZXItYm9yZGVyLXN1YnRsZSB0ZXh0LXRleHQtc2Vjb25kYXJ5IHRleHQtYm9keS1zbS1tZWRpdW0gc206dGV4dC1ib2R5LW1lZGl1bSBmb250LWJvZHkgcm91bmRlZC1jb250cm9sIHdoaXRlc3BhY2Utbm93cmFwIGN1cnNvci1wb2ludGVyXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICBTaWduIG91dFxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvaGVhZGVyPlxuICBgLFxufSlcbmV4cG9ydCBjbGFzcyBIZWFkZXJDb21wb25lbnQge1xuICBASW5wdXQoeyByZXF1aXJlZDogdHJ1ZSB9KSBhY3RpdmVWaWV3ITogQWN0aXZlVmlldztcblxuICBAT3V0cHV0KCkgcmVhZG9ubHkgd29yZG1hcmtDbGljayA9IG5ldyBFdmVudEVtaXR0ZXI8dm9pZD4oKTtcbiAgQE91dHB1dCgpIHJlYWRvbmx5IGFyY2hpdGVjdENsaWNrID0gbmV3IEV2ZW50RW1pdHRlcjx2b2lkPigpO1xuICBAT3V0cHV0KCkgcmVhZG9ubHkgc2V0dGluZ3NDbGljayA9IG5ldyBFdmVudEVtaXR0ZXI8dm9pZD4oKTtcbiAgQE91dHB1dCgpIHJlYWRvbmx5IHNpZ25PdXRDbGljayA9IG5ldyBFdmVudEVtaXR0ZXI8dm9pZD4oKTtcbn1cbiIsImltcG9ydCB7IENvbXBvbmVudCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdhcHAtZm9vdGVyJyxcbiAgc3RhbmRhbG9uZTogdHJ1ZSxcbiAgc3R5bGVzOiBbXG4gICAgYFxuICAgICAgOmhvc3Qge1xuICAgICAgICBkaXNwbGF5OiBibG9jaztcbiAgICAgIH1cbiAgICBgLFxuICBdLFxuICB0ZW1wbGF0ZTogYFxuICAgIDxmb290ZXJcbiAgICAgIGNsYXNzPVwiaC1zLTY0IGJnLWJnLXN1cmZhY2UgYm9yZGVyLXQgYm9yZGVyLWJvcmRlci1zdWJ0bGUgcHgtcy0zMiBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlclwiXG4gICAgPlxuICAgICAgPHAgY2xhc3M9XCJ0ZXh0LWNhcHRpb24gdGV4dC10ZXh0LXRlcnRpYXJ5IHRleHQtY2VudGVyXCI+XG4gICAgICAgIMKpIDIwMjYgQWN0aW9ucyBBcmNoaXRlY3QuIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG4gICAgICA8L3A+XG4gICAgPC9mb290ZXI+XG4gIGAsXG59KVxuZXhwb3J0IGNsYXNzIEZvb3RlckNvbXBvbmVudCB7fVxuIiwiaW1wb3J0IHsgQ29tcG9uZW50LCBFdmVudEVtaXR0ZXIsIElucHV0LCBPdXRwdXQgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcbmltcG9ydCB7IEFuYWx5dGljc1N1bW1hcnkgfSBmcm9tICcuLi8uLi9tb2RlbHMvYWN0aW9ucy1hcmNoaXRlY3QubW9kZWwnO1xuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdhcHAtYW5hbHl0aWNzLXNlY3Rpb24nLFxuICBzdGFuZGFsb25lOiB0cnVlLFxuICBzdHlsZXM6IFtcbiAgICBgXG4gICAgICA6aG9zdCB7XG4gICAgICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgICAgfVxuICAgIGAsXG4gIF0sXG4gIHRlbXBsYXRlOiBgXG4gICAgPHNlY3Rpb25cbiAgICAgIChjbGljayk9XCJzZWN0aW9uQ2xpY2suZW1pdCgpXCJcbiAgICAgIGNsYXNzPVwicHktcy0zMiBib3JkZXItYiBib3JkZXItYm9yZGVyLXN1YnRsZSBjdXJzb3ItcG9pbnRlclwiXG4gICAgICBhcmlhLWxhYmVsPVwiUGxhbiBhbmFseXRpY3Mgc3VtbWFyeVwiXG4gICAgPlxuICAgICAgPGRpdiBjbGFzcz1cImdyaWQgZ3JpZC1jb2xzLTEgc206Z3JpZC1jb2xzLTIgZ2FwLXMtMTZcIj5cbiAgICAgICAgPGRpdlxuICAgICAgICAgIGNsYXNzPVwiYmctYmctc3VyZmFjZSBib3JkZXIgYm9yZGVyLWJvcmRlci1zdWJ0bGUgcm91bmRlZC1jYXJkIHAtcy0yMCBmbGV4IGZsZXgtY29sIGdhcC1zLThcIlxuICAgICAgICA+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJmb250LWxhYmVsIHRleHQtbGFiZWwgdXBwZXJjYXNlIHRleHQtdGV4dC10ZXJ0aWFyeVwiPkNPTVBMRVRJT048L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJmb250LXN0YXQgdGV4dC1zdGF0LWJpZyB0ZXh0LXRleHQtcHJpbWFyeSB0YWJ1bGFyLW51bXNcIj5cbiAgICAgICAgICAgIHt7IHN1bW1hcnkuY29tcGxldGlvblBjdCB9fSVcbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LWJvZHktc20gdGV4dC10ZXh0LXNlY29uZGFyeSB0YWJ1bGFyLW51bXNcIj5cbiAgICAgICAgICAgIHt7IHN1bW1hcnkuZG9uZVN0ZXBzIH19IC8ge3sgc3VtbWFyeS50b3RhbFN0ZXBzIH19IHN0ZXBzXG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2XG4gICAgICAgICAgY2xhc3M9XCJiZy1iZy1zdXJmYWNlIGJvcmRlciBib3JkZXItYm9yZGVyLXN1YnRsZSByb3VuZGVkLWNhcmQgcC1zLTIwIGZsZXggZmxleC1jb2wgZ2FwLXMtOFwiXG4gICAgICAgID5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImZvbnQtbGFiZWwgdGV4dC1sYWJlbCB1cHBlcmNhc2UgdGV4dC10ZXh0LXRlcnRpYXJ5XCI+SE9VUlM8L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJmb250LXN0YXQgdGV4dC1zdGF0LWJpZyB0ZXh0LXRleHQtcHJpbWFyeSB0YWJ1bGFyLW51bXNcIj5cbiAgICAgICAgICAgIHt7IHN1bW1hcnkuaG91cnNQY3QgfX0lXG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC1ib2R5LXNtIHRleHQtdGV4dC1zZWNvbmRhcnkgdGFidWxhci1udW1zXCI+XG4gICAgICAgICAgICB7eyBzdW1tYXJ5LmRvbmVIb3VycyB9fWggLyB7eyBzdW1tYXJ5LnRvdGFsSG91cnMgfX1oXG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwiZ3JpZCBncmlkLWNvbHMtMSBzbTpncmlkLWNvbHMtMyBnYXAtcy0xNiBtdC1zLTE2XCI+XG4gICAgICAgIDxkaXZcbiAgICAgICAgICBjbGFzcz1cImJnLWJnLXN1cmZhY2UgYm9yZGVyIGJvcmRlci1ib3JkZXItc3VidGxlIHJvdW5kZWQtY2FyZCBwLXMtMjAgZmxleCBmbGV4LWNvbCBnYXAtcy04XCJcbiAgICAgICAgPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZm9udC1sYWJlbCB0ZXh0LWxhYmVsIHVwcGVyY2FzZSB0ZXh0LXRleHQtdGVydGlhcnlcIj5BTEw8L3NwYW4+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImZsZXggaXRlbXMtYmFzZWxpbmUgZ2FwLXMtOCBmbGV4LXdyYXBcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZm9udC1zdGF0IHRleHQtc3RhdC1tZWRpdW0gdGV4dC10ZXh0LXByaW1hcnkgdGFidWxhci1udW1zXCI+XG4gICAgICAgICAgICAgIHt7IHN1bW1hcnkuYWxsUGxhbnNDb3VudCB9fVxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LWJvZHktc20gdGV4dC10ZXh0LXNlY29uZGFyeVwiPlxuICAgICAgICAgICAgICB7eyBzdW1tYXJ5LmFsbFBsYW5zQ291bnQgPT09IDEgPyAncGxhbicgOiAncGxhbnMnIH19IC9cbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZm9udC1zdGF0IHRleHQtc3RhdC1tZWRpdW0gdGV4dC10ZXh0LXByaW1hcnkgdGFidWxhci1udW1zXCI+XG4gICAgICAgICAgICAgIHt7IHN1bW1hcnkudG90YWxIb3VycyB9fVxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LWJvZHktc20gdGV4dC10ZXh0LXNlY29uZGFyeVwiPlxuICAgICAgICAgICAgICB7eyBzdW1tYXJ5LnRvdGFsSG91cnMgPT09IDEgPyAnaG91cicgOiAnaG91cnMnIH19XG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXZcbiAgICAgICAgICBjbGFzcz1cImJnLWJnLXN1cmZhY2UgYm9yZGVyIGJvcmRlci1ib3JkZXItc3VidGxlIHJvdW5kZWQtY2FyZCBwLXMtMjAgZmxleCBmbGV4LWNvbCBnYXAtcy04XCJcbiAgICAgICAgPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZm9udC1sYWJlbCB0ZXh0LWxhYmVsIHVwcGVyY2FzZSB0ZXh0LXRleHQtdGVydGlhcnlcIj5DT01QTEVURUQ8L3NwYW4+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImZsZXggaXRlbXMtYmFzZWxpbmUgZ2FwLXMtOCBmbGV4LXdyYXBcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZm9udC1zdGF0IHRleHQtc3RhdC1tZWRpdW0gdGV4dC10ZXh0LXByaW1hcnkgdGFidWxhci1udW1zXCI+XG4gICAgICAgICAgICAgIHt7IHN1bW1hcnkuY29tcGxldGVkUGxhbnNDb3VudCB9fVxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LWJvZHktc20gdGV4dC10ZXh0LXNlY29uZGFyeVwiPlxuICAgICAgICAgICAgICB7eyBzdW1tYXJ5LmNvbXBsZXRlZFBsYW5zQ291bnQgPT09IDEgPyAncGxhbicgOiAncGxhbnMnIH19IC9cbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZm9udC1zdGF0IHRleHQtc3RhdC1tZWRpdW0gdGV4dC10ZXh0LXByaW1hcnkgdGFidWxhci1udW1zXCI+XG4gICAgICAgICAgICAgIHt7IHN1bW1hcnkuY29tcGxldGVkUGxhbnNIb3VycyB9fVxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LWJvZHktc20gdGV4dC10ZXh0LXNlY29uZGFyeVwiPlxuICAgICAgICAgICAgICB7eyBzdW1tYXJ5LmNvbXBsZXRlZFBsYW5zSG91cnMgPT09IDEgPyAnaG91cicgOiAnaG91cnMnIH19XG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXZcbiAgICAgICAgICBjbGFzcz1cImJnLWJnLXN1cmZhY2UgYm9yZGVyIGJvcmRlci1ib3JkZXItc3VidGxlIHJvdW5kZWQtY2FyZCBwLXMtMjAgZmxleCBmbGV4LWNvbCBnYXAtcy04XCJcbiAgICAgICAgPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZm9udC1sYWJlbCB0ZXh0LWxhYmVsIHVwcGVyY2FzZSB0ZXh0LXRleHQtdGVydGlhcnlcIj5OT1QgQ09NUExFVEVEPC9zcGFuPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGl0ZW1zLWJhc2VsaW5lIGdhcC1zLTggZmxleC13cmFwXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImZvbnQtc3RhdCB0ZXh0LXN0YXQtbWVkaXVtIHRleHQtdGV4dC1wcmltYXJ5IHRhYnVsYXItbnVtc1wiPlxuICAgICAgICAgICAgICB7eyBzdW1tYXJ5Lm5vdENvbXBsZXRlZFBsYW5zQ291bnQgfX1cbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC1ib2R5LXNtIHRleHQtdGV4dC1zZWNvbmRhcnlcIj5cbiAgICAgICAgICAgICAge3sgc3VtbWFyeS5ub3RDb21wbGV0ZWRQbGFuc0NvdW50ID09PSAxID8gJ3BsYW4nIDogJ3BsYW5zJyB9fSAvXG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImZvbnQtc3RhdCB0ZXh0LXN0YXQtbWVkaXVtIHRleHQtdGV4dC1wcmltYXJ5IHRhYnVsYXItbnVtc1wiPlxuICAgICAgICAgICAgICB7eyBzdW1tYXJ5Lm5vdENvbXBsZXRlZFBsYW5zSG91cnMgfX1cbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC1ib2R5LXNtIHRleHQtdGV4dC1zZWNvbmRhcnlcIj5cbiAgICAgICAgICAgICAge3sgc3VtbWFyeS5ub3RDb21wbGV0ZWRQbGFuc0hvdXJzID09PSAxID8gJ2hvdXInIDogJ2hvdXJzJyB9fVxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvc2VjdGlvbj5cbiAgYCxcbn0pXG5leHBvcnQgY2xhc3MgQW5hbHl0aWNzU2VjdGlvbkNvbXBvbmVudCB7XG4gIEBJbnB1dCh7IHJlcXVpcmVkOiB0cnVlIH0pIHN1bW1hcnkhOiBBbmFseXRpY3NTdW1tYXJ5O1xuXG4gIEBPdXRwdXQoKSByZWFkb25seSBzZWN0aW9uQ2xpY2sgPSBuZXcgRXZlbnRFbWl0dGVyPHZvaWQ+KCk7XG59XG4iLCJpbXBvcnQgeyBDb21wb25lbnQsIEV2ZW50RW1pdHRlciwgSW5wdXQsIE91dHB1dCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgTmdDbGFzcyB9IGZyb20gJ0Bhbmd1bGFyL2NvbW1vbic7XG5pbXBvcnQgeyBQbGFuLCBQbGFuU3RhdHVzIH0gZnJvbSAnLi4vLi4vbW9kZWxzL2FjdGlvbnMtYXJjaGl0ZWN0Lm1vZGVsJztcbmltcG9ydCB7IGNvbXB1dGVQbGFuU3RhdHVzIH0gZnJvbSAnLi4vLi4vZGF0YS9oYXJkY29kZWQtZGF0YSc7XG5pbXBvcnQgeyBJY29uQ29tcG9uZW50IH0gZnJvbSAnLi4vaWNvbi9pY29uLmNvbXBvbmVudCc7XG5cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ2FwcC1wbGFucy1saXN0JyxcbiAgc3RhbmRhbG9uZTogdHJ1ZSxcbiAgaW1wb3J0czogW05nQ2xhc3MsIEljb25Db21wb25lbnRdLFxuICBzdHlsZXM6IFtcbiAgICBgXG4gICAgICA6aG9zdCB7XG4gICAgICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgICAgfVxuICAgIGAsXG4gIF0sXG4gIHRlbXBsYXRlOiBgXG4gICAgPGRpdiBjbGFzcz1cInctZnVsbFwiPlxuICAgICAgPGRpdiBjbGFzcz1cImZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlblwiPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImZvbnQtbGFiZWwgdGV4dC1sYWJlbCB1cHBlcmNhc2UgdGV4dC10ZXh0LXRlcnRpYXJ5XCI+UExBTlM8L3NwYW4+XG4gICAgICAgIDxidXR0b25cbiAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAoY2xpY2spPVwibmV3UGxhbi5lbWl0KClcIlxuICAgICAgICAgIGNsYXNzPVwiaC1zLTMyIHB4LXMtMTIgYmctYWNjZW50LWJhc2UgaG92ZXI6YmctYWNjZW50LWhvdmVyIGFjdGl2ZTpiZy1hY2NlbnQtYWN0aXZlIHRleHQtdGV4dC1wcmltYXJ5IHRleHQtYm9keS1zbS1tZWRpdW0gZm9udC1ib2R5IHJvdW5kZWQtY29udHJvbCBpbmxpbmUtZmxleCBpdGVtcy1jZW50ZXIgZ2FwLVs2cHhdIGN1cnNvci1wb2ludGVyXCJcbiAgICAgICAgPlxuICAgICAgICAgIDxhcHAtaWNvbiBuYW1lPVwiUGx1c1wiIFtzaXplXT1cIjE0XCIgLz5cbiAgICAgICAgICA8c3Bhbj5OZXcgUGxhbjwvc3Bhbj5cbiAgICAgICAgPC9idXR0b24+XG4gICAgICA8L2Rpdj5cblxuICAgICAgQGlmIChwbGFucy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgPGRpdlxuICAgICAgICAgIGNsYXNzPVwibXQtcy0xMiBib3JkZXIgYm9yZGVyLWRhc2hlZCBib3JkZXItYm9yZGVyLXN1YnRsZSByb3VuZGVkLWNhcmQgcC1zLTE2IHRleHQtYm9keS1zbSB0ZXh0LXRleHQtdGVydGlhcnlcIlxuICAgICAgICA+XG4gICAgICAgICAgTm8gcGxhbnMgeWV0LiBTdGFydCBvbmUgd2l0aCBOZXcgUGxhbi5cbiAgICAgICAgPC9kaXY+XG4gICAgICB9IEBlbHNlIHtcbiAgICAgICAgPGRpdlxuICAgICAgICAgIGNsYXNzPVwibXQtcy0xMiBiZy1iZy1zdXJmYWNlIGJvcmRlciBib3JkZXItYm9yZGVyLXN1YnRsZSByb3VuZGVkLWNhcmQgb3ZlcmZsb3ctaGlkZGVuXCJcbiAgICAgICAgPlxuICAgICAgICAgIEBmb3IgKHBsYW4gb2YgcGxhbnM7IHRyYWNrIHBsYW4uaWQ7IGxldCBpZHggPSAkaW5kZXgsIGxhc3QgPSAkbGFzdCkge1xuICAgICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgICAgKGNsaWNrKT1cInNlbGVjdFBsYW4uZW1pdChwbGFuLmlkKVwiXG4gICAgICAgICAgICAgIFtuZ0NsYXNzXT1cIlxuICAgICAgICAgICAgICAgICghbGFzdCA/ICdib3JkZXItYiBib3JkZXItYm9yZGVyLXN1YnRsZSAnIDogJycpICtcbiAgICAgICAgICAgICAgICAocGxhbi5pZCA9PT0gZm9jdXNlZFBsYW5JZFxuICAgICAgICAgICAgICAgICAgPyAncGxhbi1yb3ctZm9jdXNlZCdcbiAgICAgICAgICAgICAgICAgIDogJ2JnLWJnLXN1cmZhY2UgaG92ZXI6YmctYmctc3VidGxlJylcbiAgICAgICAgICAgICAgXCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJ3LWZ1bGwgbWluLWgtWzQ4cHhdIHB4LXMtMTIgcHktcy0xMiBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gZ2FwLXMtMTIgdGV4dC1sZWZ0IGN1cnNvci1wb2ludGVyXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImZsZXggaXRlbXMtY2VudGVyIGdhcC1zLTggbWluLXctMCBmbGV4LTFcIj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRleHQtYm9keSB0ZXh0LXRleHQtcHJpbWFyeSB0cnVuY2F0ZVwiPnt7IHBsYW4uZGVzY3JpcHRpb24gfX08L3NwYW4+XG4gICAgICAgICAgICAgICAgQGlmIChzdGF0dXNGb3IocGxhbikgPT09ICdEUkFGVCcpIHtcbiAgICAgICAgICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICAgICAgICAgIGNsYXNzPVwic2hyaW5rLTAgcHgtWzZweF0gcHktWzJweF0gYm9yZGVyIGJvcmRlci1ib3JkZXItc3VidGxlIHJvdW5kZWQtY29udHJvbCBmb250LWxhYmVsIHVwcGVyY2FzZSB0ZXh0LVsxMHB4XSBsZWFkaW5nLVsxLjRdIHRyYWNraW5nLVswLjA2ZW1dIHRleHQtdGV4dC1zZWNvbmRhcnkgYmctYmctc3VyZmFjZVwiXG4gICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgIERSQUZUXG4gICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzaHJpbmstMCB0ZXh0LWNhcHRpb24gdGV4dC10ZXh0LXRlcnRpYXJ5IHRhYnVsYXItbnVtc1wiPlxuICAgICAgICAgICAgICAgIHt7IHBsYW4uc3RlcHMubGVuZ3RoXG4gICAgICAgICAgICAgICAgfX17eyBwbGFuLnN0ZXBzLmxlbmd0aCA9PT0gMSA/ICcgc3RlcCcgOiAnIHN0ZXBzJyB9fVxuICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICB9XG4gICAgICAgIDwvZGl2PlxuICAgICAgfVxuICAgIDwvZGl2PlxuICBgLFxufSlcbmV4cG9ydCBjbGFzcyBQbGFuc0xpc3RDb21wb25lbnQge1xuICBASW5wdXQoeyByZXF1aXJlZDogdHJ1ZSB9KSBwbGFucyE6IFBsYW5bXTtcbiAgQElucHV0KHsgcmVxdWlyZWQ6IHRydWUgfSkgZm9jdXNlZFBsYW5JZCE6IHN0cmluZyB8IG51bGw7XG5cbiAgQE91dHB1dCgpIHJlYWRvbmx5IG5ld1BsYW4gPSBuZXcgRXZlbnRFbWl0dGVyPHZvaWQ+KCk7XG4gIEBPdXRwdXQoKSByZWFkb25seSBzZWxlY3RQbGFuID0gbmV3IEV2ZW50RW1pdHRlcjxzdHJpbmc+KCk7XG5cbiAgc3RhdHVzRm9yKHBsYW46IFBsYW4pOiBQbGFuU3RhdHVzIHtcbiAgICByZXR1cm4gY29tcHV0ZVBsYW5TdGF0dXMocGxhbik7XG4gIH1cbn1cbiIsImltcG9ydCB7IENvbXBvbmVudCwgSW5wdXQgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcbmltcG9ydCB7IEljb25OYW1lIH0gZnJvbSAnLi4vLi4vbW9kZWxzL2FjdGlvbnMtYXJjaGl0ZWN0Lm1vZGVsJztcblxuQENvbXBvbmVudCh7XG4gIHNlbGVjdG9yOiAnYXBwLWljb24nLFxuICBzdGFuZGFsb25lOiB0cnVlLFxuICBzdHlsZXM6IFtcbiAgICBgXG4gICAgICA6aG9zdCB7XG4gICAgICAgIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICAgICAgICBsaW5lLWhlaWdodDogMDtcbiAgICAgIH1cbiAgICBgLFxuICBdLFxuICB0ZW1wbGF0ZTogYFxuICAgIDxzdmdcbiAgICAgIFthdHRyLndpZHRoXT1cInNpemVcIlxuICAgICAgW2F0dHIuaGVpZ2h0XT1cInNpemVcIlxuICAgICAgdmlld0JveD1cIjAgMCAyNCAyNFwiXG4gICAgICBmaWxsPVwibm9uZVwiXG4gICAgICBzdHJva2U9XCJjdXJyZW50Q29sb3JcIlxuICAgICAgc3Ryb2tlLXdpZHRoPVwiMS43NVwiXG4gICAgICBzdHJva2UtbGluZWNhcD1cInJvdW5kXCJcbiAgICAgIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCJcbiAgICAgIGFyaWEtaGlkZGVuPVwidHJ1ZVwiXG4gICAgPlxuICAgICAgQHN3aXRjaCAobmFtZSkge1xuICAgICAgICBAY2FzZSAoJ1BsdXMnKSB7XG4gICAgICAgICAgPHBhdGggZD1cIk01IDEyaDE0XCIgLz5cbiAgICAgICAgICA8cGF0aCBkPVwiTTEyIDV2MTRcIiAvPlxuICAgICAgICB9XG4gICAgICAgIEBjYXNlICgnWCcpIHtcbiAgICAgICAgICA8cGF0aCBkPVwiTTE4IDYgNiAxOFwiIC8+XG4gICAgICAgICAgPHBhdGggZD1cIm02IDYgMTIgMTJcIiAvPlxuICAgICAgICB9XG4gICAgICAgIEBjYXNlICgnQ2hlY2snKSB7XG4gICAgICAgICAgPHBhdGggZD1cIk0yMCA2IDkgMTdsLTUtNVwiIC8+XG4gICAgICAgIH1cbiAgICAgICAgQGNhc2UgKCdQZW5jaWwnKSB7XG4gICAgICAgICAgPHBhdGggZD1cIk0xNyAzYTIuODUgMi44MyAwIDEgMSA0IDRMNy41IDIwLjUgMiAyMmwxLjUtNS41WlwiIC8+XG4gICAgICAgICAgPHBhdGggZD1cIm0xNSA1IDQgNFwiIC8+XG4gICAgICAgIH1cbiAgICAgICAgQGNhc2UgKCdUcmFzaDInKSB7XG4gICAgICAgICAgPHBhdGggZD1cIk0zIDZoMThcIiAvPlxuICAgICAgICAgIDxwYXRoIGQ9XCJNMTkgNnYxNGMwIDEtMSAyLTIgMkg3Yy0xIDAtMi0xLTItMlY2XCIgLz5cbiAgICAgICAgICA8cGF0aCBkPVwiTTggNlY0YzAtMSAxLTIgMi0yaDRjMSAwIDIgMSAyIDJ2MlwiIC8+XG4gICAgICAgICAgPGxpbmUgeDE9XCIxMFwiIHgyPVwiMTBcIiB5MT1cIjExXCIgeTI9XCIxN1wiIC8+XG4gICAgICAgICAgPGxpbmUgeDE9XCIxNFwiIHgyPVwiMTRcIiB5MT1cIjExXCIgeTI9XCIxN1wiIC8+XG4gICAgICAgIH1cbiAgICAgICAgQGNhc2UgKCdTZW5kJykge1xuICAgICAgICAgIDxwYXRoIGQ9XCJtMjIgMi03IDIwLTQtOS05LTRaXCIgLz5cbiAgICAgICAgICA8cGF0aCBkPVwiTTIyIDIgMTEgMTNcIiAvPlxuICAgICAgICB9XG4gICAgICAgIEBjYXNlICgnQ2hldnJvbkRvd24nKSB7XG4gICAgICAgICAgPHBhdGggZD1cIm02IDkgNiA2IDYtNlwiIC8+XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICA8L3N2Zz5cbiAgYCxcbn0pXG5leHBvcnQgY2xhc3MgSWNvbkNvbXBvbmVudCB7XG4gIEBJbnB1dCh7IHJlcXVpcmVkOiB0cnVlIH0pIG5hbWUhOiBJY29uTmFtZTtcbiAgQElucHV0KCkgc2l6ZSA9IDE2O1xufVxuIiwiaW1wb3J0IHsgQ29tcG9uZW50LCBFdmVudEVtaXR0ZXIsIElucHV0LCBPdXRwdXQgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcbmltcG9ydCB7XG4gIFBsYW4sXG4gIFBsYW5TdGF0dXMsXG4gIFBsYW5TdGVwLFxufSBmcm9tICcuLi8uLi9tb2RlbHMvYWN0aW9ucy1hcmNoaXRlY3QubW9kZWwnO1xuaW1wb3J0IHsgY29tcHV0ZVBsYW5TdGF0dXMgfSBmcm9tICcuLi8uLi9kYXRhL2hhcmRjb2RlZC1kYXRhJztcbmltcG9ydCB7IEljb25Db21wb25lbnQgfSBmcm9tICcuLi9pY29uL2ljb24uY29tcG9uZW50JztcbmltcG9ydCB7IFN0ZXBSb3dDb21wb25lbnQgfSBmcm9tICcuLi9zdGVwLXJvdy9zdGVwLXJvdy5jb21wb25lbnQnO1xuaW1wb3J0IHsgQXV0b2ZvY3VzRGlyZWN0aXZlIH0gZnJvbSAnLi4vLi4vZGlyZWN0aXZlcy9hdXRvZm9jdXMuZGlyZWN0aXZlJztcblxuQENvbXBvbmVudCh7XG4gIHNlbGVjdG9yOiAnYXBwLXBsYW4tZGV0YWlsJyxcbiAgc3RhbmRhbG9uZTogdHJ1ZSxcbiAgaW1wb3J0czogW0ljb25Db21wb25lbnQsIFN0ZXBSb3dDb21wb25lbnQsIEF1dG9mb2N1c0RpcmVjdGl2ZV0sXG4gIHN0eWxlczogW1xuICAgIGBcbiAgICAgIDpob3N0IHtcbiAgICAgICAgZGlzcGxheTogYmxvY2s7XG4gICAgICB9XG4gICAgYCxcbiAgXSxcbiAgdGVtcGxhdGU6IGBcbiAgICBAaWYgKHBsYW47IGFzIGZvY3VzZWRQbGFuKSB7XG4gICAgICA8ZGl2IGNsYXNzPVwiYmctYmctc3VyZmFjZSBib3JkZXIgYm9yZGVyLWJvcmRlci1zdWJ0bGUgcm91bmRlZC1jYXJkIHAtcy0yNFwiPlxuICAgICAgICA8ZGl2XG4gICAgICAgICAgY2xhc3M9XCJmbGV4IGl0ZW1zLXN0YXJ0IGp1c3RpZnktYmV0d2VlbiBnYXAtcy0xNiBwYi1zLTIwIGJvcmRlci1iIGJvcmRlci1ib3JkZXItc3VidGxlXCJcbiAgICAgICAgPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtaW4tdy0wIGZsZXgtMVwiPlxuICAgICAgICAgICAgQGlmIChpc0VkaXRpbmdQbGFuVGl0bGUpIHtcbiAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgdHlwZT1cInRleHRcIlxuICAgICAgICAgICAgICAgIGFwcEF1dG9mb2N1c1xuICAgICAgICAgICAgICAgIFt2YWx1ZV09XCJwbGFuVGl0bGVEcmFmdFwiXG4gICAgICAgICAgICAgICAgKGlucHV0KT1cIm9uVGl0bGVJbnB1dCgkZXZlbnQpXCJcbiAgICAgICAgICAgICAgICAoYmx1cik9XCJ0aXRsZVNhdmUuZW1pdCgpXCJcbiAgICAgICAgICAgICAgICAoa2V5ZG93bik9XCJvblRpdGxlS2V5ZG93bigkZXZlbnQpXCJcbiAgICAgICAgICAgICAgICBjbGFzcz1cInctZnVsbCBmb250LXRpdGxlIHRleHQtcGxhbi10aXRsZSB0ZXh0LXRleHQtcHJpbWFyeSBiZy1iZy1zdXJmYWNlIGJvcmRlciBib3JkZXItdGV4dC1wcmltYXJ5IHJvdW5kZWQtY29udHJvbCBweC1zLTggcHktcy00IGZvY3VzOm91dGxpbmUtbm9uZVwiXG4gICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICB9IEBlbHNlIHtcbiAgICAgICAgICAgICAgPGgyIGNsYXNzPVwiZm9udC10aXRsZSB0ZXh0LXBsYW4tdGl0bGUgdGV4dC10ZXh0LXByaW1hcnlcIj5cbiAgICAgICAgICAgICAgICB7eyBmb2N1c2VkUGxhbi5kZXNjcmlwdGlvbiB9fVxuICAgICAgICAgICAgICA8L2gyPlxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgPHAgY2xhc3M9XCJtdC1zLTQgdGV4dC1ib2R5LXNtIHRleHQtdGV4dC1zZWNvbmRhcnkgdGFidWxhci1udW1zXCI+XG4gICAgICAgICAgICAgIHt7IGZvY3VzZWRQbGFuLnN0ZXBzLmxlbmd0aFxuICAgICAgICAgICAgICB9fXt7IGZvY3VzZWRQbGFuLnN0ZXBzLmxlbmd0aCA9PT0gMSA/ICcgc3RlcCcgOiAnIHN0ZXBzJyB9fSDCtyB7eyBkb25lQ291bnQgfX0gZG9uZSDCt1xuICAgICAgICAgICAgICB7eyBzdGF0dXMgfX1cbiAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGl0ZW1zLWNlbnRlciBnYXAtcy04IHNocmluay0wXCI+XG4gICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICBhcmlhLWxhYmVsPVwiRWRpdCBwbGFuIHRpdGxlXCJcbiAgICAgICAgICAgICAgKGNsaWNrKT1cInRpdGxlRWRpdFN0YXJ0LmVtaXQoKVwiXG4gICAgICAgICAgICAgIGNsYXNzPVwidy1zLTMyIGgtcy0zMiBiZy1iZy1zdXJmYWNlIGhvdmVyOmJnLWJnLXN1YnRsZSBib3JkZXIgYm9yZGVyLWJvcmRlci1zdWJ0bGUgcm91bmRlZC1jb250cm9sIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIHRleHQtdGV4dC1zZWNvbmRhcnkgY3Vyc29yLXBvaW50ZXJcIlxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICA8YXBwLWljb24gbmFtZT1cIlBlbmNpbFwiIFtzaXplXT1cIjE0XCIgLz5cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgICAgYXJpYS1sYWJlbD1cIkRlbGV0ZSBwbGFuXCJcbiAgICAgICAgICAgICAgKGNsaWNrKT1cImRlbGV0ZVBsYW4uZW1pdCgpXCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJ3LXMtMzIgaC1zLTMyIGJnLWJnLXN1cmZhY2UgaG92ZXI6YmctYmctc3VidGxlIGJvcmRlciBib3JkZXItYm9yZGVyLXN1YnRsZSByb3VuZGVkLWNvbnRyb2wgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgdGV4dC10ZXh0LXNlY29uZGFyeSBob3Zlcjp0ZXh0LWRhbmdlci10ZXh0IGN1cnNvci1wb2ludGVyXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgPGFwcC1pY29uIG5hbWU9XCJUcmFzaDJcIiBbc2l6ZV09XCIxNFwiIC8+XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgQGlmIChmb2N1c2VkUGxhbi5zdGVwcy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicHktcy0zMiB0ZXh0LWJvZHktc20gdGV4dC10ZXh0LXRlcnRpYXJ5XCI+XG4gICAgICAgICAgICB7e1xuICAgICAgICAgICAgICBmb2N1c2VkUGxhbi5zdGF0dXMgPT09ICdEUkFGVCdcbiAgICAgICAgICAgICAgICA/ICdUaGlzIHBsYW4gaXMgYSBkcmFmdC4gQ29udGludWUgaW4gdGhlIEFyY2hpdGVjdCBkcmF3ZXIgdG8gc3RydWN0dXJlIGl0cyBzdGVwcy4nXG4gICAgICAgICAgICAgICAgOiAnTm8gc3RlcHMgaW4gdGhpcyBwbGFuIHlldC4nXG4gICAgICAgICAgICB9fVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICB9IEBlbHNlIHtcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGl2aWRlLXkgZGl2aWRlLWJvcmRlci1zdWJ0bGVcIj5cbiAgICAgICAgICAgIEBmb3IgKHN0ZXAgb2YgZm9jdXNlZFBsYW4uc3RlcHM7IHRyYWNrIHN0ZXAuaWQ7IGxldCBpbmRleCA9ICRpbmRleCkge1xuICAgICAgICAgICAgICA8YXBwLXN0ZXAtcm93XG4gICAgICAgICAgICAgICAgW3N0ZXBdPVwic3RlcFwiXG4gICAgICAgICAgICAgICAgW2luZGV4XT1cImluZGV4XCJcbiAgICAgICAgICAgICAgICBbaW5saW5lRWRpdGluZ109XCJlZGl0aW5nU3RlcElkID09PSBzdGVwLmlkXCJcbiAgICAgICAgICAgICAgICBbaW5saW5lRHJhZnRdPVwic3RlcERlZmluaXRpb25EcmFmdFwiXG4gICAgICAgICAgICAgICAgKHRvZ2dsZSk9XCJzdGVwVG9nZ2xlLmVtaXQoc3RlcC5pZClcIlxuICAgICAgICAgICAgICAgIChzdGFydElubGluZUVkaXQpPVwic3RlcElubGluZUVkaXRTdGFydC5lbWl0KHN0ZXAuaWQpXCJcbiAgICAgICAgICAgICAgICAoaW5saW5lRHJhZnRDaGFuZ2UpPVwic3RlcElubGluZURyYWZ0Q2hhbmdlLmVtaXQoJGV2ZW50KVwiXG4gICAgICAgICAgICAgICAgKGlubGluZVNhdmUpPVwic3RlcElubGluZVNhdmUuZW1pdCgpXCJcbiAgICAgICAgICAgICAgICAoaW5saW5lQ2FuY2VsKT1cInN0ZXBJbmxpbmVDYW5jZWwuZW1pdCgpXCJcbiAgICAgICAgICAgICAgICAoZWRpdFN0ZXApPVwiZWRpdFN0ZXAuZW1pdChzdGVwKVwiXG4gICAgICAgICAgICAgICAgKGRlbGV0ZVN0ZXApPVwiZGVsZXRlU3RlcC5lbWl0KHN0ZXAuaWQpXCJcbiAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIH1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgfVxuICAgICAgPC9kaXY+XG4gICAgfSBAZWxzZSB7XG4gICAgICA8ZGl2XG4gICAgICAgIGNsYXNzPVwibWluLWgtWzQwMHB4XSBiZy1iZy1zdXJmYWNlIGJvcmRlciBib3JkZXItYm9yZGVyLXN1YnRsZSByb3VuZGVkLWNhcmQgcC1zLTI0IGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyXCJcbiAgICAgID5cbiAgICAgICAgPHAgY2xhc3M9XCJ0ZXh0LWJvZHkgdGV4dC10ZXh0LXRlcnRpYXJ5IHRleHQtY2VudGVyXCI+XG4gICAgICAgICAgU2VsZWN0IGEgcGxhbiB0byBzZWUgaXRzIHN0ZXBzLCBvciBzdGFydCBhIG5ldyBvbmUuXG4gICAgICAgIDwvcD5cbiAgICAgIDwvZGl2PlxuICAgIH1cbiAgYCxcbn0pXG5leHBvcnQgY2xhc3MgUGxhbkRldGFpbENvbXBvbmVudCB7XG4gIEBJbnB1dCh7IHJlcXVpcmVkOiB0cnVlIH0pIHBsYW4hOiBQbGFuIHwgbnVsbDtcbiAgQElucHV0KHsgcmVxdWlyZWQ6IHRydWUgfSkgaXNFZGl0aW5nUGxhblRpdGxlITogYm9vbGVhbjtcbiAgQElucHV0KHsgcmVxdWlyZWQ6IHRydWUgfSkgcGxhblRpdGxlRHJhZnQhOiBzdHJpbmc7XG4gIEBJbnB1dCh7IHJlcXVpcmVkOiB0cnVlIH0pIGVkaXRpbmdTdGVwSWQhOiBzdHJpbmcgfCBudWxsO1xuICBASW5wdXQoeyByZXF1aXJlZDogdHJ1ZSB9KSBzdGVwRGVmaW5pdGlvbkRyYWZ0ITogc3RyaW5nO1xuXG4gIEBPdXRwdXQoKSByZWFkb25seSB0aXRsZUVkaXRTdGFydCA9IG5ldyBFdmVudEVtaXR0ZXI8dm9pZD4oKTtcbiAgQE91dHB1dCgpIHJlYWRvbmx5IHRpdGxlRHJhZnRDaGFuZ2UgPSBuZXcgRXZlbnRFbWl0dGVyPHN0cmluZz4oKTtcbiAgQE91dHB1dCgpIHJlYWRvbmx5IHRpdGxlU2F2ZSA9IG5ldyBFdmVudEVtaXR0ZXI8dm9pZD4oKTtcbiAgQE91dHB1dCgpIHJlYWRvbmx5IHRpdGxlQ2FuY2VsID0gbmV3IEV2ZW50RW1pdHRlcjx2b2lkPigpO1xuICBAT3V0cHV0KCkgcmVhZG9ubHkgZGVsZXRlUGxhbiA9IG5ldyBFdmVudEVtaXR0ZXI8dm9pZD4oKTtcbiAgQE91dHB1dCgpIHJlYWRvbmx5IHN0ZXBUb2dnbGUgPSBuZXcgRXZlbnRFbWl0dGVyPHN0cmluZz4oKTtcbiAgQE91dHB1dCgpIHJlYWRvbmx5IHN0ZXBJbmxpbmVFZGl0U3RhcnQgPSBuZXcgRXZlbnRFbWl0dGVyPHN0cmluZz4oKTtcbiAgQE91dHB1dCgpIHJlYWRvbmx5IHN0ZXBJbmxpbmVEcmFmdENoYW5nZSA9IG5ldyBFdmVudEVtaXR0ZXI8c3RyaW5nPigpO1xuICBAT3V0cHV0KCkgcmVhZG9ubHkgc3RlcElubGluZVNhdmUgPSBuZXcgRXZlbnRFbWl0dGVyPHZvaWQ+KCk7XG4gIEBPdXRwdXQoKSByZWFkb25seSBzdGVwSW5saW5lQ2FuY2VsID0gbmV3IEV2ZW50RW1pdHRlcjx2b2lkPigpO1xuICBAT3V0cHV0KCkgcmVhZG9ubHkgZWRpdFN0ZXAgPSBuZXcgRXZlbnRFbWl0dGVyPFBsYW5TdGVwPigpO1xuICBAT3V0cHV0KCkgcmVhZG9ubHkgZGVsZXRlU3RlcCA9IG5ldyBFdmVudEVtaXR0ZXI8c3RyaW5nPigpO1xuXG4gIGdldCBzdGF0dXMoKTogUGxhblN0YXR1cyB7XG4gICAgcmV0dXJuIHRoaXMucGxhbiA/IGNvbXB1dGVQbGFuU3RhdHVzKHRoaXMucGxhbikgOiAnQWN0aXZlJztcbiAgfVxuXG4gIGdldCBkb25lQ291bnQoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5wbGFuID8gdGhpcy5wbGFuLnN0ZXBzLmZpbHRlcigoc3RlcCkgPT4gc3RlcC5kb25lKS5sZW5ndGggOiAwO1xuICB9XG5cbiAgb25UaXRsZUlucHV0KGV2ZW50OiBFdmVudCk6IHZvaWQge1xuICAgIHRoaXMudGl0bGVEcmFmdENoYW5nZS5lbWl0KChldmVudC50YXJnZXQgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUpO1xuICB9XG5cbiAgb25UaXRsZUtleWRvd24oZXZlbnQ6IEtleWJvYXJkRXZlbnQpOiB2b2lkIHtcbiAgICBpZiAoZXZlbnQua2V5ID09PSAnRW50ZXInKSB7XG4gICAgICB0aGlzLnRpdGxlU2F2ZS5lbWl0KCk7XG4gICAgfSBlbHNlIGlmIChldmVudC5rZXkgPT09ICdFc2NhcGUnKSB7XG4gICAgICB0aGlzLnRpdGxlQ2FuY2VsLmVtaXQoKTtcbiAgICB9XG4gIH1cbn1cbiIsImltcG9ydCB7IENvbXBvbmVudCwgRXZlbnRFbWl0dGVyLCBJbnB1dCwgT3V0cHV0IH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQgeyBOZ0NsYXNzIH0gZnJvbSAnQGFuZ3VsYXIvY29tbW9uJztcbmltcG9ydCB7IFBsYW5TdGVwLCBTdGVwVHlwZSB9IGZyb20gJy4uLy4uL21vZGVscy9hY3Rpb25zLWFyY2hpdGVjdC5tb2RlbCc7XG5pbXBvcnQgeyBJY29uQ29tcG9uZW50IH0gZnJvbSAnLi4vaWNvbi9pY29uLmNvbXBvbmVudCc7XG5pbXBvcnQgeyBBdXRvZm9jdXNEaXJlY3RpdmUgfSBmcm9tICcuLi8uLi9kaXJlY3RpdmVzL2F1dG9mb2N1cy5kaXJlY3RpdmUnO1xuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdhcHAtc3RlcC1yb3cnLFxuICBzdGFuZGFsb25lOiB0cnVlLFxuICBpbXBvcnRzOiBbTmdDbGFzcywgSWNvbkNvbXBvbmVudCwgQXV0b2ZvY3VzRGlyZWN0aXZlXSxcbiAgc3R5bGVzOiBbXG4gICAgYFxuICAgICAgOmhvc3Qge1xuICAgICAgICBkaXNwbGF5OiBibG9jaztcbiAgICAgIH1cbiAgICBgLFxuICBdLFxuICB0ZW1wbGF0ZTogYFxuICAgIDxkaXZcbiAgICAgIGNsYXNzPVwiZ3JvdXAgcHktcy0xNiBncmlkIGdyaWQtY29scy1bMjBweF9hdXRvXzFmcl0gc206Z3JpZC1jb2xzLVsyMHB4X2F1dG9fMWZyX2F1dG9fYXV0b19hdXRvXSBnYXAteC1zLTEyIGdhcC15LXMtOCBpdGVtcy1zdGFydCBzbTppdGVtcy1jZW50ZXJcIlxuICAgID5cbiAgICAgIDxidXR0b25cbiAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgIHJvbGU9XCJjaGVja2JveFwiXG4gICAgICAgIFthdHRyLmFyaWEtY2hlY2tlZF09XCJzdGVwLmRvbmVcIlxuICAgICAgICBbYXR0ci5hcmlhLWxhYmVsXT1cImNoZWNrYm94TGFiZWxcIlxuICAgICAgICAoY2xpY2spPVwidG9nZ2xlLmVtaXQoKVwiXG4gICAgICAgIFtuZ0NsYXNzXT1cIlxuICAgICAgICAgIHN0ZXAuZG9uZVxuICAgICAgICAgICAgPyAnYmctYWNjZW50LWJhc2UgYm9yZGVyLWFjY2VudC1iYXNlIHRleHQtdGV4dC1wcmltYXJ5J1xuICAgICAgICAgICAgOiAnYmctYmctc3VyZmFjZSBib3JkZXItYm9yZGVyLWRlZmF1bHQgaG92ZXI6Ym9yZGVyLXRleHQtcHJpbWFyeSdcbiAgICAgICAgXCJcbiAgICAgICAgY2xhc3M9XCJ3LXMtMTYgaC1zLTE2IG10LVszcHhdIHNtOm10LTAgcm91bmRlZC1jYXJkIGJvcmRlciBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBjdXJzb3ItcG9pbnRlclwiXG4gICAgICA+XG4gICAgICAgIEBpZiAoc3RlcC5kb25lKSB7XG4gICAgICAgICAgPGFwcC1pY29uIG5hbWU9XCJDaGVja1wiIFtzaXplXT1cIjEyXCIgLz5cbiAgICAgICAgfVxuICAgICAgPC9idXR0b24+XG5cbiAgICAgIDxzcGFuXG4gICAgICAgIGNsYXNzPVwiZm9udC1zdGF0IHRleHQtc3RhdC1zbWFsbCB0ZXh0LXRleHQtdGVydGlhcnkgdGFidWxhci1udW1zIG10LVsxcHhdIHNtOm10LTBcIlxuICAgICAgPlxuICAgICAgICB7eyBzdGVwTnVtYmVyIH19XG4gICAgICA8L3NwYW4+XG5cbiAgICAgIEBpZiAoaW5saW5lRWRpdGluZykge1xuICAgICAgICA8dGV4dGFyZWFcbiAgICAgICAgICByb3dzPVwiMlwiXG4gICAgICAgICAgYXBwQXV0b2ZvY3VzXG4gICAgICAgICAgW3ZhbHVlXT1cImlubGluZURyYWZ0XCJcbiAgICAgICAgICAoaW5wdXQpPVwib25JbmxpbmVJbnB1dCgkZXZlbnQpXCJcbiAgICAgICAgICAoYmx1cik9XCJvbklubGluZUJsdXIoKVwiXG4gICAgICAgICAgKGtleWRvd24pPVwib25JbmxpbmVLZXlkb3duKCRldmVudClcIlxuICAgICAgICAgIGNsYXNzPVwidy1mdWxsIHRleHQtYm9keSB0ZXh0LXRleHQtcHJpbWFyeSBiZy1iZy1zdXJmYWNlIGJvcmRlciBib3JkZXItdGV4dC1wcmltYXJ5IHJvdW5kZWQtY29udHJvbCBweC1zLTggcHktcy00IHJlc2l6ZS1ub25lIGZvY3VzOm91dGxpbmUtbm9uZVwiXG4gICAgICAgID48L3RleHRhcmVhPlxuICAgICAgfSBAZWxzZSB7XG4gICAgICAgIDxidXR0b25cbiAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAoY2xpY2spPVwic3RhcnRJbmxpbmVFZGl0LmVtaXQoKVwiXG4gICAgICAgICAgW25nQ2xhc3NdPVwiXG4gICAgICAgICAgICBzdGVwLmRvbmUgPyAnbGluZS10aHJvdWdoIHRleHQtdGV4dC10ZXJ0aWFyeScgOiAndGV4dC10ZXh0LXByaW1hcnknXG4gICAgICAgICAgXCJcbiAgICAgICAgICBjbGFzcz1cInRleHQtbGVmdCB0ZXh0LWJvZHkgYmctdHJhbnNwYXJlbnQgYm9yZGVyLTAgcC0wIGN1cnNvci10ZXh0XCJcbiAgICAgICAgPlxuICAgICAgICAgIHt7IHN0ZXAuZGVmaW5pdGlvbiB9fVxuICAgICAgICA8L2J1dHRvbj5cbiAgICAgIH1cblxuICAgICAgPGRpdiBjbGFzcz1cImNvbC1zdGFydC0zIHNtOmNvbnRlbnRzIGZsZXggaXRlbXMtY2VudGVyIGZsZXgtd3JhcCBnYXAtcy0xMlwiPlxuICAgICAgICA8c3BhbiBbbmdDbGFzc109XCJ0YWdDbGFzc2VzXCI+e3sgc3RlcC50eXBlIH19PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInRleHQtYm9keS1zbSB0ZXh0LXRleHQtdGVydGlhcnkgdGFidWxhci1udW1zXCI+e3sgc3RlcC5lc3RpbWF0ZSB9fTwvc3Bhbj5cbiAgICAgICAgPGRpdlxuICAgICAgICAgIGNsYXNzPVwiZmxleCBpdGVtcy1jZW50ZXIgZ2FwLXMtNCBzbTpvcGFjaXR5LTAgc206Z3JvdXAtaG92ZXI6b3BhY2l0eS0xMDAgc206Zm9jdXMtd2l0aGluOm9wYWNpdHktMTAwIG1sLWF1dG8gc206bWwtMFwiXG4gICAgICAgID5cbiAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgIGFyaWEtbGFiZWw9XCJFZGl0IHN0ZXBcIlxuICAgICAgICAgICAgKGNsaWNrKT1cImVkaXRTdGVwLmVtaXQoKVwiXG4gICAgICAgICAgICBjbGFzcz1cInctcy0yNCBoLXMtMjQgYmctYmctc3VyZmFjZSBob3ZlcjpiZy1iZy1zdWJ0bGUgYm9yZGVyIGJvcmRlci1ib3JkZXItc3VidGxlIHJvdW5kZWQtY29udHJvbCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciB0ZXh0LXRleHQtc2Vjb25kYXJ5IGN1cnNvci1wb2ludGVyXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICA8YXBwLWljb24gbmFtZT1cIlBlbmNpbFwiIFtzaXplXT1cIjEyXCIgLz5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgIGFyaWEtbGFiZWw9XCJEZWxldGUgc3RlcFwiXG4gICAgICAgICAgICAoY2xpY2spPVwiZGVsZXRlU3RlcC5lbWl0KClcIlxuICAgICAgICAgICAgY2xhc3M9XCJ3LXMtMjQgaC1zLTI0IGJnLWJnLXN1cmZhY2UgaG92ZXI6YmctYmctc3VidGxlIGJvcmRlciBib3JkZXItYm9yZGVyLXN1YnRsZSByb3VuZGVkLWNvbnRyb2wgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgdGV4dC10ZXh0LXNlY29uZGFyeSBob3Zlcjp0ZXh0LWRhbmdlci10ZXh0IGN1cnNvci1wb2ludGVyXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICA8YXBwLWljb24gbmFtZT1cIlRyYXNoMlwiIFtzaXplXT1cIjEyXCIgLz5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgYCxcbn0pXG5leHBvcnQgY2xhc3MgU3RlcFJvd0NvbXBvbmVudCB7XG4gIEBJbnB1dCh7IHJlcXVpcmVkOiB0cnVlIH0pIHN0ZXAhOiBQbGFuU3RlcDtcbiAgQElucHV0KHsgcmVxdWlyZWQ6IHRydWUgfSkgaW5kZXghOiBudW1iZXI7XG4gIEBJbnB1dCh7IHJlcXVpcmVkOiB0cnVlIH0pIGlubGluZURyYWZ0ITogc3RyaW5nO1xuXG4gIHByaXZhdGUgaW5saW5lRWRpdGluZ1N0YXRlID0gZmFsc2U7XG4gIHByaXZhdGUgc3VwcHJlc3NJbmxpbmVCbHVyID0gZmFsc2U7XG5cbiAgQElucHV0KHsgcmVxdWlyZWQ6IHRydWUgfSlcbiAgc2V0IGlubGluZUVkaXRpbmcodmFsdWU6IGJvb2xlYW4pIHtcbiAgICB0aGlzLmlubGluZUVkaXRpbmdTdGF0ZSA9IHZhbHVlO1xuICAgIGlmICh2YWx1ZSkge1xuICAgICAgdGhpcy5zdXBwcmVzc0lubGluZUJsdXIgPSBmYWxzZTtcbiAgICB9XG4gIH1cblxuICBnZXQgaW5saW5lRWRpdGluZygpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5pbmxpbmVFZGl0aW5nU3RhdGU7XG4gIH1cblxuICBAT3V0cHV0KCkgcmVhZG9ubHkgdG9nZ2xlID0gbmV3IEV2ZW50RW1pdHRlcjx2b2lkPigpO1xuICBAT3V0cHV0KCkgcmVhZG9ubHkgc3RhcnRJbmxpbmVFZGl0ID0gbmV3IEV2ZW50RW1pdHRlcjx2b2lkPigpO1xuICBAT3V0cHV0KCkgcmVhZG9ubHkgaW5saW5lRHJhZnRDaGFuZ2UgPSBuZXcgRXZlbnRFbWl0dGVyPHN0cmluZz4oKTtcbiAgQE91dHB1dCgpIHJlYWRvbmx5IGlubGluZVNhdmUgPSBuZXcgRXZlbnRFbWl0dGVyPHZvaWQ+KCk7XG4gIEBPdXRwdXQoKSByZWFkb25seSBpbmxpbmVDYW5jZWwgPSBuZXcgRXZlbnRFbWl0dGVyPHZvaWQ+KCk7XG4gIEBPdXRwdXQoKSByZWFkb25seSBlZGl0U3RlcCA9IG5ldyBFdmVudEVtaXR0ZXI8dm9pZD4oKTtcbiAgQE91dHB1dCgpIHJlYWRvbmx5IGRlbGV0ZVN0ZXAgPSBuZXcgRXZlbnRFbWl0dGVyPHZvaWQ+KCk7XG5cbiAgZ2V0IHN0ZXBOdW1iZXIoKTogc3RyaW5nIHtcbiAgICByZXR1cm4gU3RyaW5nKHRoaXMuaW5kZXggKyAxKS5wYWRTdGFydCgyLCAnMCcpO1xuICB9XG5cbiAgZ2V0IGNoZWNrYm94TGFiZWwoKTogc3RyaW5nIHtcbiAgICByZXR1cm4gJ01hcmsgc3RlcCAnICsgdGhpcy5zdGVwTnVtYmVyICsgJyBhcyAnICsgKHRoaXMuc3RlcC5kb25lID8gJ25vdCBkb25lJyA6ICdkb25lJyk7XG4gIH1cblxuICBnZXQgdGFnQ2xhc3NlcygpOiBzdHJpbmcge1xuICAgIGNvbnN0IGJhc2UgPVxuICAgICAgJ2lubGluZS1mbGV4IGl0ZW1zLWNlbnRlciBweC1bNnB4XSBweS1bMnB4XSByb3VuZGVkLWNvbnRyb2wgZm9udC1sYWJlbCB0ZXh0LWxhYmVsIHVwcGVyY2FzZSBib3JkZXIgdGV4dC1bMTFweF0gbGVhZGluZy1bMS40XSc7XG5cbiAgICBzd2l0Y2ggKHRoaXMuc3RlcC50eXBlIGFzIFN0ZXBUeXBlKSB7XG4gICAgICBjYXNlICdkZWxheSc6XG4gICAgICAgIHJldHVybiBiYXNlICsgJyBib3JkZXItZGFzaGVkIGJvcmRlci1ib3JkZXItZGVmYXVsdCB0ZXh0LXRleHQtc2Vjb25kYXJ5JztcbiAgICAgIGNhc2UgJ21pbGVzdG9uZSc6XG4gICAgICAgIHJldHVybiBiYXNlICsgJyBib3JkZXItc29saWQgYm9yZGVyLWFjY2VudC1iYXNlIHRleHQtdGV4dC1wcmltYXJ5JztcbiAgICAgIGNhc2UgJ2RlY2lzaW9uJzpcbiAgICAgICAgcmV0dXJuIGJhc2UgKyAnIGJvcmRlci1zb2xpZCBib3JkZXItdGV4dC1wcmltYXJ5IHRleHQtdGV4dC1wcmltYXJ5JztcbiAgICAgIGNhc2UgJ3Rhc2snOlxuICAgICAgZGVmYXVsdDpcbiAgICAgICAgcmV0dXJuIGJhc2UgKyAnIGJvcmRlci1zb2xpZCBib3JkZXItYm9yZGVyLWRlZmF1bHQgdGV4dC10ZXh0LXNlY29uZGFyeSc7XG4gICAgfVxuICB9XG5cbiAgb25JbmxpbmVJbnB1dChldmVudDogRXZlbnQpOiB2b2lkIHtcbiAgICB0aGlzLmlubGluZURyYWZ0Q2hhbmdlLmVtaXQoKGV2ZW50LnRhcmdldCBhcyBIVE1MVGV4dEFyZWFFbGVtZW50KS52YWx1ZSk7XG4gIH1cblxuICBvbklubGluZUJsdXIoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3VwcHJlc3NJbmxpbmVCbHVyKSB7XG4gICAgICB0aGlzLnN1cHByZXNzSW5saW5lQmx1ciA9IGZhbHNlO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLmlubGluZVNhdmUuZW1pdCgpO1xuICB9XG5cbiAgb25JbmxpbmVLZXlkb3duKGV2ZW50OiBLZXlib2FyZEV2ZW50KTogdm9pZCB7XG4gICAgaWYgKGV2ZW50LmtleSA9PT0gJ0VudGVyJyAmJiAhZXZlbnQuc2hpZnRLZXkpIHtcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB0aGlzLnN1cHByZXNzSW5saW5lQmx1ciA9IHRydWU7XG4gICAgICB0aGlzLmlubGluZVNhdmUuZW1pdCgpO1xuICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgdGhpcy5zdXBwcmVzc0lubGluZUJsdXIgPSB0cnVlO1xuICAgICAgdGhpcy5pbmxpbmVDYW5jZWwuZW1pdCgpO1xuICAgIH1cbiAgfVxufVxuIiwiaW1wb3J0IHsgQWZ0ZXJWaWV3SW5pdCwgRGlyZWN0aXZlLCBFbGVtZW50UmVmIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5cbkBEaXJlY3RpdmUoe1xuICBzZWxlY3RvcjogJ1thcHBBdXRvZm9jdXNdJyxcbiAgc3RhbmRhbG9uZTogdHJ1ZSxcbn0pXG5leHBvcnQgY2xhc3MgQXV0b2ZvY3VzRGlyZWN0aXZlIGltcGxlbWVudHMgQWZ0ZXJWaWV3SW5pdCB7XG4gIGNvbnN0cnVjdG9yKHByaXZhdGUgcmVhZG9ubHkgZWxlbWVudFJlZjogRWxlbWVudFJlZjxIVE1MRWxlbWVudD4pIHt9XG5cbiAgbmdBZnRlclZpZXdJbml0KCk6IHZvaWQge1xuICAgIHRoaXMuZWxlbWVudFJlZi5uYXRpdmVFbGVtZW50LmZvY3VzKCk7XG4gIH1cbn1cbiIsImltcG9ydCB7IENvbXBvbmVudCwgRXZlbnRFbWl0dGVyLCBJbnB1dCwgT3V0cHV0IH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQgeyBOZ0NsYXNzIH0gZnJvbSAnQGFuZ3VsYXIvY29tbW9uJztcbmltcG9ydCB7IFBhc3N3b3JkRmVlZGJhY2sgfSBmcm9tICcuLi8uLi9tb2RlbHMvYWN0aW9ucy1hcmNoaXRlY3QubW9kZWwnO1xuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdhcHAtc2V0dGluZ3MtdmlldycsXG4gIHN0YW5kYWxvbmU6IHRydWUsXG4gIGltcG9ydHM6IFtOZ0NsYXNzXSxcbiAgc3R5bGVzOiBbXG4gICAgYFxuICAgICAgOmhvc3Qge1xuICAgICAgICBkaXNwbGF5OiBibG9jaztcbiAgICAgIH1cbiAgICBgLFxuICBdLFxuICB0ZW1wbGF0ZTogYFxuICAgIDxzZWN0aW9uIGNsYXNzPVwicHktcy0zMiBtYXgtdy1bNjgwcHhdIGZsZXggZmxleC1jb2wgZ2FwLXMtMjRcIj5cbiAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGZsZXgtY29sIGl0ZW1zLXN0YXJ0IGdhcC1zLThcIj5cbiAgICAgICAgPGJ1dHRvblxuICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgIChjbGljayk9XCJiYWNrLmVtaXQoKVwiXG4gICAgICAgICAgY2xhc3M9XCJ0ZXh0LWJvZHktc20gdGV4dC10ZXh0LXNlY29uZGFyeSBob3Zlcjp0ZXh0LXRleHQtcHJpbWFyeSBiZy10cmFuc3BhcmVudCBib3JkZXItMCBwLTAgY3Vyc29yLXBvaW50ZXJcIlxuICAgICAgICA+XG4gICAgICAgICAgQmFjayB0byBwbGFuc1xuICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPGgxIGNsYXNzPVwiZm9udC1kaXNwbGF5IHRleHQtZGlzcGxheSB0ZXh0LXRleHQtcHJpbWFyeVwiPlVzZXIgcHJvZmlsZSBzZXR0aW5nczwvaDE+XG4gICAgICAgIDxwIGNsYXNzPVwidGV4dC1ib2R5LXNtIHRleHQtdGV4dC1zZWNvbmRhcnlcIj5cbiAgICAgICAgICBNYW5hZ2UgeW91ciBhY2NvdW50IGRldGFpbHMgYW5kIHBhc3N3b3JkLlxuICAgICAgICA8L3A+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGZvcm1cbiAgICAgICAgKHN1Ym1pdCk9XCJvblNhdmVQcm9maWxlKCRldmVudClcIlxuICAgICAgICBjbGFzcz1cImJnLWJnLXN1cmZhY2UgYm9yZGVyIGJvcmRlci1ib3JkZXItc3VidGxlIHJvdW5kZWQtY2FyZCBwLXMtMjQgZmxleCBmbGV4LWNvbCBnYXAtcy0yMFwiXG4gICAgICA+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiZm9udC1sYWJlbCB0ZXh0LWxhYmVsIHVwcGVyY2FzZSB0ZXh0LXRleHQtdGVydGlhcnlcIj5BQ0NPVU5UPC9zcGFuPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ3JpZCBncmlkLWNvbHMtMSBzbTpncmlkLWNvbHMtMiBnYXAtcy0xNlwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGZsZXgtY29sIGdhcC1zLThcIj5cbiAgICAgICAgICAgIDxsYWJlbFxuICAgICAgICAgICAgICBmb3I9XCJzZXR0aW5ncy1uYW1lXCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJmb250LWxhYmVsIHRleHQtbGFiZWwgdXBwZXJjYXNlIHRleHQtdGV4dC1zZWNvbmRhcnlcIlxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICBGVUxMIE5BTUVcbiAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgaWQ9XCJzZXR0aW5ncy1uYW1lXCJcbiAgICAgICAgICAgICAgdHlwZT1cInRleHRcIlxuICAgICAgICAgICAgICBbdmFsdWVdPVwic2V0dGluZ3NOYW1lXCJcbiAgICAgICAgICAgICAgKGlucHV0KT1cIm9uTmFtZUlucHV0KCRldmVudClcIlxuICAgICAgICAgICAgICBjbGFzcz1cImgtcy00MCBiZy1iZy1zdXJmYWNlIGJvcmRlciBib3JkZXItYm9yZGVyLWRlZmF1bHQgcm91bmRlZC1jb250cm9sIHB4LVsxNHB4XSB0ZXh0LWJvZHkgdGV4dC10ZXh0LXByaW1hcnkgZm9jdXM6Ym9yZGVyLXRleHQtcHJpbWFyeSBmb2N1czpvdXRsaW5lLW5vbmVcIlxuICAgICAgICAgICAgLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBmbGV4LWNvbCBnYXAtcy04XCI+XG4gICAgICAgICAgICA8bGFiZWxcbiAgICAgICAgICAgICAgZm9yPVwic2V0dGluZ3MtZW1haWxcIlxuICAgICAgICAgICAgICBjbGFzcz1cImZvbnQtbGFiZWwgdGV4dC1sYWJlbCB1cHBlcmNhc2UgdGV4dC10ZXh0LXNlY29uZGFyeVwiXG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIEVNQUlMIEFERFJFU1NcbiAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgaWQ9XCJzZXR0aW5ncy1lbWFpbFwiXG4gICAgICAgICAgICAgIHR5cGU9XCJlbWFpbFwiXG4gICAgICAgICAgICAgIFt2YWx1ZV09XCJzZXR0aW5nc0VtYWlsXCJcbiAgICAgICAgICAgICAgKGlucHV0KT1cIm9uRW1haWxJbnB1dCgkZXZlbnQpXCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJoLXMtNDAgYmctYmctc3VyZmFjZSBib3JkZXIgYm9yZGVyLWJvcmRlci1kZWZhdWx0IHJvdW5kZWQtY29udHJvbCBweC1bMTRweF0gdGV4dC1ib2R5IHRleHQtdGV4dC1wcmltYXJ5IGZvY3VzOmJvcmRlci10ZXh0LXByaW1hcnkgZm9jdXM6b3V0bGluZS1ub25lXCJcbiAgICAgICAgICAgIC8+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuIGdhcC1zLTE2IHB0LXMtNFwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC1ib2R5LXNtIHRleHQtdGV4dC1zZWNvbmRhcnlcIj57eyBwcm9maWxlU2F2ZWRNc2cgfX08L3NwYW4+XG4gICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgdHlwZT1cInN1Ym1pdFwiXG4gICAgICAgICAgICBjbGFzcz1cImgtWzM2cHhdIHB4LXMtMTYgYmctYWNjZW50LWJhc2UgaG92ZXI6YmctYWNjZW50LWhvdmVyIGFjdGl2ZTpiZy1hY2NlbnQtYWN0aXZlIHRleHQtdGV4dC1wcmltYXJ5IHRleHQtYm9keS1tZWRpdW0gZm9udC1ib2R5IHJvdW5kZWQtY29udHJvbCBjdXJzb3ItcG9pbnRlclwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAgU2F2ZSBjaGFuZ2VzXG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9mb3JtPlxuXG4gICAgICA8Zm9ybVxuICAgICAgICAoc3VibWl0KT1cIm9uVXBkYXRlUGFzc3dvcmQoJGV2ZW50KVwiXG4gICAgICAgIGNsYXNzPVwiYmctYmctc3VyZmFjZSBib3JkZXIgYm9yZGVyLWJvcmRlci1zdWJ0bGUgcm91bmRlZC1jYXJkIHAtcy0yNCBmbGV4IGZsZXgtY29sIGdhcC1zLTIwXCJcbiAgICAgID5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJmb250LWxhYmVsIHRleHQtbGFiZWwgdXBwZXJjYXNlIHRleHQtdGV4dC10ZXJ0aWFyeVwiPlBBU1NXT1JEPC9zcGFuPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBmbGV4LWNvbCBnYXAtcy0xNlwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGZsZXgtY29sIGdhcC1zLThcIj5cbiAgICAgICAgICAgIDxsYWJlbFxuICAgICAgICAgICAgICBmb3I9XCJzZXR0aW5ncy1jdXJyZW50LXB3XCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJmb250LWxhYmVsIHRleHQtbGFiZWwgdXBwZXJjYXNlIHRleHQtdGV4dC1zZWNvbmRhcnlcIlxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICBDVVJSRU5UIFBBU1NXT1JEXG4gICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgIGlkPVwic2V0dGluZ3MtY3VycmVudC1wd1wiXG4gICAgICAgICAgICAgIHR5cGU9XCJwYXNzd29yZFwiXG4gICAgICAgICAgICAgIFt2YWx1ZV09XCJjdXJyZW50UHdcIlxuICAgICAgICAgICAgICAoaW5wdXQpPVwib25DdXJyZW50UHdJbnB1dCgkZXZlbnQpXCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJoLXMtNDAgYmctYmctc3VyZmFjZSBib3JkZXIgYm9yZGVyLWJvcmRlci1kZWZhdWx0IHJvdW5kZWQtY29udHJvbCBweC1bMTRweF0gdGV4dC1ib2R5IHRleHQtdGV4dC1wcmltYXJ5IGZvY3VzOmJvcmRlci10ZXh0LXByaW1hcnkgZm9jdXM6b3V0bGluZS1ub25lXCJcbiAgICAgICAgICAgIC8+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImdyaWQgZ3JpZC1jb2xzLTEgc206Z3JpZC1jb2xzLTIgZ2FwLXMtMTZcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGZsZXgtY29sIGdhcC1zLThcIj5cbiAgICAgICAgICAgICAgPGxhYmVsXG4gICAgICAgICAgICAgICAgZm9yPVwic2V0dGluZ3MtbmV3LXB3XCJcbiAgICAgICAgICAgICAgICBjbGFzcz1cImZvbnQtbGFiZWwgdGV4dC1sYWJlbCB1cHBlcmNhc2UgdGV4dC10ZXh0LXNlY29uZGFyeVwiXG4gICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICBORVcgUEFTU1dPUkRcbiAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgaWQ9XCJzZXR0aW5ncy1uZXctcHdcIlxuICAgICAgICAgICAgICAgIHR5cGU9XCJwYXNzd29yZFwiXG4gICAgICAgICAgICAgICAgW3ZhbHVlXT1cIm5ld1B3XCJcbiAgICAgICAgICAgICAgICAoaW5wdXQpPVwib25OZXdQd0lucHV0KCRldmVudClcIlxuICAgICAgICAgICAgICAgIGNsYXNzPVwiaC1zLTQwIGJnLWJnLXN1cmZhY2UgYm9yZGVyIGJvcmRlci1ib3JkZXItZGVmYXVsdCByb3VuZGVkLWNvbnRyb2wgcHgtWzE0cHhdIHRleHQtYm9keSB0ZXh0LXRleHQtcHJpbWFyeSBmb2N1czpib3JkZXItdGV4dC1wcmltYXJ5IGZvY3VzOm91dGxpbmUtbm9uZVwiXG4gICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGZsZXgtY29sIGdhcC1zLThcIj5cbiAgICAgICAgICAgICAgPGxhYmVsXG4gICAgICAgICAgICAgICAgZm9yPVwic2V0dGluZ3MtY29uZmlybS1wd1wiXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJmb250LWxhYmVsIHRleHQtbGFiZWwgdXBwZXJjYXNlIHRleHQtdGV4dC1zZWNvbmRhcnlcIlxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgQ09ORklSTSBORVcgUEFTU1dPUkRcbiAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgaWQ9XCJzZXR0aW5ncy1jb25maXJtLXB3XCJcbiAgICAgICAgICAgICAgICB0eXBlPVwicGFzc3dvcmRcIlxuICAgICAgICAgICAgICAgIFt2YWx1ZV09XCJjb25maXJtTmV3UHdcIlxuICAgICAgICAgICAgICAgIChpbnB1dCk9XCJvbkNvbmZpcm1OZXdQd0lucHV0KCRldmVudClcIlxuICAgICAgICAgICAgICAgIGNsYXNzPVwiaC1zLTQwIGJnLWJnLXN1cmZhY2UgYm9yZGVyIGJvcmRlci1ib3JkZXItZGVmYXVsdCByb3VuZGVkLWNvbnRyb2wgcHgtWzE0cHhdIHRleHQtYm9keSB0ZXh0LXRleHQtcHJpbWFyeSBmb2N1czpib3JkZXItdGV4dC1wcmltYXJ5IGZvY3VzOm91dGxpbmUtbm9uZVwiXG4gICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gZ2FwLXMtMTYgcHQtcy00XCI+XG4gICAgICAgICAgPHNwYW5cbiAgICAgICAgICAgIFtuZ0NsYXNzXT1cIlxuICAgICAgICAgICAgICBwd0ZlZWRiYWNrLnR5cGUgPT09ICdlcnJvcicgPyAndGV4dC1kYW5nZXItdGV4dCcgOiAndGV4dC10ZXh0LXNlY29uZGFyeSdcbiAgICAgICAgICAgIFwiXG4gICAgICAgICAgICBjbGFzcz1cInRleHQtYm9keS1zbVwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAge3sgcHdGZWVkYmFjay50ZXh0IH19XG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgIHR5cGU9XCJzdWJtaXRcIlxuICAgICAgICAgICAgY2xhc3M9XCJoLVszNnB4XSBweC1zLTE2IGJnLWFjY2VudC1iYXNlIGhvdmVyOmJnLWFjY2VudC1ob3ZlciBhY3RpdmU6YmctYWNjZW50LWFjdGl2ZSB0ZXh0LXRleHQtcHJpbWFyeSB0ZXh0LWJvZHktbWVkaXVtIGZvbnQtYm9keSByb3VuZGVkLWNvbnRyb2wgY3Vyc29yLXBvaW50ZXJcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIFVwZGF0ZSBwYXNzd29yZFxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZm9ybT5cblxuICAgICAgPGRpdlxuICAgICAgICBjbGFzcz1cImJnLWJnLXN1cmZhY2UgYm9yZGVyIGJvcmRlci1ib3JkZXItc3VidGxlIHJvdW5kZWQtY2FyZCBwLXMtMjQgZmxleCBmbGV4LWNvbCBnYXAtcy0xNlwiXG4gICAgICA+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiZm9udC1sYWJlbCB0ZXh0LWxhYmVsIHVwcGVyY2FzZSB0ZXh0LXRleHQtdGVydGlhcnlcIj5ERUxFVEUgQUNDT1VOVDwvc3Bhbj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImZsZXggZmxleC1jb2wgc206ZmxleC1yb3cgc206aXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBnYXAtcy0xNlwiPlxuICAgICAgICAgIDxwIGNsYXNzPVwidGV4dC1ib2R5LXNtIHRleHQtdGV4dC1zZWNvbmRhcnlcIj57eyBkZWxldGVBY2NvdW50Q29weSB9fTwvcD5cbiAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgIChjbGljayk9XCJkZWxldGVBY2NvdW50LmVtaXQoKVwiXG4gICAgICAgICAgICBjbGFzcz1cImgtWzM2cHhdIHB4LXMtMTYgYmctYmctc3VyZmFjZSBob3ZlcjpiZy1iZy1zdWJ0bGUgYm9yZGVyIGJvcmRlci1kYW5nZXItYm9yZGVyIHRleHQtZGFuZ2VyLXRleHQgdGV4dC1ib2R5LW1lZGl1bSBmb250LWJvZHkgcm91bmRlZC1jb250cm9sIHdoaXRlc3BhY2Utbm93cmFwIHNocmluay0wIGN1cnNvci1wb2ludGVyXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICBEZWxldGUgYWNjb3VudFxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvc2VjdGlvbj5cbiAgYCxcbn0pXG5leHBvcnQgY2xhc3MgU2V0dGluZ3NWaWV3Q29tcG9uZW50IHtcbiAgQElucHV0KHsgcmVxdWlyZWQ6IHRydWUgfSkgc2V0dGluZ3NOYW1lITogc3RyaW5nO1xuICBASW5wdXQoeyByZXF1aXJlZDogdHJ1ZSB9KSBzZXR0aW5nc0VtYWlsITogc3RyaW5nO1xuICBASW5wdXQoeyByZXF1aXJlZDogdHJ1ZSB9KSBwcm9maWxlU2F2ZWRNc2chOiBzdHJpbmc7XG4gIEBJbnB1dCh7IHJlcXVpcmVkOiB0cnVlIH0pIGN1cnJlbnRQdyE6IHN0cmluZztcbiAgQElucHV0KHsgcmVxdWlyZWQ6IHRydWUgfSkgbmV3UHchOiBzdHJpbmc7XG4gIEBJbnB1dCh7IHJlcXVpcmVkOiB0cnVlIH0pIGNvbmZpcm1OZXdQdyE6IHN0cmluZztcbiAgQElucHV0KHsgcmVxdWlyZWQ6IHRydWUgfSkgcHdGZWVkYmFjayE6IFBhc3N3b3JkRmVlZGJhY2s7XG4gIEBJbnB1dCh7IHJlcXVpcmVkOiB0cnVlIH0pIGFjY291bnREZWxldGVkU2ltdWxhdGVkITogYm9vbGVhbjtcblxuICBAT3V0cHV0KCkgcmVhZG9ubHkgYmFjayA9IG5ldyBFdmVudEVtaXR0ZXI8dm9pZD4oKTtcbiAgQE91dHB1dCgpIHJlYWRvbmx5IG5hbWVDaGFuZ2UgPSBuZXcgRXZlbnRFbWl0dGVyPHN0cmluZz4oKTtcbiAgQE91dHB1dCgpIHJlYWRvbmx5IGVtYWlsQ2hhbmdlID0gbmV3IEV2ZW50RW1pdHRlcjxzdHJpbmc+KCk7XG4gIEBPdXRwdXQoKSByZWFkb25seSBzYXZlUHJvZmlsZSA9IG5ldyBFdmVudEVtaXR0ZXI8dm9pZD4oKTtcbiAgQE91dHB1dCgpIHJlYWRvbmx5IGN1cnJlbnRQd0NoYW5nZSA9IG5ldyBFdmVudEVtaXR0ZXI8c3RyaW5nPigpO1xuICBAT3V0cHV0KCkgcmVhZG9ubHkgbmV3UHdDaGFuZ2UgPSBuZXcgRXZlbnRFbWl0dGVyPHN0cmluZz4oKTtcbiAgQE91dHB1dCgpIHJlYWRvbmx5IGNvbmZpcm1OZXdQd0NoYW5nZSA9IG5ldyBFdmVudEVtaXR0ZXI8c3RyaW5nPigpO1xuICBAT3V0cHV0KCkgcmVhZG9ubHkgdXBkYXRlUGFzc3dvcmQgPSBuZXcgRXZlbnRFbWl0dGVyPHZvaWQ+KCk7XG4gIEBPdXRwdXQoKSByZWFkb25seSBkZWxldGVBY2NvdW50ID0gbmV3IEV2ZW50RW1pdHRlcjx2b2lkPigpO1xuXG4gIGdldCBkZWxldGVBY2NvdW50Q29weSgpOiBzdHJpbmcge1xuICAgIHJldHVybiB0aGlzLmFjY291bnREZWxldGVkU2ltdWxhdGVkXG4gICAgICA/ICdBY2NvdW50IGRlbGV0aW9uIGNvbmZpcm1lZCAoc2ltdWxhdGVkIGluIGZyb250ZW5kIHN0YXRlKS4nXG4gICAgICA6IFwiUGVybWFuZW50bHkgcmVtb3ZlIHlvdXIgYWNjb3VudCBhbmQgYWxsIGFjdGlvbiBwbGFucy4gVGhpcyBjYW4ndCBiZSB1bmRvbmUuXCI7XG4gIH1cblxuICBvbk5hbWVJbnB1dChldmVudDogRXZlbnQpOiB2b2lkIHtcbiAgICB0aGlzLm5hbWVDaGFuZ2UuZW1pdCgoZXZlbnQudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlKTtcbiAgfVxuXG4gIG9uRW1haWxJbnB1dChldmVudDogRXZlbnQpOiB2b2lkIHtcbiAgICB0aGlzLmVtYWlsQ2hhbmdlLmVtaXQoKGV2ZW50LnRhcmdldCBhcyBIVE1MSW5wdXRFbGVtZW50KS52YWx1ZSk7XG4gIH1cblxuICBvbkN1cnJlbnRQd0lucHV0KGV2ZW50OiBFdmVudCk6IHZvaWQge1xuICAgIHRoaXMuY3VycmVudFB3Q2hhbmdlLmVtaXQoKGV2ZW50LnRhcmdldCBhcyBIVE1MSW5wdXRFbGVtZW50KS52YWx1ZSk7XG4gIH1cblxuICBvbk5ld1B3SW5wdXQoZXZlbnQ6IEV2ZW50KTogdm9pZCB7XG4gICAgdGhpcy5uZXdQd0NoYW5nZS5lbWl0KChldmVudC50YXJnZXQgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUpO1xuICB9XG5cbiAgb25Db25maXJtTmV3UHdJbnB1dChldmVudDogRXZlbnQpOiB2b2lkIHtcbiAgICB0aGlzLmNvbmZpcm1OZXdQd0NoYW5nZS5lbWl0KChldmVudC50YXJnZXQgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUpO1xuICB9XG5cbiAgb25TYXZlUHJvZmlsZShldmVudDogRXZlbnQpOiB2b2lkIHtcbiAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIHRoaXMuc2F2ZVByb2ZpbGUuZW1pdCgpO1xuICB9XG5cbiAgb25VcGRhdGVQYXNzd29yZChldmVudDogRXZlbnQpOiB2b2lkIHtcbiAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIHRoaXMudXBkYXRlUGFzc3dvcmQuZW1pdCgpO1xuICB9XG59XG4iLCJpbXBvcnQge1xuICBBZnRlclZpZXdJbml0LFxuICBDb21wb25lbnQsXG4gIEVsZW1lbnRSZWYsXG4gIEV2ZW50RW1pdHRlcixcbiAgSW5wdXQsXG4gIE9uQ2hhbmdlcyxcbiAgT3V0cHV0LFxuICBTaW1wbGVDaGFuZ2VzLFxuICBWaWV3Q2hpbGQsXG59IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgTmdDbGFzcyB9IGZyb20gJ0Bhbmd1bGFyL2NvbW1vbic7XG5pbXBvcnQgeyBDaGF0TWVzc2FnZSB9IGZyb20gJy4uLy4uL21vZGVscy9hY3Rpb25zLWFyY2hpdGVjdC5tb2RlbCc7XG5pbXBvcnQgeyBJY29uQ29tcG9uZW50IH0gZnJvbSAnLi4vaWNvbi9pY29uLmNvbXBvbmVudCc7XG5cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ2FwcC1hcmNoaXRlY3QtZHJhd2VyJyxcbiAgc3RhbmRhbG9uZTogdHJ1ZSxcbiAgaW1wb3J0czogW05nQ2xhc3MsIEljb25Db21wb25lbnRdLFxuICB0ZW1wbGF0ZTogYFxuICAgIDxkaXZcbiAgICAgIGNsYXNzPVwiZml4ZWQgaW5zZXQtMCB6LTQwXCJcbiAgICAgIFtjbGFzcy5wb2ludGVyLWV2ZW50cy1hdXRvXT1cIm9wZW5cIlxuICAgICAgW2NsYXNzLnBvaW50ZXItZXZlbnRzLW5vbmVdPVwiIW9wZW5cIlxuICAgICAgW2F0dHIuYXJpYS1oaWRkZW5dPVwiIW9wZW5cIlxuICAgID5cbiAgICAgIDxkaXZcbiAgICAgICAgKGNsaWNrKT1cImNsb3NlLmVtaXQoKVwiXG4gICAgICAgIHN0eWxlPVwiYmFja2dyb3VuZC1jb2xvcjogcmdiYSgyNiwgMjQsIDIwLCAwLjEyKVwiXG4gICAgICAgIGNsYXNzPVwiZHJhd2VyLWJhY2tkcm9wIGZpeGVkIGluc2V0LTBcIlxuICAgICAgICBbbmdDbGFzc109XCJvcGVuID8gJ29wYWNpdHktMTAwJyA6ICdvcGFjaXR5LTAnXCJcbiAgICAgID48L2Rpdj5cblxuICAgICAgPGFzaWRlXG4gICAgICAgIHJvbGU9XCJkaWFsb2dcIlxuICAgICAgICBhcmlhLWxhYmVsPVwiQXJjaGl0ZWN0IGFzc2lzdGFudFwiXG4gICAgICAgIGNsYXNzPVwiZHJhd2VyLXBhbmVsIGZpeGVkIHRvcC0wIHJpZ2h0LTAgYm90dG9tLTAgdy1mdWxsIHNtOnctWzQyMHB4XSBiZy1iZy1zdXJmYWNlIGJvcmRlci1sIGJvcmRlci1ib3JkZXItc3VidGxlIHJvdW5kZWQtbm9uZSBzaGFkb3ctYWEtbWQgZmxleCBmbGV4LWNvbFwiXG4gICAgICAgIFtuZ0NsYXNzXT1cIm9wZW4gPyAndHJhbnNsYXRlLXgtMCcgOiAndHJhbnNsYXRlLXgtZnVsbCdcIlxuICAgICAgPlxuICAgICAgICA8ZGl2XG4gICAgICAgICAgY2xhc3M9XCJoLVs1NnB4XSBweC1zLTIwIGJvcmRlci1iIGJvcmRlci1ib3JkZXItc3VidGxlIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBnYXAtcy0xMiBzaHJpbmstMFwiXG4gICAgICAgID5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBpdGVtcy1iYXNlbGluZSBnYXAtcy0xMiBtaW4tdy0wXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImZvbnQtZGlzcGxheSB0ZXh0LWRyYXdlci10aXRsZSB0ZXh0LXRleHQtcHJpbWFyeSBzaHJpbmstMFwiPlxuICAgICAgICAgICAgICBBcmNoaXRlY3RcbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC1ib2R5LXNtIHRleHQtdGV4dC10ZXJ0aWFyeSB0cnVuY2F0ZVwiPnt7IHN1YnRpdGxlIH19PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgYXJpYS1sYWJlbD1cIkNsb3NlIEFyY2hpdGVjdCBkcmF3ZXJcIlxuICAgICAgICAgICAgKGNsaWNrKT1cImNsb3NlLmVtaXQoKVwiXG4gICAgICAgICAgICBjbGFzcz1cInctcy0zMiBoLXMtMzIgYmctdHJhbnNwYXJlbnQgaG92ZXI6YmctYmctc3VidGxlIHJvdW5kZWQtY29udHJvbCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciB0ZXh0LXRleHQtc2Vjb25kYXJ5IGN1cnNvci1wb2ludGVyIHNocmluay0wXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICA8YXBwLWljb24gbmFtZT1cIlhcIiBbc2l6ZV09XCIxNlwiIC8+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXZcbiAgICAgICAgICAjbWVzc2FnZXNWaWV3cG9ydFxuICAgICAgICAgIGNsYXNzPVwiZmxleC0xIG92ZXJmbG93LXktYXV0byBwLXMtMjAgZmxleCBmbGV4LWNvbCBnYXAtcy0xNiBiZy1iZy1jYW52YXNcIlxuICAgICAgICA+XG4gICAgICAgICAgQGZvciAobWVzc2FnZSBvZiBtZXNzYWdlczsgdHJhY2sgJGluZGV4KSB7XG4gICAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICAgIGNsYXNzPVwiYm9yZGVyIGJvcmRlci1ib3JkZXItc3VidGxlIHJvdW5kZWQtY2FyZCBwLXMtMTYgZmxleCBmbGV4LWNvbCBnYXAtcy04XCJcbiAgICAgICAgICAgICAgW25nQ2xhc3NdPVwibWVzc2FnZS5yb2xlID09PSAnYXJjaGl0ZWN0JyA/ICdiZy1iZy1zdXJmYWNlJyA6ICdiZy1iZy1zdWJ0bGUnXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgPHNwYW5cbiAgICAgICAgICAgICAgICBjbGFzcz1cImZvbnQtbGFiZWwgdXBwZXJjYXNlIHRleHQtWzEwcHhdIGxlYWRpbmctWzEuNF0gdHJhY2tpbmctWzAuMDZlbV0gdGV4dC10ZXh0LXRlcnRpYXJ5XCJcbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIHt7IG1lc3NhZ2Uucm9sZSA9PT0gJ2FyY2hpdGVjdCcgPyAnQVJDSElURUNUJyA6ICdZT1UnIH19XG4gICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgPHAgY2xhc3M9XCJ0ZXh0LWJvZHkgdGV4dC10ZXh0LXByaW1hcnkgd2hpdGVzcGFjZS1wcmUtd3JhcFwiPnt7IG1lc3NhZ2UudGV4dCB9fTwvcD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIH1cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGZvcm1cbiAgICAgICAgICAoc3VibWl0KT1cIm9uU3VibWl0KCRldmVudClcIlxuICAgICAgICAgIGNsYXNzPVwicC1zLTE2IGJnLWJnLXN1cmZhY2UgYm9yZGVyLXQgYm9yZGVyLWJvcmRlci1zdWJ0bGUgc2hyaW5rLTBcIlxuICAgICAgICA+XG4gICAgICAgICAgPGRpdlxuICAgICAgICAgICAgY2xhc3M9XCJmbGV4IGl0ZW1zLWVuZCBnYXAtcy04IGJvcmRlci1iIGJvcmRlci1ib3JkZXItZGVmYXVsdCBmb2N1cy13aXRoaW46Ym9yZGVyLXRleHQtcHJpbWFyeSBwYi1zLThcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIDx0ZXh0YXJlYVxuICAgICAgICAgICAgICAjZHJhd2VyVGV4dGFyZWFcbiAgICAgICAgICAgICAgcm93cz1cIjFcIlxuICAgICAgICAgICAgICBbdmFsdWVdPVwiaW5wdXRcIlxuICAgICAgICAgICAgICBwbGFjZWhvbGRlcj1cIkFzayBBcmNoaXRlY3TigKZcIlxuICAgICAgICAgICAgICAoaW5wdXQpPVwib25JbnB1dCgkZXZlbnQpXCJcbiAgICAgICAgICAgICAgKGtleWRvd24pPVwib25LZXlkb3duKCRldmVudClcIlxuICAgICAgICAgICAgICBjbGFzcz1cIm5vLWZvY3VzLW91dGxpbmUgZmxleC0xIGJnLXRyYW5zcGFyZW50IGJvcmRlci0wIHAtMCB0ZXh0LWJvZHkgdGV4dC10ZXh0LXByaW1hcnkgcGxhY2Vob2xkZXI6dGV4dC10ZXh0LXRlcnRpYXJ5IHJlc2l6ZS1ub25lIG1heC1oLVsxMjBweF0gZm9jdXM6cmluZy0wIGZvY3VzOm91dGxpbmUtbm9uZVwiXG4gICAgICAgICAgICA+PC90ZXh0YXJlYT5cbiAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgdHlwZT1cInN1Ym1pdFwiXG4gICAgICAgICAgICAgIGFyaWEtbGFiZWw9XCJTZW5kIG1lc3NhZ2VcIlxuICAgICAgICAgICAgICBjbGFzcz1cInctcy0zMiBoLXMtMzIgYmctYWNjZW50LWJhc2UgaG92ZXI6YmctYWNjZW50LWhvdmVyIGFjdGl2ZTpiZy1hY2NlbnQtYWN0aXZlIHRleHQtdGV4dC1wcmltYXJ5IHJvdW5kZWQtY29udHJvbCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBzaHJpbmstMCBjdXJzb3ItcG9pbnRlclwiXG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIDxhcHAtaWNvbiBuYW1lPVwiU2VuZFwiIFtzaXplXT1cIjE0XCIgLz5cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Zvcm0+XG4gICAgICA8L2FzaWRlPlxuICAgIDwvZGl2PlxuICBgLFxufSlcbmV4cG9ydCBjbGFzcyBBcmNoaXRlY3REcmF3ZXJDb21wb25lbnQgaW1wbGVtZW50cyBPbkNoYW5nZXMsIEFmdGVyVmlld0luaXQge1xuICBASW5wdXQoeyByZXF1aXJlZDogdHJ1ZSB9KSBvcGVuITogYm9vbGVhbjtcbiAgQElucHV0KHsgcmVxdWlyZWQ6IHRydWUgfSkgc3VidGl0bGUhOiBzdHJpbmc7XG4gIEBJbnB1dCh7IHJlcXVpcmVkOiB0cnVlIH0pIG1lc3NhZ2VzITogQ2hhdE1lc3NhZ2VbXTtcbiAgQElucHV0KHsgcmVxdWlyZWQ6IHRydWUgfSkgaW5wdXQhOiBzdHJpbmc7XG5cbiAgQE91dHB1dCgpIHJlYWRvbmx5IGNsb3NlID0gbmV3IEV2ZW50RW1pdHRlcjx2b2lkPigpO1xuICBAT3V0cHV0KCkgcmVhZG9ubHkgaW5wdXRDaGFuZ2UgPSBuZXcgRXZlbnRFbWl0dGVyPHN0cmluZz4oKTtcbiAgQE91dHB1dCgpIHJlYWRvbmx5IHNlbmQgPSBuZXcgRXZlbnRFbWl0dGVyPHZvaWQ+KCk7XG5cbiAgQFZpZXdDaGlsZCgnZHJhd2VyVGV4dGFyZWEnKVxuICBwcml2YXRlIHJlYWRvbmx5IGRyYXdlclRleHRhcmVhPzogRWxlbWVudFJlZjxIVE1MVGV4dEFyZWFFbGVtZW50PjtcblxuICBAVmlld0NoaWxkKCdtZXNzYWdlc1ZpZXdwb3J0JylcbiAgcHJpdmF0ZSByZWFkb25seSBtZXNzYWdlc1ZpZXdwb3J0PzogRWxlbWVudFJlZjxIVE1MRGl2RWxlbWVudD47XG5cbiAgbmdPbkNoYW5nZXMoY2hhbmdlczogU2ltcGxlQ2hhbmdlcyk6IHZvaWQge1xuICAgIGlmIChjaGFuZ2VzWydtZXNzYWdlcyddIHx8IGNoYW5nZXNbJ29wZW4nXSB8fCBjaGFuZ2VzWydzdWJ0aXRsZSddKSB7XG4gICAgICBxdWV1ZU1pY3JvdGFzaygoKSA9PiB0aGlzLnNjcm9sbE1lc3NhZ2VzVG9Cb3R0b20oKSk7XG4gICAgfVxuXG4gICAgaWYgKGNoYW5nZXNbJ2lucHV0J10pIHtcbiAgICAgIHF1ZXVlTWljcm90YXNrKCgpID0+IHRoaXMuc3luY1RleHRhcmVhKCkpO1xuICAgIH1cbiAgfVxuXG4gIG5nQWZ0ZXJWaWV3SW5pdCgpOiB2b2lkIHtcbiAgICB0aGlzLnN5bmNUZXh0YXJlYSgpO1xuICAgIHRoaXMuc2Nyb2xsTWVzc2FnZXNUb0JvdHRvbSgpO1xuICB9XG5cbiAgb25JbnB1dChldmVudDogRXZlbnQpOiB2b2lkIHtcbiAgICBjb25zdCB0ZXh0YXJlYSA9IGV2ZW50LnRhcmdldCBhcyBIVE1MVGV4dEFyZWFFbGVtZW50O1xuICAgIHRoaXMuaW5wdXRDaGFuZ2UuZW1pdCh0ZXh0YXJlYS52YWx1ZSk7XG4gICAgdGhpcy5yZXNpemVUZXh0YXJlYSh0ZXh0YXJlYSk7XG4gIH1cblxuICBvbktleWRvd24oZXZlbnQ6IEtleWJvYXJkRXZlbnQpOiB2b2lkIHtcbiAgICBpZiAoZXZlbnQua2V5ID09PSAnRW50ZXInICYmICFldmVudC5zaGlmdEtleSkge1xuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgIHRoaXMuc2VuZC5lbWl0KCk7XG4gICAgfVxuICB9XG5cbiAgb25TdWJtaXQoZXZlbnQ6IEV2ZW50KTogdm9pZCB7XG4gICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICB0aGlzLnNlbmQuZW1pdCgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZXNpemVUZXh0YXJlYSh0ZXh0YXJlYTogSFRNTFRleHRBcmVhRWxlbWVudCk6IHZvaWQge1xuICAgIHRleHRhcmVhLnN0eWxlLmhlaWdodCA9ICdhdXRvJztcbiAgICB0ZXh0YXJlYS5zdHlsZS5oZWlnaHQgPSBNYXRoLm1pbih0ZXh0YXJlYS5zY3JvbGxIZWlnaHQsIDEyMCkgKyAncHgnO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jVGV4dGFyZWEoKTogdm9pZCB7XG4gICAgY29uc3QgdGV4dGFyZWEgPSB0aGlzLmRyYXdlclRleHRhcmVhPy5uYXRpdmVFbGVtZW50O1xuICAgIGlmICghdGV4dGFyZWEpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGV4dGFyZWEudmFsdWUgIT09IHRoaXMuaW5wdXQpIHtcbiAgICAgIHRleHRhcmVhLnZhbHVlID0gdGhpcy5pbnB1dDtcbiAgICB9XG5cbiAgICBpZiAoIXRoaXMuaW5wdXQpIHtcbiAgICAgIHRleHRhcmVhLnN0eWxlLmhlaWdodCA9ICdhdXRvJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5yZXNpemVUZXh0YXJlYSh0ZXh0YXJlYSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzY3JvbGxNZXNzYWdlc1RvQm90dG9tKCk6IHZvaWQge1xuICAgIGNvbnN0IHZpZXdwb3J0ID0gdGhpcy5tZXNzYWdlc1ZpZXdwb3J0Py5uYXRpdmVFbGVtZW50O1xuICAgIGlmICh2aWV3cG9ydCkge1xuICAgICAgdmlld3BvcnQuc2Nyb2xsVG9wID0gdmlld3BvcnQuc2Nyb2xsSGVpZ2h0O1xuICAgIH1cbiAgfVxufVxuIiwiaW1wb3J0IHsgQ29tcG9uZW50LCBFdmVudEVtaXR0ZXIsIElucHV0LCBPdXRwdXQgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcbmltcG9ydCB7IEljb25Db21wb25lbnQgfSBmcm9tICcuLi9pY29uL2ljb24uY29tcG9uZW50JztcbmltcG9ydCB7IEF1dG9mb2N1c0RpcmVjdGl2ZSB9IGZyb20gJy4uLy4uL2RpcmVjdGl2ZXMvYXV0b2ZvY3VzLmRpcmVjdGl2ZSc7XG5cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ2FwcC1uZXctcGxhbi1tb2RhbCcsXG4gIHN0YW5kYWxvbmU6IHRydWUsXG4gIGltcG9ydHM6IFtJY29uQ29tcG9uZW50LCBBdXRvZm9jdXNEaXJlY3RpdmVdLFxuICBzdHlsZXM6IFtcbiAgICBgXG4gICAgICA6aG9zdCB7XG4gICAgICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgICAgfVxuICAgIGAsXG4gIF0sXG4gIHRlbXBsYXRlOiBgXG4gICAgPGRpdlxuICAgICAgY2xhc3M9XCJmaXhlZCBpbnNldC0wIHotNTAgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgcC1zLTE2XCJcbiAgICAgIHN0eWxlPVwiYmFja2dyb3VuZC1jb2xvcjogcmdiYSgyNiwgMjQsIDIwLCAwLjI0KVwiXG4gICAgICAoY2xpY2spPVwib25CYWNrZHJvcENsaWNrKCRldmVudClcIlxuICAgID5cbiAgICAgIDxkaXZcbiAgICAgICAgcm9sZT1cImRpYWxvZ1wiXG4gICAgICAgIGFyaWEtbGFiZWw9XCJOZXcgUGxhblwiXG4gICAgICAgIGNsYXNzPVwidy1mdWxsIG1heC13LVs1NjBweF0gYmctYmctc3VyZmFjZSBib3JkZXIgYm9yZGVyLWJvcmRlci1zdWJ0bGUgcm91bmRlZC1tb2RhbCBzaGFkb3ctYWEtbWQgcC1zLTI0IGZsZXggZmxleC1jb2wgZ2FwLXMtMjBcIlxuICAgICAgPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuXCI+XG4gICAgICAgICAgPGgyIGNsYXNzPVwiZm9udC10aXRsZSB0ZXh0LW1vZGFsLXRpdGxlIHRleHQtdGV4dC1wcmltYXJ5XCI+V2hhdCBhcmUgeW91IHBsYW5uaW5nPzwvaDI+XG4gICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICBhcmlhLWxhYmVsPVwiQ2xvc2UgbW9kYWxcIlxuICAgICAgICAgICAgKGNsaWNrKT1cImNsb3NlLmVtaXQoKVwiXG4gICAgICAgICAgICBjbGFzcz1cInctcy0yNCBoLXMtMjQgYmctdHJhbnNwYXJlbnQgaG92ZXI6YmctYmctc3VidGxlIHJvdW5kZWQtY29udHJvbCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciB0ZXh0LXRleHQtc2Vjb25kYXJ5IGN1cnNvci1wb2ludGVyXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICA8YXBwLWljb24gbmFtZT1cIlhcIiBbc2l6ZV09XCIxNFwiIC8+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxmb3JtIChzdWJtaXQpPVwib25TdWJtaXQoJGV2ZW50KVwiIGNsYXNzPVwiZmxleCBmbGV4LWNvbCBnYXAtcy0yMFwiPlxuICAgICAgICAgIDx0ZXh0YXJlYVxuICAgICAgICAgICAgcm93cz1cIjZcIlxuICAgICAgICAgICAgYXBwQXV0b2ZvY3VzXG4gICAgICAgICAgICBbdmFsdWVdPVwidGV4dFwiXG4gICAgICAgICAgICAoaW5wdXQpPVwib25UZXh0SW5wdXQoJGV2ZW50KVwiXG4gICAgICAgICAgICBwbGFjZWhvbGRlcj1cIkRlc2NyaWJlIHdoYXQgeW91IHdhbnQgdG8gYWNjb21wbGlzaC4uLlwiXG4gICAgICAgICAgICBjbGFzcz1cInctZnVsbCBiZy1iZy1zdXJmYWNlIGJvcmRlciBib3JkZXItYm9yZGVyLWRlZmF1bHQgcm91bmRlZC1jb250cm9sIHAtcy0xMiB0ZXh0LWJvZHkgdGV4dC10ZXh0LXByaW1hcnkgcGxhY2Vob2xkZXI6dGV4dC10ZXh0LXRlcnRpYXJ5IGZvY3VzOmJvcmRlci10ZXh0LXByaW1hcnkgZm9jdXM6b3V0bGluZS1ub25lIHJlc2l6ZS1ub25lXCJcbiAgICAgICAgICA+PC90ZXh0YXJlYT5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1lbmQgZ2FwLXMtOFwiPlxuICAgICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgICAgKGNsaWNrKT1cImNsb3NlLmVtaXQoKVwiXG4gICAgICAgICAgICAgIGNsYXNzPVwiaC1bMzZweF0gcHgtcy0xNiBiZy10cmFuc3BhcmVudCBob3ZlcjpiZy1iZy1zdWJ0bGUgYm9yZGVyIGJvcmRlci1ib3JkZXItc3VidGxlIHRleHQtdGV4dC1zZWNvbmRhcnkgdGV4dC1ib2R5LW1lZGl1bSBmb250LWJvZHkgcm91bmRlZC1jb250cm9sIGN1cnNvci1wb2ludGVyXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgQ2FuY2VsXG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgdHlwZT1cInN1Ym1pdFwiXG4gICAgICAgICAgICAgIGNsYXNzPVwiaC1bMzZweF0gcHgtcy0xNiBiZy1hY2NlbnQtYmFzZSBob3ZlcjpiZy1hY2NlbnQtaG92ZXIgYWN0aXZlOmJnLWFjY2VudC1hY3RpdmUgdGV4dC10ZXh0LXByaW1hcnkgdGV4dC1ib2R5LW1lZGl1bSBmb250LWJvZHkgcm91bmRlZC1jb250cm9sIGN1cnNvci1wb2ludGVyXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgU3RhcnQgd2l0aCBBcmNoaXRlY3RcbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Zvcm0+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgYCxcbn0pXG5leHBvcnQgY2xhc3MgTmV3UGxhbk1vZGFsQ29tcG9uZW50IHtcbiAgQElucHV0KHsgcmVxdWlyZWQ6IHRydWUgfSkgdGV4dCE6IHN0cmluZztcblxuICBAT3V0cHV0KCkgcmVhZG9ubHkgY2xvc2UgPSBuZXcgRXZlbnRFbWl0dGVyPHZvaWQ+KCk7XG4gIEBPdXRwdXQoKSByZWFkb25seSB0ZXh0Q2hhbmdlID0gbmV3IEV2ZW50RW1pdHRlcjxzdHJpbmc+KCk7XG4gIEBPdXRwdXQoKSByZWFkb25seSBzdWJtaXR0ZWQgPSBuZXcgRXZlbnRFbWl0dGVyPHZvaWQ+KCk7XG5cbiAgb25UZXh0SW5wdXQoZXZlbnQ6IEV2ZW50KTogdm9pZCB7XG4gICAgdGhpcy50ZXh0Q2hhbmdlLmVtaXQoKGV2ZW50LnRhcmdldCBhcyBIVE1MVGV4dEFyZWFFbGVtZW50KS52YWx1ZSk7XG4gIH1cblxuICBvbkJhY2tkcm9wQ2xpY2soZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkIHtcbiAgICBpZiAoZXZlbnQudGFyZ2V0ID09PSBldmVudC5jdXJyZW50VGFyZ2V0KSB7XG4gICAgICB0aGlzLmNsb3NlLmVtaXQoKTtcbiAgICB9XG4gIH1cblxuICBvblN1Ym1pdChldmVudDogRXZlbnQpOiB2b2lkIHtcbiAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIHRoaXMuc3VibWl0dGVkLmVtaXQoKTtcbiAgfVxufVxuIiwiaW1wb3J0IHsgQ29tcG9uZW50LCBFdmVudEVtaXR0ZXIsIElucHV0LCBPdXRwdXQgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcbmltcG9ydCB7XG4gIEVkaXRTdGVwTW9kYWxTdGF0ZSxcbiAgUGxhblN0ZXAsXG4gIFN0ZXBUeXBlLFxufSBmcm9tICcuLi8uLi9tb2RlbHMvYWN0aW9ucy1hcmNoaXRlY3QubW9kZWwnO1xuaW1wb3J0IHsgSWNvbkNvbXBvbmVudCB9IGZyb20gJy4uL2ljb24vaWNvbi5jb21wb25lbnQnO1xuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdhcHAtZWRpdC1zdGVwLW1vZGFsJyxcbiAgc3RhbmRhbG9uZTogdHJ1ZSxcbiAgaW1wb3J0czogW0ljb25Db21wb25lbnRdLFxuICBzdHlsZXM6IFtcbiAgICBgXG4gICAgICA6aG9zdCB7XG4gICAgICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgICAgfVxuICAgIGAsXG4gIF0sXG4gIHRlbXBsYXRlOiBgXG4gICAgPGRpdlxuICAgICAgY2xhc3M9XCJmaXhlZCBpbnNldC0wIHotNTAgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgcC1zLTE2XCJcbiAgICAgIHN0eWxlPVwiYmFja2dyb3VuZC1jb2xvcjogcmdiYSgyNiwgMjQsIDIwLCAwLjI0KVwiXG4gICAgICAoY2xpY2spPVwib25CYWNrZHJvcENsaWNrKCRldmVudClcIlxuICAgID5cbiAgICAgIDxkaXZcbiAgICAgICAgcm9sZT1cImRpYWxvZ1wiXG4gICAgICAgIGFyaWEtbGFiZWw9XCJFZGl0IHN0ZXBcIlxuICAgICAgICBjbGFzcz1cInctZnVsbCBtYXgtdy1bNDgwcHhdIGJnLWJnLXN1cmZhY2UgYm9yZGVyIGJvcmRlci1ib3JkZXItc3VidGxlIHJvdW5kZWQtbW9kYWwgc2hhZG93LWFhLW1kIHAtcy0yNCBmbGV4IGZsZXgtY29sIGdhcC1zLTIwXCJcbiAgICAgID5cbiAgICAgICAgPGRpdiBjbGFzcz1cImZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlblwiPlxuICAgICAgICAgIDxoMiBjbGFzcz1cImZvbnQtdGl0bGUgdGV4dC1tb2RhbC10aXRsZSB0ZXh0LXRleHQtcHJpbWFyeVwiPkVkaXQgc3RlcDwvaDI+XG4gICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICBhcmlhLWxhYmVsPVwiQ2xvc2UgbW9kYWxcIlxuICAgICAgICAgICAgKGNsaWNrKT1cImNsb3NlLmVtaXQoKVwiXG4gICAgICAgICAgICBjbGFzcz1cInctcy0yNCBoLXMtMjQgYmctdHJhbnNwYXJlbnQgaG92ZXI6YmctYmctc3VidGxlIHJvdW5kZWQtY29udHJvbCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciB0ZXh0LXRleHQtc2Vjb25kYXJ5IGN1cnNvci1wb2ludGVyXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICA8YXBwLWljb24gbmFtZT1cIlhcIiBbc2l6ZV09XCIxNFwiIC8+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxmb3JtIChzdWJtaXQpPVwib25TdWJtaXQoJGV2ZW50KVwiIGNsYXNzPVwiZmxleCBmbGV4LWNvbCBnYXAtcy0xNlwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGZsZXgtY29sIGdhcC1zLThcIj5cbiAgICAgICAgICAgIDxsYWJlbFxuICAgICAgICAgICAgICBmb3I9XCJlZGl0LXN0ZXAtZGVmXCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJmb250LWxhYmVsIHRleHQtbGFiZWwgdXBwZXJjYXNlIHRleHQtdGV4dC1zZWNvbmRhcnlcIlxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICBERUZJTklUSU9OXG4gICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgPHRleHRhcmVhXG4gICAgICAgICAgICAgIGlkPVwiZWRpdC1zdGVwLWRlZlwiXG4gICAgICAgICAgICAgIHJvd3M9XCIzXCJcbiAgICAgICAgICAgICAgW3ZhbHVlXT1cInN0YXRlLnN0ZXAuZGVmaW5pdGlvblwiXG4gICAgICAgICAgICAgIChpbnB1dCk9XCJvbkRlZmluaXRpb25JbnB1dCgkZXZlbnQpXCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJ3LWZ1bGwgYmctYmctc3VyZmFjZSBib3JkZXIgYm9yZGVyLWJvcmRlci1kZWZhdWx0IHJvdW5kZWQtY29udHJvbCBwLXMtMTIgdGV4dC1ib2R5IHRleHQtdGV4dC1wcmltYXJ5IGZvY3VzOmJvcmRlci10ZXh0LXByaW1hcnkgZm9jdXM6b3V0bGluZS1ub25lIHJlc2l6ZS1ub25lXCJcbiAgICAgICAgICAgID48L3RleHRhcmVhPlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImdyaWQgZ3JpZC1jb2xzLTEgc206Z3JpZC1jb2xzLTIgZ2FwLXMtMTZcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGZsZXgtY29sIGdhcC1zLThcIj5cbiAgICAgICAgICAgICAgPGxhYmVsXG4gICAgICAgICAgICAgICAgZm9yPVwiZWRpdC1zdGVwLXR5cGVcIlxuICAgICAgICAgICAgICAgIGNsYXNzPVwiZm9udC1sYWJlbCB0ZXh0LWxhYmVsIHVwcGVyY2FzZSB0ZXh0LXRleHQtc2Vjb25kYXJ5XCJcbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIFNURVAgVFlQRVxuICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicmVsYXRpdmVcIj5cbiAgICAgICAgICAgICAgICA8c2VsZWN0XG4gICAgICAgICAgICAgICAgICBpZD1cImVkaXQtc3RlcC10eXBlXCJcbiAgICAgICAgICAgICAgICAgIGNsYXNzPVwiYWEtc2VsZWN0IHctZnVsbCBoLXMtNDAgYmctYmctc3VyZmFjZSBib3JkZXIgYm9yZGVyLWJvcmRlci1kZWZhdWx0IHJvdW5kZWQtY29udHJvbCBwbC1bMTRweF0gcHItcy0zMiB0ZXh0LWJvZHkgdGV4dC10ZXh0LXByaW1hcnkgZm9jdXM6Ym9yZGVyLXRleHQtcHJpbWFyeSBmb2N1czpvdXRsaW5lLW5vbmUgY3Vyc29yLXBvaW50ZXJcIlxuICAgICAgICAgICAgICAgICAgW3ZhbHVlXT1cInN0YXRlLnN0ZXAudHlwZVwiXG4gICAgICAgICAgICAgICAgICAoY2hhbmdlKT1cIm9uVHlwZUNoYW5nZSgkZXZlbnQpXCJcbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwidGFza1wiPnRhc2s8L29wdGlvbj5cbiAgICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJkZWxheVwiPmRlbGF5PC9vcHRpb24+XG4gICAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwibWlsZXN0b25lXCI+bWlsZXN0b25lPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiZGVjaXNpb25cIj5kZWNpc2lvbjwvb3B0aW9uPlxuICAgICAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICAgICAgICBjbGFzcz1cInBvaW50ZXItZXZlbnRzLW5vbmUgYWJzb2x1dGUgcmlnaHQtcy0xMiB0b3AtMS8yIC10cmFuc2xhdGUteS0xLzIgdGV4dC10ZXh0LXNlY29uZGFyeVwiXG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPGFwcC1pY29uIG5hbWU9XCJDaGV2cm9uRG93blwiIFtzaXplXT1cIjE0XCIgLz5cbiAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGZsZXgtY29sIGdhcC1zLThcIj5cbiAgICAgICAgICAgICAgPGxhYmVsXG4gICAgICAgICAgICAgICAgZm9yPVwiZWRpdC1zdGVwLWVzdFwiXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJmb250LWxhYmVsIHRleHQtbGFiZWwgdXBwZXJjYXNlIHRleHQtdGV4dC1zZWNvbmRhcnlcIlxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgVElNRSBFU1RJTUFURVxuICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICBpZD1cImVkaXQtc3RlcC1lc3RcIlxuICAgICAgICAgICAgICAgIHR5cGU9XCJ0ZXh0XCJcbiAgICAgICAgICAgICAgICBbdmFsdWVdPVwic3RhdGUuc3RlcC5lc3RpbWF0ZVwiXG4gICAgICAgICAgICAgICAgKGlucHV0KT1cIm9uRXN0aW1hdGVJbnB1dCgkZXZlbnQpXCJcbiAgICAgICAgICAgICAgICBjbGFzcz1cImgtcy00MCBiZy1iZy1zdXJmYWNlIGJvcmRlciBib3JkZXItYm9yZGVyLWRlZmF1bHQgcm91bmRlZC1jb250cm9sIHB4LVsxNHB4XSB0ZXh0LWJvZHkgdGV4dC10ZXh0LXByaW1hcnkgZm9jdXM6Ym9yZGVyLXRleHQtcHJpbWFyeSBmb2N1czpvdXRsaW5lLW5vbmVcIlxuICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1lbmQgZ2FwLXMtOCBwdC1zLTRcIj5cbiAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAgIChjbGljayk9XCJjbG9zZS5lbWl0KClcIlxuICAgICAgICAgICAgICBjbGFzcz1cImgtWzM2cHhdIHB4LXMtMTYgYmctdHJhbnNwYXJlbnQgaG92ZXI6YmctYmctc3VidGxlIGJvcmRlciBib3JkZXItYm9yZGVyLXN1YnRsZSB0ZXh0LXRleHQtc2Vjb25kYXJ5IHRleHQtYm9keS1tZWRpdW0gZm9udC1ib2R5IHJvdW5kZWQtY29udHJvbCBjdXJzb3ItcG9pbnRlclwiXG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIENhbmNlbFxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgIHR5cGU9XCJzdWJtaXRcIlxuICAgICAgICAgICAgICBjbGFzcz1cImgtWzM2cHhdIHB4LXMtMTYgYmctYWNjZW50LWJhc2UgaG92ZXI6YmctYWNjZW50LWhvdmVyIGFjdGl2ZTpiZy1hY2NlbnQtYWN0aXZlIHRleHQtdGV4dC1wcmltYXJ5IHRleHQtYm9keS1tZWRpdW0gZm9udC1ib2R5IHJvdW5kZWQtY29udHJvbCBjdXJzb3ItcG9pbnRlclwiXG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIFNhdmVcbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Zvcm0+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgYCxcbn0pXG5leHBvcnQgY2xhc3MgRWRpdFN0ZXBNb2RhbENvbXBvbmVudCB7XG4gIEBJbnB1dCh7IHJlcXVpcmVkOiB0cnVlIH0pIHN0YXRlITogRWRpdFN0ZXBNb2RhbFN0YXRlO1xuXG4gIEBPdXRwdXQoKSByZWFkb25seSBjbG9zZSA9IG5ldyBFdmVudEVtaXR0ZXI8dm9pZD4oKTtcbiAgQE91dHB1dCgpIHJlYWRvbmx5IHN0YXRlQ2hhbmdlID0gbmV3IEV2ZW50RW1pdHRlcjxFZGl0U3RlcE1vZGFsU3RhdGU+KCk7XG4gIEBPdXRwdXQoKSByZWFkb25seSBzdWJtaXR0ZWQgPSBuZXcgRXZlbnRFbWl0dGVyPHZvaWQ+KCk7XG5cbiAgb25EZWZpbml0aW9uSW5wdXQoZXZlbnQ6IEV2ZW50KTogdm9pZCB7XG4gICAgdGhpcy51cGRhdGVTdGVwKHsgZGVmaW5pdGlvbjogKGV2ZW50LnRhcmdldCBhcyBIVE1MVGV4dEFyZWFFbGVtZW50KS52YWx1ZSB9KTtcbiAgfVxuXG4gIG9uVHlwZUNoYW5nZShldmVudDogRXZlbnQpOiB2b2lkIHtcbiAgICB0aGlzLnVwZGF0ZVN0ZXAoeyB0eXBlOiAoZXZlbnQudGFyZ2V0IGFzIEhUTUxTZWxlY3RFbGVtZW50KS52YWx1ZSBhcyBTdGVwVHlwZSB9KTtcbiAgfVxuXG4gIG9uRXN0aW1hdGVJbnB1dChldmVudDogRXZlbnQpOiB2b2lkIHtcbiAgICB0aGlzLnVwZGF0ZVN0ZXAoeyBlc3RpbWF0ZTogKGV2ZW50LnRhcmdldCBhcyBIVE1MSW5wdXRFbGVtZW50KS52YWx1ZSB9KTtcbiAgfVxuXG4gIG9uQmFja2Ryb3BDbGljayhldmVudDogTW91c2VFdmVudCk6IHZvaWQge1xuICAgIGlmIChldmVudC50YXJnZXQgPT09IGV2ZW50LmN1cnJlbnRUYXJnZXQpIHtcbiAgICAgIHRoaXMuY2xvc2UuZW1pdCgpO1xuICAgIH1cbiAgfVxuXG4gIG9uU3VibWl0KGV2ZW50OiBFdmVudCk6IHZvaWQge1xuICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgdGhpcy5zdWJtaXR0ZWQuZW1pdCgpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVTdGVwKHBhdGNoOiBQYXJ0aWFsPFBsYW5TdGVwPik6IHZvaWQge1xuICAgIHRoaXMuc3RhdGVDaGFuZ2UuZW1pdCh7XG4gICAgICAuLi50aGlzLnN0YXRlLFxuICAgICAgc3RlcDoge1xuICAgICAgICAuLi50aGlzLnN0YXRlLnN0ZXAsXG4gICAgICAgIC4uLnBhdGNoLFxuICAgICAgfSxcbiAgICB9KTtcbiAgfVxufVxuIiwiaW1wb3J0IHsgQ29tcG9uZW50LCBFdmVudEVtaXR0ZXIsIElucHV0LCBPdXRwdXQgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcblxuQENvbXBvbmVudCh7XG4gIHNlbGVjdG9yOiAnYXBwLWRlbGV0ZS1jb25maXJtYXRpb24tbW9kYWwnLFxuICBzdGFuZGFsb25lOiB0cnVlLFxuICBzdHlsZXM6IFtcbiAgICBgXG4gICAgICA6aG9zdCB7XG4gICAgICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgICAgfVxuICAgIGAsXG4gIF0sXG4gIHRlbXBsYXRlOiBgXG4gICAgPGRpdlxuICAgICAgY2xhc3M9XCJmaXhlZCBpbnNldC0wIHotNTAgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgcC1zLTE2XCJcbiAgICAgIHN0eWxlPVwiYmFja2dyb3VuZC1jb2xvcjogcmdiYSgyNiwgMjQsIDIwLCAwLjI0KVwiXG4gICAgICAoY2xpY2spPVwib25CYWNrZHJvcENsaWNrKCRldmVudClcIlxuICAgID5cbiAgICAgIDxkaXZcbiAgICAgICAgcm9sZT1cImRpYWxvZ1wiXG4gICAgICAgIFthdHRyLmFyaWEtbGFiZWxdPVwidGl0bGVcIlxuICAgICAgICBjbGFzcz1cInctZnVsbCBtYXgtdy1bNDAwcHhdIGJnLWJnLXN1cmZhY2UgYm9yZGVyIGJvcmRlci1ib3JkZXItc3VidGxlIHJvdW5kZWQtbW9kYWwgc2hhZG93LWFhLW1kIHAtcy0yNCBmbGV4IGZsZXgtY29sIGdhcC1zLTE2XCJcbiAgICAgID5cbiAgICAgICAgPGgyIGNsYXNzPVwiZm9udC10aXRsZSB0ZXh0LW1vZGFsLXRpdGxlIHRleHQtdGV4dC1wcmltYXJ5XCI+e3sgdGl0bGUgfX08L2gyPlxuICAgICAgICA8cCBjbGFzcz1cInRleHQtYm9keSB0ZXh0LXRleHQtc2Vjb25kYXJ5XCI+VGhpcyBjYW4ndCBiZSB1bmRvbmUuPC9wPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1lbmQgZ2FwLXMtOCBwdC1zLTRcIj5cbiAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgIChjbGljayk9XCJjYW5jZWwuZW1pdCgpXCJcbiAgICAgICAgICAgIGNsYXNzPVwiaC1bMzZweF0gcHgtcy0xNiBiZy10cmFuc3BhcmVudCBob3ZlcjpiZy1iZy1zdWJ0bGUgYm9yZGVyIGJvcmRlci1ib3JkZXItc3VidGxlIHRleHQtdGV4dC1zZWNvbmRhcnkgdGV4dC1ib2R5LW1lZGl1bSBmb250LWJvZHkgcm91bmRlZC1jb250cm9sIGN1cnNvci1wb2ludGVyXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICBDYW5jZWxcbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgIChjbGljayk9XCJjb25maXJtLmVtaXQoKVwiXG4gICAgICAgICAgICBjbGFzcz1cImgtWzM2cHhdIHB4LXMtMTYgYmctYmctc3VyZmFjZSBob3ZlcjpiZy1iZy1zdWJ0bGUgYm9yZGVyIGJvcmRlci1kYW5nZXItYm9yZGVyIHRleHQtZGFuZ2VyLXRleHQgdGV4dC1ib2R5LW1lZGl1bSBmb250LWJvZHkgcm91bmRlZC1jb250cm9sIGN1cnNvci1wb2ludGVyXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICBEZWxldGVcbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgYCxcbn0pXG5leHBvcnQgY2xhc3MgRGVsZXRlQ29uZmlybWF0aW9uTW9kYWxDb21wb25lbnQge1xuICBASW5wdXQoeyByZXF1aXJlZDogdHJ1ZSB9KSB0aXRsZSE6IHN0cmluZztcblxuICBAT3V0cHV0KCkgcmVhZG9ubHkgY2FuY2VsID0gbmV3IEV2ZW50RW1pdHRlcjx2b2lkPigpO1xuICBAT3V0cHV0KCkgcmVhZG9ubHkgY29uZmlybSA9IG5ldyBFdmVudEVtaXR0ZXI8dm9pZD4oKTtcblxuICBvbkJhY2tkcm9wQ2xpY2soZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkIHtcbiAgICBpZiAoZXZlbnQudGFyZ2V0ID09PSBldmVudC5jdXJyZW50VGFyZ2V0KSB7XG4gICAgICB0aGlzLmNhbmNlbC5lbWl0KCk7XG4gICAgfVxuICB9XG59XG4iXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLFNBQVMsNEJBQTRCOzs7QUNBckMsU0FFRSxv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QUFBO0FBQUEsTUFBQSxpQ0FBQSxLQUFBLElBQUEsUUFBQSxlQUFBLElBQUE7QUFHQSxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLGlDQUFBLEtBQUEsSUFBQSxRQUFBLFdBQUEsT0FBQSxJQUFBLFFBQUEsWUFBQSxTQUFBO0FBU0EsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxpQ0FBQSxLQUFBLElBQUEsUUFBQSxVQUFBLElBQUE7QUFHQSxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLGlDQUFBLEtBQUEsSUFBQSxRQUFBLFdBQUEsUUFBQSxJQUFBLFFBQUEsWUFBQSxJQUFBO0FBWUUsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxpQ0FBQSxLQUFBLElBQUEsUUFBQSxlQUFBLEdBQUE7QUFHQSxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLGlDQUFBLEtBQUEsSUFBQSxRQUFBLGtCQUFBLElBQUEsU0FBQSxTQUFBLEtBQUE7QUFHQSxNQUFBLHdCQUFBLENBQUE7QUFBQSxNQUFBLGlDQUFBLEtBQUEsSUFBQSxRQUFBLFlBQUEsR0FBQTtBQUdBLE1BQUEsd0JBQUEsQ0FBQTtBQUFBLE1BQUEsaUNBQUEsS0FBQSxJQUFBLFFBQUEsZUFBQSxJQUFBLFNBQUEsU0FBQSxHQUFBO0FBV0EsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxpQ0FBQSxLQUFBLElBQUEsUUFBQSxxQkFBQSxHQUFBO0FBR0EsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxpQ0FBQSxLQUFBLElBQUEsUUFBQSx3QkFBQSxJQUFBLFNBQUEsU0FBQSxLQUFBO0FBR0EsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxpQ0FBQSxLQUFBLElBQUEsUUFBQSxxQkFBQSxHQUFBO0FBR0EsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxpQ0FBQSxLQUFBLElBQUEsUUFBQSx3QkFBQSxJQUFBLFNBQUEsU0FBQSxHQUFBO0FBV0EsTUFBQSx3QkFBQSxDQUFBO0FBQUEsTUFBQSxpQ0FBQSxLQUFBLElBQUEsUUFBQSx3QkFBQSxHQUFBO0FBR0Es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LFVBQUEsUUFBQSxZQUFBLFVBQUEsR0FBQSxDQUFBLEdBQUEsUUFBQSxnQkFBQSxpQkFBQSxHQUFBLENBQUEsR0FBQSxjQUFBLG9CQUFBLG1CQUFBLEdBQUEsQ0FBQSxRQUFBLFVBQUEsY0FBQSxlQUFBLEdBQUEsVUFBQSxVQUFBLGtCQUFBLHNCQUFBLG1CQUFBLFFBQUEsZ0JBQUEsa0JBQUEsdUJBQUEsa0JBQUEsR0FBQSxPQUFBLEdBQUEsQ0FBQSxRQUFBLEtBQUEsR0FBQSxNQUFBLEdBQUEsQ0FBQSxHQUFBLFFBQUEsWUFBQSxZQUFBLEdBQUEsUUFBQSxHQUFBLENBQUEsR0FBQSxRQUFBLFlBQUEsU0FBQSxHQUFBLENBQUEsT0FBQSxpQkFBQSxHQUFBLGNBQUEsY0FBQSxhQUFBLHFCQUFBLEdBQUEsQ0FBQSxNQUFBLGlCQUFBLFFBQUEsS0FBQSxHQUFBLFVBQUEsaUJBQUEsVUFBQSx5QkFBQSxtQkFBQSxVQUFBLGFBQUEscUJBQUEsNkJBQUEsc0JBQUEsZUFBQSxHQUFBLFNBQUEsT0FBQSxHQUFBLENBQUEsR0FBQSxRQUFBLGVBQUEsa0JBQUEsVUFBQSxHQUFBLENBQUEsT0FBQSxrQkFBQSxHQUFBLGNBQUEsY0FBQSxhQUFBLHFCQUFBLEdBQUEsQ0FBQSxHQUFBLFVBQUEsR0FBQSxDQUFBLE1BQUEsa0JBQUEsR0FBQSxhQUFBLFVBQUEsVUFBQSxpQkFBQSxVQUFBLHlCQUFBLG1CQUFBLGFBQUEsV0FBQSxhQUFBLHFCQUFBLDZCQUFBLHNCQUFBLGtCQUFBLEdBQUEsVUFBQSxPQUFBLEdBQUEsQ0FBQSxTQUFBLE1BQUEsR0FBQSxDQUFBLFNBQUEsT0FBQSxHQUFBLENBQUEsU0FBQSxXQUFBLEdBQUEsQ0FBQSxTQUFBLFVBQUEsR0FBQSxDQUFBLEdBQUEsdUJBQUEsWUFBQSxjQUFBLFdBQUEsb0JBQUEscUJBQUEsR0FBQSxDQUFBLFFBQUEsZUFBQSxHQUFBLE1BQUEsR0FBQSxDQUFBLE9BQUEsaUJBQUEsR0FBQSxjQUFBLGNBQUEsYUFBQSxxQkFBQSxHQUFBLENBQUEsTUFBQSxpQkFBQSxRQUFBLFFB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QUEsR0FBQTs7O0FGNU16QixxQkFBcUIsY0FBYyxTQUFTLEVBQUUsTUFBTSxDQUFDLFFBQVEsUUFBUSxNQUFNLEdBQUcsQ0FBQzsiLCJuYW1lcyI6WyJDb21wb25lbnQiLCJDb21wb25lbnQiLCJFdmVudEVtaXR0ZXIiLCJJbnB1dCIsIk91dHB1dCIsIk5nQ2xhc3MiLCJpMCIsIkNvbXBvbmVudCIsImkwIiwiQ29tcG9uZW50IiwiRXZlbnRFbWl0dGVyIiwiSW5wdXQiLCJPdXRwdXQiLCJpMCIsIkNvbXBvbmVudCIsIkV2ZW50RW1pdHRlciIsIklucHV0IiwiT3V0cHV0IiwiTmdDbGFzcyIsIkNvbXBvbmVudCIsIklucHV0IiwiaTAiLCJFdmVudEVtaXR0ZXIiLCJOZ0NsYXNzIiwiQ29tcG9uZW50IiwiSW5wdXQiLCJPdXRwdXQiLCJpMCIsIkNvbXBvbmVudCIsIkV2ZW50RW1pdHRlciIsIklucHV0IiwiT3V0cHV0IiwiQ29tcG9uZW50IiwiRXZlbnRFbWl0dGVyIiwiSW5wdXQiLCJPdXRwdXQiLCJOZ0NsYXNzIiwiRXZlbnRFbWl0dGVyIiwiTmdDbGFzcyIsIkNvbXBvbmVudCIsIklucHV0IiwiT3V0cHV0IiwiaTAiLCJfZm9yVHJhY2swIiwiRXZlbnRFbWl0dGVyIiwiQ29tcG9uZW50IiwiSW5wdXQiLCJPdXRwdXQiLCJpMCIsIkNvbXBvbmVudCIsIkV2ZW50RW1pdHRlciIsIklucHV0IiwiT3V0cHV0IiwiTmdDbGFzcyIsImkwIiwiQ29tcG9uZW50IiwiRXZlbnRFbWl0dGVyIiwiSW5wdXQiLCJPdXRwdXQiLCJOZ0NsYXNzIiwiRXZlbnRFbWl0dGVyIiwiTmdDbGFzcyIsIkNvbXBvbmVudCIsIklucHV0IiwiT3V0cHV0IiwiaTAiLCJDb21wb25lbnQiLCJFdmVudEVtaXR0ZXIiLCJJbnB1dCIsIk91dHB1dCIsIkV2ZW50RW1pdHRlciIsIkNvbXBvbmVudCIsIklucHV0IiwiT3V0cHV0IiwiaTAiLCJDb21wb25lbnQiLCJFdmVudEVtaXR0ZXIiLCJJbnB1dCIsIk91dHB1dCIsIkV2ZW50RW1pdHRlciIsIkNvbXBvbmVudCIsIklucHV0IiwiT3V0cHV0IiwiaTAiLCJDb21wb25lbnQiLCJFdmVudEVtaXR0ZXIiLCJJbnB1dCIsIk91dHB1dCIsImkwIiwicmVwbHkiLCJoaXN0b3J5IiwiQ29tcG9uZW50IiwiaTAiXX0=
