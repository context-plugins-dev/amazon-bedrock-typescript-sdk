import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelEntrySchema, type ModelEntry } from "./model-entry.js";

export type InferenceOperationConfiguration = {
  /** The request path for this operation (for example, /v1/messages or /v1/responses). */
  path: string;
  /**
   * The provider path to forward requests to, if it differs from the request path. For example,
   * /anthropic/v1/messages when the provider expects a different path than the client-facing
   * /v1/messages.
   */
  providerPath?: string;
  /** The list of models supported for this operation. */
  models?: ModelEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inferenceOperationConfigurationSchema: Schema<InferenceOperationConfiguration> =
  s.object<InferenceOperationConfiguration>(
    {
      path: s.string(),
      providerPath: s.optional(s.string()),
      models: s.optional(s.array(s.lazy(() => modelEntrySchema))),
    },
    { additionalProperties: s.json() },
  );
