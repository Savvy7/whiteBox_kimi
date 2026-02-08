import { ReactFlowProvider } from '@xyflow/react';
import { Header } from './Header';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { WorkflowGraphViewer } from '@/components/graph/WorkflowGraphViewer';
import { ChatInterface } from '@/components/chat/ChatInterface';
import { useGraphStore } from '@/stores/graphStore';
import type { GraphNode, WorkflowGraph, NodeCategory } from '@/types/graph';

export function MainLayout() {
    const { pushGraph } = useGraphStore();

    // Handle node click for selection
    const handleNodeClick = (node: GraphNode) => {
        console.log('Node clicked:', node.data.label);
        // Selection is handled in the store automatically
    };

    // Handle node double-click for drill-down
    const handleNodeDoubleClick = (node: GraphNode) => {
        if (node.data.hasChildren) {
            // Generate a child graph (in real app, this would call Tambo)
            // Generate a simulated child graph (in a real app, this would trigger an AI generation)
            // For the demo, we create a dynamic layout based on the parent node
            const childGraph: WorkflowGraph = {
                id: `child-${node.id}-${Date.now()}`,
                title: `${node.data.label} Internals`,
                description: `Detailed breakdown of how ${node.data.label} functions internally`,
                query: `Explain the internals of ${node.data.label}`,
                parentNodeId: node.id,
                depth: 1,
                nodes: [
                    {
                        id: 'internal-input',
                        type: 'default',
                        position: { x: 100, y: 50 },
                        data: {
                            label: `${node.data.label} Input`,
                            description: 'Data ingestion and validation',
                            category: 'input' as NodeCategory,
                            hasChildren: false,
                        },
                    },
                    {
                        id: 'internal-process',
                        type: 'default',
                        position: { x: 300, y: 50 },
                        data: {
                            label: 'Core Logic',
                            description: `Main processing unit for ${node.data.label}`,
                            category: 'process' as NodeCategory,
                            hasChildren: false,
                        },
                    },
                    {
                        id: 'internal-output',
                        type: 'default',
                        position: { x: 500, y: 50 },
                        data: {
                            label: 'Result',
                            description: 'Formatted output generation',
                            category: 'output' as NodeCategory,
                            hasChildren: false,
                        },
                    },
                ],
                edges: [
                    {
                        id: 'e-internal-1',
                        source: 'internal-input',
                        target: 'internal-process',
                        type: 'smoothstep',
                        animated: true,
                    },
                    {
                        id: 'e-internal-2',
                        source: 'internal-process',
                        target: 'internal-output',
                        type: 'smoothstep',
                        animated: true,
                    },
                ],
            };
            pushGraph(childGraph);
        }
    };

    return (
        <div className="flex flex-col h-screen bg-bg-primary">
            <Header />
            <Breadcrumbs />

            <div className="flex flex-1 overflow-hidden">
                {/* Graph Canvas - 70% */}
                <main className="flex-[7] border-r border-border-default">
                    <ReactFlowProvider>
                        <WorkflowGraphViewer
                            onNodeClick={handleNodeClick}
                            onNodeDoubleClick={handleNodeDoubleClick}
                        />
                    </ReactFlowProvider>
                </main>

                {/* Chat Sidebar - 30% */}
                <aside className="flex-[3] min-w-[320px] max-w-[400px]">
                    <ChatInterface />
                </aside>
            </div>
        </div>
    );
}
