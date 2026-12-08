import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configurationBundleActionSchema,
  type ConfigurationBundleAction,
} from "./configuration-bundle-action.js";
import { routeToTargetActionSchema, type RouteToTargetAction } from "./route-to-target-action.js";

/** Exactly one member is set. */
export type ActionAmazonBedrockRulesApi = {
  /** Exactly one member is set. */
  configurationBundle?: ConfigurationBundleAction;
  /** Exactly one member is set. */
  routeToTarget?: RouteToTargetAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAmazonBedrockRulesApiSchema: Schema<ActionAmazonBedrockRulesApi> =
  s.object<ActionAmazonBedrockRulesApi>(
    {
      configurationBundle: s.optional(s.lazy(() => configurationBundleActionSchema)),
      routeToTarget: s.optional(s.lazy(() => routeToTargetActionSchema)),
    },
    { additionalProperties: s.json() },
  );
