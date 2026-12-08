import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityDetailsSchema, type EntityDetails } from "./entity-details.js";

export type GetDataAutomationLibraryEntityResponse = {
  /** Exactly one member is set. */
  entity?: EntityDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDataAutomationLibraryEntityResponseSchema: Schema<GetDataAutomationLibraryEntityResponse> =
  s.object<GetDataAutomationLibraryEntityResponse>(
    {
      entity: s.optional(s.lazy(() => entityDetailsSchema)),
    },
    { additionalProperties: s.json() },
  );
