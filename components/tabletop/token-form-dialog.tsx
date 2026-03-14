"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Toggle } from "@/components/ui/toggle";
import { useMap } from "@/hooks/use-map";
import { useSessionStore } from "@/stores/session-store";

const TOKEN_COLORS = [
	"#ef4444",
	"#f97316",
	"#eab308",
	"#22c55e",
	"#3b82f6",
	"#8b5cf6",
	"#ec4899",
	"#06b6d4",
];

export function TokenFormDialog() {
	const [open, setOpen] = useState(false);
	const [name, setName] = useState("");
	const [color, setColor] = useState(TOKEN_COLORS[0]);
	const [imageUrl, setImageUrl] = useState("");
	const [isNpc, setIsNpc] = useState(false);
	const [playerId, setPlayerId] = useState("");

	const { addToken, gridConfig } = useMap();
	const users = useSessionStore((s) => s.users);
	const players = users.filter((u) => u.role === "player");

	function handleAdd() {
		if (!name.trim()) return;

		addToken({
			id: crypto.randomUUID(),
			ownerId: isNpc ? "dm" : playerId || "dm",
			name: name.trim(),
			color,
			imageUrl: imageUrl.trim() || undefined,
			x: Math.floor(gridConfig.width / 2),
			y: Math.floor(gridConfig.height / 2),
			size: 1,
			isNpc,
		});

		setName("");
		setImageUrl("");
		setIsNpc(false);
		setPlayerId("");
		setOpen(false);
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger asChild>
				<Button size="sm" variant="outline">
					+ Token
				</Button>
			</DialogTrigger>
			<DialogContent className="sm:max-w-sm">
				<DialogHeader>
					<DialogTitle>Adicionar Token</DialogTitle>
					<DialogDescription>
						Crie um token de jogador ou criatura
					</DialogDescription>
				</DialogHeader>

				<div className="flex flex-col gap-3">
					<Input
						value={name}
						onChange={(e) => setName(e.target.value)}
						placeholder="Nome do token..."
					/>

					<div className="flex flex-wrap gap-2">
						{TOKEN_COLORS.map((c) => (
							<button
								key={c}
								type="button"
								className={`h-7 w-7 rounded-full border-2 ${
									color === c ? "border-white" : "border-transparent"
								}`}
								style={{ backgroundColor: c }}
								onClick={() => setColor(c)}
							/>
						))}
					</div>

					<Input
						value={imageUrl}
						onChange={(e) => setImageUrl(e.target.value)}
						placeholder="URL da imagem (opcional)"
					/>

					<Toggle
						size="sm"
						pressed={isNpc}
						onPressedChange={setIsNpc}
						className="w-fit"
					>
						Criatura/NPC
					</Toggle>

					{!isNpc && players.length > 0 && (
						<div>
							<label className="mb-1 block text-xs text-muted-foreground">
								Jogador dono
							</label>
							<div className="flex flex-wrap gap-1">
								{players.map((p) => (
									<Button
										key={p.id}
										size="sm"
										variant={playerId === p.id ? "default" : "outline"}
										onClick={() => setPlayerId(p.id)}
									>
										{p.name}
									</Button>
								))}
							</div>
						</div>
					)}

					<Button onClick={handleAdd} disabled={!name.trim()}>
						Adicionar
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	);
}
