import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventBridgeConfiguration = {
  /** Event bridge flag. */
  eventBridgeEnabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventBridgeConfigurationSchema: Schema<EventBridgeConfiguration> =
  s.object<EventBridgeConfiguration>(
    {
      eventBridgeEnabled: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
