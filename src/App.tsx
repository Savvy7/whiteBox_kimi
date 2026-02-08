'use client';

import { TamboProvider, TamboComponent } from '@tambo-ai/react';
import { MainLayout } from '@/components/layout/MainLayout';
import { WorkflowGraphViewer } from '@/components/graph/WorkflowGraphViewer';
import { NodeDetailPanel } from '@/components/graph/NodeDetailPanel';
import { WorkflowGraphSchema, NodeDetailSchema } from '@/types/graph';

// Define components inline to ensure type compatibility with v0.75.0
const tamboComponents: TamboComponent[] = [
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

function App() {
    const apiKey = import.meta.env.VITE_TAMBO_API_KEY;

    if (!apiKey) {
        return (
            <div className="h-screen flex items-center justify-center bg-bg-primary">
                <div className="text-center">
                    <h1 className="text-xl font-semibold text-red-400 mb-2">
                        Missing API Key
                    </h1>
                    <p className="text-text-secondary">
                        Please set VITE_TAMBO_API_KEY in your .env.local file
                    </p>
                </div>
            </div>
        );
    }

    return (
        <TamboProvider
            apiKey={apiKey}
            components={tamboComponents}
        >
            <MainLayout />
        </TamboProvider>
    );
}

export default App;
