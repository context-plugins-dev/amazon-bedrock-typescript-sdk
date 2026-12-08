import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3IdentifierSchema, type S3Identifier } from "./s3-identifier.js";

/** Exactly one member is set. */
export type ApiSchema = {
  s3?: S3Identifier;
  /**
   * The JSON or YAML-formatted payload defining the OpenAPI schema for the action group. For more
   * information, see Action group OpenAPI schemas.
   */
  payload?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiSchemaSchema: Schema<ApiSchema> = s.object<ApiSchema>(
  {
    s3: s.optional(s.lazy(() => s3IdentifierSchema)),
    payload: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
