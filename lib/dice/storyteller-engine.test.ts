import { describe, expect, it } from "vitest";
import { rollStorytellerPool } from "./storyteller-engine";

function createDeterministicRandom(values: number[]) {
	let index = 0;
	return () => {
		const val = values[index % values.length];
		index++;
		return val;
	};
}

/** Converte valor de face (1-10) para o range 0-1 que o randomFn espera */
function faceToRandom(face: number): number {
	return (face - 1) / 10;
}

describe("rollStorytellerPool", () => {
	it("deve retornar resultado vazio para pool 0", () => {
		const result = rollStorytellerPool({ pool: 0 });
		expect(result.dice).toHaveLength(0);
		expect(result.successes).toBe(0);
		expect(result.isBotch).toBe(false);
	});

	it("deve contar sucessos corretamente (dificuldade 6)", () => {
		const randomFn = createDeterministicRandom([
			faceToRandom(6),
			faceToRandom(7),
			faceToRandom(8),
			faceToRandom(3),
		]);

		const result = rollStorytellerPool({ pool: 4, difficulty: 6, randomFn });
		expect(result.successes).toBe(3);
		expect(result.failures).toBe(0);
		expect(result.isBotch).toBe(false);
	});

	it("deve detectar sucesso critico no 10", () => {
		const randomFn = createDeterministicRandom([faceToRandom(10)]);

		const result = rollStorytellerPool({ pool: 1, difficulty: 6, randomFn });
		expect(result.dice[0].isCritical).toBe(true);
		expect(result.dice[0].isSuccess).toBe(true);
		expect(result.successes).toBe(1);
	});

	it("deve contar 10 como 2 sucessos com specialty", () => {
		const randomFn = createDeterministicRandom([
			faceToRandom(10),
			faceToRandom(6),
		]);

		const result = rollStorytellerPool({
			pool: 2,
			difficulty: 6,
			specialtyEnabled: true,
			randomFn,
		});
		expect(result.successes).toBe(3);
	});

	it("deve detectar botch (1s sem sucessos)", () => {
		const randomFn = createDeterministicRandom([
			faceToRandom(1),
			faceToRandom(3),
			faceToRandom(2),
		]);

		const result = rollStorytellerPool({ pool: 3, difficulty: 6, randomFn });
		expect(result.isBotch).toBe(true);
		expect(result.successes).toBe(0);
		expect(result.failures).toBe(1);
	});

	it("deve retornar falha simples (sem sucessos, sem 1s)", () => {
		const randomFn = createDeterministicRandom([
			faceToRandom(2),
			faceToRandom(3),
			faceToRandom(4),
		]);

		const result = rollStorytellerPool({ pool: 3, difficulty: 6, randomFn });
		expect(result.isBotch).toBe(false);
		expect(result.successes).toBe(0);
	});

	it("1s devem subtrair dos sucessos", () => {
		const randomFn = createDeterministicRandom([
			faceToRandom(8),
			faceToRandom(7),
			faceToRandom(1),
		]);

		const result = rollStorytellerPool({ pool: 3, difficulty: 6, randomFn });
		expect(result.successes).toBe(1);
		expect(result.failures).toBe(1);
	});

	it("nao deve ser botch se tem sucessos brutos mesmo com 1s", () => {
		const randomFn = createDeterministicRandom([
			faceToRandom(8),
			faceToRandom(1),
		]);

		const result = rollStorytellerPool({ pool: 2, difficulty: 6, randomFn });
		expect(result.isBotch).toBe(false);
		expect(result.successes).toBe(0);
	});

	it("deve respeitar dificuldade customizada", () => {
		const randomFn = createDeterministicRandom([
			faceToRandom(7),
			faceToRandom(8),
		]);

		const result = rollStorytellerPool({ pool: 2, difficulty: 8, randomFn });
		expect(result.successes).toBe(1);
	});
});
