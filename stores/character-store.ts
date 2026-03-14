import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { DamageType, VtmCharacter } from "@/types";

interface CharacterState {
	characters: Record<string, VtmCharacter>;
	addCharacter: (character: VtmCharacter) => void;
	updateCharacter: (id: string, updates: Partial<VtmCharacter>) => void;
	removeCharacter: (id: string) => void;
	modifyHealth: (id: string, index: number, damage: DamageType) => void;
	modifyBloodPool: (id: string, delta: number) => void;
	modifyWillpower: (id: string, delta: number) => void;
}

export const useCharacterStore = create<CharacterState>()(
	persist(
		(set) => ({
			characters: {},

			addCharacter: (character) =>
				set((state) => ({
					characters: { ...state.characters, [character.id]: character },
				})),

			updateCharacter: (id, updates) =>
				set((state) => {
					const existing = state.characters[id];
					if (!existing) return state;
					return {
						characters: {
							...state.characters,
							[id]: { ...existing, ...updates },
						},
					};
				}),

			removeCharacter: (id) =>
				set((state) => {
					const { [id]: _, ...rest } = state.characters;
					return { characters: rest };
				}),

			modifyHealth: (id, index, damage) =>
				set((state) => {
					const character = state.characters[id];
					if (!character) return state;
					const healthLevels = [...character.healthLevels];
					healthLevels[index] = damage;
					return {
						characters: {
							...state.characters,
							[id]: { ...character, healthLevels },
						},
					};
				}),

			modifyBloodPool: (id, delta) =>
				set((state) => {
					const character = state.characters[id];
					if (!character) return state;
					const current = Math.max(
						0,
						Math.min(
							character.bloodPool.max,
							character.bloodPool.current + delta,
						),
					);
					return {
						characters: {
							...state.characters,
							[id]: {
								...character,
								bloodPool: { ...character.bloodPool, current },
							},
						},
					};
				}),

			modifyWillpower: (id, delta) =>
				set((state) => {
					const character = state.characters[id];
					if (!character) return state;
					const current = Math.max(
						0,
						Math.min(
							character.willpower.max,
							character.willpower.current + delta,
						),
					);
					return {
						characters: {
							...state.characters,
							[id]: {
								...character,
								willpower: { ...character.willpower, current },
							},
						},
					};
				}),
		}),
		{ name: "vtt-characters" },
	),
);
