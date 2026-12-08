import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether to honor or ignore input tags at runtime. */
export const InputTags = {
  Honor: "HONOR",
  Ignore: "IGNORE",
} as const;
export type InputTags = (typeof InputTags)[keyof typeof InputTags] | (string & {});

export const inputTagsSchema: EnumSchema<InputTags> = s.enumOf<InputTags>(InputTags);
