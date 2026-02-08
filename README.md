# DeepDive 🌊
> **Turn Blackboxes into Whiteboxes.**  
> An interactive learning platform that transforms complex technical concepts into explorable, node-based visual workflows.

![DeepDive Concept](https://placehold.co/800x400?text=DeepDive+Interactive+Platform)

## 📖 Overview

Modern technical tools—from Deep Learning models to Kubernetes clusters—often operate as "black boxes." Users provide input and get output, but the internal mechanics remain hidden or buried in dense documentation.

**DeepDive** solves this by providing a "Whitebox" interface:
1.  **Ask**: Query any concept (e.g., "How does Stable Diffusion work?").
2.  **Visualize**: See an AI-generated, interactive workflow graph.
3.  **Explore**: Click any node to drill down into its internal logic, recursively.
4.  **Understand**: Chat with specific nodes to get contextual explanations.

## ✨ Key Features

- **🧠 Generative Workflows**: Converts natural language queries into structured, interactive graphs.
- **🔍 Progressive Disclosure**: Click any node to "zoom in" and reveal its sub-components (recursive drill-down).
- **💬 Contextual Chat**: Ask questions about specific parts of the system while maintaining visual context.
- **🎨 Rich Visualizations**: Color-coded categories (Input, Process, Model, Output) with intuitive data flow.
- **📓 Personal Knowledge Mapping**: (Coming Soon) Add notes, bookmarks, and save your custom exploration paths.

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Graph Engine**: [React Flow (@xyflow/react)](https://reactflow.dev/)
- **Generative UI**: [@tambo-ai/react](https://tambo.ai)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

### Backend (Architecture)
- **Runtime**: Node.js
- **AI Service**: LLM Integration (OpenAI/Claude)
- **Database**: 
  - **Graph**: Neo4j (Planned)
  - **Vector**: Pinecone (Planned)
  - **Relational**: PostgreSQL (Planned)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or pnpm

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/deepdive.git
    cd deepdive
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📂 Project Structure

```bash
src/
├── components/
│   ├── chat/           # Chat interface & Message bubbles
│   ├── graph/          # Graph viewer, nodes, & detail panels
│   ├── layout/         # App shell, headers, navigation
│   └── navigation/     # Breadcrumbs & sidebars
├── lib/
│   ├── tambo/          # AI component registration
│   └── utils/          # Helper functions
├── stores/             # Zustand state management (GraphStore)
├── types/              # TypeScript definitions (Zod schemas)
└── styles/             # Global CSS & Tailwind config
```

## 🗺️ Roadmap

- [x] **MVP**: Natural Language Query, Interactive Graph, Node Exploration
- [ ] **v1.1**: Note-taking, Graph Customization, User Accounts
- [ ] **v1.2**: Sharing & Collections
- [ ] **v2.0**: Collaborative Editing & Real-time Multiplayer

## 📄 License

MIT License © 2026 DeepDive Team
