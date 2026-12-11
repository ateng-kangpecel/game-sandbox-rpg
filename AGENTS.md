# AGENTS.md

## Project purpose

This repository contains a browser-based, single-player fantasy sandbox RPG: **Grand Sandbox Text RPG**. The product vision, mechanics, and requirements are defined in `README.md`, `PRD.md`, and `GDD.md`.

The core philosophy is:

> The World Does Not Revolve Around The Player.

Build coherent, testable, bug-free systems incrementally. Do not attempt to implement every expanded feature in a single giant pass.

## First steps

Before changing files:

1. Read `README.md`, `PRD.md`, and `GDD.md` completely.
2. Inspect the existing repository and identify its current state (especially `src/data/*`, `src/logic/*`, `src/ui/*`, `src/storage/saveSystem.js`, and `tests/*.test.js`).
3. Summarize the proposed implementation plan.
4. Identify ambiguities that block the next concrete task.
5. If a decision does not block progress, choose a conservative default aligned with `GDD.md`, document it, and keep it easy to change.

Do not replace or restructure existing work without understanding it.

## Project scope

The game is:

- Single-player.
- Browser-based (responsive across desktop and mobile viewports).
- HTML, CSS, and Vanilla JavaScript (ES Modules).
- Vite development server & Vitest automated test runner.
- Local browser persistence using `LocalStorage` (plus JSON export/import backup).
- Designed to run locally and be exportable as a standalone HTML5 browser build.

Do **not** add these unless explicitly requested by the owner:

- Python or FastAPI backend.
- PostgreSQL or Supabase.
- Authentication or user accounts.
- Cloud saves or cross-device sync.
- Payment processing or real-money top-ups.
- Live multiplayer networking (keep combat unit arrays and turn order clean/deterministic, but do not build network sockets).
- Uncached runtime generative AI calls inside core gameplay loops.

The owner may introduce external services in a later phase. Do not pre-emptively build them.

## Engineering principles

1. **Keep it understandable.** Prefer straightforward, readable code over clever abstractions.
2. **Separate concerns.** Keep game rules and state (`src/logic/*`, `src/data/*`) strictly separate from UI rendering (`src/ui/*`) and persistence (`src/storage/*`). Never reference `document`, `window`, `localStorage`, or `AudioContext` inside `src/logic/` or `src/data/`.
3. **Use data-driven content.** Store definitions for races, backgrounds, traits, life skills, items, mounts, mercenaries, enemies, quests/contracts, locations, recipes, and Step Mode events in organized `src/data/` modules as plain serializable objects.
4. **Centralize formulas.** Damage, mitigation, 3-tier attribute derivations, `Lv 1–500` steep exponential EXP curves, skill progression, `1:6` realtime conversions, Step Mode travel/stamina rates, prices, enhancement probabilities, and defeat/trauma penalties MUST live exclusively in `src/logic/formulas.js`—never duplicated across UI handlers.
5. **Keep dependencies lean.** Add a dependency only when it solves a real project need.
6. **Avoid premature architecture.** Do not build plugin systems, microservices, or over-engineered frameworks without a demonstrated need. Keep `src/main.js` focused on initialization, clock ticking, and coordination.
7. **Make changes incrementally.** Implement one coherent feature or bug fix at a time.
8. **Preserve existing behavior.** Avoid unrelated refactors during feature work.
9. **Handle invalid state & prevent silly bugs.**
   - **Canonical Field Names Only:** Enforce exact keys everywhere—5 Primary Attributes (`STR`, `DEF`, `AGI`, `INT`, `VIT`), Secondary Attributes (`secondaryStats`), Tertiary Attributes (`tertiaryStats`), Vitals (`hp`, `maxHp`, `mp`, `maxMp`, `stamina`, `maxStamina`, `hunger`, `fatigue`), Currency (`gold`), and Pure Life Skills (`mining`, `herbalism`, `logging`, `hunting`, `smithing`, `alchemy`, `cooking`, `tailoring`, `trading`, `survival`, `appraisal`—zero weapon skills).
   - **Zero-NaN & Clamping Guard:** Never divide by zero (use asymptotic curves like `DEF / (DEF + 40)`), default optional numeric modifiers with `?? 0`, and clamp *Death Trauma* secondary stats at `>= 0` so no stat ever becomes negative.
   - **Single Authoritative Realtime Clock:** Use one timestamp-based clock (`1` real hour = `6` in-game hours) rather than uncoordinated `setInterval` timers across views.
   - **DOM Listener Hygiene:** Never stack duplicate `addEventListener` bindings when re-rendering UI containers.
   - **Structured Validation:** Validate player actions (`gold`, `stamina`, `mp`, carry capacity, requirements, time period) and save data; return `{ ok: false, reason, message }` and show clear user feedback rather than silently failing.
10. **No secrets in frontend.** Never place API keys, service-role keys, payment secrets, or credentials in browser code.

## Gameplay requirements

Follow `PRD.md` and `GDD.md` for gameplay scope. Important constraints:

- **No Mandatory Main Story:** Players are ordinary individuals in an indifferent world; keep world rules consistent without granting protagonist plot armor or special exceptions.
- **Character Creation & Random Traits:**
  - Race and mechanical background shape starting attributes, gear, capital, and standing without permanently locking future playstyle.
  - Traits are rolled randomly with probability weights scaled by **Difficulty** (higher difficulty = higher chance of harsh flaws), affecting all 3 attribute tiers and gameplay, with **at most 1 reroll** allowed during creation.
- **3-Tier Attributes & Extreme Progression (`Lv 1–500`):**
  - 5 Primary Attributes (`STR`, `DEF`, `AGI`, `INT`, `VIT`) with **100% free player point allocation** on level-up.
  - Secondary Attributes (direct combat & survival stats) and Tertiary Attributes (world, crafting, gathering, economy & travel stats).
  - Level cap up to **Level 500** with a steep exponential EXP curve.
- **Pure Life Skills Only:**
  - Exclude combat/weapon skills (`swordsmanship`, `archery`, etc.). All skills are pure life skills (`mining`, `herbalism`, `logging`, `hunting`, `smithing`, `alchemy`, `cooking`, `tailoring`, `trading`, `survival`, `appraisal`).
  - Life skills level up strictly through performing their related activities (never from general exploration).
  - Crafting life skills unlock new recipes; non-crafting life skills increase relevant Secondary and Tertiary attributes only (never Primary attributes).
- **Always-Realtime World Clock (`1 Real Hour = 6 In-Game Hours`):**
  - World time runs continuously in realtime (including during combat) at a `1:6` ratio (`1` day = `4` periods: `morning`, `afternoon`, `evening`, `night`).
  - Town merchants close at `night`. Outside towns/dungeons, players may rest **only during `night`** (with RNG ambush risk).
- **Step Mode & Survival Logistics:**
  - Traveling inside or outside towns enters **Step Mode**, modifiable by stats (small multiplier), mounts (significant multiplier), and a `Run` option (faster travel speed at the cost of faster `stamina` drain).
  - Outside towns/safe points, Step Mode triggers depth- and time-period-gated encounters (ambushes, merchants attacked by bandits, rival adventurers/mercenaries, loot) alongside *SimpleMMO*-style atmospheric ambient texts/sayings when no mob is triggered.
  - Step Mode exposes `Hunt`, `Gather`, and `Rest` actions; `Rest` initiates a `15`-minute in-game countdown (`2.5` real minutes) allowing potion brewing, cooking, or sleeping before resuming travel.
  - Hunger, fatigue, and travel rations apply consistently.
- **Universal Stamina & Squad Turn-Based Combat (`5v5` / `3v10`):**
  - Every physical action—including combat attacks and physical skills—consumes `stamina`.
  - Support multi-unit squad combat (`5v5`, `3v10`) with turn order determined by `AGI + dice roll` modified by stances and skills.
  - Players select 1 of 3 **Combat Stances** *before* battle begins (affecting direct combat stats only), then execute classic turn actions (`Attack`, `Skill`, `Defend`, `Item`, `Flee`) alongside status effects.
  - **Mage Intent Detection Passive:** Enemy intent badges activate at battle start **only if** an alive party Mage has the dedicated passive skill and sufficient `MP`, draining `MP` per second while active and deactivating immediately when `MP` reaches `0` or the Mage dies (reactivating if `MP` is restored).
- **Defeat Recovery & Death Trauma:**
  - Defeat evacuates the player to a safe location, deducts `25%` of carried Gold, advances time, preserves all equipment and inventory, and applies the passive debuff **Death Trauma**—cutting all Secondary Attributes by `50%` (clamped `>= 0`, never negative) for **2 real hours** (`12` in-game hours).
- **Crafting, Enhancement (`+1` to `+10`), Economy & Safehouses:**
  - Crafting starts at low grade (scaling with life skill level), with recipes purchased from town merchants.
  - Blacksmith equipment enhancement spans `+1` to `+10` with real failure risks: burned materials, level downgrade, or item breakage (immediately clearing broken equipped slots and recalculating stats).
  - Owning a personal house (*Safehouse*) provides storage stash, safe rest, and slots for upgradeable **Crafting Tables** and **Alchemy Pots** that raise success rates, reduce enhancement failure risks, and multiply life-skill EXP gain.
  - Regional supply/demand pricing, faction reputation, dynamic timed contracts, and hireable mercenaries operate under consistent world rules.

Where `PRD.md` or `GDD.md` details are undecided, use small, clearly documented defaults and keep balancing values easy to adjust in `src/config.js` or `src/data/*`.

## Imaginative yet grounded content standards

- Write vivid, atmospheric, and world-consistent text for Step Mode ambient events, rumors, NPC dialogues, and encounters rooted in scarcity, regional depth (`edge`, `mid`, `deep`), weather, and time of day.
- Never write generic placeholder text, fourth-wall jokes, or "chosen one" flattery.

## UI and accessibility

- Build a readable, responsive **Tactical Dark Fantasy Command HUD** for desktop (3-zone layout) and mobile browsers (sticky vital header + bottom navigation).
- Use dark slate panels, crisp `1px` structural borders, antique brass active highlights, high-contrast parchment text, and tabular monospace numbers (`font-variant-numeric: tabular-nums`) for all stats, timers, and currency.
- Replace emojis with monochrome SVG RPG icons (Game-icons.net style) and 2D portraits/banners.
- Prioritize clear information hierarchy and usable controls: show upfront `[Period]`, `[Stamina/MP]`, and `[Gold]` costs on action buttons, and display `+` / `-` stat-diff comparisons when inspecting equipment.
- Provide clear feedback for actions, errors, combat results, status debuffs (*Death Trauma* timer, Mage intent drain), and save status.
- Avoid relying on color alone to communicate important states.
- Ensure buttons and interactive controls are usable with keyboard (`1–9`, `I`, `C`, `J`, `Esc`) and touch where practical.
- Keep player-facing text separate from core game logic to support future localization.

## Save data

- Local save only (`LocalStorage` / IndexedDB) with Autosave, manual slots, optional Ironman mode, and JSON export/import backup.
- Include a save `schemaVersion` field matching `SAVE_VERSION` in `src/config.js` so future schema changes migrate safely.
- Validate loaded data and handle missing, malformed, or older saves gracefully (including reconciling elapsed `1:6` realtime timers on reload).
- Do not silently overwrite a valid save when starting a new game.
- Provide a deliberate new-game/reset flow with confirmation.
- Do not claim cloud backup or cross-device synchronization.

## Testing and quality

For each meaningful change:

1. Run the relevant tests (`npm test`), if present.
2. Run the production build (`npm run build`) or equivalent validation.
3. Fix errors introduced by the change.
4. Report exactly what was tested and what was not tested.

Add tests for core game rules where practical, especially:

- 3-tier attribute derivations, free stat allocation, and zero-NaN / non-negative clamping.
- EXP and level progression up to Level 500.
- Difficulty-weighted random trait rolls and 1x reroll enforcement.
- Pure life skill progression (activity-only leveling, recipe unlocks, secondary/tertiary stat boosts).
- `1:6` realtime clock advancement, night restrictions, and timed contract expiration.
- Step Mode travel multipliers (stats, mounts, `Run` stamina drain), depth-gated events, and `15`-minute in-game `Rest` countdowns.
- Squad combat turn order (`AGI + dice + stance`), universal stamina consumption, Mage passive intent detection MP drain, and `25%` Gold + *Death Trauma* defeat recovery.
- Inventory operations, item use, equipment changes, and `+1` to `+10` enhancement success/burn/downgrade/breakage.
- Quest/contract state transitions and regional economy pricing.
- Save/load validation and schema migration.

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