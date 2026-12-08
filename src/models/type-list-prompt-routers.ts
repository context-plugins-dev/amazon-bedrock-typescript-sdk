import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeListPromptRouters = {
  Custom: "custom",
  Default: "default",
} as const;
export type TypeListPromptRouters =
  | (typeof TypeListPromptRouters)[keyof typeof TypeListPromptRouters]
  | (string & {});

export const typeListPromptRoutersSchema: EnumSchema<TypeListPromptRouters> =
  s.enumOf<TypeListPromptRouters>(TypeListPromptRouters);
