import { atom, withRollback, type Atom } from "@reatom/core";
import type { Post } from "@/entities/post/post.types";

export type PostModel = {
  id: string;
  author: string;
  caption: string;
  image: string;
  liked: Atom<boolean>;
};

export const atomizePost = (dto: Post): PostModel => ({
  id: dto.id,
  author: dto.author,
  caption: dto.caption,
  image: dto.image,
  liked: atom(dto.liked).extend(withRollback()),
});
