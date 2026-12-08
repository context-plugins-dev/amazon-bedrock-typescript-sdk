import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeServiceTierSchema, type TypeServiceTier } from "./type-service-tier.js";

export type ServiceTier = {
  /** Specifies the processing tier type used for serving the request. */
  type: TypeServiceTier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceTierSchema: Schema<ServiceTier> = s.object<ServiceTier>(
  {
    type: typeServiceTierSchema,
  },
  { additionalProperties: s.json() },
);
