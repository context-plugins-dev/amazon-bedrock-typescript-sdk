import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";

export type ChannelLabelingConfiguration = {
  state: State;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelLabelingConfigurationSchema: Schema<ChannelLabelingConfiguration> =
  s.object<ChannelLabelingConfiguration>(
    {
      state: stateSchema,
    },
    { additionalProperties: s.json() },
  );
