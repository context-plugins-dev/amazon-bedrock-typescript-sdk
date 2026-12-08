import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data deletion policy for the data source that you want to update. */
export const DataDeletionPolicyKnowledgebasesDatasourcesRequestUpdateDataSource = {
  Retain: "RETAIN",
  Delete: "DELETE",
} as const;
export type DataDeletionPolicyKnowledgebasesDatasourcesRequestUpdateDataSource =
  | (typeof DataDeletionPolicyKnowledgebasesDatasourcesRequestUpdateDataSource)[keyof typeof DataDeletionPolicyKnowledgebasesDatasourcesRequestUpdateDataSource]
  | (string & {});

export const dataDeletionPolicyKnowledgebasesDatasourcesRequestUpdateDataSourceSchema: EnumSchema<DataDeletionPolicyKnowledgebasesDatasourcesRequestUpdateDataSource> =
  s.enumOf<DataDeletionPolicyKnowledgebasesDatasourcesRequestUpdateDataSource>(
    DataDeletionPolicyKnowledgebasesDatasourcesRequestUpdateDataSource,
  );
