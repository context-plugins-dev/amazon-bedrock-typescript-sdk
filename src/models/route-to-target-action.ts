import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { staticRouteSchema, type StaticRoute } from "./static-route.js";
import { weightedRouteSchema, type WeightedRoute } from "./weighted-route.js";

/** Exactly one member is set. */
export type RouteToTargetAction = {
  staticRoute?: StaticRoute;
  weightedRoute?: WeightedRoute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeToTargetActionSchema: Schema<RouteToTargetAction> = s.object<RouteToTargetAction>(
  {
    staticRoute: s.optional(s.lazy(() => staticRouteSchema)),
    weightedRoute: s.optional(s.lazy(() => weightedRouteSchema)),
  },
  { additionalProperties: s.json() },
);
