import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlVpcConfigurationSchema,
  type BedrockAgentcoreControlVpcConfiguration,
} from "./bedrock-agentcore-control-vpc-configuration.js";
import {
  instanceLifecycleConfigurationSchema,
  type InstanceLifecycleConfiguration,
} from "./instance-lifecycle-configuration.js";
import { launchTemplateSourceSchema, type LaunchTemplateSource } from "./launch-template-source.js";
import { rootVolumeConfigurationSchema, type RootVolumeConfiguration } from "./root-volume-configuration.js";
import { volumeConfigurationSchema, type VolumeConfiguration } from "./volume-configuration.js";

export type Ec2Configuration = {
  /** Exactly one member is set. */
  launchTemplateSource: LaunchTemplateSource;
  vpcConfiguration: BedrockAgentcoreControlVpcConfiguration;
  /**
   * The named persistent Amazon EBS volumes for the capacity provider. A capacity provider can
   * define up to five volumes.
   */
  volumes?: VolumeConfiguration[];
  lifecycleConfiguration?: InstanceLifecycleConfiguration;
  rootVolume?: RootVolumeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2ConfigurationSchema: Schema<Ec2Configuration> = s.object<Ec2Configuration>(
  {
    launchTemplateSource: launchTemplateSourceSchema,
    vpcConfiguration: bedrockAgentcoreControlVpcConfigurationSchema,
    volumes: s.optional(s.array(s.lazy(() => volumeConfigurationSchema))),
    lifecycleConfiguration: s.optional(s.lazy(() => instanceLifecycleConfigurationSchema)),
    rootVolume: s.optional(s.lazy(() => rootVolumeConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
