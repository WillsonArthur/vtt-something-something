"use client";

import type { ChatMessage as ChatMessageType } from "@/types";

interface ChatMessageProps {
	message: ChatMessageType;
}

export function ChatMessage({ message }: ChatMessageProps) {
	const time = new Date(message.timestamp).toLocaleTimeString("pt-BR", {
		hour: "2-digit",
		minute: "2-digit",
	});

	return (
		<div
			className={`rounded px-3 py-2 ${
				message.isPrivate
					? "border-l-2 border-muted-foreground/30 bg-muted/30 italic"
					: ""
			}`}
		>
			<div className="flex items-baseline gap-2">
				<span className="text-sm font-semibold">{message.senderName}</span>
				<span className="text-xs text-muted-foreground">{time}</span>
				{message.isPrivate && (
					<span className="text-xs text-muted-foreground">(whisper)</span>
				)}
			</div>
			<p className="text-sm">{message.content}</p>
		</div>
	);
}
