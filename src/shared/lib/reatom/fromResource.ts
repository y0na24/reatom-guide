import type { AsyncDataExt, AtomLike } from "@reatom/core";

export const fromResource = <Params extends unknown[], Data>({
  data,
  ready,
  error,
}: AtomLike<Promise<Data>> & AsyncDataExt<Params, Data, Data, Data>) => {
  return {
    data: data(),
    isLoading: !ready(),
    isError: !!error(),
  };
};
