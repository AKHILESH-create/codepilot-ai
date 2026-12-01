
import {
    Code2,
    Play,
    Copy,
    Maximize2,
    Terminal,
    Sparkles,
    ChevronDown,
    FileCode2
} from "lucide-react";

function CodeWorkspace() {
    return (
        <aside className="w-[390px] h-screen bg-[#0b1120] border-l border-slate-800 flex flex-col">

            {/* Workspace Header */}
            <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800">
                <div className="flex items-center gap-2">
                    <Code2 size={19} className="text-blue-400" />
                    <h2 className="text-sm font-semibold text-white">Code Workspace</h2>
                </div>

                <button className="text-slate-500 hover:text-white">
                    <Maximize2 size={17} />
                </button>
            </div>

            {/* Tabs */}
            <div className="h-12 flex items-center border-b border-slate-800 px-4 gap-5">
                <button className="h-full flex items-center gap-2 border-b-2 border-blue-500 text-blue-400 text-xs font-medium">
                    <FileCode2 size={15} />
                    Code Editor
                </button>

                <button className="h-full flex items-center gap-2 text-slate-500 hover:text-white text-xs">
                    <Terminal size={15} />
                    Output
                </button>

                <button className="h-full flex items-center gap-2 text-slate-500 hover:text-white text-xs">
                    <Sparkles size={15} />
                    Explanation
                </button>
            </div>

            {/* Language Toolbar */}
            <div className="h-12 px-4 flex items-center justify-between border-b border-slate-800">
                <button className="flex items-center gap-2 text-xs text-slate-300 bg-slate-800 px-3 py-2 rounded-lg">
                    <span className="text-orange-400 font-bold">J</span>
                    Java
                    <ChevronDown size={14} />
                </button>

                <div className="flex items-center gap-2">
                    <button className="p-2 text-slate-400 hover:text-white" title="Copy code">
                        <Copy size={16} />
                    </button>

                    <button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium px-3 py-2 rounded-lg transition">
                        <Play size={14} fill="currentColor" />
                        Run Code
                    </button>
                </div>
            </div>

            {/* Code Editor Preview */}
            <div className="flex-1 overflow-auto bg-[#080e1c] p-4 font-mono text-[13px] leading-7">

                <div className="flex gap-4">
                    <div className="text-slate-600 text-right select-none">
                        {Array.from({ length: 18 }, (_, i) => (
                            <div key={i}>{i + 1}</div>
                        ))}
                    </div>

                    <div className="text-slate-300 whitespace-pre">
                        <div><span className="text-purple-400">public class</span> <span className="text-yellow-300">Main</span> {"{"}</div>
                        <div> </div>
                        <div>  <span className="text-purple-400">public static void</span> <span className="text-blue-300">main</span>(String[] args) {"{"}</div>
                        <div> </div>
                        <div>    <span className="text-slate-500">// Welcome to CodePilot AI</span></div>
                        <div>    System.out.<span className="text-blue-300">println</span>(</div>
                        <div>      <span className="text-green-400">"Hello, CodePilot!"</span></div>
                        <div>    );</div>
                        <div> </div>
                        <div>    <span className="text-purple-400">int</span> a = <span className="text-orange-400">10</span>;</div>
                        <div>    <span className="text-purple-400">int</span> b = <span className="text-orange-400">20</span>;</div>
                        <div>    <span className="text-purple-400">int</span> sum = a + b;</div>
                        <div> </div>
                        <div>    System.out.<span className="text-blue-300">println</span>(</div>
                        <div>      <span className="text-green-400">"Sum: "</span> + sum</div>
                        <div>    );</div>
                        <div>  {"}"}</div>
                        <div>{"}"}</div>
                    </div>
                </div>
            </div>

            {/* Output Panel */}
            <div className="h-48 border-t border-slate-800 flex flex-col">
                <div className="h-11 flex items-center justify-between px-4 border-b border-slate-800">
                    <div className="flex items-center gap-2 text-slate-300">
                        <Terminal size={16} />
                        <span className="text-xs font-semibold">Sample Output</span>
                    </div>

                    <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded">
            Success
          </span>
                </div>

                <div className="p-4 font-mono text-xs leading-6">
                    <p className="text-slate-300">Hello, CodePilot!</p>
                    <p className="text-slate-300">Sum: 30</p>
                    <p className="text-slate-600 mt-2">Process finished with exit code 0</p>
                </div>
            </div>

        </aside>
    );
}

export default CodeWorkspace;
