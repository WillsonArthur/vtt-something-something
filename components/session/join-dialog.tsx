"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useSessionStore } from "@/stores/session-store";
import type { UserRole } from "@/types";

export function JoinDialog() {
	const [name, setName] = useState("");
	const [role, setRole] = useState<UserRole>("player");
	const currentUser = useSessionStore((s) => s.currentUser);
	const setCurrentUser = useSessionStore((s) => s.setCurrentUser);

	if (currentUser) return null;

	function handleJoin() {
		if (!name.trim()) return;
		setCurrentUser({
			id: crypto.randomUUID(),
			name: name.trim(),
			role,
		});
	}

	return (
		<Dialog open={!currentUser}>
			<DialogContent className="sm:max-w-sm" showCloseButton={false}>
				<DialogHeader>
					<DialogTitle>Entrar na Sessao</DialogTitle>
					<DialogDescription>
						Escolha seu nome e papel na mesa
					</DialogDescription>
				</DialogHeader>

				<div className="flex flex-col gap-4">
					<Input
						value={name}
						onChange={(e) => setName(e.target.value)}
						placeholder="Seu nome..."
						onKeyDown={(e) => e.key === "Enter" && handleJoin()}
					/>

					<div className="flex gap-2">
						<Button
							variant={role === "player" ? "default" : "outline"}
							className="flex-1"
							onClick={() => setRole("player")}
						>
							Jogador
						</Button>
						<Button
							variant={role === "dm" ? "default" : "outline"}
							className="flex-1"
							onClick={() => setRole("dm")}
						>
							Mestre (DM)
						</Button>
					</div>

					<Button onClick={handleJoin} disabled={!name.trim()}>
						Entrar
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	);
}
