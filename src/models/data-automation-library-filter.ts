import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataAutomationLibraryFilter = {
  libraryArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationLibraryFilterSchema: Schema<DataAutomationLibraryFilter> =
  s.object<DataAutomationLibraryFilter>(
    {
      libraryArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
