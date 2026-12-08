import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlowAliasRoutingConfigurationListItem = {
  /** The version that the alias maps to. */
  flowVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowAliasRoutingConfigurationListItemSchema: Schema<FlowAliasRoutingConfigurationListItem> =
  s.object<FlowAliasRoutingConfigurationListItem>(
    {
      flowVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
