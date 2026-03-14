import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { GridConfig, MapToken, MapVisibility } from "@/types";

interface MapState {
	gridConfig: GridConfig;
	tokens: MapToken[];
	visibility: MapVisibility;
	selectedTokenIds: string[];

	setGridConfig: (config: Partial<GridConfig>) => void;
	addToken: (token: MapToken) => void;
	removeToken: (tokenId: string) => void;
	moveToken: (tokenId: string, x: number, y: number) => void;
	updateToken: (tokenId: string, updates: Partial<MapToken>) => void;
	setVisibility: (visibility: MapVisibility) => void;
	toggleTokenSelection: (tokenId: string) => void;
	clearSelection: () => void;
	clearMap: () => void;
}

const DEFAULT_GRID: GridConfig = {
	width: 20,
	height: 15,
	cellSize: 40,
};

export const useMapStore = create<MapState>()(
	persist(
		(set) => ({
			gridConfig: DEFAULT_GRID,
			tokens: [],
			visibility: "private",
			selectedTokenIds: [],

			setGridConfig: (config) =>
				set((state) => ({
					gridConfig: { ...state.gridConfig, ...config },
				})),

			addToken: (token) =>
				set((state) => ({
					tokens: [...state.tokens, token],
				})),

			removeToken: (tokenId) =>
				set((state) => ({
					tokens: state.tokens.filter((t) => t.id !== tokenId),
					selectedTokenIds: state.selectedTokenIds.filter(
						(id) => id !== tokenId,
					),
				})),

			moveToken: (tokenId, x, y) =>
				set((state) => ({
					tokens: state.tokens.map((t) =>
						t.id === tokenId ? { ...t, x, y } : t,
					),
				})),

			updateToken: (tokenId, updates) =>
				set((state) => ({
					tokens: state.tokens.map((t) =>
						t.id === tokenId ? { ...t, ...updates } : t,
					),
				})),

			setVisibility: (visibility) => set({ visibility }),

			toggleTokenSelection: (tokenId) =>
				set((state) => {
					const exists = state.selectedTokenIds.includes(tokenId);
					return {
						selectedTokenIds: exists
							? state.selectedTokenIds.filter((id) => id !== tokenId)
							: [...state.selectedTokenIds, tokenId],
					};
				}),

			clearSelection: () => set({ selectedTokenIds: [] }),

			clearMap: () =>
				set({
					tokens: [],
					selectedTokenIds: [],
					visibility: "private",
				}),
		}),
		{
			name: "vtt-map",
			partialize: (state) => ({
				gridConfig: state.gridConfig,
				tokens: state.tokens,
				visibility: state.visibility,
			}),
		},
	),
);
