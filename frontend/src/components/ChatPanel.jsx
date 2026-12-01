
import { useEffect, useRef, useState } from "react";
import {
    Sparkles,
    Code2,
    Bug,
    BookOpen,
    MessageSquare,
    Send,
    Bot,
    User
} from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import api from "../services/api";

// Clean escaped Markdown and common HTML entities from AI responses.
function cleanMarkdown(content) {
    return String(content)
        .replace(/\\([#*_[\]()>`])/g, "$1")
        .replace(/&#x20;|&#32;|&nbsp;/gi, " ");
}

function ChatPanel({ backendStatus }) {
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const chatEndRef = useRef(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading]);

    const sendMessage = async (event) => {
        event?.preventDefault();

        const message = input.trim();

        if (!message || loading) return;

        setMessages((previous) => [
            ...previous,
            { role: "user", content: message }
        ]);

        setInput("");
        setLoading(true);

        try {
            const response = await api.post("/chat", {
                message: message
            });

            setMessages((previous) => [
                ...previous,
                {
                    role: "assistant",
                    content: response.data.reply
                }
            ]);
        } catch (error) {
            console.error("Chat API Error:", error);

            const errorMessage =
                error.response?.data?.message ||
                "Sorry, I'm unable to connect to the AI service right now. Please try again in a moment.";

            setMessages((previous) => [
                ...previous,
                {
                    role: "assistant",
                    content: errorMessage,
                    isError: true
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (event) => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            sendMessage();
        }
    };

    const quickQuestions = [
        {
            icon: Code2,
            title: "DSA Problems",
            description: "Practice coding questions",
            color: "text-blue-400",
            question: "Give me a beginner-friendly DSA problem in Java."
        },
        {
            icon: BookOpen,
            title: "Code Explanation",
            description: "Understand code step by step",
            color: "text-purple-400",
            question: "Explain binary search in Java with an example."
        },
        {
            icon: Bug,
            title: "Debugging",
            description: "Find and fix code errors",
            color: "text-red-400",
            question: "How can I debug Java code? Explain with an example."
        },
        {
            icon: MessageSquare,
            title: "Interview Prep",
            description: "Prepare for technical interviews",
            color: "text-emerald-400",
            question: "Ask me 5 beginner-level Java interview questions."
        }
    ];

    return (
        <main className="flex-1 min-w-0 h-screen bg-[#0f172a] flex flex-col">

            {/* Header */}
            <header className="h-16 shrink-0 border-b border-slate-800 flex items-center justify-between px-6">
                <div>
                    <h2 className="text-white font-semibold">Code Assistant</h2>
                    <p className="text-xs text-slate-500">
                        Your AI coding workspace
                    </p>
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
                <div className="max-w-3xl mx-auto">

                    {/* Welcome Screen */}
                    {messages.length === 0 && (
                        <>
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
                                {quickQuestions.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <button
                                            key={item.title}
                                            onClick={() => setInput(item.question)}
                                            className="text-left p-4 rounded-xl border border-slate-700 bg-slate-800/40 hover:border-blue-500/50 transition"
                                        >
                                            <Icon className={`${item.color} mb-3`} size={21} />

                                            <h3 className="text-sm font-semibold text-white">
                                                {item.title}
                                            </h3>

                                            <p className="text-xs text-slate-500 mt-1">
                                                {item.description}
                                            </p>
                                        </button>
                                    );
                                })}
                            </div>
                        </>
                    )}

                    {/* Conversation Messages */}
                    <div className="space-y-6">
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={`flex gap-3 ${
                                    message.role === "user"
                                        ? "justify-end"
                                        : "justify-start"
                                }`}
                            >
                                {message.role === "assistant" && (
                                    <div className="w-8 h-8 shrink-0 rounded-full bg-blue-600/20 flex items-center justify-center">
                                        <Bot size={18} className="text-blue-400" />
                                    </div>
                                )}

                                <div className={`max-w-[85%] ${
                                    message.role === "user"
                                        ? "bg-blue-600 px-4 py-3 rounded-2xl rounded-tr-sm"
                                        : "flex-1 min-w-0"
                                }`}>
                                    {message.role === "assistant" && (
                                        <p className="text-sm font-semibold text-blue-400 mb-2">
                                            CodePilot AI
                                        </p>
                                    )}

                                    {message.role === "user" ? (
                                        <div className="text-sm leading-7 whitespace-pre-wrap break-words text-white">
                                            {message.content}
                                        </div>
                                    ) : message.isError ? (
                                        <div className="text-sm leading-7 text-red-400">
                                            {message.content}
                                        </div>
                                    ) : (
                                        <div className="text-sm leading-7 text-slate-300 break-words
                                            [&_h1]:text-xl [&_h1]:font-bold [&_h1]:text-white [&_h1]:mt-5 [&_h1]:mb-3
                                            [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-white [&_h2]:mt-5 [&_h2]:mb-3
                                            [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-white [&_h3]:mt-4 [&_h3]:mb-2
                                            [&_p]:mb-3
                                            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-3
                                            [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-3
                                            [&_li]:mb-1
                                            [&_strong]:font-bold [&_strong]:text-white
                                            [&_blockquote]:border-l-4 [&_blockquote]:border-blue-500 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-slate-400 [&_blockquote]:my-3
                                            [&_hr]:border-slate-700 [&_hr]:my-4
                                            [&_a]:text-blue-400 [&_a]:underline">
                                            <ReactMarkdown
                                                remarkPlugins={[remarkGfm]}
                                                components={{
                                                    code({ children, className, ...props }) {
                                                        const isBlock = Boolean(className);

                                                        return (
                                                            <code
                                                                className={
                                                                    isBlock
                                                                        ? "block text-sm text-blue-200 font-mono"
                                                                        : "bg-slate-800 text-blue-300 px-1.5 py-0.5 rounded font-mono text-xs"
                                                                }
                                                                {...props}
                                                            >
                                                                {children}
                                                            </code>
                                                        );
                                                    },
                                                    pre({ children }) {
                                                        return (
                                                            <pre className="bg-[#020617] border border-slate-700 rounded-xl p-4 overflow-x-auto my-4">
                                                                {children}
                                                            </pre>
                                                        );
                                                    },
                                                    table({ children }) {
                                                        return (
                                                            <div className="overflow-x-auto my-4">
                                                                <table className="w-full border-collapse border border-slate-700 text-sm">
                                                                    {children}
                                                                </table>
                                                            </div>
                                                        );
                                                    },
                                                    th({ children }) {
                                                        return (
                                                            <th className="border border-slate-700 bg-slate-800 px-3 py-2 text-left text-white">
                                                                {children}
                                                            </th>
                                                        );
                                                    },
                                                    td({ children }) {
                                                        return (
                                                            <td className="border border-slate-700 px-3 py-2">
                                                                {children}
                                                            </td>
                                                        );
                                                    }
                                                }}
                                            >
                                                {cleanMarkdown(message.content)}
                                            </ReactMarkdown>
                                        </div>
                                    )}
                                </div>

                                {message.role === "user" && (
                                    <div className="w-8 h-8 shrink-0 rounded-full bg-slate-700 flex items-center justify-center">
                                        <User size={16} className="text-white" />
                                    </div>
                                )}
                            </div>
                        ))}

                        {/* Loading Indicator */}
                        {loading && (
                            <div className="flex gap-3">
                                <div className="w-8 h-8 shrink-0 rounded-full bg-blue-600/20 flex items-center justify-center">
                                    <Bot size={18} className="text-blue-400" />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-blue-400 mb-2">
                                        CodePilot AI
                                    </p>

                                    <div className="flex items-center gap-2 text-sm text-slate-400">
                                        <span className="animate-pulse">
                                            Thinking...
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div ref={chatEndRef} />
                    </div>
                </div>
            </div>

            {/* Message Input */}
            <div className="shrink-0 border-t border-slate-800 p-5">
                <div className="max-w-3xl mx-auto">
                    <div className="flex items-end gap-3 bg-[#1e293b] border border-slate-700 focus-within:border-blue-500 rounded-2xl p-3">

                        <textarea
                            rows="1"
                            value={input}
                            onChange={(event) => setInput(event.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Ask a coding question..."
                            disabled={loading}
                            className="flex-1 bg-transparent resize-none outline-none text-sm text-white placeholder:text-slate-500 py-2 max-h-32 disabled:opacity-50"
                        />

                        <button
                            onClick={sendMessage}
                            disabled={!input.trim() || loading}
                            className="p-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:cursor-not-allowed rounded-xl text-white transition"
                        >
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
