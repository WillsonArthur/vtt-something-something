import { DEFAULT_DIFFICULTY } from "@/lib/constants/vtm";
import { rollStorytellerPool } from "@/lib/dice/storyteller-engine";
import { useDiceStore } from "@/stores/dice-store";
import { useSessionStore } from "@/stores/session-store";

interface RollOptions {
	pool: number;
	difficulty?: number;
	specialtyEnabled?: boolean;
	isPrivate?: boolean;
}

export function useDiceRoller() {
	const currentUser = useSessionStore((s) => s.currentUser);
	const addRoll = useDiceStore((s) => s.addRoll);

	function roll(options: RollOptions) {
		if (!currentUser) return null;

		const difficulty = options.difficulty ?? DEFAULT_DIFFICULTY;
		const result = rollStorytellerPool({
			pool: options.pool,
			difficulty,
			specialtyEnabled: options.specialtyEnabled,
		});

		const rollResult = {
			id: crypto.randomUUID(),
			roller: currentUser.id,
			rollerRole: currentUser.role,
			dice: result.dice,
			total: result.dice.reduce((sum, d) => sum + d.value, 0),
			successes: result.successes,
			failures: result.failures,
			isBotch: result.isBotch,
			difficulty,
			isPrivate: options.isPrivate ?? false,
			timestamp: new Date(),
		};

		addRoll(rollResult);
		return rollResult;
	}

	return { roll };
}
