# Workflow Builder UI

A visual, interactive workflow builder built with React. This application allows users to create, edit, and manage a workflow tree consisting of Start, Action, Branch, and End nodes. It features a custom recursive rendering engine and a normalized state management system without relying on any external diagramming libraries.

## 🚀 Features

- **Visual Workflow Tree**: Nodes are rendered hierarchically with automatic connector lines using pure CSS.
- **Node Types**:
  - **Start**: The entry point of the workflow (cannot be deleted).
  - **Action**: Represents a task or step.
  - **Branch**: A decision point splitting into "True" and "False" paths.
  - **End**: Terminates a workflow path.
- **Interactive Editing**:
  - **Add Nodes**: Insert nodes at any point or add branches.
  - **Delete Nodes**: Smart deletion that maintains workflow continuity by reconnecting parents to children.
  - **Inline Editing**: Click any node label to rename it.
- **Undo/Redo**: Full history support for all structural changes.
  - Shortcuts: `Ctrl+Z` (Undo), `Ctrl+Y` or `Ctrl+Shift+Z` (Redo).
- **Save Workflow**: Logs the current JSON state to the browser console.
- **Responsive Design**: Dark-themed UI that adapts to the tree size.

## 🛠️ Tech Stack

- **Framework**: React 18 (Functional Components + Hooks)
- **Build Tool**: Vite
- **Language**: JavaScript (ES6+)
- **Styling**: Plain CSS (Variables, Flexbox, Pseudo-elements)
- **State Management**: Custom React Hooks (`useUndoRedo`) with normalized data structure.

## 📦 Installation & Running

1. **Prerequisites**: Ensure you have Node.js installed.
2. **Clone/Navigate**: Open the project folder in your terminal.
3. **Install Dependencies**:
   ```bash
   npm install
   ```
4. **Start Development Server**:
   ```bash
   npm run dev
   ```
5. **Open App**: Visit the URL shown in the terminal (typically `http://localhost:5173`).

## 📂 Project Structure

```
src/
 ├── components/
 │   ├── WorkflowCanvas.jsx  # Main container for the tree
 │   ├── Node.jsx            # Recursive component for rendering nodes
 │   ├── AddNodeMenu.jsx     # Context menu for adding new nodes
 ├── hooks/
 │   ├── useUndoRedo.js      # Custom hook for state history management
 ├── utils/
 │   ├── workflowHelpers.js  # Pure functions for graph manipulation (add/delete)
 ├── App.jsx                 # Root component & global state holder
 ├── main.jsx                # Entry point
 ├── index.css               # Global styles & tree connector logic
```

## 💡 Usage Guide

### Adding Nodes
- Click the **+** button below any node.
- Select **Action**, **Branch**, or **End**.
- **Action/Start** nodes allow adding a single child.
- **Branch** nodes allow adding children to "True" and "False" legs independently.

### Deleting Nodes
- Click the **Trash Icon** on a node.
- **Note**: The Start node cannot be deleted.
- When a node is deleted, its children are automatically adopted by its parent to prevent broken flows.

### Undo/Redo
- Use the buttons in the top toolbar.
- Or use keyboard shortcuts: `Ctrl+Z` to Undo, `Ctrl+Y` to Redo.

## 🧠 Data Model

The workflow state is normalized to ensure efficient updates and rendering:

```javascript
{
  nodes: {
    "start-1": {
      id: "start-1",
      type: "start",
      label: "Start",
      children: ["node-id-1"]
    },
    "node-id-1": {
      id: "node-id-1",
      type: "action",
      label: "Action",
      children: []
    }
  },
  rootId: "start-1"
}
```

## 🎨 Styling Implementation

The tree visualization relies on CSS pseudo-elements (`::before`, `::after`) to draw connector lines.
- **Vertical Lines**: Drawn from the bottom of a parent to the top of its children container.
- **Branch Connectors**: Horizontal lines span across the "True" and "False" branches to create the fork visual.
