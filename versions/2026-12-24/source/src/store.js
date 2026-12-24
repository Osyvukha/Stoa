import { useSyncExternalStore } from "react";
import { S } from "./model.js";
let v = 0; const subs = new Set();
export const bump = () => { v++; subs.forEach(f => f()); };
export const useApp = () => { useSyncExternalStore(f => (subs.add(f), () => subs.delete(f)), () => v); return S; };
export const useRoute = () => useSyncExternalStore(
  f => (addEventListener("hashchange", f), () => removeEventListener("hashchange", f)),
  () => location.hash.replace(/^#\/?/, "") || "r19/default");
export const go = r => { location.hash = "#/" + r; };
export const storeRoute = id => id === 2 ? "r2/collapsed" : id === 1 ? "r2/closed" : `store/${id}/collapsed`;
