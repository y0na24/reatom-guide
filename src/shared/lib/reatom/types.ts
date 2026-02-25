import type { FieldAtom, EnumAtom } from "@reatom/core";

export type FieldAtomUnion<T extends string> = T extends unknown
  ? FieldAtom<T, T>
  : never;

export type EnumFieldAtom<T extends string> = EnumAtom<T> & FieldAtom<T, T>;
