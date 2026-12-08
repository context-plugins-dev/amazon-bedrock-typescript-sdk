import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ByteContentDoc = {
  /** The file name of the document contained in the wrapper object. */
  identifier: string;
  /** The MIME type of the document contained in the wrapper object. */
  contentType: string;
  /** The byte value of the file to upload, encoded as a Base-64 string. */
  data: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const byteContentDocSchema: Schema<ByteContentDoc> = s.object<ByteContentDoc>(
  {
    identifier: s.string(),
    contentType: s.string(),
    data: s.string(),
  },
  { additionalProperties: s.json() },
);
