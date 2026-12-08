import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updatedMcpDescriptorFieldsSchema,
  type UpdatedMcpDescriptorFields,
} from "./updated-mcp-descriptor-fields.js";

export type UpdatedMcpDescriptor = {
  optionalValue?: UpdatedMcpDescriptorFields;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedMcpDescriptorSchema: Schema<UpdatedMcpDescriptor> = s.object<UpdatedMcpDescriptor>(
  {
    optionalValue: s.optional(s.lazy(() => updatedMcpDescriptorFieldsSchema)),
  },
  { additionalProperties: s.json() },
);
