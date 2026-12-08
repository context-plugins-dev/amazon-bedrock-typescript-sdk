import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataAutomationLibrariesRequestUpdateDataAutomationLibrary = {
  libraryDescription?: string;
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationLibrariesRequestUpdateDataAutomationLibrarySchema: Schema<DataAutomationLibrariesRequestUpdateDataAutomationLibrary> =
  s.object<DataAutomationLibrariesRequestUpdateDataAutomationLibrary>(
    {
      libraryDescription: s.optional(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
