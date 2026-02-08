import { create } from 'zustand';
import type { WorkflowGraph, GraphNode } from '@/types/graph';

interface GraphState {
    // Current graph being displayed
    currentGraph: WorkflowGraph | null;

    // Stack of graphs for breadcrumb navigation
    graphStack: WorkflowGraph[];

    // Currently selected node ID
    selectedNodeId: string | null;

    // Selected node data (for chat context)
    selectedNode: GraphNode | null;

    // Loading state
    isLoading: boolean;

    // Actions
    setGraph: (graph: WorkflowGraph) => void;
    pushGraph: (graph: WorkflowGraph) => void;
    popGraph: () => void;
    selectNode: (id: string | null) => void;
    setSelectedNode: (node: GraphNode | null) => void;
    setLoading: (loading: boolean) => void;
    reset: () => void;
}

export const useGraphStore = create<GraphState>((set, get) => ({
    currentGraph: null,
    graphStack: [],
    selectedNodeId: null,
    selectedNode: null,
    isLoading: false,

    setGraph: (graph) => set({
        currentGraph: graph,
        graphStack: [graph],
        selectedNodeId: null,
        selectedNode: null,
    }),

    pushGraph: (graph) => set((state) => ({
        currentGraph: graph,
        graphStack: [...state.graphStack, graph],
        selectedNodeId: null,
        selectedNode: null,
    })),

    popGraph: () => {
        const { graphStack } = get();
        if (graphStack.length <= 1) return;

        const newStack = graphStack.slice(0, -1);
        set({
            currentGraph: newStack[newStack.length - 1],
            graphStack: newStack,
            selectedNodeId: null,
            selectedNode: null,
        });
    },

    selectNode: (id) => {
        const { currentGraph } = get();
        const node = id ? currentGraph?.nodes.find(n => n.id === id) ?? null : null;
        set({
            selectedNodeId: id,
            selectedNode: node,
        });
    },

    setSelectedNode: (node) => set({
        selectedNode: node,
        selectedNodeId: node?.id ?? null,
    }),

    setLoading: (loading) => set({ isLoading: loading }),

    reset: () => set({
        currentGraph: null,
        graphStack: [],
        selectedNodeId: null,
        selectedNode: null,
        isLoading: false,
    }),
}));
