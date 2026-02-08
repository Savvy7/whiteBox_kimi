import { useState, useRef, useEffect, type FormEvent } from 'react';
import { useTamboThread, useTamboThreadInput } from '@tambo-ai/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader2, Sparkles, X, MessageSquarePlus } from 'lucide-react';
import { MessageBubble } from './MessageBubble';
import { useGraphStore } from '@/stores/graphStore';

const SUGGESTED_PROMPTS = [
    "Explain how img2img generation works",
    "Show me the Transformer attention mechanism",
    "How does Kubernetes handle pod scheduling?",
    "Explain backpropagation in neural networks",
];

export function ChatInterface() {
    const { thread } = useTamboThread();
    const { value, setValue, submit, isPending } = useTamboThreadInput();
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [showSuggestions, setShowSuggestions] = useState(true);

    // Connect to graph store for node selection context
    const { selectedNode, setSelectedNode } = useGraphStore();

    const messages = thread?.messages ?? [];

    // Auto-scroll to bottom on new messages
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages.length]);

    // Hide suggestions after first message
    useEffect(() => {
        if (messages.length > 0) {
            setShowSuggestions(false);
        }
    }, [messages.length]);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (value.trim() && !isPending) {
            // If a node is selected, append context to the visual message
            // Note: In a real app we might want to send this as hidden metadata
            // but for now we'll just let the LLM see it in the thread
            if (selectedNode) {
                console.log('[DeepDive] Submitting with node context:', selectedNode.data.label);

                // We're handling the context via the prompt augmentation in the backend usually
                // But here we can just append it if needed, or rely on the thread history
                // For now, let's keep the value as is, assuming user wrote a question about the node
            }

            console.log('[DeepDive] Submitting message:', value);
            submit({
                additionalContext: selectedNode ? {
                    selectedNodeId: selectedNode.id,
                    selectedNodeLabel: selectedNode.data.label,
                    selectedNodeDescription: selectedNode.data.description,
                } : undefined
            });

            // Clear selection after submit if desired, or keep it for follow-ups
            // keeping it allows multiple questions about same node
        }
    };

    const handleSuggestionClick = (prompt: string) => {
        console.log('[DeepDive] Suggestion clicked:', prompt);
        setValue(prompt);
        // Use setTimeout to ensure value is set before submitting
        setTimeout(() => {
            console.log('[DeepDive] Submitting after suggestion click');
            submit();
        }, 100);
    };

    const clearSelectedNode = () => {
        setSelectedNode(null);
    };

    return (
        <div className="flex flex-col h-full bg-bg-secondary">
            {/* Header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border-default">
                <Sparkles className="w-5 h-5 text-accent-primary" />
                <h2 className="font-semibold text-text-primary">Chat</h2>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
                {/* Suggestions when empty */}
                <AnimatePresence>
                    {showSuggestions && messages.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="space-y-3"
                        >
                            <p className="text-sm text-text-secondary">
                                Ask a question to explore any technical concept as an interactive workflow:
                            </p>
                            <div className="space-y-2">
                                {SUGGESTED_PROMPTS.map((prompt, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handleSuggestionClick(prompt)}
                                        className="w-full text-left text-sm px-3 py-2 rounded-lg bg-bg-tertiary border border-border-default hover:border-accent-primary hover:text-accent-primary transition-colors"
                                    >
                                        {prompt}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Message list */}
                {messages.map((message) => (
                    <MessageBubble key={message.id} message={message} />
                ))}

                {/* Loading indicator */}
                {isPending && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-2 text-text-secondary"
                    >
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span className="text-sm">Generating workflow...</span>
                    </motion.div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-border-default bg-bg-secondary p-4">
                {/* Context Pill */}
                <AnimatePresence>
                    {selectedNode && (
                        <motion.div
                            initial={{ opacity: 0, y: 10, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: 10, height: 0 }}
                            className="mb-2 overflow-hidden"
                        >
                            <div className="flex items-center justify-between bg-accent-primary/10 border border-accent-primary/20 rounded-lg px-3 py-1.5">
                                <div className="flex items-center gap-2 text-sm text-accent-primary">
                                    <MessageSquarePlus className="w-4 h-4" />
                                    <span className="font-medium">Context: {selectedNode.data.label}</span>
                                </div>
                                <button
                                    onClick={clearSelectedNode}
                                    className="p-1 hover:bg-accent-primary/10 rounded-full transition-colors"
                                >
                                    <X className="w-3 h-3 text-accent-primary" />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <form
                    onSubmit={handleSubmit}
                    className="flex gap-2"
                >
                    <input
                        type="text"
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        placeholder={selectedNode ? `Ask about ${selectedNode.data.label}...` : "Ask about any technical concept..."}
                        disabled={isPending}
                        className="flex-1 bg-bg-tertiary border border-border-default rounded-lg px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary transition-colors disabled:opacity-50"
                    />
                    <button
                        type="submit"
                        disabled={!value.trim() || isPending}
                        className="flex items-center justify-center w-10 h-10 bg-accent-primary hover:bg-accent-secondary disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
                    >
                        {isPending ? (
                            <Loader2 className="w-4 h-4 text-white animate-spin" />
                        ) : (
                            <Send className="w-4 h-4 text-white" />
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}
