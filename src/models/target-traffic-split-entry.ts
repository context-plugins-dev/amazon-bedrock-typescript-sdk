import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fallbackSchema, type Fallback } from "./fallback.js";

export type TargetTrafficSplitEntry = {
  /** The name of the target to route traffic to. */
  targetName: string;
  /**
   * The model ID to send to the target for this variant. Supported only for inference targets. If
   * you don't specify a model, the gateway sends the model from the original request.
   */
  model?: string;
  fallback?: Fallback;
  /** The name of this traffic split variant. */
  name: string;
  /** The percentage of traffic to route to this variant. */
  weight: number;
  /** The description of this traffic split variant. */
  description?: string;
  /** Key-value metadata associated with this traffic split variant. */
  metadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetTrafficSplitEntrySchema: Schema<TargetTrafficSplitEntry> =
  s.object<TargetTrafficSplitEntry>(
    {
      targetName: s.string(),
      model: s.optional(s.string()),
      fallback: s.optional(s.lazy(() => fallbackSchema)),
      name: s.string(),
      weight: s.int(),
      description: s.optional(s.string()),
      metadata: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
