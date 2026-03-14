"use client";

import { Badge } from "@/components/ui/badge";
import { useSessionStore } from "@/stores/session-store";
import type { DiceRollResult, RollResult } from "@/types";

function getDieVariant(die: DiceRollResult) {
	if (die.isSuccess) return "default" as const;
	if (die.value === 1) return "destructive" as const;
	return "secondary" as const;
}

function RollResultLabel({ roll }: { roll: RollResult }) {
	if (roll.isBotch) {
		return <span className="font-bold text-destructive">Falha Critica!</span>;
	}

	if (roll.successes === 0) {
		return <span className="text-muted-foreground">Falha</span>;
	}

	return (
		<span className="font-medium text-green-400">
			{roll.successes} {roll.successes === 1 ? "sucesso" : "sucessos"}
		</span>
	);
}

interface DiceRollEntryProps {
	roll: RollResult;
}

export function DiceRollEntry({ roll }: DiceRollEntryProps) {
	const users = useSessionStore((s) => s.users);
	const rollerName =
		users.find((u) => u.id === roll.roller)?.name ?? roll.roller;

	return (
		<div
			className={`rounded-md border p-3 ${
				roll.isPrivate
					? "border-muted bg-muted/30 italic"
					: "border-border bg-card"
			}`}
		>
			<div className="mb-1 flex items-center justify-between">
				<span className="text-sm font-medium">{rollerName}</span>
				<span className="text-xs text-muted-foreground">
					dif. {roll.difficulty}
					{roll.isPrivate && " (privado)"}
				</span>
			</div>

			<div className="mb-2 flex flex-wrap gap-1">
				{roll.dice.map((die, i) => (
					<Badge
						key={`${roll.id}-${i}`}
						variant={getDieVariant(die)}
						className={`min-w-[28px] justify-center font-mono text-xs ${
							die.isCritical ? "ring-1 ring-yellow-400" : ""
						}`}
					>
						{die.value}
					</Badge>
				))}
			</div>

			<div className="text-sm">
				<RollResultLabel roll={roll} />
			</div>
		</div>
	);
}
