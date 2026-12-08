import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deletionProtectionStatusSchema,
  type DeletionProtectionStatus,
} from "./deletion-protection-status.js";

export type DeletionProtectionConfiguration = {
  /** Enable or disable deletion protection for the connector. */
  deletionProtectionStatus: DeletionProtectionStatus;
  /**
   * The threshold is the maximum percentage of documents that a sync job can delete from your
   * index. If a sync would delete more than this percentage, the sync skips its delete phase,
   * leaving your indexed documents in place. Not supported for the Custom connector.
   */
  deletionProtectionThreshold?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletionProtectionConfigurationSchema: Schema<DeletionProtectionConfiguration> =
  s.object<DeletionProtectionConfiguration>(
    {
      deletionProtectionStatus: deletionProtectionStatusSchema,
      deletionProtectionThreshold: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
