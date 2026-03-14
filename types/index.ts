/** Roles de usuario na sessao */
export type UserRole = "dm" | "player";

/** Tipos de dado suportados pelo sistema Storyteller */
export type DiceType = "d4" | "d6" | "d8" | "d10" | "d12" | "d20" | "d100";

/** Resultado de uma rolagem individual */
export interface DiceRollResult {
	die: DiceType;
	value: number;
	isSuccess: boolean;
	isCritical: boolean;
}

/** Resultado completo de uma rolagem */
export interface RollResult {
	id: string;
	roller: string;
	rollerRole: UserRole;
	dice: DiceRollResult[];
	total: number;
	successes: number;
	failures: number;
	isBotch: boolean;
	difficulty: number;
	isPrivate: boolean;
	timestamp: Date;
}

export type {
	AttributeCategory,
	DamageType,
	Discipline,
	HealthLevel,
	VtmAbilities,
	VtmAttributes,
	VtmCharacter,
} from "./character";

/** Usuario conectado na sessao */
export interface SessionUser {
	id: string;
	name: string;
	role: UserRole;
	characterId?: string;
}

/** Estado de combate */
export type CombatStatus = "idle" | "active" | "paused";

/** Turno de combate */
export interface CombatTurn {
	currentIndex: number;
	order: string[];
	round: number;
	status: CombatStatus;
}

/** Mensagem de chat */
export interface ChatMessage {
	id: string;
	senderId: string;
	senderName: string;
	content: string;
	isPrivate: boolean;
	recipientId?: string;
	timestamp: Date;
}

/** Token no grid do mapa */
export interface MapToken {
	id: string;
	ownerId: string;
	name: string;
	color: string;
	imageUrl?: string;
	x: number;
	y: number;
	size: number;
	isNpc: boolean;
}

/** Configuracao do grid */
export interface GridConfig {
	width: number;
	height: number;
	cellSize: number;
	backgroundImageUrl?: string;
}

/** Visibilidade do mapa: privado (so DM) ou revelado (todos) */
export type MapVisibility = "private" | "revealed";
