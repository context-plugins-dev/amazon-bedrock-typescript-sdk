import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuntimesStopruntimesessionRequest = {
  /**
   * Idempotent token used to identify the request. If you use the same token with multiple
   * requests, the same response is returned. Use ClientToken to prevent the same request from being
   * processed more than once.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runtimesStopruntimesessionRequestSchema: Schema<RuntimesStopruntimesessionRequest> =
  s.object<RuntimesStopruntimesessionRequest>(
    {
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
