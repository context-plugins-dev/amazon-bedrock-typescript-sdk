import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationSpecificationSchema,
  type CapacityReservationSpecification,
} from "./capacity-reservation-specification.js";
import {
  ephemeralBlockDeviceMappingSchema,
  type EphemeralBlockDeviceMapping,
} from "./ephemeral-block-device-mapping.js";
import { instanceRequirementsSchema, type InstanceRequirements } from "./instance-requirements.js";
import { licenseSpecificationSchema, type LicenseSpecification } from "./license-specification.js";
import { monitoringSchema, type Monitoring } from "./monitoring.js";
import { operatingSystemSchema, type OperatingSystem } from "./operating-system.js";

export type LaunchParameters = {
  /** The operating system and CPU architecture for the instances. */
  operatingSystem: OperatingSystem;
  instanceRequirements: InstanceRequirements;
  /**
   * The block device mappings for instance store (ephemeral) volumes. You can specify up to five
   * mappings.
   */
  ephemeralVolumes?: EphemeralBlockDeviceMapping[];
  /** The monitoring level for the instances. */
  monitoring?: Monitoring;
  /**
   * The license configurations to associate with the instances. You can specify up to five
   * configurations.
   */
  licenseSpecifications?: LicenseSpecification[];
  capacityReservationSpecification?: CapacityReservationSpecification;
  /** The name of the SSH key pair to configure on the instances for SSH connectivity. */
  sshKeyName?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM instance profile to associate with launched
   * instances. If provided, this overrides the default instance profile.
   */
  instanceProfileArn?: string;
  /**
   * The tags to propagate to all Amazon EC2 resources (instances, volumes, and network interfaces)
   * that the capacity provider creates.
   */
  propagatedTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchParametersSchema: Schema<LaunchParameters> = s.object<LaunchParameters>(
  {
    operatingSystem: operatingSystemSchema,
    instanceRequirements: instanceRequirementsSchema,
    ephemeralVolumes: s.optional(s.array(s.lazy(() => ephemeralBlockDeviceMappingSchema))),
    monitoring: s.optional(s.lazy(() => monitoringSchema)),
    licenseSpecifications: s.optional(s.array(s.lazy(() => licenseSpecificationSchema))),
    capacityReservationSpecification: s.optional(s.lazy(() => capacityReservationSpecificationSchema)),
    sshKeyName: s.optional(s.string()),
    instanceProfileArn: s.optional(s.string()),
    propagatedTags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
