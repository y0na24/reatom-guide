import { atom, computed, effect, sleep, wrap } from "@reatom/core";

export const counter = atom(0);
export const doubled = computed(() => counter() * 2);
export const isAnimating = atom(false);

effect(async () => {
  counter();

  isAnimating.set(true);

  await wrap(sleep(200));

  isAnimating.set(false);
});
