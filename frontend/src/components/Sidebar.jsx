
import {
    Code2,
    MessageSquare,
    Brain,
    Video,
    Folder,
    Settings,
    Plus,
    Search,
    PanelLeftClose,
    ChevronDown,
    Sparkles,
    User
} from "lucide-react";

function Sidebar() {
    return (
        <aside className="w-64 h-screen bg-[#0b1120] border-r border-slate-800 flex flex-col text-slate-300">

            {/* Logo */}
            <div className="h-20 flex items-center gap-3 px-5 border-b border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
                    <Code2 size={23} className="text-white" />
                </div>

                <div>
                    <h1 className="text-lg font-bold text-white">
                        CodePilot <span className="text-blue-500">AI</span>
                    </h1>
                    <p className="text-xs text-slate-500">Your coding companion</p>
                </div>

                <button className="ml-auto text-slate-500 hover:text-white">
                    <PanelLeftClose size={18} />
                </button>
            </div>

            {/* New Chat */}
            <div className="p-4">
                <button className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition">
                    <Plus size={18} />
                    New Chat
                </button>

                <button className="w-full flex items-center gap-3 mt-4 px-3 py-2.5 rounded-lg bg-blue-500/10 text-blue-400">
                    <MessageSquare size={18} />
                    <span className="text-sm font-medium">Code Assistant</span>
                </button>
            </div>

            {/* Navigation */}
            <div className="px-4">
                <p className="text-xs uppercase tracking-wider text-slate-500 px-3 mb-3">
                    Workspace
                </p>

                <nav className="space-y-1">
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-800 transition">
                        <Brain size={18} />
                        <span className="text-sm">DSA Learning</span>
                    </button>

                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-800 transition">
                        <Video size={18} />
                        <span className="text-sm">Interview Prep</span>
                    </button>

                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-800 transition">
                        <Code2 size={18} />
                        <span className="text-sm">Code Editor</span>
                    </button>

                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-800 transition">
                        <Folder size={18} />
                        <span className="text-sm">My Projects</span>
                    </button>
                </nav>
            </div>

            {/* Recent Chats */}
            <div className="px-4 mt-8 flex-1">
                <div className="flex items-center justify-between px-3 mb-3">
                    <p className="text-xs uppercase tracking-wider text-slate-500">
                        Recent Chats
                    </p>
                    <ChevronDown size={15} className="text-slate-500" />
                </div>

                <div className="space-y-1">
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-800 text-sm text-left">
                        <MessageSquare size={16} />
                        Binary Search in Java
                    </button>

                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-800 text-sm text-left">
                        <MessageSquare size={16} />
                        Array Interview Questions
                    </button>

                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-800 text-sm text-left">
                        <MessageSquare size={16} />
                        Debug My Code
                    </button>
                </div>
            </div>

            {/* Upgrade Card */}
            <div className="p-4">
                <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
                    <div className="flex items-center gap-2 text-blue-400 mb-2">
                        <Sparkles size={17} />
                        <span className="text-sm font-semibold">Learn Smarter</span>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">
                        Practice DSA, improve coding skills and prepare for interviews.
                    </p>
                </div>
            </div>

            {/* Profile */}
            <div className="p-4 border-t border-slate-800 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center">
                    <User size={18} />
                </div>

                <div className="flex-1">
                    <p className="text-sm font-medium text-white">My Account</p>
                    <p className="text-xs text-slate-500">Free Plan</p>
                </div>

                <Settings size={18} className="text-slate-500" />
            </div>

        </aside>
    );
}

export default Sidebar;
