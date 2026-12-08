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
  agenticRetrieveStreamRequestSchema,
  type AgenticRetrieveStreamRequest,
} from "../models/agentic-retrieve-stream-request.js";
import {
  agenticRetrieveStreamResponseSchema,
  type AgenticRetrieveStreamResponse,
} from "../models/agentic-retrieve-stream-response.js";
import {
  agentsAgentAliasesSessionsSessionIdTextRequestSchema,
  type AgentsAgentAliasesSessionsSessionIdTextRequest,
} from "../models/agents-agent-aliases-sessions-session-id-text-request.js";
import {
  applyGuardrailResponseSchema,
  type ApplyGuardrailResponse,
} from "../models/apply-guardrail-response.js";
import {
  assetTypeGetAutomatedReasoningPolicyBuildWorkflowResultAssetsSchema,
  type AssetTypeGetAutomatedReasoningPolicyBuildWorkflowResultAssets,
} from "../models/asset-type-get-automated-reasoning-policy-build-workflow-result-assets.js";
import {
  automatedReasoningPoliciesBuildWorkflowsAnnotationsRequestSchema,
  type AutomatedReasoningPoliciesBuildWorkflowsAnnotationsRequest,
} from "../models/automated-reasoning-policies-build-workflows-annotations-request.js";
import {
  automatedReasoningPoliciesBuildWorkflowsTestWorkflowsRequestSchema,
  type AutomatedReasoningPoliciesBuildWorkflowsTestWorkflowsRequest,
} from "../models/automated-reasoning-policies-build-workflows-test-workflows-request.js";
import {
  automatedReasoningPoliciesVersionsRequestSchema,
  type AutomatedReasoningPoliciesVersionsRequest,
} from "../models/automated-reasoning-policies-versions-request.js";
import {
  automatedReasoningPolicyBuildWorkflowSourceSchema,
  type AutomatedReasoningPolicyBuildWorkflowSource,
} from "../models/automated-reasoning-policy-build-workflow-source.js";
import { badGatewayExceptionSchema, type BadGatewayException } from "../models/bad-gateway-exception.js";
import {
  bedrockAgentListTagsForResourceResponseSchema,
  type BedrockAgentListTagsForResourceResponse,
} from "../models/bedrock-agent-list-tags-for-resource-response.js";
import {
  bedrockAgentRuntimeInternalServerExceptionSchema,
  type BedrockAgentRuntimeInternalServerException,
} from "../models/bedrock-agent-runtime-internal-server-exception.js";
import {
  bedrockAgentValidationExceptionSchema,
  type BedrockAgentValidationException,
} from "../models/bedrock-agent-validation-exception.js";
import {
  bedrockAgentcoreControlServiceExceptionSchema,
  type BedrockAgentcoreControlServiceException,
} from "../models/bedrock-agentcore-control-service-exception.js";
import {
  bedrockAgentcoreControlThrottledExceptionSchema,
  type BedrockAgentcoreControlThrottledException,
} from "../models/bedrock-agentcore-control-throttled-exception.js";
import {
  bedrockAgentcoreControlValidationExceptionSchema,
  type BedrockAgentcoreControlValidationException,
} from "../models/bedrock-agentcore-control-validation-exception.js";
import {
  bedrockAgentcoreServiceUnavailableExceptionSchema,
  type BedrockAgentcoreServiceUnavailableException,
} from "../models/bedrock-agentcore-service-unavailable-exception.js";
import {
  bedrockAgentcoreValidationExceptionSchema,
  type BedrockAgentcoreValidationException,
} from "../models/bedrock-agentcore-validation-exception.js";
import {
  bedrockDataAutomationValidationExceptionSchema,
  type BedrockDataAutomationValidationException,
} from "../models/bedrock-data-automation-validation-exception.js";
import {
  blueprintsCopyStageRequestSchema,
  type BlueprintsCopyStageRequest,
} from "../models/blueprints-copy-stage-request.js";
import {
  browserProfilesSaveRequestSchema,
  type BrowserProfilesSaveRequest,
} from "../models/browser-profiles-save-request.js";
import {
  buildWorkflowTypeAmazonBedrockOperationsApiSchema,
  type BuildWorkflowTypeAmazonBedrockOperationsApi,
} from "../models/build-workflow-type-amazon-bedrock-operations-api.js";
import {
  checkIngestedDocumentAclResponseSchema,
  type CheckIngestedDocumentAclResponse,
} from "../models/check-ingested-document-acl-response.js";
import {
  codeInterpretersToolsInvokeRequestSchema,
  type CodeInterpretersToolsInvokeRequest,
} from "../models/code-interpreters-tools-invoke-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { countTokensResponseSchema, type CountTokensResponse } from "../models/count-tokens-response.js";
import {
  createAutomatedReasoningPolicyVersionResponseSchema,
  type CreateAutomatedReasoningPolicyVersionResponse,
} from "../models/create-automated-reasoning-policy-version-response.js";
import {
  createFoundationModelAgreementRequestSchema,
  type CreateFoundationModelAgreementRequest,
} from "../models/create-foundation-model-agreement-request.js";
import {
  createFoundationModelAgreementResponseSchema,
  type CreateFoundationModelAgreementResponse,
} from "../models/create-foundation-model-agreement-response.js";
import {
  createModelInvocationJobResponseSchema,
  type CreateModelInvocationJobResponse,
} from "../models/create-model-invocation-job-response.js";
import {
  dataAutomationLibrariesEntityTypeEntitiesRequestSchema,
  type DataAutomationLibrariesEntityTypeEntitiesRequest,
} from "../models/data-automation-libraries-entity-type-entities-request.js";
import { dataRetentionRequestSchema, type DataRetentionRequest } from "../models/data-retention-request.js";
import {
  deleteFoundationModelAgreementRequestSchema,
  type DeleteFoundationModelAgreementRequest,
} from "../models/delete-foundation-model-agreement-request.js";
import { deleteMemoryOutputSchema, type DeleteMemoryOutput } from "../models/delete-memory-output.js";
import {
  dependencyFailedExceptionSchema,
  type DependencyFailedException,
} from "../models/dependency-failed-exception.js";
import { entityTypeSchema, type EntityType } from "../models/entity-type.js";
import {
  exportAutomatedReasoningPolicyVersionResponseSchema,
  type ExportAutomatedReasoningPolicyVersionResponse,
} from "../models/export-automated-reasoning-policy-version-response.js";
import {
  gatewaysSynchronizeTargetsRequestSchema,
  type GatewaysSynchronizeTargetsRequest,
} from "../models/gateways-synchronize-targets-request.js";
import { generateQueryRequestSchema, type GenerateQueryRequest } from "../models/generate-query-request.js";
import {
  generateQueryResponseSchema,
  type GenerateQueryResponse,
} from "../models/generate-query-response.js";
import {
  getAccountDataRetentionResponseSchema,
  type GetAccountDataRetentionResponse,
} from "../models/get-account-data-retention-response.js";
import {
  getAutomatedReasoningPolicyAnnotationsResponseSchema,
  type GetAutomatedReasoningPolicyAnnotationsResponse,
} from "../models/get-automated-reasoning-policy-annotations-response.js";
import {
  getAutomatedReasoningPolicyBuildWorkflowResultAssetsResponseSchema,
  type GetAutomatedReasoningPolicyBuildWorkflowResultAssetsResponse,
} from "../models/get-automated-reasoning-policy-build-workflow-result-assets-response.js";
import {
  getAutomatedReasoningPolicyNextScenarioResponseSchema,
  type GetAutomatedReasoningPolicyNextScenarioResponse,
} from "../models/get-automated-reasoning-policy-next-scenario-response.js";
import {
  getAutomatedReasoningPolicyTestResultResponseSchema,
  type GetAutomatedReasoningPolicyTestResultResponse,
} from "../models/get-automated-reasoning-policy-test-result-response.js";
import {
  getBlueprintOptimizationStatusResponseSchema,
  type GetBlueprintOptimizationStatusResponse,
} from "../models/get-blueprint-optimization-status-response.js";
import {
  getDataAutomationLibraryEntityResponseSchema,
  type GetDataAutomationLibraryEntityResponse,
} from "../models/get-data-automation-library-entity-response.js";
import {
  getDocumentContentResponseSchema,
  type GetDocumentContentResponse,
} from "../models/get-document-content-response.js";
import {
  getExecutionFlowSnapshotResponseSchema,
  type GetExecutionFlowSnapshotResponse,
} from "../models/get-execution-flow-snapshot-response.js";
import {
  getFoundationModelAvailabilityResponseSchema,
  type GetFoundationModelAvailabilityResponse,
} from "../models/get-foundation-model-availability-response.js";
import {
  getIngestedDocumentAclResponseSchema,
  type GetIngestedDocumentAclResponse,
} from "../models/get-ingested-document-acl-response.js";
import { getMemoryOutputSchema, type GetMemoryOutput } from "../models/get-memory-output.js";
import {
  getMemoryRecordOutputSchema,
  type GetMemoryRecordOutput,
} from "../models/get-memory-record-output.js";
import {
  getModelInvocationJobResponseSchema,
  type GetModelInvocationJobResponse,
} from "../models/get-model-invocation-job-response.js";
import {
  getPolicyEngineSummaryResponseSchema,
  type GetPolicyEngineSummaryResponse,
} from "../models/get-policy-engine-summary-response.js";
import {
  getPolicyGenerationSummaryResponseSchema,
  type GetPolicyGenerationSummaryResponse,
} from "../models/get-policy-generation-summary-response.js";
import {
  getPolicySummaryResponseSchema,
  type GetPolicySummaryResponse,
} from "../models/get-policy-summary-response.js";
import {
  getUseCaseForModelAccessResponseSchema,
  type GetUseCaseForModelAccessResponse,
} from "../models/get-use-case-for-model-access-response.js";
import {
  guardrailChecksInvokeRequestSchema,
  type GuardrailChecksInvokeRequest,
} from "../models/guardrail-checks-invoke-request.js";
import {
  guardrailVersionApplyRequestSchema,
  type GuardrailVersionApplyRequest,
} from "../models/guardrail-version-apply-request.js";
import { ingestDataOutputSchema, type IngestDataOutput } from "../models/ingest-data-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  invalidInputExceptionSchema,
  type InvalidInputException,
} from "../models/invalid-input-exception.js";
import { invokeAgentResponseSchema, type InvokeAgentResponse } from "../models/invoke-agent-response.js";
import {
  invokeAgentRuntimeCommandRequestBodySchema,
  type InvokeAgentRuntimeCommandRequestBody,
} from "../models/invoke-agent-runtime-command-request-body.js";
import {
  invokeAgentRuntimeCommandResponseSchema,
  type InvokeAgentRuntimeCommandResponse,
} from "../models/invoke-agent-runtime-command-response.js";
import {
  invokeBlueprintOptimizationAsyncRequestSchema,
  type InvokeBlueprintOptimizationAsyncRequest,
} from "../models/invoke-blueprint-optimization-async-request.js";
import {
  invokeBlueprintOptimizationAsyncResponseSchema,
  type InvokeBlueprintOptimizationAsyncResponse,
} from "../models/invoke-blueprint-optimization-async-response.js";
import {
  invokeCodeInterpreterResponseSchema,
  type InvokeCodeInterpreterResponse,
} from "../models/invoke-code-interpreter-response.js";
import {
  invokeGuardrailChecksResponseSchema,
  type InvokeGuardrailChecksResponse,
} from "../models/invoke-guardrail-checks-response.js";
import {
  invokeModelWithBidirectionalStreamInputSchema,
  type InvokeModelWithBidirectionalStreamInput,
} from "../models/invoke-model-with-bidirectional-stream-input.js";
import {
  invokeModelWithBidirectionalStreamResponseSchema,
  type InvokeModelWithBidirectionalStreamResponse,
} from "../models/invoke-model-with-bidirectional-stream-response.js";
import {
  invokeWebSearchOutputSchema,
  type InvokeWebSearchOutput,
} from "../models/invoke-web-search-output.js";
import {
  knowledgebasesDatasourcesCheckIngestedDocumentAclRequestSchema,
  type KnowledgebasesDatasourcesCheckIngestedDocumentAclRequest,
} from "../models/knowledgebases-datasources-check-ingested-document-acl-request.js";
import {
  knowledgebasesDatasourcesDocumentsDocumentIdContentRequestSchema,
  type KnowledgebasesDatasourcesDocumentsDocumentIdContentRequest,
} from "../models/knowledgebases-datasources-documents-document-id-content-request.js";
import {
  knowledgebasesDatasourcesGetIngestedDocumentAclRequestSchema,
  type KnowledgebasesDatasourcesGetIngestedDocumentAclRequest,
} from "../models/knowledgebases-datasources-get-ingested-document-acl-request.js";
import {
  knowledgebasesRetrieveRequestSchema,
  type KnowledgebasesRetrieveRequest,
} from "../models/knowledgebases-retrieve-request.js";
import { listActorsOutputSchema, type ListActorsOutput } from "../models/list-actors-output.js";
import {
  listAgentRuntimeVersionsByCapacityProviderOutputSchema,
  type ListAgentRuntimeVersionsByCapacityProviderOutput,
} from "../models/list-agent-runtime-versions-by-capacity-provider-output.js";
import {
  listAutomatedReasoningPolicyTestResultsResponseSchema,
  type ListAutomatedReasoningPolicyTestResultsResponse,
} from "../models/list-automated-reasoning-policy-test-results-response.js";
import {
  listDataAutomationLibraryEntitiesResponseSchema,
  type ListDataAutomationLibraryEntitiesResponse,
} from "../models/list-data-automation-library-entities-response.js";
import {
  listFoundationModelAgreementOffersResponseSchema,
  type ListFoundationModelAgreementOffersResponse,
} from "../models/list-foundation-model-agreement-offers-response.js";
import {
  listMemoryExtractionJobsOutputSchema,
  type ListMemoryExtractionJobsOutput,
} from "../models/list-memory-extraction-jobs-output.js";
import {
  listModelInvocationJobsResponseSchema,
  type ListModelInvocationJobsResponse,
} from "../models/list-model-invocation-jobs-response.js";
import {
  listPaymentConnectorsResponseSchema,
  type ListPaymentConnectorsResponse,
} from "../models/list-payment-connectors-response.js";
import {
  listPolicyEngineSummariesResponseSchema,
  type ListPolicyEngineSummariesResponse,
} from "../models/list-policy-engine-summaries-response.js";
import {
  listPolicyGenerationAssetsResponseSchema,
  type ListPolicyGenerationAssetsResponse,
} from "../models/list-policy-generation-assets-response.js";
import {
  listPolicyGenerationSummariesResponseSchema,
  type ListPolicyGenerationSummariesResponse,
} from "../models/list-policy-generation-summaries-response.js";
import {
  listPolicySummariesResponseSchema,
  type ListPolicySummariesResponse,
} from "../models/list-policy-summaries-response.js";
import {
  listTagsForResourceRequestListTagsForResourceSchema,
  type ListTagsForResourceRequestListTagsForResource,
} from "../models/list-tags-for-resource-request-list-tags-for-resource.js";
import {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "../models/list-tags-for-resource-response.js";
import {
  marketplaceModelEndpointsRegistrationRequestSchema,
  type MarketplaceModelEndpointsRegistrationRequest,
} from "../models/marketplace-model-endpoints-registration-request.js";
import {
  memoriesActorsRequestSchema,
  type MemoriesActorsRequest,
} from "../models/memories-actors-request.js";
import {
  memoriesExtractionJobsRequestSchema,
  type MemoriesExtractionJobsRequest,
} from "../models/memories-extraction-jobs-request.js";
import {
  memoriesExtractionJobsStartRequestSchema,
  type MemoriesExtractionJobsStartRequest,
} from "../models/memories-extraction-jobs-start-request.js";
import {
  memoriesIngestRequestSchema,
  type MemoriesIngestRequest,
} from "../models/memories-ingest-request.js";
import {
  memoriesRetrieveRequestSchema,
  type MemoriesRetrieveRequest,
} from "../models/memories-retrieve-request.js";
import {
  memoriesUpdateRequestSchema,
  type MemoriesUpdateRequest,
} from "../models/memories-update-request.js";
import {
  modelCountTokensRequestSchema,
  type ModelCountTokensRequest,
} from "../models/model-count-tokens-request.js";
import { modelErrorExceptionSchema, type ModelErrorException } from "../models/model-error-exception.js";
import {
  modelInvocationJobRequestSchema,
  type ModelInvocationJobRequest,
} from "../models/model-invocation-job-request.js";
import {
  modelNotReadyExceptionSchema,
  type ModelNotReadyException,
} from "../models/model-not-ready-exception.js";
import {
  modelTimeoutExceptionSchema,
  type ModelTimeoutException,
} from "../models/model-timeout-exception.js";
import { offerTypeSchema, type OfferType } from "../models/offer-type.js";
import {
  optimizePromptRequestSchema,
  type OptimizePromptRequest,
} from "../models/optimize-prompt-request.js";
import {
  optimizePromptResponseSchema,
  type OptimizePromptResponse,
} from "../models/optimize-prompt-response.js";
import {
  paymentsManagersConnectorsRotateCredentialsRequestSchema,
  type PaymentsManagersConnectorsRotateCredentialsRequest,
} from "../models/payments-managers-connectors-rotate-credentials-request.js";
import {
  putAccountDataRetentionResponseSchema,
  type PutAccountDataRetentionResponse,
} from "../models/put-account-data-retention-response.js";
import {
  registerMarketplaceModelEndpointResponseSchema,
  type RegisterMarketplaceModelEndpointResponse,
} from "../models/register-marketplace-model-endpoint-response.js";
import {
  registriesRecordsStatusRequestSchema,
  type RegistriesRecordsStatusRequest,
} from "../models/registries-records-status-request.js";
import {
  registryRecordsSearchRequestSchema,
  type RegistryRecordsSearchRequest,
} from "../models/registry-records-search-request.js";
import { rerankRequestSchema, type RerankRequest } from "../models/rerank-request.js";
import { rerankResponseSchema, type RerankResponse } from "../models/rerank-response.js";
import {
  resourceInUseExceptionSchema,
  type ResourceInUseException,
} from "../models/resource-in-use-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  retrieveAndGenerateRequestSchema,
  type RetrieveAndGenerateRequest,
} from "../models/retrieve-and-generate-request.js";
import {
  retrieveAndGenerateResponseSchema,
  type RetrieveAndGenerateResponse,
} from "../models/retrieve-and-generate-response.js";
import {
  retrieveAndGenerateStreamRequestSchema,
  type RetrieveAndGenerateStreamRequest,
} from "../models/retrieve-and-generate-stream-request.js";
import {
  retrieveAndGenerateStreamResponseSchema,
  type RetrieveAndGenerateStreamResponse,
} from "../models/retrieve-and-generate-stream-response.js";
import {
  retrieveMemoryRecordsOutputSchema,
  type RetrieveMemoryRecordsOutput,
} from "../models/retrieve-memory-records-output.js";
import { retrieveResponseSchema, type RetrieveResponse } from "../models/retrieve-response.js";
import {
  retryableConflictExceptionSchema,
  type RetryableConflictException,
} from "../models/retryable-conflict-exception.js";
import {
  rotatePaymentConnectorCredentialsResponseSchema,
  type RotatePaymentConnectorCredentialsResponse,
} from "../models/rotate-payment-connector-credentials-response.js";
import { runtimeClientErrorSchema, type RuntimeClientError } from "../models/runtime-client-error.js";
import {
  runtimesStopruntimesessionRequestSchema,
  type RuntimesStopruntimesessionRequest,
} from "../models/runtimes-stopruntimesession-request.js";
import {
  saveBrowserSessionProfileResponseSchema,
  type SaveBrowserSessionProfileResponse,
} from "../models/save-browser-session-profile-response.js";
import {
  searchRegistryRecordsResponseSchema,
  type SearchRegistryRecordsResponse,
} from "../models/search-registry-records-response.js";
import { serviceExceptionSchema, type ServiceException } from "../models/service-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import { sortBySchema, type SortBy } from "../models/sort-by.js";
import { sortOrderSchema, type SortOrder } from "../models/sort-order.js";
import {
  startAutomatedReasoningPolicyBuildWorkflowResponseSchema,
  type StartAutomatedReasoningPolicyBuildWorkflowResponse,
} from "../models/start-automated-reasoning-policy-build-workflow-response.js";
import {
  startAutomatedReasoningPolicyTestWorkflowResponseSchema,
  type StartAutomatedReasoningPolicyTestWorkflowResponse,
} from "../models/start-automated-reasoning-policy-test-workflow-response.js";
import {
  startMemoryExtractionJobOutputSchema,
  type StartMemoryExtractionJobOutput,
} from "../models/start-memory-extraction-job-output.js";
import {
  statusEqualsAmazonBedrockOperationsApiSchema,
  type StatusEqualsAmazonBedrockOperationsApi,
} from "../models/status-equals-amazon-bedrock-operations-api.js";
import {
  stopRuntimeSessionResponseSchema,
  type StopRuntimeSessionResponse,
} from "../models/stop-runtime-session-response.js";
import {
  submitRegistryRecordForApprovalResponseSchema,
  type SubmitRegistryRecordForApprovalResponse,
} from "../models/submit-registry-record-for-approval-response.js";
import {
  synchronizeGatewayTargetsResponseSchema,
  type SynchronizeGatewayTargetsResponse,
} from "../models/synchronize-gateway-targets-response.js";
import {
  tagResourceRequestTagResourceSchema,
  type TagResourceRequestTagResource,
} from "../models/tag-resource-request-tag-resource.js";
import { tagsRequestSchema, type TagsRequest } from "../models/tags-request.js";
import { throttledExceptionSchema, type ThrottledException } from "../models/throttled-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { tooManyTagsExceptionSchema, type TooManyTagsException } from "../models/too-many-tags-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  untagResourceRequestUntagResourceSchema,
  type UntagResourceRequestUntagResource,
} from "../models/untag-resource-request-untag-resource.js";
import {
  updateAutomatedReasoningPolicyAnnotationsResponseSchema,
  type UpdateAutomatedReasoningPolicyAnnotationsResponse,
} from "../models/update-automated-reasoning-policy-annotations-response.js";
import { updateMemoryOutputSchema, type UpdateMemoryOutput } from "../models/update-memory-output.js";
import {
  updateRegistryRecordStatusResponseSchema,
  type UpdateRegistryRecordStatusResponse,
} from "../models/update-registry-record-status-response.js";
import {
  useCaseForModelAccessRequestSchema,
  type UseCaseForModelAccessRequest,
} from "../models/use-case-for-model-access-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import { viewSchema, type View } from "../models/view.js";
import {
  webSearchInvokeRequestSchema,
  type WebSearchInvokeRequest,
} from "../models/web-search-invoke-request.js";
import {
  xAmzTargetGetDataAutomationStatusSchema,
  type XAmzTargetGetDataAutomationStatus,
} from "../models/xamz-target-get-data-automation-status.js";
import {
  xAmzTargetInvokeDataAutomationAsyncSchema,
  type XAmzTargetInvokeDataAutomationAsync,
} from "../models/xamz-target-invoke-data-automation-async.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Agentic Retrieve Stream
   *
   * @remarks
   * Retrieves information from one or more knowledge bases using an agentic approach. Agentic
   * retrieval uses a foundation model to intelligently decompose complex queries into sub-queries
   * and iteratively retrieve relevant information from your knowledge bases. This approach improves
   * retrieval accuracy for complex, multi-step questions that a single retrieval pass might not
   * fully address. The operation returns results through a stream that includes retrieval results,
   * trace events for visibility into the process, and a generated response synthesized from the
   * results by default, which can be turned off.
   *
   * @returns Success
   *
   * @throws {@link Operations.AgenticRetrieveStreamError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  agenticRetrieveStream(
    request: Operations.AgenticRetrieveStreamRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<AgenticRetrieveStreamResponse, Operations.AgenticRetrieveStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/agenticRetrieveStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agenticRetrieveStreamRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: agenticRetrieveStreamResponseSchema },
        errorFactory: Operations.AgenticRetrieveStreamError,
      },
      options,
    );
  }

  /**
   * Apply Guardrail
   *
   * @remarks
   * The action to apply a guardrail. For troubleshooting some of the common errors you might
   * encounter when using the ApplyGuardrail API, see Troubleshooting Amazon Bedrock API Error Codes
   * in the Amazon Bedrock User Guide
   *
   * @returns Success
   *
   * @throws {@link Operations.ApplyGuardrailError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  applyGuardrail(
    request: Operations.ApplyGuardrailRequest,
    options?: RequestOptions,
  ): ApiPromise<ApplyGuardrailResponse, Operations.ApplyGuardrailError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAsyncInvokeApi(
          "/guardrail/{guardrailIdentifier}/version/{guardrailVersion}/apply",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "guardrailIdentifier", value: request.guardrailIdentifier, schema: s.string() },
          { name: "guardrailVersion", value: request.guardrailVersion, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => guardrailVersionApplyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: applyGuardrailResponseSchema },
        errorFactory: Operations.ApplyGuardrailError,
      },
      options,
    );
  }

  /**
   * Cancel Automated Reasoning Policy Build Workflow
   *
   * @remarks
   * Cancels a running Automated Reasoning policy build workflow. This stops the policy generation
   * process and prevents further processing of the source documents.
   *
   * @returns Success
   *
   * @throws {@link Operations.CancelAutomatedReasoningPolicyBuildWorkflowError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelAutomatedReasoningPolicyBuildWorkflow(
    request: Operations.CancelAutomatedReasoningPolicyBuildWorkflowRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.CancelAutomatedReasoningPolicyBuildWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}/cancel",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyArn", value: request.policyArn, schema: s.string() },
          { name: "buildWorkflowId", value: request.buildWorkflowId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.CancelAutomatedReasoningPolicyBuildWorkflowError,
      },
      options,
    );
  }

  /**
   * Check Ingested Document Acl
   *
   * @remarks
   * Checks whether a user has access to a specific document by verifying against the ingested
   * access control list (ACL) in a knowledge base. Use this operation to validate that
   * document-level access control is working as expected after ingestion. To use this operation,
   * you must have the bedrock:CheckIngestedDocumentAcl permission.
   *
   * @returns Success
   *
   * @throws {@link Operations.CheckIngestedDocumentAclError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  checkIngestedDocumentAcl(
    request: Operations.CheckIngestedDocumentAclRequest,
    options?: RequestOptions,
  ): ApiPromise<CheckIngestedDocumentAclResponse, Operations.CheckIngestedDocumentAclError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/check-ingested-document-acl",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() },
          { name: "dataSourceId", value: request.dataSourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => knowledgebasesDatasourcesCheckIngestedDocumentAclRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: checkIngestedDocumentAclResponseSchema },
        errorFactory: Operations.CheckIngestedDocumentAclError,
      },
      options,
    );
  }

  /**
   * Copy Blueprint Stage
   *
   * @remarks
   * Copies a Blueprint from one stage to another
   *
   * @returns Success
   *
   * @throws {@link Operations.CopyBlueprintStageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  copyBlueprintStage(
    request: Operations.CopyBlueprintStageRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.CopyBlueprintStageError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi("/blueprints/{blueprintArn}/copy-stage"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "blueprintArn", value: request.blueprintArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => blueprintsCopyStageRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.CopyBlueprintStageError,
      },
      options,
    );
  }

  /**
   * Count Tokens
   *
   * @remarks
   * Returns the token count for a given inference request. This operation helps you estimate token
   * usage before sending requests to foundation models by returning the token count that would be
   * used if the same input were sent to the model in an inference request. Token counting is
   * model-specific because different models use different tokenization strategies. The token count
   * returned by this operation will match the token count that would be charged if the same input
   * were sent to the model in an InvokeModel or Converse request. You can use this operation to:
   * Estimate costs before sending inference requests. Optimize prompts to fit within token limits.
   * Plan for token usage in your applications. This operation accepts the same input formats as
   * InvokeModel and Converse, allowing you to count tokens for both raw text inputs and structured
   * conversation formats. The following operations are related to CountTokens: InvokeModel - Sends
   * inference requests to foundation models Converse - Sends conversation-based inference requests
   * to foundation models
   *
   * @returns Success
   *
   * @throws {@link Operations.CountTokensError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  countTokens(
    request: Operations.CountTokensRequest,
    options?: RequestOptions,
  ): ApiPromise<CountTokensResponse, Operations.CountTokensError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAsyncInvokeApi("/model/{modelId}/count-tokens"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "modelId", value: request.modelId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => modelCountTokensRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: countTokensResponseSchema },
        errorFactory: Operations.CountTokensError,
      },
      options,
    );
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
   * @throws {@link Operations.CreateAutomatedReasoningPolicyVersionError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAutomatedReasoningPolicyVersion(
    request: Operations.CreateAutomatedReasoningPolicyVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateAutomatedReasoningPolicyVersionResponse,
    Operations.CreateAutomatedReasoningPolicyVersionError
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
        errorFactory: Operations.CreateAutomatedReasoningPolicyVersionError,
      },
      options,
    );
  }

  /**
   * Create Foundation Model Agreement
   *
   * @remarks
   * Request a model access agreement for the specified model.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateFoundationModelAgreementError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createFoundationModelAgreement(
    request: Operations.CreateFoundationModelAgreementRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateFoundationModelAgreementResponse, Operations.CreateFoundationModelAgreementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/create-foundation-model-agreement",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createFoundationModelAgreementRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createFoundationModelAgreementResponseSchema },
        errorFactory: Operations.CreateFoundationModelAgreementError,
      },
      options,
    );
  }

  /**
   * Create Model Invocation Job
   *
   * @remarks
   * Creates a batch inference job to invoke a model on multiple prompts. Format your data according
   * to Format your inference data and upload it to an Amazon S3 bucket. For more information, see
   * Process multiple prompts with batch inference. The response returns a jobArn that you can use
   * to stop or get details about the job.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateModelInvocationJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createModelInvocationJob(
    request: Operations.CreateModelInvocationJobRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateModelInvocationJobResponse, Operations.CreateModelInvocationJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/model-invocation-job"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => modelInvocationJobRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createModelInvocationJobResponseSchema },
        errorFactory: Operations.CreateModelInvocationJobError,
      },
      options,
    );
  }

  /**
   * Delete Foundation Model Agreement
   *
   * @remarks
   * Delete the model access agreement for the specified model.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteFoundationModelAgreementError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFoundationModelAgreement(
    request: Operations.DeleteFoundationModelAgreementRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeleteFoundationModelAgreementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/delete-foundation-model-agreement",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteFoundationModelAgreementRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeleteFoundationModelAgreementError,
      },
      options,
    );
  }

  /**
   * Delete Memory
   *
   * @remarks
   * Deletes an Amazon Bedrock AgentCore Memory resource. When you delete a memory resource, it is
   * permanently removed.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteMemoryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteMemory(
    request: Operations.DeleteMemoryRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteMemoryOutput, Operations.DeleteMemoryError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/memories/{memoryId}/delete"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "memoryId", value: request.memoryId, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteMemoryOutputSchema },
        errorFactory: Operations.DeleteMemoryError,
      },
      options,
    );
  }

  /**
   * Deregister Marketplace Model Endpoint
   *
   * @remarks
   * Deregisters an endpoint for a model from Amazon Bedrock Marketplace. This operation removes the
   * endpoint's association with Amazon Bedrock but does not delete the underlying Amazon SageMaker
   * endpoint.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeregisterMarketplaceModelEndpointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deregisterMarketplaceModelEndpoint(
    request: Operations.DeregisterMarketplaceModelEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeregisterMarketplaceModelEndpointError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/marketplace-model/endpoints/{endpointArn}/registration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "endpointArn", value: request.endpointArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeregisterMarketplaceModelEndpointError,
      },
      options,
    );
  }

  /**
   * Export Automated Reasoning Policy Version
   *
   * @remarks
   * Exports the policy definition for an Automated Reasoning policy version. Returns the complete
   * policy definition including rules, variables, and custom variable types in a structured format.
   *
   * @returns Success
   *
   * @throws {@link Operations.ExportAutomatedReasoningPolicyVersionError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  exportAutomatedReasoningPolicyVersion(
    request: Operations.ExportAutomatedReasoningPolicyVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ExportAutomatedReasoningPolicyVersionResponse,
    Operations.ExportAutomatedReasoningPolicyVersionError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/export",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyArn", value: request.policyArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: exportAutomatedReasoningPolicyVersionResponseSchema },
        errorFactory: Operations.ExportAutomatedReasoningPolicyVersionError,
      },
      options,
    );
  }

  /**
   * Generate Query
   *
   * @remarks
   * Generates an SQL query from a natural language query. For more information, see Generate a
   * query for structured data in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.GenerateQueryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generateQuery(
    request: Operations.GenerateQueryRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GenerateQueryResponse, Operations.GenerateQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/generateQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => generateQueryRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: generateQueryResponseSchema },
        errorFactory: Operations.GenerateQueryError,
      },
      options,
    );
  }

  /**
   * Get Account Data Retention
   *
   * @remarks
   * Returns the account-wide data retention mode for Amazon Bedrock.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAccountDataRetentionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccountDataRetention(
    options?: RequestOptions,
  ): ApiPromise<GetAccountDataRetentionResponse, Operations.GetAccountDataRetentionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/data-retention"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAccountDataRetentionResponseSchema },
        errorFactory: Operations.GetAccountDataRetentionError,
      },
      options,
    );
  }

  /**
   * Get Automated Reasoning Policy Annotations
   *
   * @remarks
   * Retrieves the current annotations for an Automated Reasoning policy build workflow. Annotations
   * contain corrections to the rules, variables and types to be applied to the policy.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAutomatedReasoningPolicyAnnotationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAutomatedReasoningPolicyAnnotations(
    request: Operations.GetAutomatedReasoningPolicyAnnotationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetAutomatedReasoningPolicyAnnotationsResponse,
    Operations.GetAutomatedReasoningPolicyAnnotationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}/annotations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyArn", value: request.policyArn, schema: s.string() },
          { name: "buildWorkflowId", value: request.buildWorkflowId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAutomatedReasoningPolicyAnnotationsResponseSchema },
        errorFactory: Operations.GetAutomatedReasoningPolicyAnnotationsError,
      },
      options,
    );
  }

  /**
   * Get Automated Reasoning Policy Build Workflow Result Assets
   *
   * @remarks
   * Retrieves the resulting assets from a completed Automated Reasoning policy build workflow,
   * including build logs, quality reports, and generated policy artifacts.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAutomatedReasoningPolicyBuildWorkflowResultAssetsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAutomatedReasoningPolicyBuildWorkflowResultAssets(
    request: Operations.GetAutomatedReasoningPolicyBuildWorkflowResultAssetsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetAutomatedReasoningPolicyBuildWorkflowResultAssetsResponse,
    Operations.GetAutomatedReasoningPolicyBuildWorkflowResultAssetsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}/result-assets",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyArn", value: request.policyArn, schema: s.string() },
          { name: "buildWorkflowId", value: request.buildWorkflowId, schema: s.string() },
        ],
        query: [
          {
            name: "assetType",
            value: request.assetType,
            schema: assetTypeGetAutomatedReasoningPolicyBuildWorkflowResultAssetsSchema,
          },
          { name: "assetId", value: request.assetId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAutomatedReasoningPolicyBuildWorkflowResultAssetsResponseSchema },
        errorFactory: Operations.GetAutomatedReasoningPolicyBuildWorkflowResultAssetsError,
      },
      options,
    );
  }

  /**
   * Get Automated Reasoning Policy Next Scenario
   *
   * @remarks
   * Retrieves the next test scenario for validating an Automated Reasoning policy. This is used
   * during the interactive policy refinement process to test policy behavior.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAutomatedReasoningPolicyNextScenarioError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAutomatedReasoningPolicyNextScenario(
    request: Operations.GetAutomatedReasoningPolicyNextScenarioRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetAutomatedReasoningPolicyNextScenarioResponse,
    Operations.GetAutomatedReasoningPolicyNextScenarioError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}/scenarios",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyArn", value: request.policyArn, schema: s.string() },
          { name: "buildWorkflowId", value: request.buildWorkflowId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAutomatedReasoningPolicyNextScenarioResponseSchema },
        errorFactory: Operations.GetAutomatedReasoningPolicyNextScenarioError,
      },
      options,
    );
  }

  /**
   * Get Automated Reasoning Policy Test Result
   *
   * @remarks
   * Retrieves the test result for a specific Automated Reasoning policy test. Returns detailed
   * validation findings and execution status.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAutomatedReasoningPolicyTestResultError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAutomatedReasoningPolicyTestResult(
    request: Operations.GetAutomatedReasoningPolicyTestResultRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetAutomatedReasoningPolicyTestResultResponse,
    Operations.GetAutomatedReasoningPolicyTestResultError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}/test-cases/{testCaseId}/test-results",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyArn", value: request.policyArn, schema: s.string() },
          { name: "buildWorkflowId", value: request.buildWorkflowId, schema: s.string() },
          { name: "testCaseId", value: request.testCaseId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAutomatedReasoningPolicyTestResultResponseSchema },
        errorFactory: Operations.GetAutomatedReasoningPolicyTestResultError,
      },
      options,
    );
  }

  /**
   * Get Blueprint Optimization Status
   *
   * @remarks
   * API used to get blueprint optimization status.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetBlueprintOptimizationStatusError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBlueprintOptimizationStatus(
    request: Operations.GetBlueprintOptimizationStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<GetBlueprintOptimizationStatusResponse, Operations.GetBlueprintOptimizationStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi(
          "/getBlueprintOptimizationStatus/{invocationArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "invocationArn", value: request.invocationArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getBlueprintOptimizationStatusResponseSchema },
        errorFactory: Operations.GetBlueprintOptimizationStatusError,
      },
      options,
    );
  }

  /**
   * Get Data Automation Library Entity
   *
   * @remarks
   * Gets an existing entity based on entity type from the library
   *
   * @returns Success
   *
   * @throws {@link Operations.GetDataAutomationLibraryEntityError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDataAutomationLibraryEntity(
    request: Operations.GetDataAutomationLibraryEntityRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDataAutomationLibraryEntityResponse, Operations.GetDataAutomationLibraryEntityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi(
          "/data-automation-libraries/{libraryArn}/entityType/{entityType}/entities/{entityId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "libraryArn", value: request.libraryArn, schema: s.string() },
          { name: "entityType", value: request.entityType, schema: entityTypeSchema },
          { name: "entityId", value: request.entityId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDataAutomationLibraryEntityResponseSchema },
        errorFactory: Operations.GetDataAutomationLibraryEntityError,
      },
      options,
    );
  }

  /**
   * Get Data Automation Status
   *
   * @remarks
   * API used to get data automation status.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetDataAutomationStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDataAutomationStatus(
    request: Operations.GetDataAutomationStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetDataAutomationStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondaryAmazonBedrockOperationsApi("/#GetDataAutomationStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetDataAutomationStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetDataAutomationStatusError,
      },
      options,
    );
  }

  /**
   * Get Document Content
   *
   * @remarks
   * Retrieves the content of an ingested document from a knowledge base, or of an image embedded in
   * the document. Returns a pre-signed URL for downloading the content. Use this operation to
   * display the source of a Retrieve result.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetDocumentContentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDocumentContent(
    request: Operations.GetDocumentContentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDocumentContentResponse, Operations.GetDocumentContentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/documents/{documentId}/content",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() },
          { name: "dataSourceId", value: request.dataSourceId, schema: s.string() },
          { name: "documentId", value: request.documentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => knowledgebasesDatasourcesDocumentsDocumentIdContentRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getDocumentContentResponseSchema },
        errorFactory: Operations.GetDocumentContentError,
      },
      options,
    );
  }

  /**
   * Get Execution Flow Snapshot
   *
   * @remarks
   * Retrieves the flow definition snapshot used for a flow execution. The snapshot represents the
   * flow metadata and definition as it existed at the time the execution was started. Note that
   * even if the flow is edited after an execution starts, the snapshot connected to the execution
   * remains unchanged. Flow executions is in preview release for Amazon Bedrock and is subject to
   * change.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetExecutionFlowSnapshotError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getExecutionFlowSnapshot(
    request: Operations.GetExecutionFlowSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<GetExecutionFlowSnapshotResponse, Operations.GetExecutionFlowSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary(
          "/flows/{flowIdentifier}/aliases/{flowAliasIdentifier}/executions/{executionIdentifier}/flowsnapshot",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "flowIdentifier", value: request.flowIdentifier, schema: s.string() },
          { name: "flowAliasIdentifier", value: request.flowAliasIdentifier, schema: s.string() },
          { name: "executionIdentifier", value: request.executionIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getExecutionFlowSnapshotResponseSchema },
        errorFactory: Operations.GetExecutionFlowSnapshotError,
      },
      options,
    );
  }

  /**
   * Get Foundation Model Availability
   *
   * @remarks
   * Get information about the Foundation model availability.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetFoundationModelAvailabilityError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFoundationModelAvailability(
    request: Operations.GetFoundationModelAvailabilityRequest,
    options?: RequestOptions,
  ): ApiPromise<GetFoundationModelAvailabilityResponse, Operations.GetFoundationModelAvailabilityError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/foundation-model-availability/{modelId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "modelId", value: request.modelId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFoundationModelAvailabilityResponseSchema },
        errorFactory: Operations.GetFoundationModelAvailabilityError,
      },
      options,
    );
  }

  /**
   * Get Ingested Document Acl
   *
   * @remarks
   * Retrieves the ingested access control list (ACL) for a specific document in a knowledge base.
   * Use this operation to inspect the allow and deny lists that were ingested for a document to
   * troubleshoot access control issues. To use this operation, you must have the
   * bedrock:GetIngestedDocumentAcl permission.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetIngestedDocumentAclError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIngestedDocumentAcl(
    request: Operations.GetIngestedDocumentAclRequest,
    options?: RequestOptions,
  ): ApiPromise<GetIngestedDocumentAclResponse, Operations.GetIngestedDocumentAclError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/get-ingested-document-acl",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() },
          { name: "dataSourceId", value: request.dataSourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => knowledgebasesDatasourcesGetIngestedDocumentAclRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getIngestedDocumentAclResponseSchema },
        errorFactory: Operations.GetIngestedDocumentAclError,
      },
      options,
    );
  }

  /**
   * Get Memory
   *
   * @remarks
   * Retrieve an existing Amazon Bedrock AgentCore Memory resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetMemoryError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMemory(
    request: Operations.GetMemoryRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMemoryOutput, Operations.GetMemoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/memories/{memoryId}/details"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "memoryId", value: request.memoryId, schema: s.string() }],
        query: [{ name: "view", value: request.view, schema: s.optional(s.lazy(() => viewSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMemoryOutputSchema },
        errorFactory: Operations.GetMemoryError,
      },
      options,
    );
  }

  /**
   * Get Memory Record
   *
   * @remarks
   * Retrieves a specific memory record from an AgentCore Memory resource. To use this operation,
   * you must have the bedrock-agentcore:GetMemoryRecord permission.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetMemoryRecord2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMemoryRecord2(
    request: Operations.GetMemoryRecord2Request,
    options?: RequestOptions,
  ): ApiPromise<GetMemoryRecordOutput, Operations.GetMemoryRecord2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/memories/{memoryId}/memoryRecord/{memoryRecordId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "memoryId", value: request.memoryId, schema: s.string() },
          { name: "memoryRecordId", value: request.memoryRecordId, schema: s.string() },
        ],
        query: [{ name: "namespace", value: request.namespace, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMemoryRecordOutputSchema },
        errorFactory: Operations.GetMemoryRecord2Error,
      },
      options,
    );
  }

  /**
   * Get Model Invocation Job
   *
   * @remarks
   * Gets details about a batch inference job. For more information, see Monitor batch inference
   * jobs
   *
   * @returns Success
   *
   * @throws {@link Operations.GetModelInvocationJobError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getModelInvocationJob(
    request: Operations.GetModelInvocationJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetModelInvocationJobResponse, Operations.GetModelInvocationJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/model-invocation-job/{jobIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobIdentifier", value: request.jobIdentifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getModelInvocationJobResponseSchema },
        errorFactory: Operations.GetModelInvocationJobError,
      },
      options,
    );
  }

  /**
   * Get Policy Engine Summary
   *
   * @remarks
   * Retrieves a metadata-only summary of a specific policy engine without decrypting customer
   * content. This lightweight read operation returns resource identifiers, status, timestamps, and
   * the encryption key ARN, but does not include the description or status reasons. Because this
   * operation does not require access to the customer's KMS key, it is suitable for resource
   * discovery, inventory, and integration scenarios where only metadata is needed.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPolicyEngineSummaryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPolicyEngineSummary(
    request: Operations.GetPolicyEngineSummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPolicyEngineSummaryResponse, Operations.GetPolicyEngineSummaryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/policy-engine-summaries/{policyEngineId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyEngineId", value: request.policyEngineId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPolicyEngineSummaryResponseSchema },
        errorFactory: Operations.GetPolicyEngineSummaryError,
      },
      options,
    );
  }

  /**
   * Get Policy Generation Summary
   *
   * @remarks
   * Retrieves a metadata-only summary of a specific policy generation request without decrypting
   * customer content. This lightweight read operation returns resource identifiers, status,
   * timestamps, and findings, but does not include status reasons. Because this operation does not
   * require access to the customer's KMS key, it is suitable for resource discovery, inventory, and
   * integration scenarios where only metadata is needed.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPolicyGenerationSummaryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPolicyGenerationSummary(
    request: Operations.GetPolicyGenerationSummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPolicyGenerationSummaryResponse, Operations.GetPolicyGenerationSummaryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/policy-engines/{policyEngineId}/policy-generation-summaries/{policyGenerationId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyGenerationId", value: request.policyGenerationId, schema: s.string() },
          { name: "policyEngineId", value: request.policyEngineId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPolicyGenerationSummaryResponseSchema },
        errorFactory: Operations.GetPolicyGenerationSummaryError,
      },
      options,
    );
  }

  /**
   * Get Policy Summary
   *
   * @remarks
   * Retrieves a metadata-only summary of a specific policy without decrypting customer content.
   * This lightweight read operation returns resource identifiers, status, and timestamps, but does
   * not include the policy definition, description, or status reasons. Because this operation does
   * not require access to the customer's KMS key, it is suitable for resource discovery, inventory,
   * and integration scenarios where only metadata is needed.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPolicySummaryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPolicySummary(
    request: Operations.GetPolicySummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPolicySummaryResponse, Operations.GetPolicySummaryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/policy-engines/{policyEngineId}/policy-summaries/{policyId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyEngineId", value: request.policyEngineId, schema: s.string() },
          { name: "policyId", value: request.policyId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPolicySummaryResponseSchema },
        errorFactory: Operations.GetPolicySummaryError,
      },
      options,
    );
  }

  /**
   * Get Use Case For Model Access
   *
   * @remarks
   * Get usecase for model access.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetUseCaseForModelAccessError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUseCaseForModelAccess(
    options?: RequestOptions,
  ): ApiPromise<GetUseCaseForModelAccessResponse, Operations.GetUseCaseForModelAccessError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/use-case-for-model-access",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getUseCaseForModelAccessResponseSchema },
        errorFactory: Operations.GetUseCaseForModelAccessError,
      },
      options,
    );
  }

  /**
   * Ingest Data
   *
   * @remarks
   * Submits content directly for ingestion to generate long-term memory records in a AgentCore
   * Memory resource. To use this operation, you must have the bedrock-agentcore:IngestData
   * permission.
   *
   * @returns Success
   *
   * @throws {@link Operations.IngestDataError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  ingestData(
    request: Operations.IngestDataRequest,
    options?: RequestOptions,
  ): ApiPromise<IngestDataOutput, Operations.IngestDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memories/{memoryId}/ingest"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "memoryId", value: request.memoryId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => memoriesIngestRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: ingestDataOutputSchema },
        errorFactory: Operations.IngestDataError,
      },
      options,
    );
  }

  /**
   * Invoke Agent
   *
   * @remarks
   * Amazon Bedrock Agents (now Amazon Bedrock Agents Classic) is no longer open to new customers.
   * For capabilities similar to Bedrock Agents Classic, explore Amazon Bedrock AgentCore. Existing
   * customers can continue to use the service as normal. For more information, see Amazon Bedrock
   * Agents Classic availability change. Sends a prompt for the agent to process and respond to.
   * Note the following fields for the request: To continue the same conversation with an agent, use
   * the same sessionId value in the request. To activate trace enablement, turn enableTrace to
   * true. Trace enablement helps you follow the agent's reasoning process that led it to the
   * information it processed, the actions it took, and the final result it yielded. For more
   * information, see Trace enablement. End a conversation by setting endSession to true. In the
   * sessionState object, you can include attributes for the session or prompt or, if you configured
   * an action group to return control, results from invocation of the action group. The response
   * contains both chunk and trace attributes. The final response is returned in the bytes field of
   * the chunk object. The InvokeAgent returns one chunk for the entire interaction. The
   *
   * @returns Success
   *
   * @throws {@link Operations.InvokeAgentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  invokeAgent(
    request: Operations.InvokeAgentRequest,
    options?: RequestOptions,
  ): ApiPromise<InvokeAgentResponse, Operations.InvokeAgentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/agents/{agentId}/agentAliases/{agentAliasId}/sessions/{sessionId}/text",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "agentId", value: request.agentId, schema: s.string() },
          { name: "agentAliasId", value: request.agentAliasId, schema: s.string() },
          { name: "sessionId", value: request.sessionId, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "x-amz-source-arn", value: request.xAmzSourceArn, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agentsAgentAliasesSessionsSessionIdTextRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: invokeAgentResponseSchema },
        errorFactory: Operations.InvokeAgentError,
      },
      options,
    );
  }

  /**
   * Invoke Agent Runtime Command
   *
   * @remarks
   * Executes a command in a runtime session container and streams the output back to the caller.
   * This operation allows you to run shell commands within the agent runtime environment and
   * receive real-time streaming responses including standard output and standard error. To invoke a
   * command, you must specify the agent runtime ARN and a runtime session ID. The command execution
   * supports streaming responses, allowing you to receive output as it becomes available through
   * contentStart, contentDelta, and contentStop events. To use this operation, you must have the
   * bedrock-agentcore:InvokeAgentRuntimeCommand permission.
   *
   * @returns Success
   *
   * @throws {@link Operations.InvokeAgentRuntimeCommandError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  invokeAgentRuntimeCommand(
    request: Operations.InvokeAgentRuntimeCommandRequest,
    options?: RequestOptions,
  ): ApiPromise<InvokeAgentRuntimeCommandResponse, Operations.InvokeAgentRuntimeCommandError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/runtimes/{agentRuntimeArn}/commands"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentRuntimeArn", value: request.agentRuntimeArn, schema: s.string() }],
        query: [
          { name: "qualifier", value: request.qualifier, schema: s.optional(s.string()) },
          { name: "accountId", value: request.accountId, schema: s.optional(s.string()) },
        ],
        headers: [
          { name: "Accept", value: request.accept, schema: s.optional(s.string()) },
          {
            name: "X-Amzn-Bedrock-AgentCore-Runtime-Session-Id",
            value: request.xAmznBedrockAgentCoreRuntimeSessionId,
            schema: s.optional(s.string()),
          },
          { name: "X-Amzn-Trace-Id", value: request.xAmznTraceId, schema: s.optional(s.string()) },
          { name: "traceparent", value: request.traceparent, schema: s.optional(s.string()) },
          { name: "tracestate", value: request.tracestate, schema: s.optional(s.string()) },
          { name: "baggage", value: request.baggage, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => invokeAgentRuntimeCommandRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: invokeAgentRuntimeCommandResponseSchema },
        errorFactory: Operations.InvokeAgentRuntimeCommandError,
      },
      options,
    );
  }

  /**
   * Invoke Blueprint Optimization Async
   *
   * @remarks
   * Invoke an async job to perform Blueprint Optimization
   *
   * @returns Success
   *
   * @throws {@link Operations.InvokeBlueprintOptimizationAsyncError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  invokeBlueprintOptimizationAsync(
    request: Operations.InvokeBlueprintOptimizationAsyncRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<InvokeBlueprintOptimizationAsyncResponse, Operations.InvokeBlueprintOptimizationAsyncError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi("/invokeBlueprintOptimizationAsync"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => invokeBlueprintOptimizationAsyncRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: invokeBlueprintOptimizationAsyncResponseSchema },
        errorFactory: Operations.InvokeBlueprintOptimizationAsyncError,
      },
      options,
    );
  }

  /**
   * Invoke Code Interpreter
   *
   * @remarks
   * Executes code within an active code interpreter session in Amazon Bedrock AgentCore. This
   * operation processes the provided code, runs it in a secure environment, and returns the
   * execution results including output, errors, and generated visualizations. To execute code, you
   * must specify the code interpreter identifier, session ID, and the code to run in the arguments
   * parameter. The operation returns a stream containing the execution results, which can include
   * text output, error messages, and data visualizations. This operation is subject to request rate
   * limiting based on your account's service quotas. The following operations are related to
   * InvokeCodeInterpreter: StartCodeInterpreterSession GetCodeInterpreterSession
   *
   * @returns Success
   *
   * @throws {@link Operations.InvokeCodeInterpreterError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  invokeCodeInterpreter(
    request: Operations.InvokeCodeInterpreterRequest,
    options?: RequestOptions,
  ): ApiPromise<InvokeCodeInterpreterResponse, Operations.InvokeCodeInterpreterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/code-interpreters/{codeInterpreterIdentifier}/tools/invoke"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "codeInterpreterIdentifier", value: request.codeInterpreterIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [
          {
            name: "x-amzn-code-interpreter-session-id",
            value: request.xAmznCodeInterpreterSessionId,
            schema: s.optional(s.string()),
          },
          { name: "X-Amzn-Trace-Id", value: request.xAmznTraceId, schema: s.optional(s.string()) },
          { name: "traceparent", value: request.traceparent, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => codeInterpretersToolsInvokeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: invokeCodeInterpreterResponseSchema },
        errorFactory: Operations.InvokeCodeInterpreterError,
      },
      options,
    );
  }

  /**
   * Invoke Data Automation
   *
   * @remarks
   * Sync API: Invoke data automation.
   *
   * @returns Success
   *
   * @throws {@link Operations.InvokeDataAutomationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  invokeDataAutomation(
    request: Operations.InvokeDataAutomationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.InvokeDataAutomationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondaryAmazonBedrockOperationsApi("/#InvokeDataAutomation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.InvokeDataAutomationError,
      },
      options,
    );
  }

  /**
   * Invoke Data Automation Async
   *
   * @remarks
   * Async API: Invoke data automation.
   *
   * @returns Success
   *
   * @throws {@link Operations.InvokeDataAutomationAsyncError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  invokeDataAutomationAsync(
    request: Operations.InvokeDataAutomationAsyncRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.InvokeDataAutomationAsyncError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondaryAmazonBedrockOperationsApi("/#InvokeDataAutomationAsync"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetInvokeDataAutomationAsyncSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.InvokeDataAutomationAsyncError,
      },
      options,
    );
  }

  /**
   * Invoke Guardrail Checks
   *
   * @remarks
   * Evaluates messages against inline guardrail checks. You specify the check configurations
   * directly in the request, and Amazon Bedrock returns per-check results with severity or
   * confidence scores.
   *
   * @returns Success
   *
   * @throws {@link Operations.InvokeGuardrailChecksError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  invokeGuardrailChecks(
    request: Operations.InvokeGuardrailChecksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<InvokeGuardrailChecksResponse, Operations.InvokeGuardrailChecksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAsyncInvokeApi("/guardrail-checks/invoke"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => guardrailChecksInvokeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: invokeGuardrailChecksResponseSchema },
        errorFactory: Operations.InvokeGuardrailChecksError,
      },
      options,
    );
  }

  /**
   * Invoke Model With Bidirectional Stream
   *
   * @remarks
   * Invoke the specified Amazon Bedrock model to run inference using the bidirectional stream. The
   * response is returned in a stream that remains open for 8 minutes. A single session can contain
   * multiple prompts and responses from the model. The prompts to the model are provided as audio
   * files and the model's responses are spoken back to the user and transcribed. It is possible for
   * users to interrupt the model's response with a new prompt, which will halt the response speech.
   * The model will retain contextual awareness of the conversation while pivoting to respond to the
   * new prompt.
   *
   * @returns Success
   *
   * @throws {@link Operations.InvokeModelWithBidirectionalStreamError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  invokeModelWithBidirectionalStream(
    request: Operations.InvokeModelWithBidirectionalStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<
    InvokeModelWithBidirectionalStreamResponse,
    Operations.InvokeModelWithBidirectionalStreamError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAsyncInvokeApi(
          "/model/{modelId}/invoke-with-bidirectional-stream",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "modelId", value: request.modelId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => invokeModelWithBidirectionalStreamInputSchema)),
        },
      },
      {
        success: { kind: "json", schema: invokeModelWithBidirectionalStreamResponseSchema },
        errorFactory: Operations.InvokeModelWithBidirectionalStreamError,
      },
      options,
    );
  }

  /**
   * Invoke Web Search
   *
   * @remarks
   * Searches the web and returns a ranked list of results. Each result includes a text extract from
   * the page. You can filter the results by domain and by publication date. To use this operation,
   * you must have the bedrock-agentcore:InvokeWebSearch permission on the resource
   * arn:${Partition}:bedrock-agentcore:${Region}:aws:tool/web-search.v1.
   *
   * @returns Success
   *
   * @throws {@link Operations.InvokeWebSearchError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  invokeWebSearch(
    request: Operations.InvokeWebSearchRequest,
    options?: RequestOptions,
  ): ApiPromise<InvokeWebSearchOutput, Operations.InvokeWebSearchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/web-search/{webSearchId}/invoke"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "webSearchId", value: request.webSearchId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => webSearchInvokeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: invokeWebSearchOutputSchema },
        errorFactory: Operations.InvokeWebSearchError,
      },
      options,
    );
  }

  /**
   * List Actors
   *
   * @remarks
   * Lists all actors in an AgentCore Memory resource. We recommend using pagination to ensure that
   * the operation returns quickly and successfully. To use this operation, you must have the
   * bedrock-agentcore:ListActors permission.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListActorsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listActors(
    request: Operations.ListActorsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListActorsOutput, Operations.ListActorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memories/{memoryId}/actors"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "memoryId", value: request.memoryId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => memoriesActorsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listActorsOutputSchema },
        errorFactory: Operations.ListActorsError,
      },
      options,
    );
  }

  /**
   * List Agent Runtime Versions By Capacity Provider
   *
   * @remarks
   * Lists the agent runtime versions that are associated with a capacity provider. Use this
   * operation to identify the runtimes you must disassociate before you can delete the capacity
   * provider. Results are paginated; use the nextToken parameter to retrieve additional results.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAgentRuntimeVersionsByCapacityProviderError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAgentRuntimeVersionsByCapacityProvider(
    request: Operations.ListAgentRuntimeVersionsByCapacityProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListAgentRuntimeVersionsByCapacityProviderOutput,
    Operations.ListAgentRuntimeVersionsByCapacityProviderError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/capacity-providers/{capacityProviderId}/runtime-versions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "capacityProviderId", value: request.capacityProviderId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAgentRuntimeVersionsByCapacityProviderOutputSchema },
        errorFactory: Operations.ListAgentRuntimeVersionsByCapacityProviderError,
      },
      options,
    );
  }

  /**
   * List Automated Reasoning Policy Test Results
   *
   * @remarks
   * Lists test results for an Automated Reasoning policy, showing how the policy performed against
   * various test scenarios and validation checks.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAutomatedReasoningPolicyTestResultsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAutomatedReasoningPolicyTestResults(
    request: Operations.ListAutomatedReasoningPolicyTestResultsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListAutomatedReasoningPolicyTestResultsResponse,
    Operations.ListAutomatedReasoningPolicyTestResultsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}/test-results",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyArn", value: request.policyArn, schema: s.string() },
          { name: "buildWorkflowId", value: request.buildWorkflowId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAutomatedReasoningPolicyTestResultsResponseSchema },
        errorFactory: Operations.ListAutomatedReasoningPolicyTestResultsError,
      },
      options,
    );
  }

  /**
   * List Data Automation Library Entities
   *
   * @remarks
   * Lists all stored entities in the library
   *
   * @returns Success
   *
   * @throws {@link Operations.ListDataAutomationLibraryEntitiesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataAutomationLibraryEntities(
    request: Operations.ListDataAutomationLibraryEntitiesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListDataAutomationLibraryEntitiesResponse,
    Operations.ListDataAutomationLibraryEntitiesError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBlueprintsApi(
          "/data-automation-libraries/{libraryArn}/entityType/{entityType}/entities/",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "libraryArn", value: request.libraryArn, schema: s.string() },
          { name: "entityType", value: request.entityType, schema: entityTypeSchema },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataAutomationLibrariesEntityTypeEntitiesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listDataAutomationLibraryEntitiesResponseSchema },
        errorFactory: Operations.ListDataAutomationLibraryEntitiesError,
      },
      options,
    );
  }

  /**
   * List Foundation Model Agreement Offers
   *
   * @remarks
   * Get the offers associated with the specified model.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListFoundationModelAgreementOffersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFoundationModelAgreementOffers(
    request: Operations.ListFoundationModelAgreementOffersRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListFoundationModelAgreementOffersResponse,
    Operations.ListFoundationModelAgreementOffersError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/list-foundation-model-agreement-offers/{modelId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "modelId", value: request.modelId, schema: s.string() }],
        query: [
          { name: "offerType", value: request.offerType, schema: s.optional(s.lazy(() => offerTypeSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listFoundationModelAgreementOffersResponseSchema },
        errorFactory: Operations.ListFoundationModelAgreementOffersError,
      },
      options,
    );
  }

  /**
   * List Memory Extraction Jobs
   *
   * @remarks
   * Lists all long-term memory extraction jobs that are eligible to be started with optional
   * filtering. To use this operation, you must have the bedrock-agentcore:ListMemoryExtractionJobs
   * permission.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListMemoryExtractionJobsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listMemoryExtractionJobs(
    request: Operations.ListMemoryExtractionJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListMemoryExtractionJobsOutput, Operations.ListMemoryExtractionJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memories/{memoryId}/extractionJobs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "memoryId", value: request.memoryId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => memoriesExtractionJobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listMemoryExtractionJobsOutputSchema },
        errorFactory: Operations.ListMemoryExtractionJobsError,
      },
      options,
    );
  }

  /**
   * List Model Invocation Jobs
   *
   * @remarks
   * Lists all batch inference jobs in the account. For more information, see View details about a
   * batch inference job.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListModelInvocationJobsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listModelInvocationJobs(
    request: Operations.ListModelInvocationJobsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListModelInvocationJobsResponse, Operations.ListModelInvocationJobsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/model-invocation-jobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "submitTimeAfter", value: request.submitTimeAfter, schema: s.optional(s.dateTime()) },
          { name: "submitTimeBefore", value: request.submitTimeBefore, schema: s.optional(s.dateTime()) },
          {
            name: "statusEquals",
            value: request.statusEquals,
            schema: s.optional(s.lazy(() => statusEqualsAmazonBedrockOperationsApiSchema)),
          },
          { name: "nameContains", value: request.nameContains, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "sortBy", value: request.sortBy, schema: s.optional(s.lazy(() => sortBySchema)) },
          { name: "sortOrder", value: request.sortOrder, schema: s.optional(s.lazy(() => sortOrderSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listModelInvocationJobsResponseSchema },
        errorFactory: Operations.ListModelInvocationJobsError,
      },
      options,
    );
  }

  /**
   * List Payment Connectors
   *
   * @remarks
   * Lists all payment connectors for a specified payment manager.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPaymentConnectorsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPaymentConnectors(
    request: Operations.ListPaymentConnectorsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPaymentConnectorsResponse, Operations.ListPaymentConnectorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/payments/managers/{paymentManagerId}/connectors-list",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "paymentManagerId", value: request.paymentManagerId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPaymentConnectorsResponseSchema },
        errorFactory: Operations.ListPaymentConnectorsError,
      },
      options,
    );
  }

  /**
   * List Policy Engine Summaries
   *
   * @remarks
   * Retrieves a paginated list of metadata-only policy engine summaries without decrypting customer
   * content. This lightweight read operation returns resource identifiers, status, and timestamps
   * for each policy engine, but does not include descriptions or status reasons. Because this
   * operation does not require access to the customer's KMS key, it is suitable for resource
   * discovery, inventory, and integration scenarios where only metadata is needed.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPolicyEngineSummariesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPolicyEngineSummaries(
    request: Operations.ListPolicyEngineSummariesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPolicyEngineSummariesResponse, Operations.ListPolicyEngineSummariesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/policy-engine-summaries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPolicyEngineSummariesResponseSchema },
        errorFactory: Operations.ListPolicyEngineSummariesError,
      },
      options,
    );
  }

  /**
   * List Policy Generation Assets
   *
   * @remarks
   * Retrieves a list of generated policy assets from a policy generation request within the
   * AgentCore Policy system. This operation returns the actual Dogwood policies and related
   * artifacts produced by the AI-powered policy generation process, allowing users to review and
   * select from multiple generated policy options.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPolicyGenerationAssetsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPolicyGenerationAssets(
    request: Operations.ListPolicyGenerationAssetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPolicyGenerationAssetsResponse, Operations.ListPolicyGenerationAssetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/policy-engines/{policyEngineId}/policy-generations/{policyGenerationId}/assets",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyGenerationId", value: request.policyGenerationId, schema: s.string() },
          { name: "policyEngineId", value: request.policyEngineId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPolicyGenerationAssetsResponseSchema },
        errorFactory: Operations.ListPolicyGenerationAssetsError,
      },
      options,
    );
  }

  /**
   * List Policy Generation Summaries
   *
   * @remarks
   * Retrieves a paginated list of metadata-only policy generation summaries within a policy engine
   * without decrypting customer content. This lightweight read operation returns resource
   * identifiers, status, timestamps, and findings for each policy generation, but does not include
   * status reasons. Because this operation does not require access to the customer's KMS key, it is
   * suitable for resource discovery, inventory, and integration scenarios where only metadata is
   * needed.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPolicyGenerationSummariesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPolicyGenerationSummaries(
    request: Operations.ListPolicyGenerationSummariesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPolicyGenerationSummariesResponse, Operations.ListPolicyGenerationSummariesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/policy-engines/{policyEngineId}/policy-generation-summaries",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyEngineId", value: request.policyEngineId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPolicyGenerationSummariesResponseSchema },
        errorFactory: Operations.ListPolicyGenerationSummariesError,
      },
      options,
    );
  }

  /**
   * List Policy Summaries
   *
   * @remarks
   * Retrieves a paginated list of metadata-only policy summaries within a policy engine without
   * decrypting customer content. This lightweight read operation returns resource identifiers,
   * status, and timestamps for each policy, but does not include policy definitions, descriptions,
   * or status reasons. Because this operation does not require access to the customer's KMS key, it
   * is suitable for resource discovery, inventory, and integration scenarios where only metadata is
   * needed.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPolicySummariesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPolicySummaries(
    request: Operations.ListPolicySummariesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPolicySummariesResponse, Operations.ListPolicySummariesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/policy-engines/{policyEngineId}/policy-summaries",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "policyEngineId", value: request.policyEngineId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "targetResourceScope", value: request.targetResourceScope, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPolicySummariesResponseSchema },
        errorFactory: Operations.ListPolicySummariesError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * List the tags associated with the specified resource. For more information, see Tagging
   * resources in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource(
    request: Operations.ListTagsForResourceRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListTagsForResourceResponse, Operations.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/listTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listTagsForResourceRequestListTagsForResourceSchema)),
        },
      },
      {
        success: { kind: "json", schema: listTagsForResourceResponseSchema },
        errorFactory: Operations.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * List all the tags for the resource you specify.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTagsForResourceAmazonBedrockOperationsApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResourceAmazonBedrockOperationsApi(
    request: Operations.ListTagsForResourceAmazonBedrockOperationsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    BedrockAgentListTagsForResourceResponse,
    Operations.ListTagsForResourceAmazonBedrockOperationsApiError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: bedrockAgentListTagsForResourceResponseSchema },
        errorFactory: Operations.ListTagsForResourceAmazonBedrockOperationsApiError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * List tags for an Amazon Bedrock Data Automation resource
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTagsForResourceAmazonBedrockOperationsApiPostError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResourceAmazonBedrockOperationsApiPost(
    request: Operations.ListTagsForResourceAmazonBedrockOperationsApiPostRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListTagsForResourceAmazonBedrockOperationsApiPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondaryAmazonBedrockOperationsApi("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListTagsForResourceAmazonBedrockOperationsApiPostError,
      },
      options,
    );
  }

  /**
   * Optimize Prompt
   *
   * @remarks
   * Optimizes a prompt for the task that you specify. For more information, see Optimize a prompt
   * in the Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.OptimizePromptError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  optimizePrompt(
    request: Operations.OptimizePromptRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<OptimizePromptResponse, Operations.OptimizePromptError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/optimize-prompt"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => optimizePromptRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: optimizePromptResponseSchema },
        errorFactory: Operations.OptimizePromptError,
      },
      options,
    );
  }

  /**
   * Put Account Data Retention
   *
   * @remarks
   * Sets the account-wide data retention mode for Amazon Bedrock.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutAccountDataRetentionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putAccountDataRetention(
    request: Operations.PutAccountDataRetentionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PutAccountDataRetentionResponse, Operations.PutAccountDataRetentionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/data-retention"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataRetentionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putAccountDataRetentionResponseSchema },
        errorFactory: Operations.PutAccountDataRetentionError,
      },
      options,
    );
  }

  /**
   * Put Use Case For Model Access
   *
   * @remarks
   * Put usecase for model access.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutUseCaseForModelAccessError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putUseCaseForModelAccess(
    request: Operations.PutUseCaseForModelAccessRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.PutUseCaseForModelAccessError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/use-case-for-model-access",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => useCaseForModelAccessRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.PutUseCaseForModelAccessError,
      },
      options,
    );
  }

  /**
   * Register Marketplace Model Endpoint
   *
   * @remarks
   * Registers an existing Amazon SageMaker endpoint with Amazon Bedrock Marketplace, allowing it to
   * be used with Amazon Bedrock APIs.
   *
   * @returns Success
   *
   * @throws {@link Operations.RegisterMarketplaceModelEndpointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerMarketplaceModelEndpoint(
    request: Operations.RegisterMarketplaceModelEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<RegisterMarketplaceModelEndpointResponse, Operations.RegisterMarketplaceModelEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/marketplace-model/endpoints/{endpointIdentifier}/registration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "endpointIdentifier", value: request.endpointIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => marketplaceModelEndpointsRegistrationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: registerMarketplaceModelEndpointResponseSchema },
        errorFactory: Operations.RegisterMarketplaceModelEndpointError,
      },
      options,
    );
  }

  /**
   * Rerank
   *
   * @remarks
   * Reranks the relevance of sources based on queries. For more information, see Improve the
   * relevance of query responses with a reranker model.
   *
   * @returns Success
   *
   * @throws {@link Operations.RerankError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rerank(
    request: Operations.RerankRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<RerankResponse, Operations.RerankError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/rerank"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => rerankRequestSchema)) },
      },
      {
        success: { kind: "json", schema: rerankResponseSchema },
        errorFactory: Operations.RerankError,
      },
      options,
    );
  }

  /**
   * Retrieve
   *
   * @remarks
   * Queries a knowledge base and retrieves information from it.
   *
   * @returns Success
   *
   * @throws {@link Operations.RetrieveError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieve(
    request: Operations.RetrieveRequest,
    options?: RequestOptions,
  ): ApiPromise<RetrieveResponse, Operations.RetrieveError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/knowledgebases/{knowledgeBaseId}/retrieve"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "knowledgeBaseId", value: request.knowledgeBaseId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => knowledgebasesRetrieveRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: retrieveResponseSchema },
        errorFactory: Operations.RetrieveError,
      },
      options,
    );
  }

  /**
   * Retrieve And Generate
   *
   * @remarks
   * Queries a knowledge base and generates responses based on the retrieved results and using the
   * specified foundation model or inference profile. The response only cites sources that are
   * relevant to the query. This API cannot be used with managed knowledge bases. Use
   * AgenticRetrieveStream or Retrieve with managed knowledge bases.
   *
   * @returns Success
   *
   * @throws {@link Operations.RetrieveAndGenerateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveAndGenerate(
    request: Operations.RetrieveAndGenerateRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<RetrieveAndGenerateResponse, Operations.RetrieveAndGenerateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/retrieveAndGenerate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => retrieveAndGenerateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: retrieveAndGenerateResponseSchema },
        errorFactory: Operations.RetrieveAndGenerateError,
      },
      options,
    );
  }

  /**
   * Retrieve And Generate Stream
   *
   * @remarks
   * Queries a knowledge base and generates responses based on the retrieved results, with output in
   * streaming format. This API cannot be used with managed knowledge bases. Use
   * AgenticRetrieveStream or Retrieve with managed knowledge bases. The CLI doesn't support
   * streaming operations in Amazon Bedrock, including InvokeModelWithResponseStream. This operation
   * requires permission for the bedrock:RetrieveAndGenerate action.
   *
   * @returns Success
   *
   * @throws {@link Operations.RetrieveAndGenerateStreamError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveAndGenerateStream(
    request: Operations.RetrieveAndGenerateStreamRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<RetrieveAndGenerateStreamResponse, Operations.RetrieveAndGenerateStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/retrieveAndGenerateStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => retrieveAndGenerateStreamRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: retrieveAndGenerateStreamResponseSchema },
        errorFactory: Operations.RetrieveAndGenerateStreamError,
      },
      options,
    );
  }

  /**
   * Retrieve Memory Records
   *
   * @remarks
   * Searches for and retrieves memory records from an AgentCore Memory resource based on specified
   * search criteria. We recommend using pagination to ensure that the operation returns quickly and
   * successfully. To use this operation, you must have the bedrock-agentcore:RetrieveMemoryRecords
   * permission.
   *
   * @returns Success
   *
   * @throws {@link Operations.RetrieveMemoryRecordsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveMemoryRecords(
    request: Operations.RetrieveMemoryRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<RetrieveMemoryRecordsOutput, Operations.RetrieveMemoryRecordsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memories/{memoryId}/retrieve"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "memoryId", value: request.memoryId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => memoriesRetrieveRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: retrieveMemoryRecordsOutputSchema },
        errorFactory: Operations.RetrieveMemoryRecordsError,
      },
      options,
    );
  }

  /**
   * Rotate Payment Connector Credentials
   *
   * @remarks
   * Replaces the service-managed credentials of a payment connector with newly issued credentials.
   * Use this operation only for payment connectors with a provisionMode of QUICK_CREATE. For
   * payment connectors with a provisionMode of MANUAL, call UpdatePaymentCredentialProvider instead
   * after rotating credentials with the payment provider directly. The rotation finishes before the
   * response is returned, and only one rotation runs at a time for a given payment connector. When
   * it succeeds, the new credential is in effect and the payment connector stays in the READY
   * state. When it fails, an error is returned, the payment connector and its existing credential
   * are left unchanged, and you can retry the request. Rotation replaces the credential on the
   * connector's credential provider, so every payment connector that uses that provider is
   * affected. Replace any copy of the previous credential that you use outside AgentCore.
   *
   * @returns Success
   *
   * @throws {@link Operations.RotatePaymentConnectorCredentialsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rotatePaymentConnectorCredentials(
    request: Operations.RotatePaymentConnectorCredentialsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    RotatePaymentConnectorCredentialsResponse,
    Operations.RotatePaymentConnectorCredentialsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/payments/managers/{paymentManagerId}/connectors/{paymentConnectorId}/rotate-credentials",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "paymentManagerId", value: request.paymentManagerId, schema: s.string() },
          { name: "paymentConnectorId", value: request.paymentConnectorId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => paymentsManagersConnectorsRotateCredentialsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: rotatePaymentConnectorCredentialsResponseSchema },
        errorFactory: Operations.RotatePaymentConnectorCredentialsError,
      },
      options,
    );
  }

  /**
   * Save Browser Session Profile
   *
   * @remarks
   * Saves the current state of a browser session as a reusable profile in Amazon Bedrock AgentCore.
   * A browser profile captures persistent browser data such as cookies and local storage from an
   * active session, enabling you to reuse this data in future browser sessions. To save a browser
   * session profile, you must specify the profile identifier, browser identifier, and session ID.
   * The session must be active when saving the profile. Once saved, the profile can be used with
   * the StartBrowserSession operation to initialize new sessions with the stored browser state.
   * Browser profiles are useful for scenarios that require persistent authentication, maintaining
   * user preferences across sessions, or continuing tasks that depend on previously stored browser
   * data. The following operations are related to SaveBrowserSessionProfile: StartBrowserSession
   * GetBrowserSession
   *
   * @returns Success
   *
   * @throws {@link Operations.SaveBrowserSessionProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  saveBrowserSessionProfile(
    request: Operations.SaveBrowserSessionProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<SaveBrowserSessionProfileResponse, Operations.SaveBrowserSessionProfileError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/browser-profiles/{profileIdentifier}/save"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profileIdentifier", value: request.profileIdentifier, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amzn-Trace-Id", value: request.xAmznTraceId, schema: s.optional(s.string()) },
          { name: "traceparent", value: request.traceparent, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => browserProfilesSaveRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: saveBrowserSessionProfileResponseSchema },
        errorFactory: Operations.SaveBrowserSessionProfileError,
      },
      options,
    );
  }

  /**
   * Search Registry Records
   *
   * @remarks
   * Searches for registry records using semantic, lexical, or hybrid queries. Returns metadata for
   * matching records ordered by relevance within the specified registry.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchRegistryRecordsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchRegistryRecords(
    request: Operations.SearchRegistryRecordsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SearchRegistryRecordsResponse, Operations.SearchRegistryRecordsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/registry-records/search"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => registryRecordsSearchRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchRegistryRecordsResponseSchema },
        errorFactory: Operations.SearchRegistryRecordsError,
      },
      options,
    );
  }

  /**
   * Start Automated Reasoning Policy Build Workflow
   *
   * @remarks
   * Starts a new build workflow for an Automated Reasoning policy. This initiates the process of
   * analyzing source documents and generating policy rules, variables, and types.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartAutomatedReasoningPolicyBuildWorkflowError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startAutomatedReasoningPolicyBuildWorkflow(
    request: Operations.StartAutomatedReasoningPolicyBuildWorkflowRequest,
    options?: RequestOptions,
  ): ApiPromise<
    StartAutomatedReasoningPolicyBuildWorkflowResponse,
    Operations.StartAutomatedReasoningPolicyBuildWorkflowError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowType}/start",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyArn", value: request.policyArn, schema: s.string() },
          {
            name: "buildWorkflowType",
            value: request.buildWorkflowType,
            schema: buildWorkflowTypeAmazonBedrockOperationsApiSchema,
          },
        ],
        query: [],
        headers: [
          { name: "x-amz-client-token", value: request.xAmzClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => automatedReasoningPolicyBuildWorkflowSourceSchema)),
        },
      },
      {
        success: { kind: "json", schema: startAutomatedReasoningPolicyBuildWorkflowResponseSchema },
        errorFactory: Operations.StartAutomatedReasoningPolicyBuildWorkflowError,
      },
      options,
    );
  }

  /**
   * Start Automated Reasoning Policy Test Workflow
   *
   * @remarks
   * Initiates a test workflow to validate Automated Reasoning policy tests. The workflow executes
   * the specified tests against the policy and generates validation results.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartAutomatedReasoningPolicyTestWorkflowError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startAutomatedReasoningPolicyTestWorkflow(
    request: Operations.StartAutomatedReasoningPolicyTestWorkflowRequest,
    options?: RequestOptions,
  ): ApiPromise<
    StartAutomatedReasoningPolicyTestWorkflowResponse,
    Operations.StartAutomatedReasoningPolicyTestWorkflowError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}/test-workflows",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyArn", value: request.policyArn, schema: s.string() },
          { name: "buildWorkflowId", value: request.buildWorkflowId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => automatedReasoningPoliciesBuildWorkflowsTestWorkflowsRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: startAutomatedReasoningPolicyTestWorkflowResponseSchema },
        errorFactory: Operations.StartAutomatedReasoningPolicyTestWorkflowError,
      },
      options,
    );
  }

  /**
   * Start Memory Extraction Job
   *
   * @remarks
   * Starts a memory extraction job that processes events that failed extraction previously in an
   * AgentCore Memory resource and produces structured memory records. When earlier extraction
   * attempts have left events unprocessed, this job will pick up and extract those as well. To use
   * this operation, you must have the bedrock-agentcore:StartMemoryExtractionJob permission.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartMemoryExtractionJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startMemoryExtractionJob(
    request: Operations.StartMemoryExtractionJobRequest,
    options?: RequestOptions,
  ): ApiPromise<StartMemoryExtractionJobOutput, Operations.StartMemoryExtractionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memories/{memoryId}/extractionJobs/start"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "memoryId", value: request.memoryId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => memoriesExtractionJobsStartRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startMemoryExtractionJobOutputSchema },
        errorFactory: Operations.StartMemoryExtractionJobError,
      },
      options,
    );
  }

  /**
   * Stop Runtime Session
   *
   * @remarks
   * Stops a session that is running in an running AgentCore Runtime agent.
   *
   * @returns Success
   *
   * @throws {@link Operations.StopRuntimeSessionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopRuntimeSession(
    request: Operations.StopRuntimeSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<StopRuntimeSessionResponse, Operations.StopRuntimeSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/runtimes/{agentRuntimeArn}/stopruntimesession"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "agentRuntimeArn", value: request.agentRuntimeArn, schema: s.string() }],
        query: [{ name: "qualifier", value: request.qualifier, schema: s.optional(s.string()) }],
        headers: [
          {
            name: "X-Amzn-Bedrock-AgentCore-Runtime-Session-Id",
            value: request.xAmznBedrockAgentCoreRuntimeSessionId,
            schema: s.string(),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => runtimesStopruntimesessionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: stopRuntimeSessionResponseSchema },
        errorFactory: Operations.StopRuntimeSessionError,
      },
      options,
    );
  }

  /**
   * Submit Registry Record For Approval
   *
   * @remarks
   * Submits a registry record for approval. This transitions the record from DRAFT status to
   * PENDING_APPROVAL status. If the registry has auto-approval enabled, the record is automatically
   * approved.
   *
   * @returns Success
   *
   * @throws {@link Operations.SubmitRegistryRecordForApprovalError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  submitRegistryRecordForApproval(
    request: Operations.SubmitRegistryRecordForApprovalRequest,
    options?: RequestOptions,
  ): ApiPromise<SubmitRegistryRecordForApprovalResponse, Operations.SubmitRegistryRecordForApprovalError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/registries/{registryId}/records/{recordId}/submit-for-approval",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "registryId", value: request.registryId, schema: s.string() },
          { name: "recordId", value: request.recordId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: submitRegistryRecordForApprovalResponseSchema },
        errorFactory: Operations.SubmitRegistryRecordForApprovalError,
      },
      options,
    );
  }

  /**
   * Synchronize Gateway Targets
   *
   * @remarks
   * Synchronizes the gateway targets by fetching the latest tool definitions from the target
   * endpoints. You cannot synchronize a target that is in a pending authorization state
   * (CREATE_PENDING_AUTH, UPDATE_PENDING_AUTH, or SYNCHRONIZE_PENDING_AUTH). Wait for the
   * authorization to complete or fail before synchronizing. You cannot synchronize a target that
   * has a static tool schema (mcpToolSchema) configured. Remove the static schema through an
   * UpdateGatewayTarget call to enable dynamic tool synchronization.
   *
   * @returns Success
   *
   * @throws {@link Operations.SynchronizeGatewayTargetsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  synchronizeGatewayTargets(
    request: Operations.SynchronizeGatewayTargetsRequest,
    options?: RequestOptions,
  ): ApiPromise<SynchronizeGatewayTargetsResponse, Operations.SynchronizeGatewayTargetsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/gateways/{gatewayIdentifier}/synchronizeTargets",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "gatewayIdentifier", value: request.gatewayIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => gatewaysSynchronizeTargetsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: synchronizeGatewayTargetsResponseSchema },
        errorFactory: Operations.SynchronizeGatewayTargetsError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Associate tags with a resource. For more information, see Tagging resources in the Amazon
   * Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource(
    request: Operations.TagResourceRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/tagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => tagResourceRequestTagResourceSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.TagResourceError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Associate tags with a resource. For more information, see Tagging resources in the Amazon
   * Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceAmazonBedrockOperationsApiError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResourceAmazonBedrockOperationsApi(
    request: Operations.TagResourceAmazonBedrockOperationsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.TagResourceAmazonBedrockOperationsApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => tagsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.TagResourceAmazonBedrockOperationsApiError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Tag an Amazon Bedrock Data Automation resource
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceAmazonBedrockOperationsApiVariantDygmknError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResourceAmazonBedrockOperationsApiVariantDygmkn(
    request: Operations.TagResourceAmazonBedrockOperationsApiVariantDygmknRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TagResourceAmazonBedrockOperationsApiVariantDygmknError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondaryAmazonBedrockOperationsApi("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TagResourceAmazonBedrockOperationsApiVariantDygmknError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Remove one or more tags from a resource. For more information, see Tagging resources in the
   * Amazon Bedrock User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource(
    request: Operations.UntagResourceRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi("/untagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => untagResourceRequestUntagResourceSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Remove tags from a resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceAmazonBedrockOperationsApiError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResourceAmazonBedrockOperationsApi(
    request: Operations.UntagResourceAmazonBedrockOperationsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UntagResourceAmazonBedrockOperationsApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonBedrockActiongroupsApi("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [{ name: "tagKeys", value: request.tagKeys, schema: s.array(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UntagResourceAmazonBedrockOperationsApiError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Untag an Amazon Bedrock Data Automation resource
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceAmazonBedrockOperationsApiPostError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResourceAmazonBedrockOperationsApiPost(
    request: Operations.UntagResourceAmazonBedrockOperationsApiPostRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UntagResourceAmazonBedrockOperationsApiPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondaryAmazonBedrockOperationsApi("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UntagResourceAmazonBedrockOperationsApiPostError,
      },
      options,
    );
  }

  /**
   * Update Automated Reasoning Policy Annotations
   *
   * @remarks
   * Updates the annotations for an Automated Reasoning policy build workflow. This allows you to
   * modify extracted rules, variables, and types before finalizing the policy.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateAutomatedReasoningPolicyAnnotationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAutomatedReasoningPolicyAnnotations(
    request: Operations.UpdateAutomatedReasoningPolicyAnnotationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateAutomatedReasoningPolicyAnnotationsResponse,
    Operations.UpdateAutomatedReasoningPolicyAnnotationsError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonBedrockAdvancedPromptOptimizationJobsApi(
          "/automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}/annotations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "policyArn", value: request.policyArn, schema: s.string() },
          { name: "buildWorkflowId", value: request.buildWorkflowId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => automatedReasoningPoliciesBuildWorkflowsAnnotationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAutomatedReasoningPolicyAnnotationsResponseSchema },
        errorFactory: Operations.UpdateAutomatedReasoningPolicyAnnotationsError,
      },
      options,
    );
  }

  /**
   * Update Memory
   *
   * @remarks
   * Update an Amazon Bedrock AgentCore Memory resource memory.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateMemoryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateMemory(
    request: Operations.UpdateMemoryRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateMemoryOutput, Operations.UpdateMemoryError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi("/memories/{memoryId}/update"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "memoryId", value: request.memoryId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => memoriesUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateMemoryOutputSchema },
        errorFactory: Operations.UpdateMemoryError,
      },
      options,
    );
  }

  /**
   * Update Registry Record Status
   *
   * @remarks
   * Updates the status of a registry record. Use this operation to approve, reject, or deprecate a
   * registry record.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateRegistryRecordStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBedrockError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRegistryRecordStatus(
    request: Operations.UpdateRegistryRecordStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateRegistryRecordStatusResponse, Operations.UpdateRegistryRecordStatusError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonBedrockBrowserProfilesApi(
          "/registries/{registryId}/records/{recordId}/status",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "registryId", value: request.registryId, schema: s.string() },
          { name: "recordId", value: request.recordId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => registriesRecordsStatusRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRegistryRecordStatusResponseSchema },
        errorFactory: Operations.UpdateRegistryRecordStatusError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AgenticRetrieveStreamRequestParams = {
    body?: AgenticRetrieveStreamRequest;
  };

  export class AgenticRetrieveStreamError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"conflictException", ConflictException>
      | Declared<"dependencyFailedException", DependencyFailedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AgenticRetrieveStreamError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 424,
        kind: "dependencyFailedException",
        decode: { kind: "json", schema: dependencyFailedExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ApplyGuardrailRequest = {
    /** The guardrail identifier used in the request to apply the guardrail. */
    guardrailIdentifier: string;
    /** The guardrail version used in the request to apply the guardrail. */
    guardrailVersion: string;
    body?: GuardrailVersionApplyRequest;
  };

  export class ApplyGuardrailError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ApplyGuardrailError> = [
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
        on: 400,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type CancelAutomatedReasoningPolicyBuildWorkflowRequest = {
    /**
     * The Amazon Resource Name (ARN) of the Automated Reasoning policy whose build workflow you
     * want to cancel.
     */
    policyArn: string;
    /**
     * The unique identifier of the build workflow to cancel. You can get this ID from the
     * StartAutomatedReasoningPolicyBuildWorkflow response or by listing build workflows.
     */
    buildWorkflowId: string;
  };

  export class CancelAutomatedReasoningPolicyBuildWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelAutomatedReasoningPolicyBuildWorkflowError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CheckIngestedDocumentAclRequest = {
    /** The unique identifier of the knowledge base that contains the document. */
    knowledgeBaseId: string;
    /** The unique identifier of the data source that contains the document. */
    dataSourceId: string;
    body?: KnowledgebasesDatasourcesCheckIngestedDocumentAclRequest;
  };

  export class CheckIngestedDocumentAclError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CheckIngestedDocumentAclError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CopyBlueprintStageRequest = {
    /** Blueprint to be copied */
    blueprintArn: string;
    body?: BlueprintsCopyStageRequest;
  };

  export class CopyBlueprintStageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CopyBlueprintStageError> = [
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
        kind: "bedrockDataAutomationValidationException",
        decode: { kind: "json", schema: bedrockDataAutomationValidationExceptionSchema },
      },
    ];
  }

  export type CountTokensRequest = {
    /**
     * The unique identifier or ARN of the foundation model to use for token counting. Each model
     * processes tokens differently, so the token count is specific to the model you specify.
     */
    modelId: string;
    body?: ModelCountTokensRequest;
  };

  export class CountTokensError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CountTokensError> = [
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
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateAutomatedReasoningPolicyVersionRequest = {
    /**
     * The Amazon Resource Name (ARN) of the Automated Reasoning policy for which to create a
     * version.
     */
    policyArn: string;
    body?: AutomatedReasoningPoliciesVersionsRequest;
  };

  export class CreateAutomatedReasoningPolicyVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAutomatedReasoningPolicyVersionError> = [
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

  export type CreateFoundationModelAgreementRequestParams = {
    body?: CreateFoundationModelAgreementRequest;
  };

  export class CreateFoundationModelAgreementError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFoundationModelAgreementError> = [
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

  export type CreateModelInvocationJobRequest = {
    body?: ModelInvocationJobRequest;
  };

  export class CreateModelInvocationJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateModelInvocationJobError> = [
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

  export type DeleteFoundationModelAgreementRequestParams = {
    body?: DeleteFoundationModelAgreementRequest;
  };

  export class DeleteFoundationModelAgreementError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFoundationModelAgreementError> = [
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

  export type DeleteMemoryRequest = {
    /** The unique identifier of the memory to delete. */
    memoryId: string;
    /**
     * A client token is used for keeping track of idempotent requests. It can contain a session id
     * which can be around 250 chars, combined with a unique Amazon Web Services identifier.
     */
    clientToken?: string;
  };

  export class DeleteMemoryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"bedrockAgentcoreControlServiceException", BedrockAgentcoreControlServiceException>
      | Declared<"bedrockAgentcoreControlThrottledException", BedrockAgentcoreControlThrottledException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMemoryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentcoreControlServiceException",
        decode: { kind: "json", schema: bedrockAgentcoreControlServiceExceptionSchema },
      },
      {
        on: 429,
        kind: "bedrockAgentcoreControlThrottledException",
        decode: { kind: "json", schema: bedrockAgentcoreControlThrottledExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type DeregisterMarketplaceModelEndpointRequest = {
    /** The Amazon Resource Name (ARN) of the endpoint you want to deregister. */
    endpointArn: string;
  };

  export class DeregisterMarketplaceModelEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterMarketplaceModelEndpointError> = [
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
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ExportAutomatedReasoningPolicyVersionRequest = {
    /**
     * The Amazon Resource Name (ARN) of the Automated Reasoning policy to export. Can be either the
     * unversioned ARN for the draft policy or a versioned ARN for a specific policy version.
     */
    policyArn: string;
  };

  export class ExportAutomatedReasoningPolicyVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExportAutomatedReasoningPolicyVersionError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GenerateQueryRequestParams = {
    body?: GenerateQueryRequest;
  };

  export class GenerateQueryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"conflictException", ConflictException>
      | Declared<"dependencyFailedException", DependencyFailedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateQueryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 424,
        kind: "dependencyFailedException",
        decode: { kind: "json", schema: dependencyFailedExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export class GetAccountDataRetentionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccountDataRetentionError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetAutomatedReasoningPolicyAnnotationsRequest = {
    /**
     * The Amazon Resource Name (ARN) of the Automated Reasoning policy whose annotations you want
     * to retrieve.
     */
    policyArn: string;
    /** The unique identifier of the build workflow whose annotations you want to retrieve. */
    buildWorkflowId: string;
  };

  export class GetAutomatedReasoningPolicyAnnotationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAutomatedReasoningPolicyAnnotationsError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetAutomatedReasoningPolicyBuildWorkflowResultAssetsRequest = {
    /**
     * The Amazon Resource Name (ARN) of the Automated Reasoning policy whose build workflow assets
     * you want to retrieve.
     */
    policyArn: string;
    /** The unique identifier of the build workflow whose result assets you want to retrieve. */
    buildWorkflowId: string;
    /**
     * The type of asset to retrieve (e.g., BUILD_LOG, QUALITY_REPORT, POLICY_DEFINITION,
     * GENERATED_TEST_CASES, POLICY_SCENARIOS, FIDELITY_REPORT, ASSET_MANIFEST, SOURCE_DOCUMENT).
     */
    assetType: AssetTypeGetAutomatedReasoningPolicyBuildWorkflowResultAssets;
    /**
     * The unique identifier of the specific asset to retrieve when multiple assets of the same type
     * exist. This is required when retrieving SOURCE_DOCUMENT assets, as multiple source documents
     * may have been used in the workflow. The asset ID can be obtained from the asset manifest.
     */
    assetId?: string;
  };

  export class GetAutomatedReasoningPolicyBuildWorkflowResultAssetsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAutomatedReasoningPolicyBuildWorkflowResultAssetsError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetAutomatedReasoningPolicyNextScenarioRequest = {
    /**
     * The Amazon Resource Name (ARN) of the Automated Reasoning policy for which you want to get
     * the next test scenario.
     */
    policyArn: string;
    /** The unique identifier of the build workflow associated with the test scenarios. */
    buildWorkflowId: string;
  };

  export class GetAutomatedReasoningPolicyNextScenarioError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAutomatedReasoningPolicyNextScenarioError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetAutomatedReasoningPolicyTestResultRequest = {
    /** The Amazon Resource Name (ARN) of the Automated Reasoning policy. */
    policyArn: string;
    /**
     * The build workflow identifier. The build workflow must display a COMPLETED status to get
     * results.
     */
    buildWorkflowId: string;
    /** The unique identifier of the test for which to retrieve results. */
    testCaseId: string;
  };

  export class GetAutomatedReasoningPolicyTestResultError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAutomatedReasoningPolicyTestResultError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetBlueprintOptimizationStatusRequest = {
    /** Invocation arn. */
    invocationArn: string;
  };

  export class GetBlueprintOptimizationStatusError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBlueprintOptimizationStatusError> = [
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
        kind: "bedrockDataAutomationValidationException",
        decode: { kind: "json", schema: bedrockDataAutomationValidationExceptionSchema },
      },
    ];
  }

  export type GetDataAutomationLibraryEntityRequest = {
    /** ARN generated at the server side when a DataAutomationLibrary is created */
    libraryArn: string;
    /** The entity type for which the entity is requested */
    entityType: EntityType;
    /** Unique identifier for the entity */
    entityId: string;
  };

  export class GetDataAutomationLibraryEntityError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDataAutomationLibraryEntityError> = [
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
        kind: "bedrockDataAutomationValidationException",
        decode: { kind: "json", schema: bedrockDataAutomationValidationExceptionSchema },
      },
    ];
  }

  export type GetDataAutomationStatusRequestParams = {
    xAmzTarget: XAmzTargetGetDataAutomationStatus;
  };

  export class GetDataAutomationStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDataAutomationStatusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetDocumentContentRequest = {
    /** The unique identifier of the knowledge base that contains the document. */
    knowledgeBaseId: string;
    /** The unique identifier of the data source that contains the document. */
    dataSourceId: string;
    /** The unique identifier of the document to retrieve content for. */
    documentId: string;
    body?: KnowledgebasesDatasourcesDocumentsDocumentIdContentRequest;
  };

  export class GetDocumentContentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDocumentContentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetExecutionFlowSnapshotRequest = {
    /** The unique identifier of the flow. */
    flowIdentifier: string;
    /** The unique identifier of the flow alias used for the flow execution. */
    flowAliasIdentifier: string;
    /** The unique identifier of the flow execution. */
    executionIdentifier: string;
  };

  export class GetExecutionFlowSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetExecutionFlowSnapshotError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetFoundationModelAvailabilityRequest = {
    /** The model Id of the foundation model. */
    modelId: string;
  };

  export class GetFoundationModelAvailabilityError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFoundationModelAvailabilityError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetIngestedDocumentAclRequest = {
    /** The unique identifier of the knowledge base that contains the document. */
    knowledgeBaseId: string;
    /** The unique identifier of the data source that contains the document. */
    dataSourceId: string;
    body?: KnowledgebasesDatasourcesGetIngestedDocumentAclRequest;
  };

  export class GetIngestedDocumentAclError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIngestedDocumentAclError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetMemoryRequest = {
    /** The unique identifier of the memory to retrieve. */
    memoryId: string;
    /** The level of detail to return for the memory. */
    view?: View;
  };

  export class GetMemoryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"bedrockAgentcoreControlServiceException", BedrockAgentcoreControlServiceException>
      | Declared<"bedrockAgentcoreControlThrottledException", BedrockAgentcoreControlThrottledException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMemoryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentcoreControlServiceException",
        decode: { kind: "json", schema: bedrockAgentcoreControlServiceExceptionSchema },
      },
      {
        on: 429,
        kind: "bedrockAgentcoreControlThrottledException",
        decode: { kind: "json", schema: bedrockAgentcoreControlThrottledExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type GetMemoryRecord2Request = {
    /** The identifier of the AgentCore Memory resource containing the memory record. */
    memoryId: string;
    /** The identifier of the memory record to retrieve. */
    memoryRecordId: string;
    /**
     * The namespace of the memory record to retrieve. This value is used for IAM condition key
     * authorization.
     */
    namespace?: string;
  };

  export class GetMemoryRecord2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"invalidInputException", InvalidInputException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttledException", ThrottledException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMemoryRecord2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidInputException",
        decode: { kind: "json", schema: invalidInputExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttledException", decode: { kind: "json", schema: throttledExceptionSchema } },
    ];
  }

  export type GetModelInvocationJobRequest = {
    /** The Amazon Resource Name (ARN) of the batch inference job. */
    jobIdentifier: string;
  };

  export class GetModelInvocationJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetModelInvocationJobError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetPolicyEngineSummaryRequest = {
    /**
     * The unique identifier of the policy engine to retrieve the summary for. This must be a valid
     * policy engine ID that exists within the account.
     */
    policyEngineId: string;
  };

  export class GetPolicyEngineSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolicyEngineSummaryError> = [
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

  export type GetPolicyGenerationSummaryRequest = {
    /** The unique identifier of the policy generation request to retrieve the summary for. */
    policyGenerationId: string;
    /** The identifier of the policy engine associated with the policy generation request. */
    policyEngineId: string;
  };

  export class GetPolicyGenerationSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolicyGenerationSummaryError> = [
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

  export type GetPolicySummaryRequest = {
    /** The identifier of the policy engine that manages the policy to retrieve the summary for. */
    policyEngineId: string;
    /**
     * The unique identifier of the policy to retrieve the summary for. This must be a valid policy
     * ID that exists within the specified policy engine.
     */
    policyId: string;
  };

  export class GetPolicySummaryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolicySummaryError> = [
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

  export class GetUseCaseForModelAccessError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUseCaseForModelAccessError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type IngestDataRequest = {
    /** The identifier of the AgentCore Memory resource to ingest content into. */
    memoryId: string;
    body?: MemoriesIngestRequest;
  };

  export class IngestDataError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttledException", ThrottledException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<IngestDataError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttledException", decode: { kind: "json", schema: throttledExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type InvokeAgentRequest = {
    /** The unique identifier of the agent to use. */
    agentId: string;
    /** The alias of the agent to use. */
    agentAliasId: string;
    /**
     * The unique identifier of the session. Use the same value across requests to continue the same
     * conversation.
     */
    sessionId: string;
    /** The ARN of the resource making the request. */
    xAmzSourceArn?: string;
    body?: AgentsAgentAliasesSessionsSessionIdTextRequest;
  };

  export class InvokeAgentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"conflictException", ConflictException>
      | Declared<"dependencyFailedException", DependencyFailedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InvokeAgentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 424,
        kind: "dependencyFailedException",
        decode: { kind: "json", schema: dependencyFailedExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type InvokeAgentRuntimeCommandRequest = {
    /**
     * The Amazon Resource Name (ARN) of the agent runtime on which to execute the command. This
     * identifies the specific agent runtime environment where the command will run.
     */
    agentRuntimeArn: string;
    /**
     * The qualifier to use for the agent runtime. This is an endpoint name that points to a
     * specific version. If not specified, Amazon Bedrock AgentCore uses the default endpoint of the
     * agent runtime.
     */
    qualifier?: string;
    /**
     * The identifier of the Amazon Web Services account for the agent runtime resource. This
     * parameter is required when you specify an agent ID instead of the full ARN for
     * agentRuntimeArn.
     */
    accountId?: string;
    /**
     * The desired MIME type for the response from the agent runtime command. This tells the agent
     * runtime what format to use for the response data. Common values include application/json for
     * JSON data.
     */
    accept?: string;
    /**
     * The unique identifier of the runtime session in which to execute the command. This session ID
     * is used to maintain state and context across multiple command invocations.
     */
    xAmznBedrockAgentCoreRuntimeSessionId?: string;
    /** The trace identifier for request tracking. */
    xAmznTraceId?: string;
    /** The parent trace information for distributed tracing. */
    traceparent?: string;
    /** The trace state information for distributed tracing. */
    tracestate?: string;
    /** Additional context information for distributed tracing. */
    baggage?: string;
    body?: InvokeAgentRuntimeCommandRequestBody;
  };

  export class InvokeAgentRuntimeCommandError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"retryableConflictException", RetryableConflictException>
      | Declared<"runtimeClientError", RuntimeClientError>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InvokeAgentRuntimeCommandError> = [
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
        on: 409,
        kind: "retryableConflictException",
        decode: { kind: "json", schema: retryableConflictExceptionSchema },
      },
      { on: 424, kind: "runtimeClientError", decode: { kind: "json", schema: runtimeClientErrorSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type InvokeBlueprintOptimizationAsyncRequestParams = {
    body?: InvokeBlueprintOptimizationAsyncRequest;
  };

  export class InvokeBlueprintOptimizationAsyncError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InvokeBlueprintOptimizationAsyncError> = [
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

  export type InvokeCodeInterpreterRequest = {
    /**
     * The unique identifier of the code interpreter associated with the session. This must match
     * the identifier used when creating the session with StartCodeInterpreterSession.
     */
    codeInterpreterIdentifier: string;
    /**
     * The unique identifier of the code interpreter session to use. This must be an active session
     * created with StartCodeInterpreterSession. If the session has expired or been stopped, the
     * request will fail.
     */
    xAmznCodeInterpreterSessionId?: string;
    /** The trace identifier for request tracking. */
    xAmznTraceId?: string;
    /** The parent trace information for distributed tracing. */
    traceparent?: string;
    body?: CodeInterpretersToolsInvokeRequest;
  };

  export class InvokeCodeInterpreterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InvokeCodeInterpreterError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type InvokeDataAutomationRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class InvokeDataAutomationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<InvokeDataAutomationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type InvokeDataAutomationAsyncRequestParams = {
    xAmzTarget: XAmzTargetInvokeDataAutomationAsync;
  };

  export class InvokeDataAutomationAsyncError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<InvokeDataAutomationAsyncError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type InvokeGuardrailChecksRequest = {
    body?: GuardrailChecksInvokeRequest;
  };

  export class InvokeGuardrailChecksError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InvokeGuardrailChecksError> = [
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
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type InvokeModelWithBidirectionalStreamRequest = {
    /**
     * The model ID or ARN of the model ID to use. Currently, only amazon.nova-sonic-v1:0 is
     * supported.
     */
    modelId: string;
    body?: InvokeModelWithBidirectionalStreamInput;
  };

  export class InvokeModelWithBidirectionalStreamError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"modelErrorException", ModelErrorException>
      | Declared<"modelNotReadyException", ModelNotReadyException>
      | Declared<"modelTimeoutException", ModelTimeoutException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InvokeModelWithBidirectionalStreamError> = [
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
      { on: 424, kind: "modelErrorException", decode: { kind: "json", schema: modelErrorExceptionSchema } },
      {
        on: 429,
        kind: "modelNotReadyException",
        decode: { kind: "json", schema: modelNotReadyExceptionSchema },
      },
      {
        on: 408,
        kind: "modelTimeoutException",
        decode: { kind: "json", schema: modelTimeoutExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
    ];
  }

  export type InvokeWebSearchRequest = {
    /**
     * The identifier of the web search tool to invoke. The Amazon Web Services-managed web search
     * tool is web-search.v1.
     */
    webSearchId: string;
    body?: WebSearchInvokeRequest;
  };

  export class InvokeWebSearchError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"bedrockAgentcoreServiceUnavailableException", BedrockAgentcoreServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InvokeWebSearchError> = [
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
        on: 503,
        kind: "bedrockAgentcoreServiceUnavailableException",
        decode: { kind: "json", schema: bedrockAgentcoreServiceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type ListActorsRequest = {
    /** The identifier of the AgentCore Memory resource for which to list actors. */
    memoryId: string;
    body?: MemoriesActorsRequest;
  };

  export class ListActorsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"invalidInputException", InvalidInputException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttledException", ThrottledException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListActorsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidInputException",
        decode: { kind: "json", schema: invalidInputExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttledException", decode: { kind: "json", schema: throttledExceptionSchema } },
    ];
  }

  export type ListAgentRuntimeVersionsByCapacityProviderRequest = {
    /** The unique identifier of the capacity provider. */
    capacityProviderId: string;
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

  export class ListAgentRuntimeVersionsByCapacityProviderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAgentRuntimeVersionsByCapacityProviderError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type ListAutomatedReasoningPolicyTestResultsRequest = {
    /**
     * The Amazon Resource Name (ARN) of the Automated Reasoning policy whose test results you want
     * to list.
     */
    policyArn: string;
    /** The unique identifier of the build workflow whose test results you want to list. */
    buildWorkflowId: string;
    /**
     * A pagination token from a previous request to continue listing test results from where the
     * previous request left off.
     */
    nextToken?: string;
    /** The maximum number of test results to return in a single response. Valid range is 1-100. */
    maxResults?: number;
  };

  export class ListAutomatedReasoningPolicyTestResultsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAutomatedReasoningPolicyTestResultsError> = [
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
        on: 400,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListDataAutomationLibraryEntitiesRequest = {
    /** ARN generated at the server side when a DataAutomationLibrary is created */
    libraryArn: string;
    /** The entity type for which the entity list is requested */
    entityType: EntityType;
    body?: DataAutomationLibrariesEntityTypeEntitiesRequest;
  };

  export class ListDataAutomationLibraryEntitiesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockDataAutomationValidationException", BedrockDataAutomationValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataAutomationLibraryEntitiesError> = [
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
        kind: "bedrockDataAutomationValidationException",
        decode: { kind: "json", schema: bedrockDataAutomationValidationExceptionSchema },
      },
    ];
  }

  export type ListFoundationModelAgreementOffersRequest = {
    /** Model Id of the foundation model. */
    modelId: string;
    /** Type of offer associated with the model. */
    offerType?: OfferType;
  };

  export class ListFoundationModelAgreementOffersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFoundationModelAgreementOffersError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListMemoryExtractionJobsRequest = {
    /** The unique identifier of the memory to list extraction jobs for. */
    memoryId: string;
    body?: MemoriesExtractionJobsRequest;
  };

  export class ListMemoryExtractionJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttledException", ThrottledException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMemoryExtractionJobsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttledException", decode: { kind: "json", schema: throttledExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type ListModelInvocationJobsRequest = {
    /**
     * Specify a time to filter for batch inference jobs that were submitted after the time you
     * specify.
     */
    submitTimeAfter?: Date;
    /**
     * Specify a time to filter for batch inference jobs that were submitted before the time you
     * specify.
     */
    submitTimeBefore?: Date;
    /**
     * Specify a status to filter for batch inference jobs whose statuses match the string you
     * specify. The following statuses are possible: Submitted – This job has been submitted to a
     * queue for validation. Validating – This job is being validated for the requirements described
     * in Format and upload your batch inference data. The criteria include the following: Your IAM
     * service role has access to the Amazon S3 buckets containing your files. Your files are .jsonl
     * files and each individual record is a JSON object in the correct format. Note that validation
     * doesn't check if the modelInput value matches
     */
    statusEquals?: StatusEqualsAmazonBedrockOperationsApi;
    /** Specify a string to filter for batch inference jobs whose names contain the string. */
    nameContains?: string;
    /**
     * The maximum number of results to return. If there are more results than the number that you
     * specify, a nextToken value is returned. Use the nextToken in a request to return the next
     * batch of results.
     */
    maxResults?: number;
    /**
     * If there were more results than the value you specified in the maxResults field in a previous
     * ListModelInvocationJobs request, the response would have returned a nextToken value. To see
     * the next batch of results, send the nextToken value in another request.
     */
    nextToken?: string;
    /** An attribute by which to sort the results. */
    sortBy?: SortBy;
    /** Specifies whether to sort the results by ascending or descending order. */
    sortOrder?: SortOrder;
  };

  export class ListModelInvocationJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListModelInvocationJobsError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListPaymentConnectorsRequest = {
    /** The unique identifier of the payment manager whose connectors to list. */
    paymentManagerId: string;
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

  export class ListPaymentConnectorsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPaymentConnectorsError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type ListPolicyEngineSummariesRequest = {
    /**
     * A pagination token returned from a previous ListPolicyEngineSummaries call. Use this token to
     * retrieve the next page of results when the response is paginated.
     */
    nextToken?: string;
    /** The maximum number of policy engine summaries to return in a single response. */
    maxResults?: number;
  };

  export class ListPolicyEngineSummariesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPolicyEngineSummariesError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type ListPolicyGenerationAssetsRequest = {
    /**
     * The unique identifier of the policy generation request whose assets are to be retrieved. This
     * must be a valid generation ID from a previous StartPolicyGeneration call that has completed
     * processing.
     */
    policyGenerationId: string;
    /**
     * The unique identifier of the policy engine associated with the policy generation request.
     * This provides the context for the generation operation and ensures assets are retrieved from
     * the correct policy engine.
     */
    policyEngineId: string;
    /**
     * A pagination token returned from a previous ListPolicyGenerationAssets call. Use this token
     * to retrieve the next page of assets when the response is paginated due to large numbers of
     * generated policy options.
     */
    nextToken?: string;
    /**
     * The maximum number of policy generation assets to return in a single response. If not
     * specified, the default is 10 assets per page, with a maximum of 100 per page. This helps
     * control response size when dealing with policy generations that produce many alternative
     * policy options.
     */
    maxResults?: number;
  };

  export class ListPolicyGenerationAssetsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPolicyGenerationAssetsError> = [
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

  export type ListPolicyGenerationSummariesRequest = {
    /** The identifier of the policy engine whose policy generation summaries to retrieve. */
    policyEngineId: string;
    /**
     * A pagination token returned from a previous ListPolicyGenerationSummaries call. Use this
     * token to retrieve the next page of results when the response is paginated.
     */
    nextToken?: string;
    /** The maximum number of policy generation summaries to return in a single response. */
    maxResults?: number;
  };

  export class ListPolicyGenerationSummariesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPolicyGenerationSummariesError> = [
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

  export type ListPolicySummariesRequest = {
    /** The identifier of the policy engine whose policy summaries to retrieve. */
    policyEngineId: string;
    /**
     * A pagination token returned from a previous ListPolicySummaries call. Use this token to
     * retrieve the next page of results when the response is paginated.
     */
    nextToken?: string;
    /** The maximum number of policy summaries to return in a single response. */
    maxResults?: number;
    /**
     * Optional filter to list policy summaries that apply to a specific resource scope or resource
     * type. This helps narrow down results to those relevant for particular Amazon Web Services
     * resources, agent tools, or operational contexts within the policy engine ecosystem.
     */
    targetResourceScope?: string;
  };

  export class ListPolicySummariesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPolicySummariesError> = [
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

  export type ListTagsForResourceRequestParams = {
    body?: ListTagsForResourceRequestListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListTagsForResourceAmazonBedrockOperationsApiRequest = {
    /** The Amazon Resource Name (ARN) of the resource for which to list tags. */
    resourceArn: string;
  };

  export class ListTagsForResourceAmazonBedrockOperationsApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceAmazonBedrockOperationsApiError> = [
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

  export type ListTagsForResourceAmazonBedrockOperationsApiPostRequest = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceAmazonBedrockOperationsApiPostError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceAmazonBedrockOperationsApiPostError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type OptimizePromptRequestParams = {
    body?: OptimizePromptRequest;
  };

  export class OptimizePromptError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"dependencyFailedException", DependencyFailedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<OptimizePromptError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      {
        on: 424,
        kind: "dependencyFailedException",
        decode: { kind: "json", schema: dependencyFailedExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type PutAccountDataRetentionRequest = {
    body?: DataRetentionRequest;
  };

  export class PutAccountDataRetentionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutAccountDataRetentionError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type PutUseCaseForModelAccessRequest = {
    body?: UseCaseForModelAccessRequest;
  };

  export class PutUseCaseForModelAccessError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutUseCaseForModelAccessError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type RegisterMarketplaceModelEndpointRequest = {
    /**
     * The ARN of the Amazon SageMaker endpoint you want to register with Amazon Bedrock
     * Marketplace.
     */
    endpointIdentifier: string;
    body?: MarketplaceModelEndpointsRegistrationRequest;
  };

  export class RegisterMarketplaceModelEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterMarketplaceModelEndpointError> = [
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
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type RerankRequestParams = {
    body?: RerankRequest;
  };

  export class RerankError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"conflictException", ConflictException>
      | Declared<"dependencyFailedException", DependencyFailedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RerankError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 424,
        kind: "dependencyFailedException",
        decode: { kind: "json", schema: dependencyFailedExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type RetrieveRequest = {
    /** The unique identifier of the knowledge base to query. */
    knowledgeBaseId: string;
    body?: KnowledgebasesRetrieveRequest;
  };

  export class RetrieveError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"conflictException", ConflictException>
      | Declared<"dependencyFailedException", DependencyFailedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 424,
        kind: "dependencyFailedException",
        decode: { kind: "json", schema: dependencyFailedExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type RetrieveAndGenerateRequestParams = {
    body?: RetrieveAndGenerateRequest;
  };

  export class RetrieveAndGenerateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"conflictException", ConflictException>
      | Declared<"dependencyFailedException", DependencyFailedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveAndGenerateError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 424,
        kind: "dependencyFailedException",
        decode: { kind: "json", schema: dependencyFailedExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type RetrieveAndGenerateStreamRequestParams = {
    body?: RetrieveAndGenerateStreamRequest;
  };

  export class RetrieveAndGenerateStreamError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badGatewayException", BadGatewayException>
      | Declared<"conflictException", ConflictException>
      | Declared<"dependencyFailedException", DependencyFailedException>
      | Declared<"bedrockAgentRuntimeInternalServerException", BedrockAgentRuntimeInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveAndGenerateStreamError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 502, kind: "badGatewayException", decode: { kind: "json", schema: badGatewayExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 424,
        kind: "dependencyFailedException",
        decode: { kind: "json", schema: dependencyFailedExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentRuntimeInternalServerException",
        decode: { kind: "json", schema: bedrockAgentRuntimeInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type RetrieveMemoryRecordsRequest = {
    /** The identifier of the AgentCore Memory resource from which to retrieve memory records. */
    memoryId: string;
    body?: MemoriesRetrieveRequest;
  };

  export class RetrieveMemoryRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"invalidInputException", InvalidInputException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttledException", ThrottledException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveMemoryRecordsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidInputException",
        decode: { kind: "json", schema: invalidInputExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttledException", decode: { kind: "json", schema: throttledExceptionSchema } },
    ];
  }

  export type RotatePaymentConnectorCredentialsRequest = {
    /** The unique identifier of the parent payment manager. */
    paymentManagerId: string;
    /** The unique identifier of the payment connector whose credentials you want to rotate. */
    paymentConnectorId: string;
    body?: PaymentsManagersConnectorsRotateCredentialsRequest;
  };

  export class RotatePaymentConnectorCredentialsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RotatePaymentConnectorCredentialsError> = [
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
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type SaveBrowserSessionProfileRequest = {
    /**
     * The unique identifier for the browser profile. This identifier is used to reference the
     * profile when starting new browser sessions. The identifier must follow the pattern of an
     * alphanumeric name (up to 48 characters) followed by a hyphen and a 10-character alphanumeric
     * suffix.
     */
    profileIdentifier: string;
    /** The trace identifier for request tracking. */
    xAmznTraceId?: string;
    /** The parent trace information for distributed tracing. */
    traceparent?: string;
    body?: BrowserProfilesSaveRequest;
  };

  export class SaveBrowserSessionProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SaveBrowserSessionProfileError> = [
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
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type SearchRegistryRecordsRequest = {
    body?: RegistryRecordsSearchRequest;
  };

  export class SearchRegistryRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchRegistryRecordsError> = [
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
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type StartAutomatedReasoningPolicyBuildWorkflowRequest = {
    /**
     * The Amazon Resource Name (ARN) of the Automated Reasoning policy for which to start the build
     * workflow.
     */
    policyArn: string;
    /**
     * The type of build workflow to start (e.g., DOCUMENT_INGESTION for processing new documents,
     * POLICY_REPAIR for fixing existing policies).
     */
    buildWorkflowType: BuildWorkflowTypeAmazonBedrockOperationsApi;
    /**
     * A unique, case-sensitive identifier to ensure that the operation completes no more than once.
     * If this token matches a previous request, Amazon Bedrock ignores the request but doesn't
     * return an error.
     */
    xAmzClientToken?: string;
    body?: AutomatedReasoningPolicyBuildWorkflowSource;
  };

  export class StartAutomatedReasoningPolicyBuildWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartAutomatedReasoningPolicyBuildWorkflowError> = [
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

  export type StartAutomatedReasoningPolicyTestWorkflowRequest = {
    /** The Amazon Resource Name (ARN) of the Automated Reasoning policy to test. */
    policyArn: string;
    /**
     * The build workflow identifier. The build workflow must show a COMPLETED status before running
     * tests.
     */
    buildWorkflowId: string;
    body?: AutomatedReasoningPoliciesBuildWorkflowsTestWorkflowsRequest;
  };

  export class StartAutomatedReasoningPolicyTestWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceInUseException", ResourceInUseException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartAutomatedReasoningPolicyTestWorkflowError> = [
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
        on: 400,
        kind: "resourceInUseException",
        decode: { kind: "json", schema: resourceInUseExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type StartMemoryExtractionJobRequest = {
    /** The unique identifier of the memory for which to start extraction jobs. */
    memoryId: string;
    body?: MemoriesExtractionJobsStartRequest;
  };

  export class StartMemoryExtractionJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceException", ServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttledException", ThrottledException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartMemoryExtractionJobError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 500, kind: "serviceException", decode: { kind: "json", schema: serviceExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttledException", decode: { kind: "json", schema: throttledExceptionSchema } },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type StopRuntimeSessionRequest = {
    /** The ARN of the agent that contains the session that you want to stop. */
    agentRuntimeArn: string;
    /**
     * Optional qualifier to specify an agent alias, such as prodcode&gt; or dev. If you don't
     * provide a value, the DEFAULT alias is used.
     */
    qualifier?: string;
    /** The ID of the session that you want to stop. */
    xAmznBedrockAgentCoreRuntimeSessionId: string;
    body?: RuntimesStopruntimesessionRequest;
  };

  export class StopRuntimeSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"runtimeClientError", RuntimeClientError>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Declared<"bedrockAgentcoreValidationException", BedrockAgentcoreValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopRuntimeSessionError> = [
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
      { on: 424, kind: "runtimeClientError", decode: { kind: "json", schema: runtimeClientErrorSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreValidationExceptionSchema },
      },
    ];
  }

  export type SubmitRegistryRecordForApprovalRequest = {
    /**
     * The identifier of the registry containing the record. You can specify either the Amazon
     * Resource Name (ARN) or the ID of the registry.
     */
    registryId: string;
    /**
     * The identifier of the registry record to submit for approval. You can specify either the
     * Amazon Resource Name (ARN) or the ID of the record.
     */
    recordId: string;
  };

  export class SubmitRegistryRecordForApprovalError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SubmitRegistryRecordForApprovalError> = [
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
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type SynchronizeGatewayTargetsRequest = {
    /** The gateway Identifier. */
    gatewayIdentifier: string;
    body?: GatewaysSynchronizeTargetsRequest;
  };

  export class SynchronizeGatewayTargetsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SynchronizeGatewayTargetsError> = [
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

  export type TagResourceRequestParams = {
    body?: TagResourceRequestTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"tooManyTagsException", TooManyTagsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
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
      { on: 400, kind: "tooManyTagsException", decode: { kind: "json", schema: tooManyTagsExceptionSchema } },
    ];
  }

  export type TagResourceAmazonBedrockOperationsApiRequest = {
    /** The Amazon Resource Name (ARN) of the resource to tag. */
    resourceArn: string;
    body?: TagsRequest;
  };

  export class TagResourceAmazonBedrockOperationsApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceAmazonBedrockOperationsApiError> = [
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
        kind: "bedrockAgentValidationException",
        decode: { kind: "json", schema: bedrockAgentValidationExceptionSchema },
      },
    ];
  }

  export type TagResourceAmazonBedrockOperationsApiVariantDygmknRequest = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceAmazonBedrockOperationsApiVariantDygmknError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceAmazonBedrockOperationsApiVariantDygmknError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    body?: UntagResourceRequestUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UntagResourceAmazonBedrockOperationsApiRequest = {
    /** The Amazon Resource Name (ARN) of the resource from which to remove tags. */
    resourceArn: string;
    /** A list of keys of the tags to remove from the resource. */
    tagKeys: string[];
  };

  export class UntagResourceAmazonBedrockOperationsApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentValidationException", BedrockAgentValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceAmazonBedrockOperationsApiError> = [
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

  export type UntagResourceAmazonBedrockOperationsApiPostRequest = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceAmazonBedrockOperationsApiPostError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceAmazonBedrockOperationsApiPostError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateAutomatedReasoningPolicyAnnotationsRequest = {
    /**
     * The Amazon Resource Name (ARN) of the Automated Reasoning policy whose annotations you want
     * to update.
     */
    policyArn: string;
    /** The unique identifier of the build workflow whose annotations you want to update. */
    buildWorkflowId: string;
    body?: AutomatedReasoningPoliciesBuildWorkflowsAnnotationsRequest;
  };

  export class UpdateAutomatedReasoningPolicyAnnotationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAutomatedReasoningPolicyAnnotationsError> = [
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

  export type UpdateMemoryRequest = {
    /** The unique identifier of the memory to update. */
    memoryId: string;
    body?: MemoriesUpdateRequest;
  };

  export class UpdateMemoryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"bedrockAgentcoreControlServiceException", BedrockAgentcoreControlServiceException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"bedrockAgentcoreControlThrottledException", BedrockAgentcoreControlThrottledException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMemoryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 500,
        kind: "bedrockAgentcoreControlServiceException",
        decode: { kind: "json", schema: bedrockAgentcoreControlServiceExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "bedrockAgentcoreControlThrottledException",
        decode: { kind: "json", schema: bedrockAgentcoreControlThrottledExceptionSchema },
      },
      {
        on: 400,
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }

  export type UpdateRegistryRecordStatusRequest = {
    /**
     * The identifier of the registry containing the record. You can specify either the Amazon
     * Resource Name (ARN) or the ID of the registry.
     */
    registryId: string;
    /**
     * The identifier of the registry record to update the status for. You can specify either the
     * Amazon Resource Name (ARN) or the ID of the record.
     */
    recordId: string;
    body?: RegistriesRecordsStatusRequest;
  };

  export class UpdateRegistryRecordStatusError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"bedrockAgentcoreControlValidationException", BedrockAgentcoreControlValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRegistryRecordStatusError> = [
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
        kind: "bedrockAgentcoreControlValidationException",
        decode: { kind: "json", schema: bedrockAgentcoreControlValidationExceptionSchema },
      },
    ];
  }
}
