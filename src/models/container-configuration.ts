import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerConfiguration = {
  /** The ECR URI of the container. */
  containerUri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerConfigurationSchema: Schema<ContainerConfiguration> = s.object<ContainerConfiguration>(
  {
    containerUri: s.string(),
  },
  { additionalProperties: s.json() },
);
