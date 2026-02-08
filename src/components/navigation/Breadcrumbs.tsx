import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';
import { useGraphStore } from '@/stores/graphStore';

export function Breadcrumbs() {
    const { graphStack, currentGraph } = useGraphStore();

    if (graphStack.length === 0 || !currentGraph) {
        return null;
    }

    const handleNavigate = (index: number) => {
        const store = useGraphStore.getState();
        // Pop graphs until we reach the target index
        const popsNeeded = graphStack.length - 1 - index;
        for (let i = 0; i < popsNeeded; i++) {
            store.popGraph();
        }
    };

    return (
        <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-1 px-4 py-2 bg-bg-secondary border-b border-border-default text-sm"
        >
            {graphStack.map((graph, index) => {
                const isLast = index === graphStack.length - 1;

                return (
                    <div key={graph.id} className="flex items-center gap-1">
                        {index === 0 ? (
                            <button
                                onClick={() => handleNavigate(0)}
                                className="flex items-center gap-1 text-text-secondary hover:text-accent-primary transition-colors"
                                disabled={isLast}
                            >
                                <Home className="w-4 h-4" />
                            </button>
                        ) : (
                            <>
                                <ChevronRight className="w-4 h-4 text-text-muted" />
                                <button
                                    onClick={() => handleNavigate(index)}
                                    disabled={isLast}
                                    className={`max-w-[150px] truncate transition-colors ${isLast
                                            ? 'text-text-primary font-medium cursor-default'
                                            : 'text-text-secondary hover:text-accent-primary'
                                        }`}
                                >
                                    {graph.title}
                                </button>
                            </>
                        )}
                    </div>
                );
            })}
        </motion.nav>
    );
}
