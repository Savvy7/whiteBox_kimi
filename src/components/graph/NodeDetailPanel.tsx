import { motion, AnimatePresence } from 'framer-motion';
import { X, Code, ChevronRight, BookOpen, Sparkles } from 'lucide-react';
import type { NodeDetail } from '@/types/graph';
import { categoryColors } from '@/types/graph';

interface NodeDetailPanelProps {
    detail?: NodeDetail;
    isOpen: boolean;
    onClose: () => void;
    onExploreInternals?: () => void;
}

export function NodeDetailPanel({
    detail,
    isOpen,
    onClose,
    onExploreInternals,
}: NodeDetailPanelProps) {
    if (!detail) return null;

    const colors = categoryColors[detail.category];

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ x: '100%', opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: '100%', opacity: 0 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="fixed right-0 top-0 h-full w-[400px] bg-bg-secondary border-l border-border-default shadow-xl z-50 overflow-hidden flex flex-col"
                >
                    {/* Header */}
                    <div
                        className="flex items-center justify-between px-4 py-3 border-b"
                        style={{
                            backgroundColor: colors.bg,
                            borderColor: colors.border,
                        }}
                    >
                        <div className="flex items-center gap-2">
                            <div
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: colors.border }}
                            />
                            <h2 className="font-semibold" style={{ color: colors.text }}>
                                {detail.label}
                            </h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-1 rounded-lg hover:bg-bg-hover transition-colors"
                        >
                            <X className="w-5 h-5 text-text-secondary" />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {/* Description */}
                        <section>
                            <h3 className="text-sm font-medium text-text-secondary mb-2 flex items-center gap-2">
                                <BookOpen className="w-4 h-4" />
                                Explanation
                            </h3>
                            <p className="text-sm text-text-primary leading-relaxed">
                                {detail.detailedExplanation}
                            </p>
                        </section>

                        {/* Code snippet */}
                        {detail.codeSnippet && (
                            <section>
                                <h3 className="text-sm font-medium text-text-secondary mb-2 flex items-center gap-2">
                                    <Code className="w-4 h-4" />
                                    Code Example
                                </h3>
                                <pre className="bg-bg-primary rounded-lg p-3 text-xs font-mono text-text-primary overflow-x-auto border border-border-default">
                                    <code>{detail.codeSnippet}</code>
                                </pre>
                            </section>
                        )}

                        {/* Parameters */}
                        {detail.parameters && detail.parameters.length > 0 && (
                            <section>
                                <h3 className="text-sm font-medium text-text-secondary mb-2">
                                    Parameters
                                </h3>
                                <div className="space-y-2">
                                    {detail.parameters.map((param, i) => (
                                        <div
                                            key={i}
                                            className="bg-bg-primary rounded-lg p-3 border border-border-default"
                                        >
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="font-mono text-sm text-accent-primary">
                                                    {param.name}
                                                </span>
                                                <span className="text-xs text-text-muted bg-bg-tertiary px-2 py-0.5 rounded">
                                                    {param.type}
                                                </span>
                                            </div>
                                            <p className="text-xs text-text-secondary">
                                                {param.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Related concepts */}
                        {detail.relatedConcepts && detail.relatedConcepts.length > 0 && (
                            <section>
                                <h3 className="text-sm font-medium text-text-secondary mb-2 flex items-center gap-2">
                                    <Sparkles className="w-4 h-4" />
                                    Related Concepts
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {detail.relatedConcepts.map((concept, i) => (
                                        <span
                                            key={i}
                                            className="text-xs bg-bg-tertiary text-text-secondary px-3 py-1.5 rounded-full border border-border-default hover:border-accent-primary hover:text-accent-primary cursor-pointer transition-colors"
                                        >
                                            {concept}
                                        </span>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Footer action */}
                    {detail.hasInternalStructure && onExploreInternals && (
                        <div className="p-4 border-t border-border-default">
                            <button
                                onClick={onExploreInternals}
                                className="w-full flex items-center justify-center gap-2 bg-accent-primary hover:bg-accent-secondary text-white font-medium py-2.5 px-4 rounded-lg transition-colors"
                            >
                                Explore Internals
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </motion.div>
            )}
        </AnimatePresence>
    );
}
