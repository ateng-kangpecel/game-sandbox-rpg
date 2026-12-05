# Grand Sandbox Text RPG
## Product Requirements Document (PRD)

**Version:** 0.2  
**Status:** Draft for playable prototype  
**Genre:** Sandbox RPG / Text-Based RPG  
**Initial platform:** Desktop and mobile browsers  
**Initial distribution target:** itch.io (HTML5)  
**Initial release model:** Single-player, local saves

---

## 1. Product Overview

### 1.1 Vision

Grand Sandbox Text RPG is a fantasy sandbox RPG in which players decide how to live and progress within a world that exists independently of them.

The player is not a chosen one, world-saving hero, or the center of every event. They are an ordinary individual in a world with its own geography, history, people, economy, and rules.

**Core philosophy: The World Does Not Revolve Around The Player.**

The game provides structured freedom: players can choose their activities and goals, but actions are constrained by consistent world rules and have meaningful consequences.

### 1.2 Design pillars

1. **Player Freedom:** Players choose their own activities and long-term goals.
2. **Living World:** The world changes through simple, understandable systems.
3. **Character Development:** Characters grow through general progression and repeated activities.
4. **Meaningful Consequences:** Choices and actions have consequences.
5. **World Consistency:** Systems follow predictable rules rather than bending around the player.

### 1.3 Player experience

Players may choose to become an adventurer, trader, gatherer, hunter, crafter, explorer, or combine several pursuits. There is no mandatory main story.

The intended long-term experience is hundreds of hours, but this is a vision for the expanded game, not a promise for the first prototype.

---

## 2. Product Strategy and Scope

Development follows a **prototype-first** approach.

Do not attempt to build the entire long-term vision before validating the core gameplay loop.

### 2.1 Phase 1: Playable prototype

The first prototype should prove that the basic loop is understandable and enjoyable:

1. Create a character and select a background.
2. Enter a small starting settlement.
3. Inspect character status and inventory.
4. Travel to a nearby wilderness area.
5. Explore, gather, or encounter an enemy.
6. Resolve a turn-based combat encounter.
7. Receive rewards and improve the character.
8. Complete a simple quest or return to town.
9. Save and reload progress locally.

Prototype content target (guideline, not a rigid requirement):

- 1 town or city.
- 1 wilderness area.
- 1 small dungeon or encounter area, if practical.
- 1 character creation flow.
- 3 enemy types.
- Approximately 10 items.
- 2 simple quests.
- 3-4 functional NPCs.
- A small set of gathering and crafting actions.

The prototype may reduce this scope if doing so produces a playable, testable result sooner.

### 2.2 Phase 2: Expanded single-player MVP

After prototype playtesting, expand content and systems toward these targets:

| Content | Target |
|---|---:|
| Capital city | 1 |
| Villages | 4 |
| Wilderness areas | 4 |
| Dungeons | 3 |
| Monster types | 20 |
| Item types | 50 |
| Quests | 25 |
| Functional NPCs | 15 |
| Crafting recipes | 20 |

These are targets for the complete MVP, not prototype acceptance requirements.

### 2.3 Phase 3: Optional online services

Only after the single-player experience is stable should the project consider:

- Python/FastAPI backend.
- Supabase PostgreSQL.
- Account registration and authentication.
- Cloud saves and device synchronization.
- Payment processing and premium cosmetic ownership.

Multiplayer is not part of the initial prototype or initial single-player release.

---

## 3. Target Audience and Platform

### 3.1 Audience

The target audience is RPG players generally, especially players interested in:

- Character progression.
- Exploration.
- Sandbox activities.
- Crafting and trading.
- Resource management.
- Fantasy world-building.
- Long-term play.

### 3.2 Platform

The game should run in modern desktop and mobile browsers and be distributable as an HTML5 project on itch.io.

### 3.3 Initial technical approach

For the prototype, prefer a browser-native frontend:

- HTML for document structure.
- CSS for presentation and responsive layout.
- JavaScript for game logic and interaction.
- Vite for local development and build tooling.
- LocalStorage or IndexedDB for local saves. Choose the simplest option that safely supports the prototype's save data.

Do not add a Python backend, database, authentication, cloud save, payment system, or multiplayer to the prototype unless the owner explicitly requests a change in scope.

Python/FastAPI remains a possible later backend technology. Do not force Python into the browser prototype merely to use Python.

---

## 4. Character System

### 4.1 Character creation

The player creates a character and chooses a **Custom Background**.

Example backgrounds:

- Merchant Family.
- Former Soldier.
- Fallen Noble.
- Craftsman.
- Commoner.
- Hunter.

For the initial design, backgrounds are **mechanical backgrounds**. They may affect starting attributes, skills, starting capital, equipment, or knowledge.

Backgrounds must not permanently lock the player into a profession, class, or activity path.

Do not implement family trees, relationship histories, background-specific story branches, or social simulation in the prototype.

### 4.2 Attributes and resources

A provisional basic attribute set is:

- Strength.
- Defense.
- Agility.
- Intelligence.

Character resources and progression may include:

- HP.
- MP.
- Character Level.
- EXP.

Treat the exact attribute list and formulas as design decisions to validate during prototyping. Avoid hard-coding assumptions across unrelated systems; keep formulas centralized and easy to adjust.

### 4.3 Progression

Use **Hybrid Progression**:

- Character Level provides general character progression.
- Individual skills improve through related activities.

The prototype should demonstrate the concept with a small number of skills. A talent tree and specialization tree are out of scope.

---

## 5. Core Gameplay and Activities

### 5.1 Open activity structure

The player chooses available activities without being forced into a main story.

Potential activities:

- Exploration.
- Combat.
- Gathering.
- Hunting.
- Trading.
- Crafting.
- Jobs.
- Quests.

### 5.2 Activity-based time

World time advances based on actions rather than real-time simulation.

Examples:

- Travel consumes time.
- Hunting consumes time.
- Crafting consumes time.
- Rest consumes time and restores character resources.

The prototype may use a simple time counter or day/period representation. A full calendar, seasons, and complex schedules are not required.

### 5.3 Exploration

Use hybrid exploration:

1. Select a location or area through a simple map/menu.
2. Select an exploration action.
3. Resolve an authored event or a result selected from a small fixed event table.

Possible results:

- Enemy encounter.
- Resource discovery.
- NPC encounter.
- Hidden location.
- Environmental event.
- Special encounter.

For the prototype, use transparent, testable rules and a small number of authored outcomes. Do not build a complex procedural world generator.

---

## 6. Combat

### 6.1 Combat model

Use traditional turn-based combat.

Basic player actions:

- Attack.
- Use Skill.
- Use Item.
- Defend.
- Flee.

### 6.2 Enemies

Use simple enemy archetypes, such as:

- Aggressive.
- Defensive.
- Caster.
- Support.
- Debuffer.
- Boss.

An enemy may define:

- HP.
- Damage.
- Defense.
- Level.
- Skills.
- Loot table.
- Simple behavior rules.

The prototype needs only a few enemy types. Do not implement adaptive AI.

### 6.3 Combat requirements

Combat must clearly communicate:

- Whose turn it is.
- Available actions.
- Damage and healing.
- Status changes, if any.
- Victory or defeat.
- Rewards and consequences.

Keep combat calculations in a dedicated game-logic module, separate from UI rendering.

---

## 7. Inventory, Items, and Equipment

### 7.1 Inventory

The basic inventory supports:

- Viewing owned items.
- Using consumables.
- Buying and selling items, when a merchant is available.
- Equipping and unequipping equipment.

### 7.2 Equipment

Basic equipment slots:

- Weapon.
- Armor.
- Accessory.

Use fixed equipment statistics and fixed tiers. Do not implement random equipment statistics, durability, weight limits, or enhancement in the prototype.

### 7.3 Loot

Use a hybrid loot approach:

- Defined monster loot tables.
- Probability-based drops.
- Special dungeon or encounter rewards.
- Exploration resources.

Randomness may determine whether a defined item drops; it must not randomize the item's base statistics.

---

## 8. NPCs, Dialogue, and Quests

### 8.1 NPCs

NPCs are functional service providers, for example:

- Merchant.
- Blacksmith.
- Quest giver.
- Healer.
- Other basic service providers.

Do not implement complex NPC schedules, relationships, autonomous routines, or social simulation.

### 8.2 Dialogue

Use manually authored branching dialogue.

Dialogue choices may:

- Open a quest.
- Start a transaction.
- Provide information.
- Change a simple reputation or quest state.
- Lead to another dialogue branch.

Do not use AI-generated dialogue in the prototype.

### 8.3 Quests

Use manually authored quests with:

- Quest giver.
- Objective.
- Reward.
- Progress.
- Status.
- Optional time limit.

The prototype should include a small number of straightforward quests. Procedural quest generation and a mandatory main story are out of scope.

---

## 9. World and Economy

### 9.1 World structure

The long-term vision is world-scale, but development begins at kingdom scale.

Use a hybrid world:

- Static foundations: geography, history, lore, civilizations, and location identity.
- Dynamic activity: merchant stock, prices, events, quest availability, and selected location conditions.

### 9.2 Economy

The expanded game may use a basic dynamic economy:

- Defined base prices.
- Merchant stock and capacity.
- Simple stock/demand price adjustments.
- Restocking over time.
- Player transactions affecting stock.

The prototype can begin with fixed prices and a small merchant inventory. Add price fluctuations only if they improve the playable loop.

Do not simulate global trade, macroeconomic inflation, population production, or inter-kingdom markets in the prototype.

### 9.3 Reputation

The expanded game may use a basic global reputation value affecting NPC responses, prices, and access to selected quests.

For the prototype, reputation is optional and should be implemented only if it supports a concrete test scenario.

### 9.4 Guilds

A Guild System is explicitly out of scope for the MVP unless separately approved.

---

## 10. Defeat and Recovery

The intended recovery model:

- On defeat, the character returns to a safe location.
- The character loses some Gold.
- World time advances.
- Items and equipment are not lost.

The exact Gold penalty and time cost are open balancing decisions. Use conservative prototype defaults and make them easy to change.

---

## 11. Save System

### 11.1 Prototype

- Single-player.
- Local browser save.
- Save and load must work across page reloads in the same browser profile.
- Handle invalid or outdated save data gracefully.
- Provide a clear way to start a new game without accidentally destroying an existing save.

### 11.2 Later options

After the single-player game is validated, consider:

- Guest mode.
- Registered accounts.
- Cloud saves.
- Multiple devices.
- Secure guest-to-account migration.

No account or cloud-save implementation is required for the prototype.

---

## 12. Monetization: Future Consideration

The owner is interested in in-game top-ups for coins and cosmetics, but the exact currency model is not finalized.

A proposed model is:

- Gold: earned through gameplay and used for gameplay economy.
- Premium Coins: purchased through top-up and used only for cosmetics.
- Premium Coins cannot be exchanged for Gold.
- Cosmetics provide no gameplay/statistical advantage.
- Purchased cosmetics are permanently owned by the purchasing account.

**Open decision:** Confirm whether top-up currency is a separate cosmetic-only premium currency or whether purchased coins are intended to buy gameplay goods. Do not implement payments or currency purchases in the prototype.

Any future payment system must validate transactions on a trusted backend. Never expose secret payment credentials or database service-role keys in browser code.

---

## 13. Visual, Audio, and Interface

### 13.1 Visual direction

The expanded MVP visual target includes:

- Location illustrations.
- Portraits for important NPCs.
- Icons for items.
- Illustrations for monsters.
- Consistent UI.

The prototype may use placeholders or a limited visual set. Do not block playable functionality on final art production.

### 13.2 Audio

The expanded game may include basic background music and sound effects. Audio is not a blocker for the first playable prototype.

### 13.3 Interface

Use a hybrid interface combining:

- Main narrative/gameplay view.
- Character panel.
- World navigation.
- Inventory.
- Quest journal.
- Dialogue interface.
- Combat interface.
- Activity interface.

The interface should be responsive and usable on desktop and mobile browser sizes.

---

## 14. Language and Difficulty

- MVP language: English.
- Keep player-facing text/content separate from core game logic to support future localization.
- Use one fixed, balanced difficulty for the MVP.
- No selectable or adaptive difficulty in the initial scope.

---

## 15. Quality Requirements

The prototype must:

- Start locally using documented commands.
- Run in a modern browser.
- Have no blocking errors in its core gameplay loop.
- Allow the player to create a character and complete the prototype loop.
- Preserve progress through local save/load.
- Provide clear feedback for player actions.
- Be usable at desktop and mobile viewport sizes.
- Keep game rules separate from UI rendering.
- Keep content data organized so items, enemies, quests, and locations can be added without rewriting unrelated systems.

Do not over-engineer. Prefer a small, understandable implementation over speculative abstractions.

---

## 16. Prototype Acceptance Criteria

The prototype is considered playable when:

1. A new player can start a new game.
2. The player can create a character and choose a background.
3. The player can inspect character attributes and inventory.
4. The player can travel from a starting settlement to at least one other area.
5. The player can perform at least one non-combat activity.
6. The player can enter and finish a turn-based combat encounter.
7. Victory grants an appropriate reward.
8. Defeat resolves using the recovery rule.
9. The player can interact with at least one functional NPC.
10. The player can complete at least one quest.
11. The player can save, reload, and continue progress.
12. The game can be run locally using a documented development command.

The prototype does not need to meet the full content targets in Section 2.2.

---

## 17. Suggested Prototype Milestones

1. **Project Foundation:** Vite project, responsive shell, basic navigation.
2. **Character:** Creation, background, attributes, level, EXP, skills.
3. **World:** Starting town, wilderness, travel, activity-based time.
4. **Combat:** Turn-based encounter, enemy behavior, rewards, defeat.
5. **Items:** Inventory, consumables, equipment, loot.
6. **NPC and Quest:** Dialogue, merchant/service interaction, simple quest.
7. **Persistence:** Local save/load and new-game handling.
8. **Playtest Polish:** Feedback, bug fixes, balancing, responsive checks.

Codex may adjust milestone order when dependencies justify it, but should explain significant changes.

---

## 18. Out of Scope for Prototype

- Python/FastAPI backend.
- PostgreSQL or Supabase integration.
- Account registration and authentication.
- Cloud save.
- Payment processing and top-ups.
- Multiplayer.
- Guild system.
- Mandatory main story.
- Procedural quest generation.
- AI-generated dialogue.
- Advanced NPC social simulation.
- Complex global economy simulation.
- Talent trees.
- Equipment enhancement.
- Random equipment statistics.
- Advanced world simulation.

---

## 19. Open Decisions

These decisions can be resolved when the relevant feature is being implemented:

1. Final attribute list and formulas.
2. EXP curve and level cap.
3. Exact skill list and skill advancement rates.
4. Combat damage, defense, and turn-order formulas.
5. Gold penalty and time cost on defeat.
6. Exact world calendar and time units.
7. Merchant price and stock adjustment formulas.
8. Final premium currency model.
9. Final save-data versioning and migration approach.
10. Art direction and final asset pipeline.

Do not block the prototype on decisions that can safely use temporary, documented defaults.

---

## 20. Development Principle

Build a small playable game first.

Prefer this loop:

**Implement → Run → Play → Evaluate → Improve.**

Use the PRD as the product direction, not as a reason to build every planned feature at once. The first goal is a coherent and enjoyable playable prototype. Expand only after testing demonstrates that the core experience works.
