import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataAutomationLibrarySchema, type DataAutomationLibrary } from "./data-automation-library.js";

export type GetDataAutomationLibraryResponse = {
  library?: DataAutomationLibrary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDataAutomationLibraryResponseSchema: Schema<GetDataAutomationLibraryResponse> =
  s.object<GetDataAutomationLibraryResponse>(
    {
      library: s.optional(s.lazy(() => dataAutomationLibrarySchema)),
    },
    { additionalProperties: s.json() },
  );
