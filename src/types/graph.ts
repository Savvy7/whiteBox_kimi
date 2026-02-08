import { z } from 'zod';

// Node category types for coloring
export const NodeCategory = z.enum([
    'input',    // Blue - Data inputs
    'process',  // Purple - Processing steps
    'output',   // Green - Outputs
    'model',    // Amber - ML Models
    'data',     // Pink - Data structures
    'control',  // Gray - Control flow
]);

export type NodeCategory = z.infer<typeof NodeCategory>;

// Graph Node Schema
export const GraphNodeSchema = z.object({
    id: z.string(),
    type: z.enum(['default', 'input', 'output', 'group', 'detail']).optional().default('default'),
    position: z.object({
        x: z.number(),
        y: z.number()
    }),
    data: z.object({
        label: z.string().describe('Short label for the node (1-4 words)'),
        description: z.string().optional().describe('Brief description of what this node does'),
        category: NodeCategory.describe('Category for visual styling'),
        hasChildren: z.boolean().default(false).describe('Whether this node has internal details to explore'),
        childrenGraphId: z.string().optional().describe('ID of nested graph if hasChildren is true'),
        // Changed from z.record(z.any()) - record types not supported in propsSchema
        metadata: z.any().optional(),
    }),
});

export type GraphNode = z.infer<typeof GraphNodeSchema>;

// Graph Edge Schema  
export const GraphEdgeSchema = z.object({
    id: z.string(),
    source: z.string().describe('ID of the source node'),
    target: z.string().describe('ID of the target node'),
    label: z.string().optional().describe('Text label for the edge'),
    type: z.enum(['default', 'smoothstep', 'bezier', 'straight']).optional().default('smoothstep'),
    animated: z.boolean().optional().default(true),
});

export type GraphEdge = z.infer<typeof GraphEdgeSchema>;

// Complete Workflow Graph Schema
export const WorkflowGraphSchema = z.object({
    id: z.string(),
    title: z.string().describe('Title of the workflow/process'),
    description: z.string().describe('Brief description of what this graph represents'),
    query: z.string().describe('The original user query that generated this graph'),
    nodes: z.array(GraphNodeSchema).describe('Array of nodes in the graph'),
    edges: z.array(GraphEdgeSchema).describe('Array of edges connecting nodes'),
    parentNodeId: z.string().optional().describe('ID of parent node if this is a nested graph'),
    depth: z.number().default(0).describe('Nesting depth level'),
});

export type WorkflowGraph = z.infer<typeof WorkflowGraphSchema>;

// Node Detail Schema (for detailed explanations)
export const NodeDetailSchema = z.object({
    nodeId: z.string(),
    label: z.string(),
    category: NodeCategory,
    detailedExplanation: z.string().describe('2-3 paragraph detailed explanation'),
    codeSnippet: z.string().optional().describe('Relevant code example'),
    parameters: z.array(z.object({
        name: z.string(),
        type: z.string(),
        description: z.string(),
    })).optional(),
    relatedConcepts: z.array(z.string()).optional(),
    hasInternalStructure: z.boolean().default(false),
});

export type NodeDetail = z.infer<typeof NodeDetailSchema>;

// Category color mapping helper
export const categoryColors: Record<NodeCategory, { bg: string; border: string; text: string }> = {
    input: { bg: '#1e3a5f', border: '#3b82f6', text: '#93c5fd' },
    process: { bg: '#3b1f5f', border: '#8b5cf6', text: '#c4b5fd' },
    output: { bg: '#064e3b', border: '#10b981', text: '#6ee7b7' },
    model: { bg: '#451a03', border: '#f59e0b', text: '#fcd34d' },
    data: { bg: '#831843', border: '#ec4899', text: '#f9a8d4' },
    control: { bg: '#1f2937', border: '#6b7280', text: '#9ca3af' },
};
