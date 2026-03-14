"use client";

import { Button } from "@/components/ui/button";

interface CombatParticipantProps {
	name: string;
	isActive: boolean;
	isDm: boolean;
	onRemove: () => void;
}

export function CombatParticipant({
	name,
	isActive,
	isDm,
	onRemove,
}: CombatParticipantProps) {
	return (
		<div
			className={`flex items-center justify-between rounded px-3 py-2 text-sm ${
				isActive
					? "bg-primary/10 font-semibold text-primary ring-1 ring-primary/30"
					: "text-muted-foreground"
			}`}
		>
			<span>
				{isActive && "▶ "}
				{name}
			</span>
			{isDm && (
				<Button
					variant="ghost"
					size="sm"
					className="h-6 w-6 p-0 text-destructive/60 hover:text-destructive"
					onClick={onRemove}
				>
					✕
				</Button>
			)}
		</div>
	);
}
