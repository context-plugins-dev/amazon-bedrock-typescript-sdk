import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";

export type BrowserExtension = {
  /** Exactly one member is set. */
  location: ResourceLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browserExtensionSchema: Schema<BrowserExtension> = s.object<BrowserExtension>(
  {
    location: resourceLocationSchema,
  },
  { additionalProperties: s.json() },
);
