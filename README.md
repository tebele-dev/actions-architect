#ACTIONS ARCHITECT

This portfolio project tackles the challenge of creating a website that is both built with AI and uses AI.


PROMPT (UI)

This is an AI-Assisted prompt, drafted with Deepseek targeting Google Stitch


ACTIONS ARCHITECT — FRONTEND SPECIFICATION (LOCKED)

Build the frontend for Actions Architect, a single-page web app for documenting action plans with the help of an AI assistant called Architect. This prompt is a complete, locked specification. Do not invent design elements, components, or behaviors that are not specified here. Where a value is given (color, size, spacing), use exactly that value. Where a behavior is given, implement exactly that behavior. If something is ambiguous, always choose the simpler, more minimal interpretation.

Frontend only. No backend. Do not create API calls, database connections, authentication logic, or server code. All data (user, plans, steps, conversations, analytics) is hardcoded in the app. Architect's messages are scripted, hardcoded responses — not real AI calls. Persistence is simulated in React state only.


ABSOLUTE PROHIBITIONS — DO NOT VIOLATE

No gradients of any kind. linear-gradient, radial-gradient, conic-gradient, mesh gradients, gradient text — all forbidden. Every surface is a flat, solid color.

No color transitions or color animation across any element. Background, border, and text color changes on hover/active are allowed but must switch instantly. Only opacity and transform may be animated.

No glassmorphism. No backdrop-blur, no translucent surfaces, no frosted panels.

No colored shadows, glows, or neon outlines. Shadows are neutral dark, very small, very low opacity.

No pill shapes. border-radius: 999px and equivalents are forbidden. Maximum radius anywhere is 8px.

No emoji anywhere — not in labels, buttons, copy, or Architect's messages.

No illustrations, decorative SVGs, abstract blobs, mesh shapes, placeholder artwork, or image assets. The UI is typography, 1px borders, and flat surfaces only.

No "AI magic" iconography — no sparkles, stars, wands, glow orbs.

No marketing copy, hero sections, feature grids, or "Get started" CTAs.

No animations on page load. No fade-in, slide-in, scale-in, or staggered reveals.

No scroll-triggered animations, parallax, or reveal-on-scroll.

No hover scale, lift, or rotate transforms on any element.

No skeleton shimmer animations. If loading, use a static gray block.

No toast notifications popping from corners. All feedback is inline.

No dark mode toggle.

No avatars, profile images, or icon circles in chat messages.

No left sidebar. The only panel is the Architect drawer on the right.

No icons beyond this exact set (lucide-react): Plus, X, Check, Pencil, Trash2, Send, ChevronDown. Do not import any other icon.

No font other than the three specified below. Do not use Inter.

No React Router, no routing. Single screen with React conditional rendering (isAuthenticated defaults to true, activeView defaults to "plans").


DESIGN SYSTEM

TYPOGRAPHY

Load from Google Fonts:

Instrument Serif (400) — wordmark and display headings only
IBM Plex Sans (400, 500, 600) — all body, labels, UI text
IBM Plex Mono (600) — numeric stats only

Type scale (font / size / line-height):

Wordmark: Instrument Serif 18px / 1.2
Display (modal titles, auth wordmark, settings title): Instrument Serif 24px / 1.2
Drawer title: Instrument Serif 20px / 1.2
Plan title: IBM Plex Sans 500, 20px / 1.3
Modal title: IBM Plex Sans 500, 16px / 1.4
Section header: IBM Plex Sans 500, 15px / 1.4
Body: IBM Plex Sans 400, 14px / 1.55 (medium buttons: 500 / 1.4)
Body small: IBM Plex Sans 400, 13px / 1.5 (medium buttons: 500 / 1.4)
Label (uppercase): IBM Plex Sans 500, 11px / 1.4 (or 12px floor if clamped), letter-spacing 0.06em, uppercase
Label XS (uppercase tags/author): IBM Plex Sans 500, 10px / 1.4 (or 12px floor if clamped), letter-spacing 0.06em, uppercase
Caption: IBM Plex Sans 400, 12px / 1.4
Big numeric stat: IBM Plex Mono 600, 32px / 1.1
Medium numeric stat: IBM Plex Mono 600, 20px / 1.2
Small numeric stat: IBM Plex Mono 600, 13px / 1.4


COLOR PALETTE (USE ONLY THESE EXACT HEX VALUES)

NEUTRALS

bg-canvas: #F7F6F3
bg-surface: #FFFFFF
bg-subtle: #F2F0EC
bg-muted: #EAE7E2
border-subtle: #E5E2DC
border-default: #D4D0C8
text-primary: #1A1814
text-secondary: #5C5851
text-tertiary: #8C877E
text-disabled: #B8B3A9

ACCENT (LIGHT BROWN)

accent-base: #B8956A
accent-hover: #A6825A
accent-active: #8F6D48
accent-subtle: #F3EBDD

SEMANTIC

danger-text: #8A3A2E
danger-border: #C7A69E

COLOR RULES

Action buttons use accent-base background with text-primary (#1A1814) text — never white text on accent.
Accent is never used as a text color.
Accent is never used as a large background surface — only buttons, focus rings, checkboxes, badges.


SPACING SCALE

Use only: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64.


BORDER RADIUS

Buttons, inputs, badges: 2px
Cards, chat messages, checkbox: 4px
Modals: 6px
Drawer: 0
Maximum anywhere: 8px. No 999px.


BORDERS AND SHADOWS

1px solid throughout.
shadow-sm: 0 1px 2px rgba(26, 24, 20, 0.06)
shadow-md: 0 2px 8px rgba(26, 24, 20, 0.08)
Only inset shadow permitted: inset 2px 0 0 #B8956A on the focused plan row.


MOTION AND FOCUS

Only two animations allowed: opacity 120ms ease-out (drawer backdrop) and transform 200ms ease-out (drawer slide).
Interactive focus: outline: 1px solid #1A1814; outline-offset: 2px on :focus-visible.


VIEW 1 — AUTH (rendered when isAuthenticated === false)

Full viewport (min-h-screen) on bg-canvas. No header, no footer.

Above card: wordmark "Actions Architect" in Instrument Serif 24px, text-primary, centered, 24px margin bottom.

Centered card: bg-surface, 1px border-subtle, 4px radius, 32px padding, max-width: 380px, centered both axes.

Tabs at top of card: "Sign in" | "Sign up". 14px IBM Plex Sans 500. Active tab: text-primary with 1px text-primary bottom border spanning the tab width. Inactive: text-tertiary. 1px border-subtle rule below tabs.

Form fields:

Email input (prefilled sam@actionsarchitect.app)
Password input (prefilled ••••••••••••)
Confirm password input (rendered only on the "Sign up" tab, prefilled ••••••••••••)
Labels above inputs in Label style, text-secondary. Inputs: 40px height, bg-surface, 1px border-default, 2px radius, 14px horizontal padding, 14px text. Focus: border text-primary.

Inline validation on Sign up: if password !== confirmPassword on submit, display "Passwords do not match." in 13px danger-text above the submit button and do not sign in. Switching tabs or editing password fields clears the error.

Submit button: full-width, 40px height, accent-base bg, text-primary text, 14px IBM Plex Sans 500, 2px radius. Label is "Sign in" or "Sign up" matching the active tab. Hover: accent-hover. Active: accent-active.

Below submit: nothing.


VIEW 2 — MAIN APP (rendered when isAuthenticated === true, default on load)

Vertical stack: Header -> Main content (activeView === "plans" or activeView === "settings") -> Footer. Max content width 1200px, centered, horizontal padding 32px (16px in header below 640px).

HEADER (64px height)

bg-surface, 1px border-subtle bottom. Sticky to top (z-20). No shadow.

Left: clickable "Actions Architect" wordmark button in Instrument Serif 18px, text-primary, whitespace-nowrap. Clicking switches activeView to "plans".

Right: three buttons, 8px gap (12px horizontal padding below 640px, 16px on sm: and up, whitespace-nowrap):

"Architect" — 36px height, accent-base bg, text-primary, 14px IBM Plex Sans 500, 2px radius. Hover: accent-hover.
"Settings" — 36px height, 1px border-subtle, 2px radius, 14px. Active (activeView === "settings"): bg-subtle text-primary. Inactive: transparent bg, text-secondary, hover bg-subtle. Toggles activeView between "settings" and "plans".
"Sign out" — 36px height, transparent bg, 1px border-subtle, text-secondary, 14px, 2px radius. Hover: bg-subtle. Sets isAuthenticated to false.


SUB-VIEW 2A — PLANS AND ANALYTICS (activeView === "plans", default)

ANALYTICS SECTION

Container: 32px vertical padding, 1px border-subtle bottom, clickable (cursor-pointer). Clicking anywhere in this section deselects the focused plan and resets Analytics drawer messages.

Row 1 — 2-column grid (grid-cols-1 sm:grid-cols-2), 16px gap. Card base: bg-surface, 1px border-subtle, 4px radius, 20px padding.

Completion card: Label "COMPLETION", big stat 76% (IBM Plex Mono 600, 32px, tabular-nums), sub-line 13 / 17 steps (13px text-secondary).
Hours card: Label "HOURS", big stat 25%, sub-line 19h / 76h.

Row 2 — 3-column grid (grid-cols-1 sm:grid-cols-3), 16px gap, 16px margin top.

Cards: ALL (3 plans / 76 hours), COMPLETED (1 plan / 9 hours), NOT COMPLETED (2 plans / 67 hours). Numbers in IBM Plex Mono 600 20px text-primary, units in IBM Plex Sans 400 13px text-secondary.

Analytics stay dynamically consistent when plans/steps are toggled, edited, or deleted.

PLAN MASTER–DETAIL

Container: 32px vertical padding. Grid: 320px 1fr, 24px gap (single column below 960px).

MASTER COLUMN (320px)

Header row: "PLANS" (Label style, text-tertiary) left; + New Plan button right (32px height, accent-base, text-primary, 13px 500, 2px radius, 12px horizontal padding, Plus icon 14px with 6px gap).

Plan list (12px top margin): 48px rows, 1px border-subtle bottom (except last), 12px horizontal padding, description truncated left, step count right (6 steps). Hover: bg-subtle. Focused (plan-1 by default): bg-muted + inset 2px 0 0 #B8956A. Draft plans show a DRAFT badge (2px 6px padding, 1px border-subtle, 2px radius).

Empty state: "No plans yet. Start one with New Plan." in 1px dashed border-subtle box, 16px padding, 4px radius.

DETAIL COLUMN

Empty state (no focused plan): "Select a plan to see its steps, or start a new one." centered in min-height: 400px bg-surface card.

Focused plan:

Plan header: Description (20px 500 text-primary, inline-editable via Pencil button), meta row (6 steps · 3 done · Active), right-aligned 32x32 Pencil and Trash2 icon buttons (1px border-subtle, 2px radius).
Steps list: 1px border-subtle dividers, 16px vertical padding.
Desktop (sm:): 6-column grid 20px auto 1fr auto auto auto (custom 16x16 checkbox with Check 12px / step number in Mono 13px / definition / step type tag / time estimate / hover Pencil + Trash2 24x24 buttons).
Mobile (< 640px): grid-cols-[20px_auto_1fr] with tag, estimate, and action buttons wrapped cleanly in a row below the definition (col-start-3).
Step tags: task (border-default text-secondary), delay (border-default dashed text-secondary), milestone (border-accent-base text-primary), decision (border-text-primary text-primary).
Done steps: line-through text-tertiary.
Clicking definition opens inline textarea (save on blur or Enter, Escape cancels). Clicking Pencil opens Edit Step modal.


SUB-VIEW 2B — USER PROFILE SETTINGS (activeView === "settings")

Container: 32px vertical padding, max-width: 680px, vertical stack with 24px gap. No time zone field and no Architect preferences section.

HEADER BLOCK

"Back to plans" text button (13px text-secondary, hover text-primary) switching activeView back to "plans".
Title: "User profile settings" in Instrument Serif 24px, text-primary.
Subtitle: "Manage your account details and password." in 13px text-secondary.

ACCOUNT CARD (bg-surface, 1px border-subtle, 4px radius, 24px padding)

Label: ACCOUNT (text-tertiary).
2-column grid (grid-cols-1 sm:grid-cols-2, 16px gap): FULL NAME (Sam Rivera) and EMAIL ADDRESS (sam@actionsarchitect.app), 40px inputs.
Footer: inline status "Profile changes saved." (13px text-secondary) on left + "Save changes" (36px height, accent-base, text-primary) on right.

PASSWORD CARD (bg-surface, 1px border-subtle, 4px radius, 24px padding)

Label: PASSWORD (text-tertiary).
CURRENT PASSWORD (full width), then 2-column NEW PASSWORD and CONFIRM NEW PASSWORD.
Footer: inline feedback ("All password fields are required." or "New passwords do not match." in danger-text, or "Password updated." in text-secondary) + "Update password" (accent-base, text-primary) button.

DELETE ACCOUNT CARD (bg-surface, 1px border-subtle, 4px radius, 24px padding)

Label: DELETE ACCOUNT (text-tertiary).
Row: "Permanently remove your account and all action plans. This can't be undone." (or "Account deletion confirmed (simulated in frontend state)." after confirmation) + "Delete account" button (bg-surface, 1px danger-border, danger-text, 36px height) opening the Delete confirmation modal ("Delete account?").


FOOTER (64px height)

1px border-subtle top, bg-surface, 32px horizontal padding.
Centered: © 2026 Actions Architect. All rights reserved. in 12px text-tertiary.


ARCHITECT DRAWER AND MODALS

ARCHITECT DRAWER (420px desktop, full-width < 640px, 0px radius, shadow-md, transform 200ms ease-out, backdrop rgba(26, 24, 20, 0.12) with opacity 120ms ease-out)

Header (56px): "Architect" (Instrument Serif 20px) + mode subtitle (Analytics | Refining your plan | focused plan description) + X close button.
Messages (ARCHITECT on bg-surface, YOU on bg-subtle, 1px border-subtle, 4px radius, white-space: pre-wrap).
Bottom input: borderless auto-growing textarea (max-height: 120px, placeholder Ask Architect…) in a 1px border-default bottom-bordered row (border-text-primary on focus-within) + 32x32 Send button.
Modes: Analytics (ephemeral, resets on close), Refinement (3 user replies convert DRAFT plan to Active with 5 generated steps and switch to Discussion), Discussion (per-plan history).

MODALS (bg-surface, 1px border-subtle, 6px radius, shadow-md, backdrop rgba(26, 24, 20, 0.24))

New Plan (560px): "What are you planning?", 6-row textarea, Cancel + "Start with Architect".
Edit Step (480px): "Edit step", 3-row Definition textarea, native <select> Step type (task, delay, milestone, decision) with ChevronDown, Time estimate input, Cancel + "Save".
Delete Confirmation (400px): "Delete plan?" / "Delete step?" / "Delete account?", "This can't be undone.", Cancel + "Delete" (danger-border, danger-text).

Escape key: closes any open modal first; if none open, closes the drawer.


HARDCODED DATA

User: Sam Rivera · sam@actionsarchitect.app

Plans:

Launch a personal portfolio site (Active): 6 steps (3 done: Decide on portfolio's core purpose (job search or client work) decision 1h, Sketch the site's sitemap on paper task 2h, Choose a stack (plain HTML or a framework) decision 1h; 3 not done: Write first draft of the About page task 3h, Wait 48h, then revise copy with fresh eyes delay 48h, Ship v1 and share with 3 people milestone 4h).

Learn conversational Spanish (Active): 6 steps (3 done: Pick a daily 15-minute slot for practice decision 1h, Choose one main learning resource decision 1h, Complete first 5 lessons task 5h; 3 not done: Book a trial lesson with a tutor task 1h, Have first 30-minute conversation milestone 1h, Review progress and adjust plan decision 1h).

Plan the Q3 team offsite (Completed): 5 steps (all 5 done: Collect date preferences from the team task 1h, Set budget with finance task 2h, Shortlist 3 venues task 3h, Pick the venue and book milestone 1h, Share final agenda task 1h).

Scripted Architect messages: exact opening and follow-up copy for Analytics mode, Plans 1–3, and the 3-turn Refinement sequence.