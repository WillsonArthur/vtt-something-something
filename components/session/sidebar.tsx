"use client";

import { ChatPanel } from "@/components/chat/chat-panel";
import { DiceRollLog } from "@/components/dice/dice-roll-log";
import { DiceRoller } from "@/components/dice/dice-roller";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function Sidebar() {
	return (
		<div className="flex h-full flex-col border-l border-border bg-card/50">
			<Tabs defaultValue="dice" className="flex h-full flex-col">
				<TabsList className="w-full rounded-none border-b border-border">
					<TabsTrigger value="dice" className="flex-1">
						Dados
					</TabsTrigger>
					<TabsTrigger value="chat" className="flex-1">
						Chat
					</TabsTrigger>
				</TabsList>

				<TabsContent value="dice" className="mt-0 flex-1 overflow-hidden">
					<div className="flex h-full flex-col">
						<DiceRoller />
						<div className="flex-1 overflow-hidden">
							<DiceRollLog />
						</div>
					</div>
				</TabsContent>

				<TabsContent value="chat" className="mt-0 flex-1 overflow-hidden">
					<ChatPanel />
				</TabsContent>
			</Tabs>
		</div>
	);
}
