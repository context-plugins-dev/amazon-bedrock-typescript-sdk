import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowDefinitionSchema, type FlowDefinition } from "./flow-definition.js";
import { flowValidationSchema, type FlowValidation } from "./flow-validation.js";
import { statusVariantGnprsaSchema, type StatusVariantGnprsa } from "./status-variant-gnprsa.js";

export type GetFlowResponse = {
  /** The name of the flow. */
  name: string;
  /** The description of the flow. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) of the service role with permissions to create a flow. For more
   * information, see Create a service row for flows in the Amazon Bedrock User Guide.
   */
  executionRoleArn: string;
  /** The Amazon Resource Name (ARN) of the KMS key that the flow is encrypted with. */
  customerEncryptionKeyArn?: string;
  /** The unique identifier of the flow. */
  id: string;
  /** The Amazon Resource Name (ARN) of the flow. */
  arn: string;
  /**
   * The status of the flow. The following statuses are possible: NotPrepared – The flow has been
   * created or updated, but hasn't been prepared. If you just created the flow, you can't test it.
   * If you updated the flow, the DRAFT version won't contain the latest changes for testing. Send a
   * PrepareFlow request to package the latest changes into the DRAFT version. Preparing – The flow
   * is being prepared so that the DRAFT version contains the latest changes for testing. Prepared –
   * The flow is prepared and the DRAFT version contains the latest changes for testing. Failed –
   * The last API operation that you
   */
  status: StatusVariantGnprsa;
  /** The time at which the flow was created. */
  createdAt: Date;
  /** The time at which the flow was last updated. */
  updatedAt: Date;
  /** The version of the flow for which information was retrieved. */
  version: string;
  definition?: FlowDefinition;
  /** A list of validation error messages related to the last failed operation on the flow. */
  validations?: FlowValidation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFlowResponseSchema: Schema<GetFlowResponse> = s.object<GetFlowResponse>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    executionRoleArn: s.string(),
    customerEncryptionKeyArn: s.optional(s.string()),
    id: s.string(),
    arn: s.string(),
    status: statusVariantGnprsaSchema,
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    version: s.string(),
    definition: s.optional(s.lazy(() => flowDefinitionSchema)),
    validations: s.optional(s.array(s.lazy(() => flowValidationSchema))),
  },
  { additionalProperties: s.json() },
);
