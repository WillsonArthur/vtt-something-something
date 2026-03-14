import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SessionUser, UserRole } from "@/types";

interface SessionState {
	currentUser: SessionUser | null;
	users: SessionUser[];
	setCurrentUser: (user: SessionUser) => void;
	addUser: (user: SessionUser) => void;
	removeUser: (userId: string) => void;
	setRole: (userId: string, role: UserRole) => void;
	clearSession: () => void;
}

export const useSessionStore = create<SessionState>()(
	persist(
		(set) => ({
			currentUser: null,
			users: [],

			setCurrentUser: (user) =>
				set((state) => ({
					currentUser: user,
					users: state.users.some((u) => u.id === user.id)
						? state.users
						: [...state.users, user],
				})),

			addUser: (user) =>
				set((state) => ({
					users: state.users.some((u) => u.id === user.id)
						? state.users
						: [...state.users, user],
				})),

			removeUser: (userId) =>
				set((state) => ({
					users: state.users.filter((u) => u.id !== userId),
				})),

			setRole: (userId, role) =>
				set((state) => ({
					users: state.users.map((u) => (u.id === userId ? { ...u, role } : u)),
					currentUser:
						state.currentUser?.id === userId
							? { ...state.currentUser, role }
							: state.currentUser,
				})),

			clearSession: () => set({ currentUser: null, users: [] }),
		}),
		{ name: "vtt-session" },
	),
);
