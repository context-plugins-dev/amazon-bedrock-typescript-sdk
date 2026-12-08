import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegistryRecordsSearchRequest = {
  /** The search query to find matching registry records. */
  searchQuery: string;
  /**
   * The list of registry identifiers to search within. Currently, you can specify exactly one
   * registry identifier. You can provide either the full Amazon Web Services Resource Name (ARN) or
   * the 12-character alphanumeric registry ID.
   */
  registryIds: string[];
  /**
   * The maximum number of records to return in a single call. Valid values are 1 through 20. The
   * default value is 10.
   */
  maxResults?: number;
  /**
   * A metadata filter expression to narrow search results. Uses structured JSON operators including
   * field-level operators ($eq, $ne, $in) and logical operators ($and, $or) on filterable fields
   * (name, descriptorType, version). For example, to filter by descriptor type: {"descriptorType":
   * {"$eq": "MCP"}}. To combine filters: {"$and": [{"descriptorType": {"$eq": "MCP"}}, {"name":
   * {"$eq": "my-tool"}}]}.
   */
  filters?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registryRecordsSearchRequestSchema: Schema<RegistryRecordsSearchRequest> =
  s.object<RegistryRecordsSearchRequest>(
    {
      searchQuery: s.string(),
      registryIds: s.array(s.string()),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
