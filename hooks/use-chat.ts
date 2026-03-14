import { useChatStore } from "@/stores/chat-store";
import { useSessionStore } from "@/stores/session-store";

export function useChat() {
	const currentUser = useSessionStore((s) => s.currentUser);
	const addMessage = useChatStore((s) => s.addMessage);
	const getVisibleMessages = useChatStore((s) => s.getVisibleMessages);

	function sendMessage(
		content: string,
		isPrivate = false,
		recipientId?: string,
	) {
		if (!currentUser || !content.trim()) return;

		addMessage({
			id: crypto.randomUUID(),
			senderId: currentUser.id,
			senderName: currentUser.name,
			content: content.trim(),
			isPrivate,
			recipientId,
			timestamp: new Date(),
		});
	}

	const visibleMessages = currentUser
		? getVisibleMessages(currentUser.id, currentUser.role)
		: [];

	return { sendMessage, visibleMessages };
}
