import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentConfigurationSchema, type ContentConfiguration } from "./content-configuration.js";

export type KinesisResource = {
  /** ARN of the Kinesis Data Stream. */
  dataStreamArn: string;
  /** Content configurations for stream delivery. */
  contentConfigurations: ContentConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kinesisResourceSchema: Schema<KinesisResource> = s.object<KinesisResource>(
  {
    dataStreamArn: s.string(),
    contentConfigurations: s.array(s.lazy(() => contentConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
