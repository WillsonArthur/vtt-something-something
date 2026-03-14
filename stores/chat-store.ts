import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ChatMessage, UserRole } from "@/types";

interface ChatState {
	messages: ChatMessage[];
	addMessage: (message: ChatMessage) => void;
	clearMessages: () => void;
	getVisibleMessages: (userId: string, role: UserRole) => ChatMessage[];
}

export const useChatStore = create<ChatState>()(
	persist(
		(set, get) => ({
			messages: [],

			addMessage: (message) =>
				set((state) => ({
					messages: [...state.messages, message],
				})),

			clearMessages: () => set({ messages: [] }),

			getVisibleMessages: (userId, role) => {
				const { messages } = get();
				if (role === "dm") return messages;
				return messages.filter(
					(m) =>
						!m.isPrivate || m.senderId === userId || m.recipientId === userId,
				);
			},
		}),
		{ name: "vtt-chat" },
	),
);
