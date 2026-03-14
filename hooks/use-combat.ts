import { useCombatStore } from "@/stores/combat-store";
import { useSessionStore } from "@/stores/session-store";

export function useCombat() {
	const combat = useCombatStore((s) => s.combat);
	const startCombat = useCombatStore((s) => s.startCombat);
	const stopCombat = useCombatStore((s) => s.stopCombat);
	const nextTurn = useCombatStore((s) => s.nextTurn);
	const previousTurn = useCombatStore((s) => s.previousTurn);
	const pauseCombat = useCombatStore((s) => s.pauseCombat);
	const resumeCombat = useCombatStore((s) => s.resumeCombat);
	const removeParticipant = useCombatStore((s) => s.removeParticipant);
	const currentUser = useSessionStore((s) => s.currentUser);

	const currentParticipant = combat.order[combat.currentIndex] ?? null;
	const isDm = currentUser?.role === "dm";
	const isActive = combat.status === "active";

	return {
		combat,
		currentParticipant,
		isDm,
		isActive,
		startCombat,
		stopCombat,
		nextTurn,
		previousTurn,
		pauseCombat,
		resumeCombat,
		removeParticipant,
	};
}
