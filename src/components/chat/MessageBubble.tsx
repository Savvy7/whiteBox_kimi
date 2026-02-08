import { motion } from 'framer-motion';
import { User, Bot } from 'lucide-react';
import { ReactElement } from 'react';
import ReactMarkdown from 'react-markdown';

// Using flexible types to be compatible with Tambo's SDK types
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ContentPart = any;

interface MessageBubbleProps {
    message: {
        id: string;
        role: string;
        content: string | ContentPart[];
        // TamboThreadMessage has renderedComponent at message level
        renderedComponent?: ReactElement | null;
    };
}

export function MessageBubble({ message }: MessageBubbleProps) {
    const isUser = message.role === 'user';

    // Process content array to extract text and components from content blocks
    let textContent = '';
    const components: ReactElement[] = [];

    // 1. Check for renderedComponent at message level (TamboThreadMessage pattern)
    if (message.renderedComponent) {
        components.push(
            <div key="message-component" className="w-full">
                {message.renderedComponent}
            </div>
        );
    }

    // 2. Process content array for text and component content blocks
    if (Array.isArray(message.content)) {
        message.content.forEach((part, index) => {
            if (part?.type === 'text' && typeof part?.text === 'string') {
                textContent += part.text;
            } else if (part?.type === 'component') {
                // V1ComponentContent - has renderedComponent inside content block
                if (part.renderedComponent) {
                    components.push(
                        <div key={`component-${index}`} className="w-full">
                            {part.renderedComponent}
                        </div>
                    );
                }
            }
        });
    } else if (typeof message.content === 'string') {
        textContent = message.content;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
        >
            {/* Avatar */}
            <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${isUser ? 'bg-accent-primary' : 'bg-bg-tertiary border border-border-default'
                    }`}
            >
                {isUser ? (
                    <User className="w-4 h-4 text-white" />
                ) : (
                    <Bot className="w-4 h-4 text-accent-primary" />
                )}
            </div>

            {/* Content */}
            <div className={`flex-1 ${isUser ? 'text-right' : ''}`}>
                {/* Text message with Markdown rendering */}
                {textContent && (
                    <div
                        className={`inline-block max-w-[85%] rounded-xl px-4 py-2.5 text-sm text-left ${isUser
                            ? 'bg-accent-primary text-white rounded-tr-sm'
                            : 'bg-bg-tertiary text-text-primary rounded-tl-sm'
                            }`}
                    >
                        {isUser ? (
                            // Plain text for user messages
                            textContent
                        ) : (
                            // Markdown for AI messages
                            <div className="prose prose-sm prose-invert max-w-none
                                prose-headings:text-text-primary prose-headings:mt-2 prose-headings:mb-1
                                prose-p:my-1.5 prose-p:text-text-primary
                                prose-strong:text-text-primary prose-strong:font-semibold
                                prose-ul:my-1.5 prose-ul:pl-4 prose-ol:my-1.5 prose-ol:pl-4
                                prose-li:my-0.5 prose-li:text-text-primary
                                prose-code:text-accent-primary prose-code:bg-bg-secondary prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:text-xs
                                prose-pre:bg-bg-secondary prose-pre:p-3 prose-pre:rounded-lg prose-pre:my-2
                                prose-a:text-accent-primary prose-a:no-underline hover:prose-a:underline">
                                <ReactMarkdown>{textContent}</ReactMarkdown>
                            </div>
                        )}
                    </div>
                )}

                {/* Rendered generative components */}
                {components.length > 0 && (
                    <div className="mt-3 space-y-3">
                        {components}
                    </div>
                )}
            </div>
        </motion.div>
    );
}
