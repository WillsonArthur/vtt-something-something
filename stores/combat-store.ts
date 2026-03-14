import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CombatTurn } from "@/types";

interface CombatState {
	combat: CombatTurn;
	startCombat: (order: string[]) => void;
	stopCombat: () => void;
	pauseCombat: () => void;
	resumeCombat: () => void;
	nextTurn: () => void;
	previousTurn: () => void;
	removeParticipant: (name: string) => void;
}

const INITIAL_COMBAT: CombatTurn = {
	currentIndex: 0,
	order: [],
	round: 0,
	status: "idle",
};

export const useCombatStore = create<CombatState>()(
	persist(
		(set) => ({
			combat: INITIAL_COMBAT,

			startCombat: (order) =>
				set({
					combat: { currentIndex: 0, order, round: 1, status: "active" },
				}),

			stopCombat: () => set({ combat: INITIAL_COMBAT }),

			pauseCombat: () =>
				set((state) => ({
					combat: { ...state.combat, status: "paused" },
				})),

			resumeCombat: () =>
				set((state) => ({
					combat: { ...state.combat, status: "active" },
				})),

			nextTurn: () =>
				set((state) => {
					const { combat } = state;
					if (combat.order.length === 0) return state;

					const nextIndex = combat.currentIndex + 1;
					const wraps = nextIndex >= combat.order.length;

					return {
						combat: {
							...combat,
							currentIndex: wraps ? 0 : nextIndex,
							round: wraps ? combat.round + 1 : combat.round,
						},
					};
				}),

			previousTurn: () =>
				set((state) => {
					const { combat } = state;
					if (combat.order.length === 0) return state;

					const prevIndex = combat.currentIndex - 1;
					const wraps = prevIndex < 0;

					return {
						combat: {
							...combat,
							currentIndex: wraps ? combat.order.length - 1 : prevIndex,
							round: wraps ? Math.max(1, combat.round - 1) : combat.round,
						},
					};
				}),

			removeParticipant: (name) =>
				set((state) => {
					const newOrder = state.combat.order.filter((n) => n !== name);
					return {
						combat: {
							...state.combat,
							order: newOrder,
							currentIndex: Math.min(
								state.combat.currentIndex,
								Math.max(0, newOrder.length - 1),
							),
						},
					};
				}),
		}),
		{ name: "vtt-combat" },
	),
);
