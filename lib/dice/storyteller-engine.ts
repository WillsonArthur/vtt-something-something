import { CRITICAL_VALUE, DEFAULT_DIFFICULTY } from "@/lib/constants/vtm";
import type { DiceRollResult } from "@/types";

export interface StorytellerRollOptions {
	pool: number;
	difficulty?: number;
	specialtyEnabled?: boolean;
	randomFn?: () => number;
}

export interface StorytellerRollOutput {
	dice: DiceRollResult[];
	successes: number;
	failures: number;
	isBotch: boolean;
	netSuccesses: number;
}

/** Rola uma pool de d10s usando regras do Storyteller (VTM) */
export function rollStorytellerPool(
	options: StorytellerRollOptions,
): StorytellerRollOutput {
	const {
		pool,
		difficulty = DEFAULT_DIFFICULTY,
		specialtyEnabled = false,
		randomFn = Math.random,
	} = options;

	if (pool <= 0) {
		return {
			dice: [],
			successes: 0,
			failures: 0,
			isBotch: false,
			netSuccesses: 0,
		};
	}

	const dice: DiceRollResult[] = [];
	let rawSuccesses = 0;
	let ones = 0;

	for (let i = 0; i < pool; i++) {
		const value = Math.floor(randomFn() * 10) + 1;
		const isSuccess = value >= difficulty;
		const isCritical = value === CRITICAL_VALUE;

		if (isSuccess) {
			rawSuccesses += isCritical && specialtyEnabled ? 2 : 1;
		}

		if (value === 1) {
			ones++;
		}

		dice.push({ die: "d10", value, isSuccess, isCritical });
	}

	const netSuccesses = Math.max(0, rawSuccesses - ones);
	const isBotch = rawSuccesses === 0 && ones > 0;

	return {
		dice,
		successes: netSuccesses,
		failures: ones,
		isBotch,
		netSuccesses,
	};
}
