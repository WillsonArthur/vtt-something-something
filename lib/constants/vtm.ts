import type { AttributeCategory } from "@/types/character";

/** Mapa de atributos por categoria */
export const ATTRIBUTES_BY_CATEGORY: Record<AttributeCategory, string[]> = {
	physical: ["strength", "dexterity", "stamina"],
	social: ["charisma", "manipulation", "appearance"],
	mental: ["perception", "intelligence", "wits"],
};

/** Labels em portugues para atributos */
export const ATTRIBUTE_LABELS: Record<string, string> = {
	strength: "Forca",
	dexterity: "Destreza",
	stamina: "Vigor",
	charisma: "Carisma",
	manipulation: "Manipulacao",
	appearance: "Aparencia",
	perception: "Percepcao",
	intelligence: "Inteligencia",
	wits: "Raciocinio",
};

/** Talentos */
export const TALENTS = [
	"alertness",
	"athletics",
	"awareness",
	"brawl",
	"empathy",
	"expression",
	"intimidation",
	"leadership",
	"streetwise",
	"subterfuge",
] as const;

/** Pericias */
export const SKILLS = [
	"animalKen",
	"crafts",
	"drive",
	"etiquette",
	"firearms",
	"larceny",
	"melee",
	"performance",
	"stealth",
	"survival",
] as const;

/** Conhecimentos */
export const KNOWLEDGES = [
	"academics",
	"computer",
	"finance",
	"investigation",
	"law",
	"medicine",
	"occult",
	"politics",
	"science",
	"technology",
] as const;

/** Labels em portugues para habilidades */
export const ABILITY_LABELS: Record<string, string> = {
	// Talents
	alertness: "Prontidao",
	athletics: "Atletismo",
	awareness: "Consciencia",
	brawl: "Briga",
	empathy: "Empatia",
	expression: "Expressao",
	intimidation: "Intimidacao",
	leadership: "Lideranca",
	streetwise: "Manha",
	subterfuge: "Subterfugio",
	// Skills
	animalKen: "Empatia Animal",
	crafts: "Oficios",
	drive: "Conducao",
	etiquette: "Etiqueta",
	firearms: "Armas de Fogo",
	larceny: "Furto",
	melee: "Armas Brancas",
	performance: "Performance",
	stealth: "Furtividade",
	survival: "Sobrevivencia",
	// Knowledges
	academics: "Academicos",
	computer: "Computador",
	finance: "Financas",
	investigation: "Investigacao",
	law: "Direito",
	medicine: "Medicina",
	occult: "Ocultismo",
	politics: "Politica",
	science: "Ciencia",
	technology: "Tecnologia",
};

/** Niveis de saude e penalidades */
export const HEALTH_LEVELS = [
	{ name: "Escoriado", penalty: 0 },
	{ name: "Machucado", penalty: -1 },
	{ name: "Ferido", penalty: -1 },
	{ name: "Lesionado", penalty: -2 },
	{ name: "Espancado", penalty: -2 },
	{ name: "Aleijado", penalty: -5 },
	{ name: "Incapacitado", penalty: -Infinity },
] as const;

/** Dificuldade padrao do sistema Storyteller */
export const DEFAULT_DIFFICULTY = 6;

/** Valor minimo para sucesso (>= esse valor) */
export const SUCCESS_THRESHOLD = 6;

/** Valor para sucesso critico */
export const CRITICAL_VALUE = 10;

/** Clans disponiveis */
export const CLANS = [
	"Brujah",
	"Gangrel",
	"Malkavian",
	"Nosferatu",
	"Toreador",
	"Tremere",
	"Ventrue",
	"Caitiff",
	"Lasombra",
	"Tzimisce",
	"Assamite",
	"Followers of Set",
	"Giovanni",
	"Ravnos",
] as const;
