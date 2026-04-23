# HR Workflow Designer

A visual workflow builder for HR admins to design, test, and simulate workflows like **onboarding**, **leave approval**, and **document verification**.

![React](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Vite](https://img.shields.io/badge/Vite-6-purple) ![React Flow](https://img.shields.io/badge/ReactFlow-12-green)

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🏗 Architecture Overview

```
src/
├── api/           # Mock API layer (automations list, simulation endpoint)
├── components/
│   ├── nodes/     # Custom React Flow node component (WorkflowNode)
│   ├── forms/     # Per-node-type configuration forms + NodeConfigPanel
│   ├── sidebar/   # Draggable node palette + navigation sidebar
│   └── sandbox/   # Workflow test/simulate modal panel
├── hooks/         # Custom hooks (useWorkflow, useNodeForm, useSimulate)
├── store/         # Zustand state management (single store)
├── types/         # TypeScript interfaces & constants
├── utils/         # Graph validation, cycle detection, node factory
└── App.tsx        # Main layout orchestrator
```

### Data Flow

1. **Zustand Store** — Single source of truth for nodes, edges, selection, and UI state
2. **React Flow** — Renders the canvas, handles drag-and-drop positioning, connection events
3. **Custom Nodes** — Each node uses a unified `WorkflowNode` component with type-specific styling
4. **Config Panel** — Right panel renders the correct form based on selected node type
5. **Mock API** — Async functions simulating REST endpoints for automations and workflow simulation

---

## 🎨 Design Decisions

| Decision | Rationale |
|---|---|
| **Single custom node type** | All 5 node types share one React Flow component, differentiated by color/icon via data props. Keeps code DRY and consistent. |
| **Zustand over Redux** | Minimal boilerplate, built-in TypeScript support, no providers needed. Ideal for medium-complexity state. |
| **Inline mock API** | Simple async functions (no MSW) keep the project zero-config while still simulating realistic async behavior. |
| **CSS variables for theming** | Enables global dark-theme with easy customization; React Flow styles are overridden via CSS. |
| **Undo/Redo via history stack** | Simple snapshot-based approach stored in Zustand. Max 50 entries to prevent memory issues. |
| **Graph validation on simulate** | Validates structure (start node, end node, connectivity, cycles) before running simulation. |

---

## ✅ What's Implemented

- [x] Full drag-and-drop workflow canvas (React Flow)
- [x] Left sidebar with draggable node palette (Start, Task, Approval, Auto Step, End)
- [x] 5 distinct custom node components with icons, colors, and delete button
- [x] Right-side node configuration panel with type-specific forms
- [x] Dynamic key-value pair fields (metadata, custom fields)
- [x] API-driven action dropdown for Automated Step nodes
- [x] Dynamic action parameter inputs based on selected action
- [x] Workflow test/sandbox modal with validation and simulation
- [x] Graph validation (start/end nodes, connectivity, cycle detection)
- [x] Step-by-step execution timeline display
- [x] Export workflow as JSON file
- [x] Import workflow from JSON file
- [x] Undo/Redo support
- [x] Mini-map
- [x] Dark theme with premium UI
- [x] Keyboard delete (Delete/Backspace)

---

## 🔮 What Would Be Added With More Time

- [ ] Dagre auto-layout button for automatic node arrangement
- [ ] Validation error badges directly on invalid nodes (red borders + tooltips)
- [ ] Conditional branching (if/else nodes)
- [ ] Real MSW integration for network-level mocking
- [ ] Drag-to-select multiple nodes
- [ ] Copy/paste nodes
- [ ] Collaborative editing with WebSockets
- [ ] Workflow templates (pre-built onboarding, leave approval flows)
- [ ] Persistent storage (localStorage or backend)
- [ ] Animated edge flow direction indicators

---

## 🛠 Tech Stack

- **React 18** + **TypeScript 5** — UI framework with type safety
- **Vite 6** — Lightning-fast dev server and bundler
- **@xyflow/react** — Workflow canvas with drag-and-drop, minimap, controls
- **Zustand** — Lightweight state management
- **Tailwind CSS** — Utility-first CSS framework
- **@dagrejs/dagre** — Graph layout algorithm (available for auto-layout)
