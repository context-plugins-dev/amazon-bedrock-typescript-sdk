import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The runtime environment to use for code execution. If not specified, defaults to deno for
 * JavaScript and TypeScript.
 */
export const Runtime = {
  Nodejs: "nodejs",
  Deno: "deno",
  Python: "python",
} as const;
export type Runtime = (typeof Runtime)[keyof typeof Runtime] | (string & {});

export const runtimeSchema: EnumSchema<Runtime> = s.enumOf<Runtime>(Runtime);
