import { WorkflowGraphViewer } from '@/components/graph/WorkflowGraphViewer';
import { NodeDetailPanel } from '@/components/graph/NodeDetailPanel';
import { WorkflowGraphSchema, NodeDetailSchema } from '@/types/graph';

// Tambo component registration
// Note: The actual TamboComponent type may vary by version
// We export the config for manual registration in App.tsx
export const tamboComponentsConfig = [
    {
        name: 'WorkflowGraph',
        description: `Renders an interactive node-based workflow graph for visualizing processes, systems, or concepts. 
Use when the user asks to explain how something works, flows, or connects.
Examples: "How does img2img work?", "Show me the Transformer architecture", "Explain Kubernetes pod scheduling".
The graph should have 6-12 nodes representing key steps, with edges showing data/control flow.
Each node must have a category (input/process/output/model/data/control) for proper coloring.`,
        component: WorkflowGraphViewer,
        propsSchema: WorkflowGraphSchema,
    },
    {
        name: 'NodeDetail',
        description: `Shows detailed information about a specific node in a workflow.
Use when explaining a specific component, step, or concept in depth.
Include code snippets when relevant.`,
        component: NodeDetailPanel,
        propsSchema: NodeDetailSchema,
    },
];

// Export components for direct use
export { WorkflowGraphViewer, NodeDetailPanel };
