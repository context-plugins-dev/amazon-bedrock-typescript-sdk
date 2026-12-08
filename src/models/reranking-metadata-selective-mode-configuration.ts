import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldForRerankingSchema, type FieldForReranking } from "./field-for-reranking.js";

/** Exactly one member is set. */
export type RerankingMetadataSelectiveModeConfiguration = {
  /**
   * A list of metadata field names to explicitly include in the reranking process. Only these
   * fields will be considered when reordering search results. This parameter cannot be used
   * together with fieldsToExclude.
   */
  fieldsToInclude?: FieldForReranking[];
  /**
   * A list of metadata field names to explicitly exclude from the reranking process. All metadata
   * fields except these will be considered when reordering search results. This parameter cannot be
   * used together with fieldsToInclude.
   */
  fieldsToExclude?: FieldForReranking[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rerankingMetadataSelectiveModeConfigurationSchema: Schema<RerankingMetadataSelectiveModeConfiguration> =
  s.object<RerankingMetadataSelectiveModeConfiguration>(
    {
      fieldsToInclude: s.optional(s.array(s.lazy(() => fieldForRerankingSchema))),
      fieldsToExclude: s.optional(s.array(s.lazy(() => fieldForRerankingSchema))),
    },
    { additionalProperties: s.json() },
  );
