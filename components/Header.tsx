export function Header() {
	return (
		<header className="sticky top-0 z-20 w-full border-b border-gray-200 dark:border-[#30363d] bg-white/80 dark:bg-[#0d1117]/80 backdrop-blur-md transition-colors duration-300">
			<div className="max-w-3xl mx-auto px-8 h-14 flex items-center justify-between">
				<div className="flex items-center">
					<div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
					<span className="ml-3 font-semibold text-sm tracking-tight text-gray-700 dark:text-gray-200 font-mono">
						DeepResearch<span className="text-gray-400">_Agent</span>
					</span>
				</div>

				<div className="text-[10px] uppercase tracking-widest text-gray-400 border border-gray-200 dark:border-[#30363d] px-2 py-1 rounded-md">
					v1.0 • Beta
				</div>
			</div>
		</header>
	);
}