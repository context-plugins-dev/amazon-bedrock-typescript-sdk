import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The source type of the files to attach. */
export const SourceTypeFileSource = {
  S3: "S3",
  ByteContent: "BYTE_CONTENT",
} as const;
export type SourceTypeFileSource =
  | (typeof SourceTypeFileSource)[keyof typeof SourceTypeFileSource]
  | (string & {});

export const sourceTypeFileSourceSchema: EnumSchema<SourceTypeFileSource> =
  s.enumOf<SourceTypeFileSource>(SourceTypeFileSource);
