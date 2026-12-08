import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the input data. */
export const S3InputFormat = {
  Jsonl: "JSONL",
} as const;
export type S3InputFormat = (typeof S3InputFormat)[keyof typeof S3InputFormat] | (string & {});

export const s3InputFormatSchema: EnumSchema<S3InputFormat> = s.enumOf<S3InputFormat>(S3InputFormat);
