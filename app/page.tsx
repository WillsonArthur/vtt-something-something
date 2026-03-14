import Link from "next/link";

export default function HomePage() {
	return (
		<main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
			<h1 className="text-4xl font-bold tracking-tight">
				VTT Something Something
			</h1>
			<p className="text-lg text-muted-foreground">
				Virtual Tabletop - Vampire: The Masquerade (Storyteller System)
			</p>
			<Link
				href="/session"
				className="rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
			>
				Iniciar Sessao
			</Link>
		</main>
	);
}
