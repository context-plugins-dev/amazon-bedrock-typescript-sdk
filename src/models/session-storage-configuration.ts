import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionStorageConfiguration = {
  /**
   * The mount path for the session storage filesystem inside the AgentCore Runtime. The path must
   * be under /mnt with exactly one subdirectory level (for example, /mnt/data).
   */
  mountPath: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionStorageConfigurationSchema: Schema<SessionStorageConfiguration> =
  s.object<SessionStorageConfiguration>(
    {
      mountPath: s.string(),
    },
    { additionalProperties: s.json() },
  );
