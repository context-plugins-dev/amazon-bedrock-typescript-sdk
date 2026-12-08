import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  methodApiGatewayToolFilterSchema,
  type MethodApiGatewayToolFilter,
} from "./method-api-gateway-tool-filter.js";

export type ApiGatewayToolFilter = {
  /**
   * Resource path to match in the REST API. Supports exact paths (for example, /pets) or wildcard
   * paths (for example, /pets/* to match all paths under /pets). Must match existing paths in the
   * REST API.
   */
  filterPath: string;
  /** The methods to filter for. */
  methods: MethodApiGatewayToolFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiGatewayToolFilterSchema: Schema<ApiGatewayToolFilter> = s.object<ApiGatewayToolFilter>(
  {
    filterPath: s.string(),
    methods: s.array(s.lazy(() => methodApiGatewayToolFilterSchema)),
  },
  { additionalProperties: s.json() },
);
