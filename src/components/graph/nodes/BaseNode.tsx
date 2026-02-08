import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import type { NodeProps, Node } from '@xyflow/react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { categoryColors, type NodeCategory } from '@/types/graph';

export interface BaseNodeData {
    label: string;
    description?: string;
    category: NodeCategory;
    hasChildren: boolean;
    [key: string]: unknown; // Allow additional properties
}

type BaseNodeProps = NodeProps<Node<BaseNodeData>>;

export const BaseNode = memo(({ data, selected }: BaseNodeProps) => {
    const colors = categoryColors[data.category] ?? categoryColors.control;

    return (
        <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.02 }}
            className={`
                relative rounded-xl px-4 py-3
                border-2 transition-all duration-200
                ${selected ? 'shadow-glow-primary ring-2 ring-accent-primary' : 'shadow-lg'}
                min-w-[180px] max-w-[300px] w-auto h-auto
            `}
            style={{
                backgroundColor: colors.bg,
                borderColor: selected ? 'var(--accent-primary)' : colors.border,
            }}
        >
            {/* Input Handle - styled to match theme */}
            <Handle
                type="target"
                position={Position.Left}
                className="!w-3 !h-3 !border-2"
                style={{
                    borderColor: colors.border,
                    backgroundColor: colors.bg,
                }}
            />

            {/* Content */}
            <div className="flex items-center gap-2">
                <div className="flex-1 min-w-0">
                    <h3
                        className="font-semibold text-sm text-wrap"
                        style={{ color: colors.text }}
                    >
                        {data.label}
                    </h3>
                    {data.description && (
                        <p
                            className="text-xs mt-1 opacity-80 text-wrap"
                            style={{ color: colors.text }}
                        >
                            {data.description}
                        </p>
                    )}
                </div>

                {/* Expandable indicator */}
                {data.hasChildren && (
                    <div
                        className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                        style={{ backgroundColor: colors.border }}
                        title="Click to expand"
                    >
                        <ChevronRight className="w-4 h-4 text-white" />
                    </div>
                )}
            </div>

            {/* Output Handle - styled to match theme */}
            <Handle
                type="source"
                position={Position.Right}
                className="!w-3 !h-3 !border-2"
                style={{
                    borderColor: colors.border,
                    backgroundColor: colors.bg,
                }}
            />
        </motion.div>
    );
});

BaseNode.displayName = 'BaseNode';
