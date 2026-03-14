import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { RollResult, UserRole } from "@/types";

interface DiceState {
	rolls: RollResult[];
	addRoll: (roll: RollResult) => void;
	clearRolls: () => void;
	getVisibleRolls: (userId: string, role: UserRole) => RollResult[];
}

export const useDiceStore = create<DiceState>()(
	persist(
		(set, get) => ({
			rolls: [],

			addRoll: (roll) =>
				set((state) => ({
					rolls: [roll, ...state.rolls],
				})),

			clearRolls: () => set({ rolls: [] }),

			getVisibleRolls: (userId, role) => {
				const { rolls } = get();
				if (role === "dm") return rolls;
				return rolls.filter((r) => !r.isPrivate || r.roller === userId);
			},
		}),
		{ name: "vtt-dice" },
	),
);
