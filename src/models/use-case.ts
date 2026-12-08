import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies how the source files will be used by the code interpreter. */
export const UseCase = {
  CodeInterpreter: "CODE_INTERPRETER",
  Chat: "CHAT",
} as const;
export type UseCase = (typeof UseCase)[keyof typeof UseCase] | (string & {});

export const useCaseSchema: EnumSchema<UseCase> = s.enumOf<UseCase>(UseCase);
