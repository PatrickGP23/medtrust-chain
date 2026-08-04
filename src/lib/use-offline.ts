import { useCallback, useSyncExternalStore } from "react";

type OfflineState = {
  offline: boolean;
  pending: number;
  syncing: boolean;
};

let state: OfflineState = { offline: false, pending: 0, syncing: false };
const listeners = new Set<() => void>();

function emit(next: Partial<OfflineState>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getSnapshot = () => state;
const getServerSnapshot = () => state;

export function useOffline() {
  const snap = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setOffline = useCallback((offline: boolean) => {
    if (offline) {
      emit({ offline: true });
      return;
    }
    emit({ offline: false, syncing: state.pending > 0 });
    if (state.pending > 0) {
      window.setTimeout(() => emit({ syncing: false, pending: 0 }), 2200);
    }
  }, []);

  const queueItem = useCallback(() => emit({ pending: state.pending + 1 }), []);

  const forceSync = useCallback(() => {
    if (state.offline || state.pending === 0) return;
    emit({ syncing: true });
    window.setTimeout(() => emit({ syncing: false, pending: 0 }), 1600);
  }, []);

  return { ...snap, setOffline, queueItem, forceSync };
}
