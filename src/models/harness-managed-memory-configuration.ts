import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  strategyHarnessManagedMemoryConfigurationSchema,
  type StrategyHarnessManagedMemoryConfiguration,
} from "./strategy-harness-managed-memory-configuration.js";

export type HarnessManagedMemoryConfiguration = {
  /**
   * The ARN of the managed AgentCore Memory resource. Read-only on Get, ignored on Create/Update
   * input.
   */
  arn?: string;
  /** Strategy types to enable. Defaults to [SEMANTIC, SUMMARIZATION]. */
  strategies?: StrategyHarnessManagedMemoryConfiguration[];
  /** Event retention in days. Defaults to 30. */
  eventExpiryDuration?: number;
  /**
   * Customer-managed KMS key. Defaults to Amazon Web Services-owned key. Not updatable after
   * creation.
   */
  encryptionKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessManagedMemoryConfigurationSchema: Schema<HarnessManagedMemoryConfiguration> =
  s.object<HarnessManagedMemoryConfiguration>(
    {
      arn: s.optional(s.string()),
      strategies: s.optional(s.array(s.lazy(() => strategyHarnessManagedMemoryConfigurationSchema))),
      eventExpiryDuration: s.optional(s.int()),
      encryptionKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
