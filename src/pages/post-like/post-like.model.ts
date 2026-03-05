import {
  action,
  atom,
  computed,
  sleep,
  withAsync,
  withAsyncData,
  withTransaction,
  wrap,
} from "@reatom/core";
import { postApi } from "@/entities/post/post.api";
import { atomizePost, type PostModel } from "./atomizePost";

export const failNextLike = atom(false);

export const postResource = computed(async () => {
  const { data } = await wrap(postApi.getPost({ params: { id: "1" } }));
  return atomizePost(data);
}).extend(withAsyncData({ initState: null as PostModel | null }));

export const toggleLike = action(async () => {
  const model = postResource.data();
  if (!model) return;

  const nextLiked = !model.liked();
  model.liked.set(nextLiked);

  if (failNextLike()) {
    await wrap(sleep(300));
    throw new Error("Like failed");
  }

  await wrap(
    postApi.updatePost({
      params: {
        id: model.id,
        author: model.author,
        caption: model.caption,
        image: model.image,
        liked: nextLiked,
      },
    }),
  );
}).extend(withAsync(), withTransaction());
