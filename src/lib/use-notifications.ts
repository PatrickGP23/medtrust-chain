import { useSyncExternalStore } from "react";
import { NOTIFICATIONS, type AppNotification } from "./medauth";

let items: AppNotification[] = NOTIFICATIONS.map((n) => ({ ...n }));
const listeners = new Set<() => void>();

function emit() {
  items = [...items];
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getSnapshot = () => items;

export function useNotifications() {
  const notifications = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return {
    notifications,
    unreadCount: notifications.filter((n) => !n.read).length,
    markAllRead: () => {
      items = items.map((n) => ({ ...n, read: true }));
      emit();
    },
    toggleRead: (id: string) => {
      items = items.map((n) => (n.id === id ? { ...n, read: !n.read } : n));
      emit();
    },
    dismiss: (id: string) => {
      items = items.filter((n) => n.id !== id);
      emit();
    },
  };
}
