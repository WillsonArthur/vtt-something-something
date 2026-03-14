"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toggle } from "@/components/ui/toggle";
import { useDiceRoller } from "@/hooks/use-dice-roller";
import { DEFAULT_DIFFICULTY } from "@/lib/constants/vtm";
import { useSessionStore } from "@/stores/session-store";

export function DiceRoller() {
	const [pool, setPool] = useState(1);
	const [difficulty, setDifficulty] = useState(DEFAULT_DIFFICULTY);
	const [specialty, setSpecialty] = useState(false);
	const [isPrivate, setIsPrivate] = useState(false);
	const { roll } = useDiceRoller();
	const currentUser = useSessionStore((s) => s.currentUser);

	if (!currentUser) return null;

	function handleRoll() {
		if (pool <= 0) return;
		roll({ pool, difficulty, specialtyEnabled: specialty, isPrivate });
	}

	return (
		<div className="flex flex-col gap-3 border-b border-border p-3">
			<div className="flex items-center gap-2">
				<div className="flex-1">
					<label className="mb-1 block text-xs text-muted-foreground">
						Pool
					</label>
					<div className="flex items-center gap-1">
						<Button
							variant="outline"
							size="sm"
							className="h-8 w-8 p-0"
							onClick={() => setPool(Math.max(1, pool - 1))}
						>
							-
						</Button>
						<Input
							type="number"
							min={1}
							max={20}
							value={pool}
							onChange={(e) =>
								setPool(Math.max(1, Number.parseInt(e.target.value) || 1))
							}
							className="h-8 w-14 text-center"
						/>
						<Button
							variant="outline"
							size="sm"
							className="h-8 w-8 p-0"
							onClick={() => setPool(Math.min(20, pool + 1))}
						>
							+
						</Button>
					</div>
				</div>

				<div>
					<label className="mb-1 block text-xs text-muted-foreground">
						Dif.
					</label>
					<Input
						type="number"
						min={2}
						max={10}
						value={difficulty}
						onChange={(e) =>
							setDifficulty(
								Math.max(2, Math.min(10, Number.parseInt(e.target.value) || 6)),
							)
						}
						className="h-8 w-14 text-center"
					/>
				</div>
			</div>

			<div className="flex items-center gap-2">
				<Toggle
					size="sm"
					pressed={specialty}
					onPressedChange={setSpecialty}
					className="text-xs"
				>
					Especialidade
				</Toggle>
				{currentUser.role === "dm" && (
					<Toggle
						size="sm"
						pressed={isPrivate}
						onPressedChange={setIsPrivate}
						className="text-xs"
					>
						Privado
					</Toggle>
				)}
			</div>

			<Button onClick={handleRoll} className="w-full">
				Rolar {pool}d10
			</Button>
		</div>
	);
}
