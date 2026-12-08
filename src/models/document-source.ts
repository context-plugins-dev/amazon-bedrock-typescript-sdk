import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentContentBlockSchema, type DocumentContentBlock } from "./document-content-block.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

/** Exactly one member is set. */
export type DocumentSource = {
  /**
   * The raw bytes for the document. If you use an Amazon Web Services SDK, you don't need to encode
   * the bytes in base64.
   */
  bytes?: string;
  s3Location?: S3Location;
  /** The text content of the document source. */
  text?: string;
  /**
   * The structured content of the document source, which may include various content blocks such as
   * text, images, or other document elements.
   */
  content?: DocumentContentBlock[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentSourceSchema: Schema<DocumentSource> = s.object<DocumentSource>(
  {
    bytes: s.optional(s.string()),
    s3Location: s.optional(s.lazy(() => s3LocationSchema)),
    text: s.optional(s.string()),
    content: s.optional(s.array(s.lazy(() => documentContentBlockSchema))),
  },
  { additionalProperties: s.json() },
);
