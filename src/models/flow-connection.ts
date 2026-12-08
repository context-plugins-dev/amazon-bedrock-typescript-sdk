import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flowConnectionConfigurationSchema,
  type FlowConnectionConfiguration,
} from "./flow-connection-configuration.js";
import { typeFlowConnectionSchema, type TypeFlowConnection } from "./type-flow-connection.js";

export type FlowConnection = {
  /**
   * Whether the source node that the connection begins from is a condition node (Conditional) or
   * not (Data).
   */
  type: TypeFlowConnection;
  /** A name for the connection that you can reference. */
  name: string;
  /** The node that the connection starts at. */
  source: string;
  /** The node that the connection ends at. */
  target: string;
  /** Exactly one member is set. */
  configuration?: FlowConnectionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowConnectionSchema: Schema<FlowConnection> = s.object<FlowConnection>(
  {
    type: typeFlowConnectionSchema,
    name: s.string(),
    source: s.string(),
    target: s.string(),
    configuration: s.optional(s.lazy(() => flowConnectionConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
