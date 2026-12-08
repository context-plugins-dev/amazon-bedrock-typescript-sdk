import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buildLifecycleHooksSchema, type BuildLifecycleHooks } from "./build-lifecycle-hooks.js";

export type RuntimeHooksConfiguration = {
  build?: BuildLifecycleHooks;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runtimeHooksConfigurationSchema: Schema<RuntimeHooksConfiguration> =
  s.object<RuntimeHooksConfiguration>(
    {
      build: s.optional(s.lazy(() => buildLifecycleHooksSchema)),
    },
    { additionalProperties: s.json() },
  );
