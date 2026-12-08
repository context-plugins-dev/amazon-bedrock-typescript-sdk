import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAutomationLibraryItemSchema,
  type DataAutomationLibraryItem,
} from "./data-automation-library-item.js";

export type DataAutomationLibraryConfiguration = {
  libraries?: DataAutomationLibraryItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationLibraryConfigurationSchema: Schema<DataAutomationLibraryConfiguration> =
  s.object<DataAutomationLibraryConfiguration>(
    {
      libraries: s.optional(s.array(s.lazy(() => dataAutomationLibraryItemSchema))),
    },
    { additionalProperties: s.json() },
  );
