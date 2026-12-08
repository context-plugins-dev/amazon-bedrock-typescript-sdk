import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sageMakerEndpointSchema, type SageMakerEndpoint } from "./sage-maker-endpoint.js";

/** Exactly one member is set. */
export type EndpointConfig = {
  sageMaker?: SageMakerEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointConfigSchema: Schema<EndpointConfig> = s.object<EndpointConfig>(
  {
    sageMaker: s.optional(s.lazy(() => sageMakerEndpointSchema)),
  },
  { additionalProperties: s.json() },
);
