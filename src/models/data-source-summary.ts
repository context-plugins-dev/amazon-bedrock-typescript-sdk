import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantFdprcmSchema, type StatusVariantFdprcm } from "./status-variant-fdprcm.js";

export type DataSourceSummary = {
  /** The unique identifier of the knowledge base to which the data source belongs. */
  knowledgeBaseId: string;
  /** The unique identifier of the data source. */
  dataSourceId: string;
  /** The name of the data source. */
  name: string;
  /** The status of the data source. */
  status: StatusVariantFdprcm;
  /** The description of the data source. */
  description?: string;
  /** The time at which the data source was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceSummarySchema: Schema<DataSourceSummary> = s.object<DataSourceSummary>(
  {
    knowledgeBaseId: s.string(),
    dataSourceId: s.string(),
    name: s.string(),
    status: statusVariantFdprcmSchema,
    description: s.optional(s.string()),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
