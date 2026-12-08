import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventBridgeConfigurationSchema,
  type EventBridgeConfiguration,
} from "./event-bridge-configuration.js";

export type NotificationConfiguration = {
  eventBridgeConfiguration: EventBridgeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationConfigurationSchema: Schema<NotificationConfiguration> =
  s.object<NotificationConfiguration>(
    {
      eventBridgeConfiguration: eventBridgeConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
