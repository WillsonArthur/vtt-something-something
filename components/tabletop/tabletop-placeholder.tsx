"use client";

import { useRef } from "react";
import { GridCanvas } from "@/components/tabletop/grid-canvas";
import { MapToolbar } from "@/components/tabletop/map-toolbar";
import { useMap } from "@/hooks/use-map";

export function TabletopPlaceholder() {
	const {
		gridConfig,
		tokens,
		selectedTokenIds,
		isDm,
		canSeeMap,
		canMoveToken,
		moveToken,
		toggleTokenSelection,
		removeToken,
	} = useMap();

	const canvasRef = useRef<HTMLCanvasElement | null>(null);

	function handleExportPng() {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const link = document.createElement("a");
		link.download = "mapa-vtt.png";
		link.href = canvas.toDataURL("image/png");
		link.click();
	}

	if (!canSeeMap) {
		return (
			<div className="flex h-full w-full items-center justify-center rounded-lg border border-border bg-card">
				<div className="text-center">
					<p className="text-2xl font-bold text-muted-foreground">
						Aguardando o Mestre
					</p>
					<p className="text-sm text-muted-foreground/60">
						O mapa sera revelado em breve
					</p>
				</div>
			</div>
		);
	}

	return (
		<div className="flex h-full flex-col gap-2">
			{isDm && <MapToolbar onExportPng={handleExportPng} />}
			<div className="flex-1 overflow-auto">
				<GridCanvas
					gridConfig={gridConfig}
					tokens={tokens}
					selectedTokenIds={selectedTokenIds}
					isDm={isDm}
					canMoveToken={canMoveToken}
					onMoveToken={moveToken}
					onSelectToken={toggleTokenSelection}
					onRemoveToken={removeToken}
					canvasRef={canvasRef}
				/>
			</div>
		</div>
	);
}
