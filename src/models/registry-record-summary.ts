import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { descriptorTypeSchema, type DescriptorType } from "./descriptor-type.js";
import { descriptorsSchema, type Descriptors } from "./descriptors.js";
import {
  statusRegistryRecordSummarySchema,
  type StatusRegistryRecordSummary,
} from "./status-registry-record-summary.js";

export type RegistryRecordSummary = {
  /** The Amazon Resource Name (ARN) of the registry that this record belongs to. */
  registryArn: string;
  /** The Amazon Resource Name (ARN) of the registry record. */
  recordArn: string;
  /** The unique identifier of the registry record. */
  recordId: string;
  /** The name of the registry record. */
  name: string;
  /** A description of the registry record. */
  description?: string;
  /** The type of descriptor associated with this registry record. */
  descriptorType: DescriptorType;
  descriptors: Descriptors;
  /** The version of the registry record. */
  version: string;
  /** The current status of the registry record. */
  status: StatusRegistryRecordSummary;
  /** The date and time when the registry record was created. */
  createdAt: Date;
  /** The date and time when the registry record was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registryRecordSummarySchema: Schema<RegistryRecordSummary> = s.object<RegistryRecordSummary>(
  {
    registryArn: s.string(),
    recordArn: s.string(),
    recordId: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    descriptorType: descriptorTypeSchema,
    descriptors: descriptorsSchema,
    version: s.string(),
    status: statusRegistryRecordSummarySchema,
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
