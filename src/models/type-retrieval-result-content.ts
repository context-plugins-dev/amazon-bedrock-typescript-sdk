import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of content in the retrieval result. */
export const TypeRetrievalResultContent = {
  Text: "TEXT",
  Image: "IMAGE",
  Row: "ROW",
  Audio: "AUDIO",
  Video: "VIDEO",
} as const;
export type TypeRetrievalResultContent =
  | (typeof TypeRetrievalResultContent)[keyof typeof TypeRetrievalResultContent]
  | (string & {});

export const typeRetrievalResultContentSchema: EnumSchema<TypeRetrievalResultContent> =
  s.enumOf<TypeRetrievalResultContent>(TypeRetrievalResultContent);
