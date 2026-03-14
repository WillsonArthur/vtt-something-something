"use client";

import { JoinDialog } from "@/components/session/join-dialog";
import { SessionLayout } from "@/components/session/session-layout";
import { useSessionStore } from "@/stores/session-store";

export default function SessionPage() {
	const currentUser = useSessionStore((s) => s.currentUser);

	return (
		<>
			<JoinDialog />
			{currentUser && <SessionLayout />}
		</>
	);
}
