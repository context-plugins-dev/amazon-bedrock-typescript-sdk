import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { propertyParametersSchema, type PropertyParameters } from "./property-parameters.js";

export type ApiRequestBody = {
  /**
   * The content of the request body. The key of the object in this field is a media type defining
   * the format of the request body.
   */
  content?: Record<string, PropertyParameters>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiRequestBodySchema: Schema<ApiRequestBody> = s.object<ApiRequestBody>(
  {
    content: s.optional(
      s.record(
        s.string(),
        s.lazy(() => propertyParametersSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
