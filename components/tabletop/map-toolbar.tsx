"use client";

import { useState } from "react";
import { TokenFormDialog } from "@/components/tabletop/token-form-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMap } from "@/hooks/use-map";
import { useCombatStore } from "@/stores/combat-store";

interface MapToolbarProps {
	onExportPng: () => void;
}

export function MapToolbar({ onExportPng }: MapToolbarProps) {
	const {
		gridConfig,
		visibility,
		selectedTokens,
		isDm,
		setGridConfig,
		setVisibility,
		clearSelection,
		clearMap,
	} = useMap();

	const startCombat = useCombatStore((s) => s.startCombat);
	const combatStatus = useCombatStore((s) => s.combat.status);
	const [showGridConfig, setShowGridConfig] = useState(false);

	if (!isDm) return null;

	function handleStartCombat() {
		const names = selectedTokens.map((t) => t.name);
		if (names.length >= 2) {
			startCombat(names);
			clearSelection();
		}
	}

	return (
		<div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card/80 p-2">
			<Button
				size="sm"
				variant={visibility === "revealed" ? "default" : "secondary"}
				onClick={() =>
					setVisibility(visibility === "private" ? "revealed" : "private")
				}
			>
				{visibility === "private" ? "Privado" : "Revelado"}
			</Button>

			<TokenFormDialog />

			{selectedTokens.length >= 2 && combatStatus === "idle" && (
				<Button size="sm" onClick={handleStartCombat}>
					Combate ({selectedTokens.length})
				</Button>
			)}

			{selectedTokens.length > 0 && (
				<Button size="sm" variant="ghost" onClick={clearSelection}>
					Limpar selecao
				</Button>
			)}

			<Button size="sm" variant="outline" onClick={onExportPng}>
				Exportar PNG
			</Button>

			<Button
				size="sm"
				variant="ghost"
				onClick={() => setShowGridConfig(!showGridConfig)}
			>
				Grid
			</Button>

			{showGridConfig && (
				<div className="flex w-full items-center gap-2 border-t border-border pt-2">
					<label className="text-xs text-muted-foreground">Largura</label>
					<Input
						type="number"
						min={5}
						max={50}
						value={gridConfig.width}
						onChange={(e) =>
							setGridConfig({
								width: Math.max(5, Number.parseInt(e.target.value) || 20),
							})
						}
						className="h-7 w-16 text-center text-xs"
					/>
					<label className="text-xs text-muted-foreground">Altura</label>
					<Input
						type="number"
						min={5}
						max={50}
						value={gridConfig.height}
						onChange={(e) =>
							setGridConfig({
								height: Math.max(5, Number.parseInt(e.target.value) || 15),
							})
						}
						className="h-7 w-16 text-center text-xs"
					/>
					<label className="text-xs text-muted-foreground">Celula</label>
					<Input
						type="number"
						min={20}
						max={80}
						value={gridConfig.cellSize}
						onChange={(e) =>
							setGridConfig({
								cellSize: Math.max(20, Number.parseInt(e.target.value) || 40),
							})
						}
						className="h-7 w-16 text-center text-xs"
					/>
					<Input
						value={gridConfig.backgroundImageUrl ?? ""}
						onChange={(e) =>
							setGridConfig({
								backgroundImageUrl: e.target.value || undefined,
							})
						}
						placeholder="URL fundo..."
						className="h-7 flex-1 text-xs"
					/>
					<Button
						size="sm"
						variant="destructive"
						onClick={clearMap}
						className="text-xs"
					>
						Limpar Mapa
					</Button>
				</div>
			)}
		</div>
	);
}
