"use client";

import { useEffect, useRef, useState } from "react";
import { ChatMessage } from "@/components/chat/chat-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Toggle } from "@/components/ui/toggle";
import { useChat } from "@/hooks/use-chat";
import { useChatStore } from "@/stores/chat-store";
import { useSessionStore } from "@/stores/session-store";

export function ChatPanel() {
	const [input, setInput] = useState("");
	const [whisper, setWhisper] = useState(false);
	const { sendMessage, visibleMessages } = useChat();
	const currentUser = useSessionStore((s) => s.currentUser);
	const bottomRef = useRef<HTMLDivElement>(null);
	const messages = useChatStore((s) => s.messages);

	useEffect(() => {
		bottomRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [messages]);

	if (!currentUser) return null;

	function handleSend() {
		if (!input.trim()) return;
		sendMessage(input, whisper);
		setInput("");
	}

	function handleKeyDown(e: React.KeyboardEvent) {
		if (e.key === "Enter" && !e.shiftKey) {
			e.preventDefault();
			handleSend();
		}
	}

	return (
		<div className="flex h-full flex-col">
			<ScrollArea className="flex-1">
				<div className="flex flex-col gap-1 p-2">
					{visibleMessages.length === 0 ? (
						<p className="py-8 text-center text-sm text-muted-foreground">
							Nenhuma mensagem ainda
						</p>
					) : (
						visibleMessages.map((msg) => (
							<ChatMessage key={msg.id} message={msg} />
						))
					)}
					<div ref={bottomRef} />
				</div>
			</ScrollArea>

			<div className="flex items-center gap-2 border-t border-border p-2">
				{currentUser.role === "dm" && (
					<Toggle
						size="sm"
						pressed={whisper}
						onPressedChange={setWhisper}
						className="shrink-0 text-xs"
					>
						W
					</Toggle>
				)}
				<Input
					value={input}
					onChange={(e) => setInput(e.target.value)}
					onKeyDown={handleKeyDown}
					placeholder={whisper ? "Whisper..." : "Mensagem..."}
					className="h-8 flex-1"
				/>
				<Button size="sm" onClick={handleSend} className="h-8">
					Enviar
				</Button>
			</div>
		</div>
	);
}
