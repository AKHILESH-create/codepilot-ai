
import {
    Sparkles,
    Code2,
    Bug,
    BookOpen,
    MessageSquare,
    Paperclip,
    Send,
    ChevronDown,
    Bot,
    User
} from "lucide-react";

function ChatPanel({ backendStatus }) {
    return (
        <main className="flex-1 min-w-0 h-screen bg-[#0f172a] flex flex-col">

            {/* Header */}
            <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6">
                <div>
                    <h2 className="text-white font-semibold">Code Assistant</h2>
                    <p className="text-xs text-slate-500">Your AI coding workspace</p>
                </div>

                <div className={`flex items-center gap-2 text-xs px-3 py-2 rounded-full ${
                    backendStatus === "Connected"
                        ? "text-emerald-400 bg-emerald-500/10"
                        : backendStatus === "Checking..."
                            ? "text-yellow-400 bg-yellow-500/10"
                            : "text-red-400 bg-red-500/10"
                }`}>
  <span className={`w-2 h-2 rounded-full ${
      backendStatus === "Connected"
          ? "bg-emerald-400"
          : backendStatus === "Checking..."
              ? "bg-yellow-400"
              : "bg-red-400"
  }`}></span>
                    Backend {backendStatus}
                </div>
            </header>

            {/* Chat Content */}
            <div className="flex-1 overflow-y-auto px-6 py-8">

                {/* Welcome */}
                <div className="max-w-3xl mx-auto">

                    <div className="text-center mt-4 mb-10">
                        <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-600/15 border border-blue-500/20 flex items-center justify-center mb-5">
                            <Sparkles size={28} className="text-blue-400" />
                        </div>

                        <h1 className="text-3xl font-bold text-white mb-3">
                            Welcome to <span className="text-blue-400">CodePilot AI</span>
                        </h1>

                        <p className="text-slate-400">
                            Your intelligent coding mentor. What would you like to learn today?
                        </p>
                    </div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-2 gap-3 mb-10">

                        <button className="text-left p-4 rounded-xl border border-slate-700 bg-slate-800/40 hover:border-blue-500/50 transition">
                            <Code2 className="text-blue-400 mb-3" size={21} />
                            <h3 className="text-sm font-semibold text-white">DSA Problems</h3>
                            <p className="text-xs text-slate-500 mt-1">Practice coding questions</p>
                        </button>

                        <button className="text-left p-4 rounded-xl border border-slate-700 bg-slate-800/40 hover:border-blue-500/50 transition">
                            <BookOpen className="text-purple-400 mb-3" size={21} />
                            <h3 className="text-sm font-semibold text-white">Code Explanation</h3>
                            <p className="text-xs text-slate-500 mt-1">Understand code step by step</p>
                        </button>

                        <button className="text-left p-4 rounded-xl border border-slate-700 bg-slate-800/40 hover:border-blue-500/50 transition">
                            <Bug className="text-red-400 mb-3" size={21} />
                            <h3 className="text-sm font-semibold text-white">Debugging</h3>
                            <p className="text-xs text-slate-500 mt-1">Find and fix code errors</p>
                        </button>

                        <button className="text-left p-4 rounded-xl border border-slate-700 bg-slate-800/40 hover:border-blue-500/50 transition">
                            <MessageSquare className="text-emerald-400 mb-3" size={21} />
                            <h3 className="text-sm font-semibold text-white">Interview Prep</h3>
                            <p className="text-xs text-slate-500 mt-1">Prepare for technical interviews</p>
                        </button>

                    </div>

                    {/* Example Conversation */}
                    <div className="space-y-6">

                        {/* User Message */}
                        <div className="flex justify-end gap-3">
                            <div className="max-w-[85%] bg-blue-600 px-4 py-3 rounded-2xl rounded-tr-sm">
                                <p className="text-sm text-white">
                                    Explain Binary Search in Java with an example.
                                </p>
                            </div>

                            <div className="w-8 h-8 shrink-0 rounded-full bg-slate-700 flex items-center justify-center">
                                <User size={16} className="text-white" />
                            </div>
                        </div>

                        {/* AI Response */}
                        <div className="flex gap-3">
                            <div className="w-8 h-8 shrink-0 rounded-full bg-blue-600/20 flex items-center justify-center">
                                <Bot size={18} className="text-blue-400" />
                            </div>

                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-blue-400 mb-2">
                                    CodePilot AI
                                </p>

                                <div className="text-sm text-slate-300 leading-7 space-y-3">
                                    <p>
                                        Binary Search is an efficient searching algorithm that
                                        finds an element in a <strong className="text-white">sorted array</strong>
                                        by repeatedly dividing the search range into half.
                                    </p>

                                    <p className="text-white font-semibold">How it works:</p>

                                    <ol className="list-decimal pl-5 space-y-1">
                                        <li>Find the middle element.</li>
                                        <li>Compare it with the target value.</li>
                                        <li>If equal, the element is found.</li>
                                        <li>Otherwise, search the left or right half.</li>
                                    </ol>

                                    <div className="rounded-xl bg-[#080e1c] border border-slate-700 p-4">
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="text-xs text-slate-400">Complexity</span>
                                            <span className="text-xs text-blue-400">Java · DSA</span>
                                        </div>

                                        <p className="text-sm">
                                            Time Complexity: <strong className="text-emerald-400">O(log n)</strong>
                                        </p>
                                        <p className="text-sm">
                                            Space Complexity: <strong className="text-emerald-400">O(1)</strong>
                                        </p>
                                    </div>

                                    <p className="text-slate-400 text-xs">
                                        Example response shown for interface preview. Live AI responses will be connected later.
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Message Input */}
            <div className="border-t border-slate-800 p-5">
                <div className="max-w-3xl mx-auto">
                    <div className="flex items-end gap-3 bg-[#1e293b] border border-slate-700 focus-within:border-blue-500 rounded-2xl p-3">

                        <button className="p-2 text-slate-400 hover:text-white">
                            <Paperclip size={19} />
                        </button>

                        <textarea
                            rows="1"
                            placeholder="Ask a coding question..."
                            className="flex-1 bg-transparent resize-none outline-none text-sm text-white placeholder:text-slate-500 py-2"
                        />

                        <button className="p-2.5 bg-blue-600 hover:bg-blue-700 rounded-xl text-white transition">
                            <Send size={18} />
                        </button>
                    </div>

                    <p className="text-center text-xs text-slate-600 mt-3">
                        CodePilot AI can make mistakes. Verify important code before using it.
                    </p>
                </div>
            </div>

        </main>
    );
}

export default ChatPanel;
