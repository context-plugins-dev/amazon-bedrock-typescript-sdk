import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantFdprcmSchema, type StatusVariantFdprcm } from "./status-variant-fdprcm.js";

export type DeleteDataSourceResponse = {
  /**
   * The unique identifier of the knowledge base to which the data source that was deleted belonged.
   */
  knowledgeBaseId: string;
  /** The unique identifier of the data source that was deleted. */
  dataSourceId: string;
  /** The status of the data source. */
  status: StatusVariantFdprcm;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDataSourceResponseSchema: Schema<DeleteDataSourceResponse> =
  s.object<DeleteDataSourceResponse>(
    {
      knowledgeBaseId: s.string(),
      dataSourceId: s.string(),
      status: statusVariantFdprcmSchema,
    },
    { additionalProperties: s.json() },
  );
