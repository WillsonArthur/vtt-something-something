/** Categorias de atributos VTM */
export type AttributeCategory = "physical" | "social" | "mental";

/** 9 atributos do VTM (valor 1-5) */
export interface VtmAttributes {
	// Physical
	strength: number;
	dexterity: number;
	stamina: number;
	// Social
	charisma: number;
	manipulation: number;
	appearance: number;
	// Mental
	perception: number;
	intelligence: number;
	wits: number;
}

/** Habilidades VTM - Talentos, Pericias, Conhecimentos (valor 0-5) */
export interface VtmAbilities {
	// Talents
	alertness: number;
	athletics: number;
	awareness: number;
	brawl: number;
	empathy: number;
	expression: number;
	intimidation: number;
	leadership: number;
	streetwise: number;
	subterfuge: number;
	// Skills
	animalKen: number;
	crafts: number;
	drive: number;
	etiquette: number;
	firearms: number;
	larceny: number;
	melee: number;
	performance: number;
	stealth: number;
	survival: number;
	// Knowledges
	academics: number;
	computer: number;
	finance: number;
	investigation: number;
	law: number;
	medicine: number;
	occult: number;
	politics: number;
	science: number;
	technology: number;
}

/** Disciplina vampirica */
export interface Discipline {
	name: string;
	level: number;
}

/** Niveis de saude VTM */
export type HealthLevel =
	| "unhurt"
	| "bruised"
	| "hurt"
	| "injured"
	| "wounded"
	| "mauled"
	| "crippled"
	| "incapacitated";

/** Estado de dano em cada nivel */
export type DamageType = "none" | "bashing" | "lethal" | "aggravated";

/** Ficha completa de personagem VTM */
export interface VtmCharacter {
	id: string;
	playerId: string;
	name: string;
	clan: string;
	generation: number;
	nature: string;
	demeanor: string;
	concept: string;
	sire: string;
	attributes: VtmAttributes;
	abilities: VtmAbilities;
	disciplines: Discipline[];
	healthLevels: DamageType[];
	willpower: { current: number; max: number };
	bloodPool: { current: number; max: number };
	humanity: number;
	virtues: {
		conscience: number;
		selfControl: number;
		courage: number;
	};
	experience: { current: number; total: number };
}
