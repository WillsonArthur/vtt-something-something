"use client";

import { CombatTracker } from "@/components/combat/combat-tracker";
import { Sidebar } from "@/components/session/sidebar";
import { TabletopPlaceholder } from "@/components/tabletop/tabletop-placeholder";

export function SessionLayout() {
	return (
		<div className="grid h-screen grid-cols-1 md:grid-cols-[1fr_380px]">
			<div className="relative flex flex-col gap-4 overflow-hidden p-4">
				<div className="flex-1">
					<TabletopPlaceholder />
				</div>
				<div className="shrink-0">
					<CombatTracker />
				</div>
			</div>

			<div className="h-screen overflow-hidden max-md:h-[50vh]">
				<Sidebar />
			</div>
		</div>
	);
}
