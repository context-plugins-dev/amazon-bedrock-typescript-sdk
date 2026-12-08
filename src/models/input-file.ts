import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileSourceSchema, type FileSource } from "./file-source.js";
import { useCaseSchema, type UseCase } from "./use-case.js";

export type InputFile = {
  /** The name of the source file. */
  name: string;
  source: FileSource;
  /** Specifies how the source files will be used by the code interpreter. */
  useCase: UseCase;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputFileSchema: Schema<InputFile> = s.object<InputFile>(
  {
    name: s.string(),
    source: fileSourceSchema,
    useCase: useCaseSchema,
  },
  { additionalProperties: s.json() },
);
