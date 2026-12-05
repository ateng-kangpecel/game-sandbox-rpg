# AGENTS.md

## Project purpose

This repository contains a browser-based, single-player prototype of **Grand Sandbox Text RPG**. The product vision and requirements are defined in `PRD.md`.

The core philosophy is:

> The World Does Not Revolve Around The Player.

Build a small, coherent, playable prototype first. Do not attempt to implement the entire long-term game vision in one pass.

## First steps

Before changing files:

1. Read `PRD.md` completely.
2. Inspect the existing repository and identify its current state.
3. Summarize the proposed implementation plan.
4. Identify ambiguities that block the next concrete task.
5. If a decision does not block progress, choose a conservative default, document it, and keep it easy to change.

Do not replace or restructure existing work without understanding it.

## Prototype scope

The initial prototype is:

- Single-player.
- Browser-based.
- HTML, CSS, and JavaScript.
- Vite development server.
- Local browser persistence using LocalStorage or IndexedDB.
- Designed to run locally and later be exportable as an HTML5 browser build for itch.io.

Do **not** add these unless explicitly requested:

- Python or FastAPI backend.
- PostgreSQL or Supabase.
- Authentication or accounts.
- Cloud saves.
- Payment processing or top-ups.
- Multiplayer.
- Guild system.

The owner may introduce these technologies in a later phase. Do not pre-emptively build them.

## Engineering principles

1. **Keep it understandable.** Prefer straightforward code over clever abstractions.
2. **Separate concerns.** Keep game rules/state separate from UI rendering and persistence.
3. **Use data-driven content.** Store definitions for items, enemies, quests, locations, backgrounds, and recipes in organized data modules/files where practical.
4. **Centralize formulas.** Damage, EXP, prices, time costs, and other rules should not be duplicated across UI handlers.
5. **Keep dependencies lean.** Add a dependency only when it solves a real project need.
6. **Avoid premature architecture.** Do not build plugin systems, microservices, event buses, or generic frameworks without a demonstrated need.
7. **Make changes incrementally.** Implement one coherent feature at a time.
8. **Preserve existing behavior.** Avoid unrelated refactors during feature work.
9. **Handle invalid state.** Validate player actions and save data; show useful feedback rather than silently failing.
10. **No secrets in frontend.** Never place API keys, service-role keys, payment secrets, or credentials in browser code.

## Gameplay requirements

Follow `PRD.md` for gameplay scope. Important constraints:

- No mandatory main story.
- Character background gives starting mechanical differences but does not lock future playstyle.
- Progression is hybrid: character level plus activity-based skill progression.
- Combat is turn-based.
- World time advances through activities.
- Exploration uses authored rules/tables for the prototype, not a complex procedural simulation.
- NPC dialogue is manually authored; do not call generative AI at runtime.
- Equipment uses fixed stats; do not generate random equipment attributes.
- Defeat returns the player to a safe location, applies a configurable Gold/time penalty, and does not destroy equipment or inventory.
- Keep the world rules consistent. Do not grant rewards or exceptions merely because the player is the protagonist.

Where PRD details are undecided, use small, clearly documented prototype defaults. Make balancing values easy to adjust.

## UI and accessibility

- Build a readable, responsive interface for desktop and mobile browsers.
- Prioritize clear information hierarchy and usable controls.
- Provide feedback for actions, errors, combat results, and save status.
- Avoid relying on color alone to communicate important states.
- Ensure buttons and interactive controls are usable with keyboard and touch where practical.
- Keep player-facing text separate from core game logic to support future localization.

## Save data

- Local save only for the prototype.
- Include a save schema/version field so future changes can be handled safely.
- Validate loaded data and handle missing, malformed, or older saves gracefully.
- Do not silently overwrite a valid save when starting a new game.
- Provide a deliberate new-game/reset flow with confirmation.
- Do not claim cloud backup or cross-device synchronization.

## Testing and quality

For each meaningful change:

1. Run the relevant tests, if present.
2. Run the production build or equivalent validation.
3. Fix errors introduced by the change.
4. Report exactly what was tested and what was not tested.

Add tests for core game rules where practical, especially:

- Damage and combat resolution.
- EXP and level progression.
- Inventory operations.
- Item use and equipment changes.
- Quest state transitions.
- Activity time costs.
- Save/load validation.

Do not claim a feature works unless it has been exercised or tested.

## Development server

Use Vite unless the repository already has a suitable working setup.

Document the exact commands to install dependencies and run the local server. Prefer the standard Vite development port `5173`; if that port is occupied, explain how to use another port.

The expected local URL is:

`http://localhost:5173`

The development server must remain running in the terminal while the user plays in the browser.

## Git and changes

- Do not delete user work.
- Do not rewrite Git history.
- Do not commit or push unless explicitly asked.
- Keep changes focused and explain important file additions or modifications.
- Do not put generated build output, local secrets, or dependency folders into source control unless the project setup explicitly requires it.

## Working with the owner

The owner is learning programming and wants to understand the project, not merely receive a large code dump.

When reporting work:

- Explain what was implemented in plain language.
- Summarize the files changed.
- Give exact commands to run and test the game.
- Mention known limitations and temporary assumptions.
- Explain important technical decisions briefly.
- Avoid overwhelming the owner with unnecessary implementation detail.
- Ask only one essential clarification at a time when a decision genuinely blocks progress.

## Definition of done for a task

A task is done only when:

- The requested behavior is implemented.
- The relevant checks have been run.
- The application still starts/builds.
- Any changed behavior is explained.
- Remaining limitations are disclosed.
