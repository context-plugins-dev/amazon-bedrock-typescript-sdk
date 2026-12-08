import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataAutomationLibraryItem = {
  libraryArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationLibraryItemSchema: Schema<DataAutomationLibraryItem> =
  s.object<DataAutomationLibraryItem>(
    {
      libraryArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
