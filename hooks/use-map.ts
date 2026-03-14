import { useMapStore } from "@/stores/map-store";
import { useSessionStore } from "@/stores/session-store";

export function useMap() {
	const currentUser = useSessionStore((s) => s.currentUser);
	const gridConfig = useMapStore((s) => s.gridConfig);
	const tokens = useMapStore((s) => s.tokens);
	const visibility = useMapStore((s) => s.visibility);
	const selectedTokenIds = useMapStore((s) => s.selectedTokenIds);

	const setGridConfig = useMapStore((s) => s.setGridConfig);
	const addToken = useMapStore((s) => s.addToken);
	const removeToken = useMapStore((s) => s.removeToken);
	const moveToken = useMapStore((s) => s.moveToken);
	const setVisibility = useMapStore((s) => s.setVisibility);
	const toggleTokenSelection = useMapStore((s) => s.toggleTokenSelection);
	const clearSelection = useMapStore((s) => s.clearSelection);
	const clearMap = useMapStore((s) => s.clearMap);

	const isDm = currentUser?.role === "dm";
	const canSeeMap = isDm || visibility === "revealed";

	function canMoveToken(tokenOwnerId: string): boolean {
		if (!currentUser) return false;
		if (isDm) return true;
		return tokenOwnerId === currentUser.id;
	}

	const selectedTokens = tokens.filter((t) => selectedTokenIds.includes(t.id));

	return {
		gridConfig,
		tokens,
		visibility,
		selectedTokenIds,
		selectedTokens,
		isDm,
		canSeeMap,
		canMoveToken,
		setGridConfig,
		addToken,
		removeToken,
		moveToken,
		setVisibility,
		toggleTokenSelection,
		clearSelection,
		clearMap,
	};
}
