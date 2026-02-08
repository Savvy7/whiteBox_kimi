import { BaseNode } from './BaseNode';

// Re-export BaseNode as the default node type for all categories
// The styling is determined by the category in the node data

export const nodeTypes = {
    default: BaseNode,
    input: BaseNode,
    process: BaseNode,
    output: BaseNode,
    model: BaseNode,
    data: BaseNode,
    control: BaseNode,
};

export { BaseNode };
