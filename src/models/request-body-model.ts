import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RequestBodyModel = {
  /** The content in the request body. */
  content?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestBodyModelSchema: Schema<RequestBodyModel> = s.object<RequestBodyModel>(
  {
    content: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
