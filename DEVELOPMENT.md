# 🌑 UniPulse: Institutional Manifestation Guide

Welcome, Investigator. You have been selected to maintain the **UniPulse** engagement infrastructure. This platform is engineered for high-intensity campus coordination and visual resonance.

## 📡 Core Architecture

UniPulse leverages a **Client-Side Manifestation** (LocalStorage Persistence) model, ensuring that every institutional commitment is archived locally without the overhead of heavy relational databases.

### 🩸 The Dynamic Module System
Engagement portals are built using a pluggable architecture.
- **Location:** `src/components/event-modules/`
- **Ritual:** To manifest a new module (e.g., Live Voting, Leaderboards), create a React component and register it in the `EventModule` type in `src/lib/data.ts`.
- **Injection:** Modules are dynamically injected into the `EventDetailPage` based on the configuration defined by the institutional head in the **Operations Hub**.

### 🎨 The Resonance Engine (Theme-Agnostic)
The portal aesthetic is not hardcoded. It is a manifestation of **Resonance Tokens**.
- **Source of Truth:** `localStorage (unipulse_theme)`
- **Dynamic Variable Injection:** The `ThemeProvider` (`src/context/theme-context.tsx`) synchronizes these tokens with real-time CSS variables:
  - `--primary-resonance`: Controls the vibrant glow.
  - `--bg-void`: Manipulates the obsidian depth.
- **Modification:** Institutional moderators can harmonize the whole portal via the **Resonance Tuner** in `/organizer`.

## 🛠 Manifestation Workflow

### 1. Defining New Intelligence
Update the `Event` interface in `src/lib/data.ts` to include new categorical attributes.
```ts
export type EventModule = "Registration" | "Schedule" | "QR_CheckIn" | "Leaderboard" | "Voting" | "New_Module_Here";
```

### 2. Crafting Interactive Portals
Create your module in `src/components/event-modules/`. Use the `glass-panel` and `btn-primary-glow` utilities to maintain visual resonance.

### 3. Archive Integration
Ensure new commitments are recorded via the `EventsContext`. This archives student identities locally and provides the metrics for the **Engagement Archive**.

## ⚠ Institutional Protocols
- **Consistency:** Always use the `stranger-text` utility for high-level manifestations.
- **Stability:** Before testing new manifestations, ensure your browser's `localStorage` is valid or cleared to reset to defaults.
- **Security:** Portal entry requires **Identity Verification**. Only organizers can access the **Operations Hub**.

**Keep the link strong. Manifest the future.** 🚀🌑🩸
