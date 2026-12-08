import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ByteContentFile = {
  /** The MIME type of data contained in the file used for chat. */
  mediaType: string;
  /**
   * The raw bytes of the file to attach. The maximum size of all files that is attached is 10MB.
   * You can attach a maximum of 5 files.
   */
  data: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const byteContentFileSchema: Schema<ByteContentFile> = s.object<ByteContentFile>(
  {
    mediaType: s.string(),
    data: s.string(),
  },
  { additionalProperties: s.json() },
);
