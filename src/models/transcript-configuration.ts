import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelLabelingConfigurationSchema,
  type ChannelLabelingConfiguration,
} from "./channel-labeling-configuration.js";
import {
  speakerLabelingConfigurationSchema,
  type SpeakerLabelingConfiguration,
} from "./speaker-labeling-configuration.js";

export type TranscriptConfiguration = {
  speakerLabeling?: SpeakerLabelingConfiguration;
  channelLabeling?: ChannelLabelingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transcriptConfigurationSchema: Schema<TranscriptConfiguration> =
  s.object<TranscriptConfiguration>(
    {
      speakerLabeling: s.optional(s.lazy(() => speakerLabelingConfigurationSchema)),
      channelLabeling: s.optional(s.lazy(() => channelLabelingConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
