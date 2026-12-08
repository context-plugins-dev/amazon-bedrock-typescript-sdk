import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamDeliveryResourceSchema, type StreamDeliveryResource } from "./stream-delivery-resource.js";

export type StreamDeliveryResources = {
  /** List of stream delivery resource configurations. */
  resources: StreamDeliveryResource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamDeliveryResourcesSchema: Schema<StreamDeliveryResources> =
  s.object<StreamDeliveryResources>(
    {
      resources: s.array(s.lazy(() => streamDeliveryResourceSchema)),
    },
    { additionalProperties: s.json() },
  );
