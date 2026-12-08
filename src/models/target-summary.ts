import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizationDataSchema, type AuthorizationData } from "./authorization-data.js";
import {
  listingModeTargetSummarySchema,
  type ListingModeTargetSummary,
} from "./listing-mode-target-summary.js";
import {
  statusAmazonBedrockTargetsApiSchema,
  type StatusAmazonBedrockTargetsApi,
} from "./status-amazon-bedrock-targets-api.js";
import {
  targetTypeAmazonBedrockTargetsApiSchema,
  type TargetTypeAmazonBedrockTargetsApi,
} from "./target-type-amazon-bedrock-targets-api.js";

export type TargetSummary = {
  /** The unique identifier of the target. */
  targetId: string;
  /** The name of the target. */
  name: string;
  /** The current status of the target. */
  status: StatusAmazonBedrockTargetsApi;
  /** The description of the target. */
  description?: string;
  /** The timestamp when the target was created. */
  createdAt: Date;
  /** The timestamp when the target was last updated. */
  updatedAt: Date;
  /**
   * Priority for resolving resource URI conflicts across targets. Lower values take precedence.
   * Defaults to 1000 when not set.
   */
  resourcePriority?: number;
  /** The timestamp when the target was last synchronized. */
  lastSynchronizedAt?: Date;
  /** Exactly one member is set. */
  authorizationData?: AuthorizationData;
  /** The type of the target. */
  targetType?: TargetTypeAmazonBedrockTargetsApi;
  /**
   * The listing mode for the target. MCP resources for DEFAULT targets are cached at the control
   * plane for faster access. MCP resources for DYNAMIC targets are retrieved dynamically when
   * listing tools.
   */
  listingMode?: ListingModeTargetSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetSummarySchema: Schema<TargetSummary> = s.object<TargetSummary>(
  {
    targetId: s.string(),
    name: s.string(),
    status: statusAmazonBedrockTargetsApiSchema,
    description: s.optional(s.string()),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    resourcePriority: s.optional(s.int()),
    lastSynchronizedAt: s.optional(s.dateTime()),
    authorizationData: s.optional(s.lazy(() => authorizationDataSchema)),
    targetType: s.optional(s.lazy(() => targetTypeAmazonBedrockTargetsApiSchema)),
    listingMode: s.optional(s.lazy(() => listingModeTargetSummarySchema)),
  },
  { additionalProperties: s.json() },
);
