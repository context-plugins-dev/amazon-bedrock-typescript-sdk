import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoutingCriteria = {
  /** The criteria's response quality difference. */
  responseQualityDifference: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingCriteriaSchema: Schema<RoutingCriteria> = s.object<RoutingCriteria>(
  {
    responseQualityDifference: s.float64(),
  },
  { additionalProperties: s.json() },
);
