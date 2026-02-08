import { useCallback, useMemo, useEffect, useRef } from 'react';
import {
    ReactFlow,
    Background,
    Controls,
    MiniMap,
    useNodesState,
    useEdgesState,
    BackgroundVariant,
    MarkerType,
} from '@xyflow/react';
import type { Node, Edge, NodeMouseHandler } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { nodeTypes } from './nodes';
import { useGraphStore } from '@/stores/graphStore';
import type { WorkflowGraph, GraphNode, GraphEdge } from '@/types/graph';
import { categoryColors } from '@/types/graph';

// Props match the WorkflowGraphSchema - Tambo passes these directly
interface WorkflowGraphViewerProps extends Partial<WorkflowGraph> {
    // Can also receive a wrapped graph object for non-Tambo usage
    graph?: WorkflowGraph;
    // When used inline in chat, don't show "No Graph Loaded" placeholder
    isInline?: boolean;
    onNodeClick?: (node: GraphNode) => void;
    onNodeDoubleClick?: (node: GraphNode) => void;
}

// Convert our graph format to React Flow format
function toReactFlowNodes(graphNodes: GraphNode[]): Node[] {
    return graphNodes.map((node) => ({
        id: node.id,
        type: 'default',
        position: node.position,
        data: {
            label: node.data.label,
            description: node.data.description,
            category: node.data.category,
            hasChildren: node.data.hasChildren,
        },
    }));
}

function toReactFlowEdges(graphEdges: GraphEdge[]): Edge[] {
    return graphEdges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        label: edge.label,
        type: edge.type ?? 'smoothstep',
        animated: edge.animated ?? true,
        markerEnd: {
            type: MarkerType.ArrowClosed,
            color: '#6366f1', // accent-primary
            width: 20,
            height: 20,
        },
        style: {
            stroke: 'var(--accent-primary)',
            strokeWidth: 2,
        },
        labelStyle: {
            fill: 'var(--text-secondary)',
            fontSize: 11,
        },
        labelBgStyle: {
            fill: 'var(--bg-tertiary)',
        },
    }));
}

export function WorkflowGraphViewer({
    // Props from schema (Tambo passes these directly)
    id,
    title,
    description,
    query,
    nodes: propNodes,
    edges: propEdges,
    parentNodeId,
    depth,
    // Wrapper prop for non-Tambo usage
    graph,
    // Inline mode control
    isInline,
    onNodeClick,
    onNodeDoubleClick,
}: WorkflowGraphViewerProps) {
    const { currentGraph, selectNode, setGraph } = useGraphStore();

    // Debug logging to see what props Tambo is passing
    console.log('[WorkflowGraphViewer] Props:', {
        id,
        title,
        description,
        query,
        propNodes: propNodes?.length ?? 'undefined',
        propEdges: propEdges?.length ?? 'undefined',
        graph: graph ? 'provided' : 'undefined',
    });

    // Build activeGraph from either:
    // 1. Direct props from Tambo (nodes, edges, etc.)
    // 2. Wrapped graph prop
    // 3. Store's currentGraph (fallback)
    const activeGraph = useMemo(() => {
        // If Tambo provided nodes/edges directly, construct a graph object
        if (propNodes && propEdges) {
            const constructedGraph: WorkflowGraph = {
                id: id ?? `graph-${Date.now()}`,
                title: title ?? 'Workflow Graph',
                description: description ?? '',
                query: query ?? '',
                nodes: propNodes,
                edges: propEdges,
                parentNodeId,
                depth: depth ?? 0,
            };
            return constructedGraph;
        }
        // Otherwise use the wrapper prop or store
        return graph ?? currentGraph;
    }, [id, title, description, query, propNodes, propEdges, parentNodeId, depth, graph, currentGraph]);

    // Update the store when we receive a new graph from Tambo
    // Use graph ID to prevent re-triggering when store updates currentGraph
    const lastSyncedGraphId = useRef<string | null>(null);
    useEffect(() => {
        if (propNodes && propEdges && id && id !== lastSyncedGraphId.current) {
            const constructedGraph: WorkflowGraph = {
                id,
                title: title ?? 'Workflow Graph',
                description: description ?? '',
                query: query ?? '',
                nodes: propNodes,
                edges: propEdges,
                parentNodeId,
                depth: depth ?? 0,
            };
            lastSyncedGraphId.current = id;
            setGraph(constructedGraph);
        }
    }, [id, title, description, query, propNodes, propEdges, parentNodeId, depth, setGraph]);

    const reactFlowNodes = useMemo(
        () => (activeGraph ? toReactFlowNodes(activeGraph.nodes) : []),
        [activeGraph]
    );

    const reactFlowEdges = useMemo(
        () => (activeGraph ? toReactFlowEdges(activeGraph.edges) : []),
        [activeGraph]
    );

    const [nodes, setNodes, onNodesChange] = useNodesState(reactFlowNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(reactFlowEdges);

    // Update nodes when activeGraph changes
    useEffect(() => {
        setNodes(reactFlowNodes);
        setEdges(reactFlowEdges);
    }, [reactFlowNodes, reactFlowEdges, setNodes, setEdges]);

    // Handle node click
    const handleNodeClick: NodeMouseHandler = useCallback(
        (_, node) => {
            selectNode(node.id);

            if (onNodeClick && activeGraph) {
                const graphNode = activeGraph.nodes.find((n) => n.id === node.id);
                if (graphNode) {
                    onNodeClick(graphNode);
                }
            }
        },
        [selectNode, onNodeClick, activeGraph]
    );

    // Handle node double click for drill-down
    const handleNodeDoubleClick: NodeMouseHandler = useCallback(
        (_, node) => {
            if (onNodeDoubleClick && activeGraph) {
                const graphNode = activeGraph.nodes.find((n) => n.id === node.id);
                if (graphNode?.data.hasChildren) {
                    onNodeDoubleClick(graphNode);
                }
            }
        },
        [onNodeDoubleClick, activeGraph]
    );

    // Minimap node color based on category
    const minimapNodeColor = useCallback((node: Node) => {
        const category = node.data?.category as keyof typeof categoryColors;
        return categoryColors[category]?.border ?? '#6b7280';
    }, []);

    // When used inline (in chat), don't show placeholder - return null
    // Tambo passes props directly so we can detect inline usage
    const isInlineMode = propNodes !== undefined || isInline;

    if (!activeGraph) {
        // If inline mode, don't show placeholder
        if (isInlineMode) {
            return null;
        }
        return (
            <div className="w-full h-full flex items-center justify-center bg-bg-primary">
                <div className="text-center">
                    <h2 className="text-xl font-semibold text-text-secondary mb-2">
                        No Graph Loaded
                    </h2>
                    <p className="text-text-muted">
                        Ask a question to generate an interactive workflow
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full h-full min-h-[400px]">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onNodeClick={handleNodeClick}
                onNodeDoubleClick={handleNodeDoubleClick}
                nodeTypes={nodeTypes}
                fitView
                fitViewOptions={{ padding: 0.2 }}
                minZoom={0.1}
                maxZoom={2}
                defaultEdgeOptions={{
                    type: 'smoothstep',
                    animated: true,
                }}
            >
                <Background
                    variant={BackgroundVariant.Dots}
                    gap={20}
                    size={1}
                    color="var(--border-default)"
                />
                <Controls className="!bg-bg-tertiary !border-border-default" />
                <MiniMap
                    nodeColor={minimapNodeColor}
                    maskColor="rgba(0, 0, 0, 0.7)"
                    className="!bg-bg-secondary"
                />
            </ReactFlow>
        </div>
    );
}
