import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeResourceContentSchema, type TypeResourceContent } from "./type-resource-content.js";

export type ResourceContent = {
  /** The type of resource content. */
  type: TypeResourceContent;
  /** The URI of the resource content. */
  uri?: string;
  /** The MIME type of the resource content. */
  mimeType?: string;
  /** The text resource content. */
  text?: string;
  /** The binary resource content. */
  blob?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceContentSchema: Schema<ResourceContent> = s.object<ResourceContent>(
  {
    type: typeResourceContentSchema,
    uri: s.optional(s.string()),
    mimeType: s.optional(s.string()),
    text: s.optional(s.string()),
    blob: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
