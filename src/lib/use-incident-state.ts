import { useSyncExternalStore } from "react";
import type { IncidentStatus } from "@/lib/medauth";

export type CaseStatus = IncidentStatus | "Closed";

export type CaseNote = { id: string; text: string; author: string; timestamp: string };
export type CaseEvent = { id: string; label: string; detail?: string | undefined; timestamp: string };

type State = {
  statuses: Record<string, CaseStatus>;
  notes: Record<string, CaseNote[]>;
  events: Record<string, CaseEvent[]>;
};

let state: State = { statuses: {}, notes: {}, events: {} };
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

const stamp = () =>
  new Date().toLocaleString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const uid = () => Math.random().toString(36).slice(2, 9);

export function useIncidentState() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => state,
  );
}

export function setCaseStatus(id: string, status: CaseStatus) {
  state = {
    ...state,
    statuses: { ...state.statuses, [id]: status },
    events: {
      ...state.events,
      [id]: [
        { id: uid(), label: `Status changed to ${status}`, timestamp: stamp() },
        ...(state.events[id] ?? []),
      ],
    },
  };
  emit();
}

export function addCaseNote(id: string, text: string, author = "Officer R. Iyer") {
  state = {
    ...state,
    notes: {
      ...state.notes,
      [id]: [{ id: uid(), text, author, timestamp: stamp() }, ...(state.notes[id] ?? [])],
    },
  };
  emit();
}

export function addCaseEvent(id: string, label: string, detail?: string) {
  state = {
    ...state,
    events: {
      ...state.events,
      [id]: [{ id: uid(), label, detail, timestamp: stamp() }, ...(state.events[id] ?? [])],
    },
  };
  emit();
}
