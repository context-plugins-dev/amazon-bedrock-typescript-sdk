import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HostingEnvironment = {
  /** The Amazon Resource Name (ARN) of the hosting environment. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostingEnvironmentSchema: Schema<HostingEnvironment> = s.object<HostingEnvironment>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
