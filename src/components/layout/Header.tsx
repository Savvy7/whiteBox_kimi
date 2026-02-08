import { Layers, Search, User } from 'lucide-react';

export function Header() {
    return (
        <header className="flex items-center justify-between h-14 px-4 bg-bg-secondary border-b border-border-default">
            {/* Logo */}
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center">
                    <Layers className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-text-primary">DeepDive</span>
            </div>

            {/* Search (placeholder) */}
            <div className="flex-1 max-w-md mx-8">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                    <input
                        type="text"
                        placeholder="Search graphs..."
                        className="w-full bg-bg-tertiary border border-border-default rounded-lg pl-10 pr-4 py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary transition-colors"
                    />
                </div>
            </div>

            {/* Profile */}
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-bg-hover transition-colors">
                <div className="w-7 h-7 rounded-full bg-bg-tertiary border border-border-default flex items-center justify-center">
                    <User className="w-4 h-4 text-text-secondary" />
                </div>
            </button>
        </header>
    );
}
