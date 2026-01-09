import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import { reducer, initialState, type AppState } from "./reducer";
import type { Dispatch } from "./actions";
import { loadState, saveState } from "./persist";

const StateCtx = createContext<AppState | null>(null);
const DispatchCtx = createContext<Dispatch | null>(null);

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // ✅ INIT expects Project[]
  useEffect(() => {
    const stored = loadState();
    dispatch({
      type: "INIT",
      payload: stored ?? [],
    });
  }, []);

  // persist only projects
  useEffect(() => {
    saveState(state.projects);
  }, [state.projects]);

  const stateValue = useMemo(() => state, [state]);

  return (
    <StateCtx.Provider value={stateValue}>
      <DispatchCtx.Provider value={dispatch}>
        {children}
      </DispatchCtx.Provider>
    </StateCtx.Provider>
  );
}

export function useAppState() {
  const v = useContext(StateCtx);
  if (!v) throw new Error("useAppState must be used inside AppStoreProvider");
  return v;
}

export function useAppDispatch() {
  const v = useContext(DispatchCtx);
  if (!v) throw new Error("useAppDispatch must be used inside AppStoreProvider");
  return v;
}
