import { useState } from "react";

const API_URL =
    import.meta.env.VITE_API_URL || "https://yogifyai.onrender.com";

function ChatAssistant({ isOpen, setIsOpen }) {
    const [messages, setMessages] = useState([
        {
            role: "assistant",
            text: "Namaste! Main Yogify AI hoon. Yoga ya wellness ke baare mein kuch bhi pooch sakte hain.",
        },
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const sendMessage = async (event) => {
        event.preventDefault();

        const message = input.trim();
        if (!message || loading) return;

        setMessages((previous) => [
            ...previous,
            { role: "user", text: message },
        ]);
        setInput("");
        setLoading(true);

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(`${API_URL}/api/chat`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ message }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Chat request failed.");
            }

            setMessages((previous) => [
                ...previous,
                {
                    role: "assistant",
                    text: data.reply || "Sorry, abhi response nahi mila.",
                },
            ]);
        } catch (error) {
            setMessages((previous) => [
                ...previous,
                {
                    role: "assistant",
                    text: error.message || "Server se connect nahi ho paya.",
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-4 right-4 z-[60] sm:bottom-6 sm:right-6">
            {isOpen && (
                <section className="mb-3 flex h-[min( min(600px,calc(100dvh-110px)),520px)] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-[#e4eae2] bg-white shadow-2xl">
                    {/* Chat header */}
                    <div className="flex items-center justify-between bg-[#315b45] px-4 py-4 text-white">
                        <div>
                            <h2 className="font-bold">💬 Yogify AI Assistant</h2>
                            <p className="mt-1 text-xs text-[#e0ebdc]">
                                Yoga and wellness assistant
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            aria-label="Close chat"
                            className="rounded-full px-3 py-1 text-xl hover:bg-white/15"
                        >
                            ×
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto bg-[#f8faf7] p-3">
                        {messages.map((item, index) => (
                            <div
                                key={index}
                                className={`flex ${
                                    item.role === "user"
                                        ? "justify-end"
                                        : "justify-start"
                                }`}
                            >
                                <div
                                    className={`max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-3 py-2 text-sm leading-5 ${
                                        item.role === "user"
                                            ? "rounded-br-sm bg-[#315b45] text-white"
                                            : "rounded-bl-sm border border-[#e4eae2] bg-white text-[#20382d]"
                                    }`}
                                >
                                    {item.text}
                                </div>
                            </div>
                        ))}

                        {loading && (
                            <p className="text-xs text-[#718075]">
                                Yogify AI is thinking...
                            </p>
                        )}
                    </div>

                    {/* Message input */}
                    <form
                        onSubmit={sendMessage}
                        className="flex gap-2 border-t border-[#e4eae2] bg-white p-3"
                    >
                        <input
                            value={input}
                            onChange={(event) => setInput(event.target.value)}
                            placeholder="Ask Yogify something..."
                            aria-label="Message Yogify AI"
                            className="min-w-0 flex-1 rounded-full border border-[#dce5da] px-3 py-2 text-sm outline-none focus:border-[#6b9569]"
                        />

                        <button
                            type="submit"
                            disabled={loading || !input.trim()}
                            className="rounded-full bg-[#315b45] px-4 py-2 text-sm font-semibold text-white hover:bg-[#244633] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Send
                        </button>
                    </form>
                </section>
            )}

            {/* Floating chat button */}
            <button
                type="button"
                onClick={() => setIsOpen((previous) => !previous)}
                aria-label={isOpen ? "Close Yogify chat" : "Open Yogify chat"}
                className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#315b45] text-2xl text-white shadow-lg transition hover:scale-105 hover:bg-[#244633] sm:h-16 sm:w-16"
            >
                {isOpen ? "×" : "💬"}
            </button>
        </div>
    );
}

export default ChatAssistant;