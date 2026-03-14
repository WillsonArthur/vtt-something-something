"use client";

import { useState } from "react";
import { CombatParticipant } from "@/components/combat/combat-participant";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCombat } from "@/hooks/use-combat";
import { useMapStore } from "@/stores/map-store";

export function CombatTracker() {
	const {
		combat,
		isDm,
		isActive,
		startCombat,
		stopCombat,
		nextTurn,
		previousTurn,
		pauseCombat,
		resumeCombat,
		removeParticipant,
	} = useCombat();

	const [participantInput, setParticipantInput] = useState("");
	const tokens = useMapStore((s) => s.tokens);
	const selectedTokenIds = useMapStore((s) => s.selectedTokenIds);
	const clearSelection = useMapStore((s) => s.clearSelection);

	function handleStart() {
		const names = participantInput
			.split(",")
			.map((n) => n.trim())
			.filter(Boolean);
		if (names.length >= 2) {
			startCombat(names);
			setParticipantInput("");
		}
	}

	const selectedNames = tokens
		.filter((t) => selectedTokenIds.includes(t.id))
		.map((t) => t.name);

	function handleStartFromTokens() {
		if (selectedNames.length >= 2) {
			startCombat(selectedNames);
			clearSelection();
		}
	}

	if (combat.status === "idle") {
		if (!isDm) return null;

		return (
			<div className="rounded-lg border border-border bg-card p-4">
				<h3 className="mb-3 text-sm font-semibold">Iniciar Combate</h3>

				{selectedNames.length >= 2 && (
					<Button
						size="sm"
						className="mb-2 w-full"
						onClick={handleStartFromTokens}
					>
						Usar Tokens Selecionados ({selectedNames.length})
					</Button>
				)}

				<Input
					value={participantInput}
					onChange={(e) => setParticipantInput(e.target.value)}
					placeholder="Ou nomes separados por virgula..."
					className="mb-2"
				/>
				<Button
					size="sm"
					variant="outline"
					onClick={handleStart}
					disabled={
						participantInput.split(",").filter((n) => n.trim()).length < 2
					}
				>
					Iniciar Manual
				</Button>
			</div>
		);
	}

	return (
		<div className="rounded-lg border border-border bg-card p-4">
			<div className="mb-3 flex items-center justify-between">
				<h3 className="text-sm font-semibold">
					Combate - Rodada {combat.round}
				</h3>
				{combat.status === "paused" && (
					<span className="text-xs text-yellow-400">Pausado</span>
				)}
			</div>

			<div className="mb-3 flex flex-col gap-1">
				{combat.order.map((name, index) => (
					<CombatParticipant
						key={name}
						name={name}
						isActive={index === combat.currentIndex && isActive}
						isDm={isDm}
						onRemove={() => removeParticipant(name)}
					/>
				))}
			</div>

			{isDm && (
				<div className="flex gap-2">
					<Button size="sm" variant="outline" onClick={previousTurn}>
						Anterior
					</Button>
					<Button size="sm" onClick={nextTurn} disabled={!isActive}>
						Proximo
					</Button>
					{isActive ? (
						<Button size="sm" variant="secondary" onClick={pauseCombat}>
							Pausar
						</Button>
					) : (
						<Button size="sm" variant="secondary" onClick={resumeCombat}>
							Retomar
						</Button>
					)}
					<Button size="sm" variant="destructive" onClick={stopCombat}>
						Encerrar
					</Button>
				</div>
			)}
		</div>
	);
}
