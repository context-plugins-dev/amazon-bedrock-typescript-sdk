import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  interceptorPayloadExclusionSelectorSchema,
  type InterceptorPayloadExclusionSelector,
} from "./interceptor-payload-exclusion-selector.js";

export type InterceptorPayloadFilter = {
  /** The list of selectors that identify payload fields to exclude from the interceptor input. */
  exclude: InterceptorPayloadExclusionSelector[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interceptorPayloadFilterSchema: Schema<InterceptorPayloadFilter> =
  s.object<InterceptorPayloadFilter>(
    {
      exclude: s.array(s.lazy(() => interceptorPayloadExclusionSelectorSchema)),
    },
    { additionalProperties: s.json() },
  );
