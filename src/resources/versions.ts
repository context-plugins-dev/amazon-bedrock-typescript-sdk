import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  automatedReasoningPoliciesVersionsRequestSchema,
  type AutomatedReasoningPoliciesVersionsRequest,
} from "../models/automated-reasoning-policies-versions-request.js";
import {
  bedrockAgentValidationExceptionSchema,
  type BedrockAgentValidationException,
} from "../models/bedrock-agent-validation-exception.js";
import {
  bedrockAgentcoreControlValidationExceptionSchema,
  type BedrockAgentcoreControlValidationException,
} from "../models/bedrock-agentcore-control-validation-exception.js";
import {
  bedrockDataAutomationValidationExceptionSchema,
  type BedrockDataAutomationValidationException,
} from "../models/bedrock-data-automation-validation-exception.js";
import {
  blueprintsVersionsRequestSchema,
  type BlueprintsVersionsRequest,
} from "../models/blueprints-versions-request.js";
import {
  configurationBundlesVersionsRequestSchema,
  type ConfigurationBundlesVersionsRequest,
} from "../models/configuration-bundles-versions-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createAutomatedReasoningPolicyVersionResponseSchema,
  type CreateAutomatedReasoningPolicyVersionResponse,
} from "../models/create-automated-reasoning-policy-version-response.js";
import {
  createBlueprintVersionResponseSchema,
  type CreateBlueprintVersionResponse,
} from "../models/create-blueprint-version-response.js";
import {
  createDatasetVersionResponseSchema,
  type CreateDatasetVersionResponse,
} from "../models/create-dataset-version-response.js";
import {
  createFlowVersionResponseSchema,
  type CreateFlowVersionResponse,
} from "../models/create-flow-version-response.js";
import {
  createPromptVersionResponseSchema,
  type CreatePromptVersionResponse,
} from "../models/create-prompt-version-response.js";
import {
  createRetrievalInstructionVersionResponseSchema,
  type CreateRetrievalInstructionVersionResponse,
} from "../models/create-retrieval-instruction-version-response.js";
import {
  datasetsVersionsRequestSchema,
  type DatasetsVersionsRequest,
} from "../models/datasets-versions-request.js";
import {
  deleteFlowVersionResponseSchema,
  type DeleteFlowVersionResponse,
} from "../models/delete-flow-version-response.js";
import { flowsVersionsRequestSchema, type FlowsVersionsRequest } from "../models/flows-versions-request.js";
import {
  getConfigurationBundleVersionResponseSchema,
  type GetConfigurationBundleVersionResponse,
} from "../models/get-configuration-bundle-version-response.js";
import {
  getFlowVersionResponseSchema,
  type GetFlowVersionResponse,
} from "../models/get-flow-version-response.js";
import { includedDataSchema, type IncludedData } from "../models/included-data.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAgentRuntimeVersionsResponseSchema,
  type ListAgentRuntimeVersionsResponse,
} from "../models/list-agent-runtime-versions-response.js";
import {
  listConfigurationBundleVersionsResponseSchema,
  type ListConfigurationBundleVersionsResponse,
} from "../models/list-configuration-bundle-versions-response.js";
import {
  listDatasetVersionsResponseSchema,
  type ListDatasetVersionsResponse,
} from "../models/list-dataset-versions-response.js";
import {
  listFlowVersionsResponseSchema,
  type ListFlowVersionsResponse,
} from "../models/list-flow-versions-response.js";
import {
  listHarnessVersionsResponseSchema,
  type ListHarnessVersionsResponse,
} from "../models/list-harness-versions-response.js";
import {
  listRetrievalInstructionVersionsResponseSchema,
  type ListRetrievalInstructionVersionsResponse,
} from "../models/list-retrieval-instruction-versions-response.js";
import {
  promptsVersionsRequestSchema,
  type PromptsVersionsRequest,
} from "../models/prompts-versions-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  retrievalinstructionsVersionsRequestSchema,
  type RetrievalinstructionsVersionsRequest,
} from "../models/retrievalinstructions-versions-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Versions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Automated Reasoning Policy Version
   *
   * @remarks
   * Creates a new version of an existing Automated Reasoning policy. This allows you to iterate on
   * your policy rules while maintaining previous versions for rollback or comparison purposes.
   *
   * @returns Success
   *
   * @throws {@link Versions.CreateAutomatedReasoningPolicyVersion2Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAutomatedReasoningPolicyVersion2(
    request: Versions.CreateAutomatedReasoningPolicyVersion2Request,
    options?: RequestOptions,
  ): ApiPromise<
    CreateAutomatedReasoningPolicyVersionResponse,
    Versions.CreateAutomatedReasoningPolicyVersion2Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/versions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyArn", value: request.policyArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => automatedReasoningPoliciesVersionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAutomatedReasoningPolicyVersionResponseSchema },
        errorFactory: Versions.CreateAutomatedReasoningPolicyVersion2Error,
      },
      options,
    );
  }

  /**
   * Create Blueprint Version
   *
   * @remarks
   * Creates a new version of an existing Amazon Bedrock Data Automation Blueprint
   *
   * @returns Success
   *
   * @throws {@link Versions.CreateBlueprintVersionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createBlueprintVersion(
    request: Versions.CreateBlueprintVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateBlueprintVersionResponse, Versions.CreateBlueprintVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi("/blueprints/{blueprintArn}/versions/"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "blueprintArn", value: request.blueprintArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => blueprintsVersionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createBlueprintVersionResponseSchema },
        errorFactory: Versions.CreateBlueprintVersionError,
      },
      options,
    );
  }

  /**
   * Create Dataset Version
   *
   * @remarks
   * Publishes the current DRAFT as a new numbered version. The DRAFT is preserved and remains
   * editable after publishing. Returns immediately with status UPDATING. Poll GetDataset until
   * status transitions to ACTIVE or UPDATE_FAILED.
   *
   * @returns Success
   *
   * @throws {@link Versions.CreateDatasetVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDatasetVersion(
    request: Versions.CreateDatasetVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDatasetVersionResponse, Versions.CreateDatasetVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/datasets/{datasetId}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datasetId", value: request.datasetId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => datasetsVersionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDatasetVersionResponseSchema },
        errorFactory: Versions.CreateDatasetVersionError,
      },
      options,
    );
  }

  /**
   * Create Flow Version
   *
   * @remarks
   * Creates a version of the flow that you can deploy. For more information, see Deploy a flow in
   * Amazon Bedrock in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Versions.CreateFlowVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createFlowVersion(
    request: Versions.CreateFlowVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateFlowVersionResponse, Versions.CreateFlowVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/flows/{flowIdentifier}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => flowsVersionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createFlowVersionResponseSchema },
        errorFactory: Versions.CreateFlowVersionError,
      },
      options,
    );
  }

  /**
   * Create Prompt Version
   *
   * @remarks
   * Creates a static snapshot of your prompt that can be deployed to production. For more
   * information, see Deploy prompts using Prompt management by creating versions in the Amazon
   * Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Versions.CreatePromptVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPromptVersion(
    request: Versions.CreatePromptVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreatePromptVersionResponse, Versions.CreatePromptVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/prompts/{promptIdentifier}/versions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "promptIdentifier", value: request.promptIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => promptsVersionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPromptVersionResponseSchema },
        errorFactory: Versions.CreatePromptVersionError,
      },
      options,
    );
  }

  /**
   * Create Retrieval Instruction Version
   *
   * @remarks
   * Creates an immutable numbered version from the retrieval instruction's current reviewed
   * content. The service creates the version synchronously. The service numbers versions from 1 and
   * assigns them in order, never reusing a number.
   *
   * @returns Success
   *
   * @throws {@link Versions.CreateRetrievalInstructionVersionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRetrievalInstructionVersion(
    request: Versions.CreateRetrievalInstructionVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateRetrievalInstructionVersionResponse, Versions.CreateRetrievalInstructionVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/retrievalinstructions/{retrievalInstructionId}/versions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "retrievalInstructionId", value: request.retrievalInstructionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => retrievalinstructionsVersionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRetrievalInstructionVersionResponseSchema },
        errorFactory: Versions.CreateRetrievalInstructionVersionError,
      },
      options,
    );
  }

  /**
   * Delete Flow Version
   *
   * @remarks
   * Deletes a version of a flow.
   *
   * @returns Success
   *
   * @throws {@link Versions.DeleteFlowVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFlowVersion(
    request: Versions.DeleteFlowVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteFlowVersionResponse, Versions.DeleteFlowVersionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/flows/{flowIdentifier}/versions/{flowVersion}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() },
          { name: "flowVersion", value: request.flowVersion, schema: s.string() },
        ],
        query: [
          {
            name: "skipResourceInUseCheck",
            value: request.skipResourceInUseCheck,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteFlowVersionResponseSchema },
        errorFactory: Versions.DeleteFlowVersionError,
      },
      options,
    );
  }

  /**
   * Get Configuration Bundle Version
   *
   * @remarks
   * Gets a specific version of a configuration bundle by its version identifier.
   *
   * @returns Success
   *
   * @throws {@link Versions.GetConfigurationBundleVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConfigurationBundleVersion(
    request: Versions.GetConfigurationBundleVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetConfigurationBundleVersionResponse, Versions.GetConfigurationBundleVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/configuration-bundles/{bundleId}/versions/{versionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "bundleId", value: request.bundleId, schema: s.string() },
          { name: "versionId", value: request.versionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConfigurationBundleVersionResponseSchema },
        errorFactory: Versions.GetConfigurationBundleVersionError,
      },
      options,
    );
  }

  /**
   * Get Flow Version
   *
   * @remarks
   * Retrieves information about a version of a flow. For more information, see Deploy a flow in
   * Amazon Bedrock in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Versions.GetFlowVersionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFlowVersion(
    request: Versions.GetFlowVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetFlowVersionResponse, Versions.GetFlowVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/flows/{flowIdentifier}/versions/{flowVersion}/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() },
          { name: "flowVersion", value: request.flowVersion, schema: s.string() },
        ],
        query: [
          {
            name: "includedData",
            value: request.includedData,
            schema: s.optional(s.lazy(() => includedDataSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFlowVersionResponseSchema },
        errorFactory: Versions.GetFlowVersionError,
      },
      options,
    );
  }

  /**
   * List Agent Runtime Versions
   *
   * @remarks
   * Lists all versions of a specific Amazon Secure Agent.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListAgentRuntimeVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAgentRuntimeVersions(
    request: Versions.ListAgentRuntimeVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAgentRuntimeVersionsResponse, Versions.ListAgentRuntimeVersionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/runtimes/{agentRuntimeId}/versions/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentRuntimeId", value: request.agentRuntimeId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAgentRuntimeVersionsResponseSchema },
        errorFactory: Versions.ListAgentRuntimeVersionsError,
      },
      options,
    );
  }

  /**
   * List Configuration Bundle Versions
   *
   * @remarks
   * Lists all versions of a configuration bundle, with optional filtering by branch name or
   * creation source.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListConfigurationBundleVersionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listConfigurationBundleVersions(
    request: Versions.ListConfigurationBundleVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListConfigurationBundleVersionsResponse, Versions.ListConfigurationBundleVersionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/configuration-bundles/{bundleId}/versions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "bundleId", value: request.bundleId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => configurationBundlesVersionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listConfigurationBundleVersionsResponseSchema },
        errorFactory: Versions.ListConfigurationBundleVersionsError,
      },
      options,
    );
  }

  /**
   * List Dataset Versions
   *
   * @remarks
   * Lists all published versions of a dataset, sorted by version number descending (newest first).
   * Does not include the DRAFT working copy.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListDatasetVersionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDatasetVersions(
    request: Versions.ListDatasetVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDatasetVersionsResponse, Versions.ListDatasetVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/datasets/{datasetId}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datasetId", value: request.datasetId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDatasetVersionsResponseSchema },
        errorFactory: Versions.ListDatasetVersionsError,
      },
      options,
    );
  }

  /**
   * List Flow Versions
   *
   * @remarks
   * Returns a list of information about each flow. For more information, see Deploy a flow in
   * Amazon Bedrock in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListFlowVersionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFlowVersions(
    request: Versions.ListFlowVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListFlowVersionsResponse, Versions.ListFlowVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/flows/{flowIdentifier}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listFlowVersionsResponseSchema },
        errorFactory: Versions.ListFlowVersionsError,
      },
      options,
    );
  }

  /**
   * List Harness Versions
   *
   * @remarks
   * Operation to list the versions of a Harness.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListHarnessVersionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listHarnessVersions(
    request: Versions.ListHarnessVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListHarnessVersionsResponse, Versions.ListHarnessVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/harnesses/{harnessId}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "harnessId", value: request.harnessId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listHarnessVersionsResponseSchema },
        errorFactory: Versions.ListHarnessVersionsError,
      },
      options,
    );
  }

  /**
   * List Retrieval Instruction Versions
   *
   * @remarks
   * Lists the numbered versions of a retrieval instruction, newest first. DRAFT is not listed; read
   * it with GetRetrievalInstruction without retrievalInstructionVersion. Results are paginated. Use
   * the nextToken parameter to retrieve additional results.
   *
   * @returns Success
   *
   * @throws {@link Versions.ListRetrievalInstructionVersionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRetrievalInstructionVersions(
    request: Versions.ListRetrievalInstructionVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListRetrievalInstructionVersionsResponse, Versions.ListRetrievalInstructionVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi(
          "/retrievalinstructions/{retrievalInstructionId}/versions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "retrievalInstructionId", value: request.retrievalInstructionId, schema: s.string() },
        ],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRetrievalInstructionVersionsResponseSchema },
        errorFactory: Versions.ListRetrievalInstructionVersionsError,
      },
      options,
    );
  }
}

export namespace Versions {
  export type CreateAutomatedReasoningPolicyVersion2Request = {
    /**
     * The Amazon Resource Name (ARN) of the Automated Reasoning policy for which to create a
     * version.
     */
    policyArn: string;
    body?: AutomatedReasoningPoliciesVersionsRequest;
  };

  export class CreateAutomatedReasoningPolicyVersion2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAutomatedReasoningPolicyVersion2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type CreateBlueprintVersionRequest = {
    /** ARN generated at the server side when a Blueprint is created */
    blueprintArn: string;
    body?: BlueprintsVersionsRequest;
  };

  export class CreateBlueprintVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBlueprintVersionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockDataAutomationValidationException",
        decode: { kind: "json", schema: bedrockDataAutomationValidationExceptionSchema },
      },
    ];
  }

  export type CreateDatasetVersionRequest = {
    /** The unique identifier of the dataset to publish a version for. */
    datasetId: string;
    body?: DatasetsVersionsRequest;
  };

  export class CreateDatasetVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDatasetVersionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type CreateFlowVersionRequest = {
    /** The unique identifier of the flow that you want to create a version of. */
    flowIdentifier: string;
    body?: FlowsVersionsRequest;
  };

  export class CreateFlowVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFlowVersionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type CreatePromptVersionRequest = {
    /** The unique identifier of the prompt that you want to create a version of. */
    promptIdentifier: string;
    body?: PromptsVersionsRequest;
  };

  export class CreatePromptVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePromptVersionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type CreateRetrievalInstructionVersionRequest = {
    /** The identifier of the retrieval instruction to version. */
    retrievalInstructionId: string;
    body?: RetrievalinstructionsVersionsRequest;
  };

  export class CreateRetrievalInstructionVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRetrievalInstructionVersionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type DeleteFlowVersionRequest = {
    /** The unique identifier of the flow whose version that you want to delete */
    flowIdentifier: string;
    /** The version of the flow that you want to delete. */
    flowVersion: string;
    /**
     * By default, this value is false and deletion is stopped if the resource is in use. If you set
     * it to true, the resource will be deleted even if the resource is in use.
     */
    skipResourceInUseCheck?: boolean;
  };

  export class DeleteFlowVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFlowVersionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type GetConfigurationBundleVersionRequest = {
    /** The unique identifier of the configuration bundle. */
    bundleId: string;
    /** The version identifier of the configuration bundle version to retrieve. */
    versionId: string;
  };

  export class GetConfigurationBundleVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConfigurationBundleVersionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type GetFlowVersionRequest = {
    /** The unique identifier of the flow for which to get information. */
    flowIdentifier: string;
    /** The version of the flow for which to get information. */
    flowVersion: string;
    /**
     * Controls the scope of data returned. Set to METADATA_ONLY to return only resource metadata.
     * Set to ALL_DATA or omit this field to return the full response.
     */
    includedData?: IncludedData;
  };

  export class GetFlowVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFlowVersionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type ListAgentRuntimeVersionsRequest = {
    /** The unique identifier of the AgentCore Runtime to list versions for. */
    agentRuntimeId: string;
    /** The maximum number of results to return in the response. */
    maxResults?: number;
    /** A token to retrieve the next page of results. */
    nextToken?: string;
  };

  export class ListAgentRuntimeVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAgentRuntimeVersionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type ListConfigurationBundleVersionsRequest = {
    /** The unique identifier of the configuration bundle to list versions for. */
    bundleId: string;
    /**
     * If the total number of results is greater than the maxResults value provided in the request,
     * enter the token returned in the nextToken field in the response in this field to return the
     * next batch of results.
     */
    nextToken?: string;
    /**
     * The maximum number of results to return in the response. If the total number of results is
     * greater than this value, use the token returned in the response in the nextToken field when
     * making another request to return the next batch of results.
     */
    maxResults?: number;
    body?: ConfigurationBundlesVersionsRequest;
  };

  export class ListConfigurationBundleVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListConfigurationBundleVersionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type ListDatasetVersionsRequest = {
    /** The unique identifier of the dataset. */
    datasetId: string;
    /** The token for the next page of results. */
    nextToken?: string;
    /** The maximum number of versions to return per page. */
    maxResults?: number;
  };

  export class ListDatasetVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDatasetVersionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type ListFlowVersionsRequest = {
    /** The unique identifier of the flow. */
    flowIdentifier: string;
    /**
     * The maximum number of results to return in the response. If the total number of results is
     * greater than this value, use the token returned in the response in the nextToken field when
     * making another request to return the next batch of results.
     */
    maxResults?: number;
    /**
     * If the total number of results is greater than the maxResults value provided in the request,
     * enter the token returned in the nextToken field in the response in this field to return the
     * next batch of results.
     */
    nextToken?: string;
  };

  export class ListFlowVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFlowVersionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type ListHarnessVersionsRequest = {
    /** The ID of the harness whose versions are listed. */
    harnessId: string;
    /** The maximum number of results to return in a single call. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
  };

  export class ListHarnessVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListHarnessVersionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type ListRetrievalInstructionVersionsRequest = {
    /** The identifier of the retrieval instruction whose versions to list. */
    retrievalInstructionId: string;
    /**
     * Specifies the maximum number of versions to return in a single page. The service enforces the
     * effective upper bound.
     */
    maxResults?: number;
    /** The pagination token from a previous ListRetrievalInstructionVersions response. */
    nextToken?: string;
  };

  export class ListRetrievalInstructionVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRetrievalInstructionVersionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }
}
