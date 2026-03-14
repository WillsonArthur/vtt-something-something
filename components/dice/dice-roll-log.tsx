"use client";

import { DiceRollEntry } from "@/components/dice/dice-roll-entry";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useDiceStore } from "@/stores/dice-store";
import { useSessionStore } from "@/stores/session-store";

export function DiceRollLog() {
	const currentUser = useSessionStore((s) => s.currentUser);
	const getVisibleRolls = useDiceStore((s) => s.getVisibleRolls);

	if (!currentUser) return null;

	const rolls = getVisibleRolls(currentUser.id, currentUser.role);

	return (
		<ScrollArea className="h-full">
			<div className="flex flex-col gap-2 p-2">
				{rolls.length === 0 ? (
					<p className="py-8 text-center text-sm text-muted-foreground">
						Nenhuma rolagem ainda
					</p>
				) : (
					rolls.map((roll) => <DiceRollEntry key={roll.id} roll={roll} />)
				)}
			</div>
		</ScrollArea>
	);
}
