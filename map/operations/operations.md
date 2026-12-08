<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 85 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### agenticRetrieveStream

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `agenticRetrieveStream(request?: Operations.AgenticRetrieveStreamRequestParams, options?: RequestOptions): ApiPromise<AgenticRetrieveStreamResponse, Operations.AgenticRetrieveStreamError>`
- **Wire**: `POST /agenticRetrieveStream`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AgenticRetrieveStreamResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.AgenticRetrieveStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badGatewayException"` [502] `BadGatewayException` · `"conflictException"` [409] `ConflictException` · `"dependencyFailedException"` [424] `DependencyFailedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AgenticRetrieveStreamRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AgenticRetrieveStreamRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgenticRetrieveStreamRequest` | `agenticRetrieveStreamRequestSchema` | `src/models/agentic-retrieve-stream-request.ts` |
| `AgenticRetrieveStreamResponse` | `agenticRetrieveStreamResponseSchema` | `src/models/agentic-retrieve-stream-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DependencyFailedException` | `dependencyFailedExceptionSchema` | `src/models/dependency-failed-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### applyGuardrail

- **Server**: `defaultAmazonBedrockAsyncInvokeApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `applyGuardrail(request: Operations.ApplyGuardrailRequest, options?: RequestOptions): ApiPromise<ApplyGuardrailResponse, Operations.ApplyGuardrailError>`
- **Wire**: `POST /guardrail/{guardrailIdentifier}/version/{guardrailVersion}/apply`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApplyGuardrailResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.ApplyGuardrailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ApplyGuardrailRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `guardrailIdentifier` | `path` | `string` | yes |
| `guardrailVersion` | `path` | `string` | yes |
| `body` | `body` | `GuardrailVersionApplyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GuardrailVersionApplyRequest` | `guardrailVersionApplyRequestSchema` | `src/models/guardrail-version-apply-request.ts` |
| `ApplyGuardrailResponse` | `applyGuardrailResponseSchema` | `src/models/apply-guardrail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### cancelAutomatedReasoningPolicyBuildWorkflow

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cancelAutomatedReasoningPolicyBuildWorkflow(request: Operations.CancelAutomatedReasoningPolicyBuildWorkflowRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.CancelAutomatedReasoningPolicyBuildWorkflowError>`
- **Wire**: `POST /automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}/cancel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.CancelAutomatedReasoningPolicyBuildWorkflowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CancelAutomatedReasoningPolicyBuildWorkflowRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `buildWorkflowId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### checkIngestedDocumentAcl

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `checkIngestedDocumentAcl(request: Operations.CheckIngestedDocumentAclRequest, options?: RequestOptions): ApiPromise<CheckIngestedDocumentAclResponse, Operations.CheckIngestedDocumentAclError>`
- **Wire**: `POST /knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/check-ingested-document-acl`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CheckIngestedDocumentAclResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.CheckIngestedDocumentAclError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CheckIngestedDocumentAclRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `dataSourceId` | `path` | `string` | yes |
| `body` | `body` | `KnowledgebasesDatasourcesCheckIngestedDocumentAclRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `KnowledgebasesDatasourcesCheckIngestedDocumentAclRequest` | `knowledgebasesDatasourcesCheckIngestedDocumentAclRequestSchema` | `src/models/knowledgebases-datasources-check-ingested-document-acl-request.ts` |
| `CheckIngestedDocumentAclResponse` | `checkIngestedDocumentAclResponseSchema` | `src/models/check-ingested-document-acl-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### copyBlueprintStage

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `copyBlueprintStage(request: Operations.CopyBlueprintStageRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.CopyBlueprintStageError>`
- **Wire**: `PUT /blueprints/{blueprintArn}/copy-stage`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.CopyBlueprintStageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CopyBlueprintStageRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `blueprintArn` | `path` | `string` | yes |
| `body` | `body` | `BlueprintsCopyStageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BlueprintsCopyStageRequest` | `blueprintsCopyStageRequestSchema` | `src/models/blueprints-copy-stage-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### countTokens

- **Server**: `defaultAmazonBedrockAsyncInvokeApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `countTokens(request: Operations.CountTokensRequest, options?: RequestOptions): ApiPromise<CountTokensResponse, Operations.CountTokensError>`
- **Wire**: `POST /model/{modelId}/count-tokens`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CountTokensResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.CountTokensError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CountTokensRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `modelId` | `path` | `string` | yes |
| `body` | `body` | `ModelCountTokensRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ModelCountTokensRequest` | `modelCountTokensRequestSchema` | `src/models/model-count-tokens-request.ts` |
| `CountTokensResponse` | `countTokensResponseSchema` | `src/models/count-tokens-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createAutomatedReasoningPolicyVersion

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createAutomatedReasoningPolicyVersion(request: Operations.CreateAutomatedReasoningPolicyVersionRequest, options?: RequestOptions): ApiPromise<CreateAutomatedReasoningPolicyVersionResponse, Operations.CreateAutomatedReasoningPolicyVersionError>`
- **Wire**: `POST /automated-reasoning-policies/{policyArn}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAutomatedReasoningPolicyVersionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.CreateAutomatedReasoningPolicyVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateAutomatedReasoningPolicyVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `body` | `body` | `AutomatedReasoningPoliciesVersionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AutomatedReasoningPoliciesVersionsRequest` | `automatedReasoningPoliciesVersionsRequestSchema` | `src/models/automated-reasoning-policies-versions-request.ts` |
| `CreateAutomatedReasoningPolicyVersionResponse` | `createAutomatedReasoningPolicyVersionResponseSchema` | `src/models/create-automated-reasoning-policy-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createFoundationModelAgreement

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createFoundationModelAgreement(request?: Operations.CreateFoundationModelAgreementRequestParams, options?: RequestOptions): ApiPromise<CreateFoundationModelAgreementResponse, Operations.CreateFoundationModelAgreementError>`
- **Wire**: `POST /create-foundation-model-agreement`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateFoundationModelAgreementResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.CreateFoundationModelAgreementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateFoundationModelAgreementRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateFoundationModelAgreementRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateFoundationModelAgreementRequest` | `createFoundationModelAgreementRequestSchema` | `src/models/create-foundation-model-agreement-request.ts` |
| `CreateFoundationModelAgreementResponse` | `createFoundationModelAgreementResponseSchema` | `src/models/create-foundation-model-agreement-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createModelInvocationJob

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createModelInvocationJob(request?: Operations.CreateModelInvocationJobRequest, options?: RequestOptions): ApiPromise<CreateModelInvocationJobResponse, Operations.CreateModelInvocationJobError>`
- **Wire**: `POST /model-invocation-job`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateModelInvocationJobResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.CreateModelInvocationJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateModelInvocationJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ModelInvocationJobRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ModelInvocationJobRequest` | `modelInvocationJobRequestSchema` | `src/models/model-invocation-job-request.ts` |
| `CreateModelInvocationJobResponse` | `createModelInvocationJobResponseSchema` | `src/models/create-model-invocation-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteFoundationModelAgreement

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteFoundationModelAgreement(request?: Operations.DeleteFoundationModelAgreementRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeleteFoundationModelAgreementError>`
- **Wire**: `POST /delete-foundation-model-agreement`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.DeleteFoundationModelAgreementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteFoundationModelAgreementRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteFoundationModelAgreementRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteFoundationModelAgreementRequest` | `deleteFoundationModelAgreementRequestSchema` | `src/models/delete-foundation-model-agreement-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteMemory

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteMemory(request: Operations.DeleteMemoryRequest, options?: RequestOptions): ApiPromise<DeleteMemoryOutput, Operations.DeleteMemoryError>`
- **Wire**: `DELETE /memories/{memoryId}/delete`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteMemoryOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.DeleteMemoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"bedrockAgentcoreControlServiceException"` [500] `BedrockAgentcoreControlServiceException` · `"bedrockAgentcoreControlThrottledException"` [429] `BedrockAgentcoreControlThrottledException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteMemoryRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteMemoryOutput` | `deleteMemoryOutputSchema` | `src/models/delete-memory-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `BedrockAgentcoreControlServiceException` | `bedrockAgentcoreControlServiceExceptionSchema` | `src/models/bedrock-agentcore-control-service-exception.ts` |
| `BedrockAgentcoreControlThrottledException` | `bedrockAgentcoreControlThrottledExceptionSchema` | `src/models/bedrock-agentcore-control-throttled-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deregisterMarketplaceModelEndpoint

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deregisterMarketplaceModelEndpoint(request: Operations.DeregisterMarketplaceModelEndpointRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeregisterMarketplaceModelEndpointError>`
- **Wire**: `DELETE /marketplace-model/endpoints/{endpointArn}/registration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.DeregisterMarketplaceModelEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeregisterMarketplaceModelEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `endpointArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### exportAutomatedReasoningPolicyVersion

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `exportAutomatedReasoningPolicyVersion(request: Operations.ExportAutomatedReasoningPolicyVersionRequest, options?: RequestOptions): ApiPromise<ExportAutomatedReasoningPolicyVersionResponse, Operations.ExportAutomatedReasoningPolicyVersionError>`
- **Wire**: `GET /automated-reasoning-policies/{policyArn}/export`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ExportAutomatedReasoningPolicyVersionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.ExportAutomatedReasoningPolicyVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ExportAutomatedReasoningPolicyVersionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ExportAutomatedReasoningPolicyVersionResponse` | `exportAutomatedReasoningPolicyVersionResponseSchema` | `src/models/export-automated-reasoning-policy-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### generateQuery

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `generateQuery(request?: Operations.GenerateQueryRequestParams, options?: RequestOptions): ApiPromise<GenerateQueryResponse, Operations.GenerateQueryError>`
- **Wire**: `POST /generateQuery`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GenerateQueryResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GenerateQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badGatewayException"` [502] `BadGatewayException` · `"conflictException"` [409] `ConflictException` · `"dependencyFailedException"` [424] `DependencyFailedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GenerateQueryRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GenerateQueryRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenerateQueryRequest` | `generateQueryRequestSchema` | `src/models/generate-query-request.ts` |
| `GenerateQueryResponse` | `generateQueryResponseSchema` | `src/models/generate-query-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DependencyFailedException` | `dependencyFailedExceptionSchema` | `src/models/dependency-failed-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getAccountDataRetention

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAccountDataRetention(options?: RequestOptions): ApiPromise<GetAccountDataRetentionResponse, Operations.GetAccountDataRetentionError>`
- **Wire**: `GET /data-retention`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAccountDataRetentionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetAccountDataRetentionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAccountDataRetentionResponse` | `getAccountDataRetentionResponseSchema` | `src/models/get-account-data-retention-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getAutomatedReasoningPolicyAnnotations

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAutomatedReasoningPolicyAnnotations(request: Operations.GetAutomatedReasoningPolicyAnnotationsRequest, options?: RequestOptions): ApiPromise<GetAutomatedReasoningPolicyAnnotationsResponse, Operations.GetAutomatedReasoningPolicyAnnotationsError>`
- **Wire**: `GET /automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}/annotations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAutomatedReasoningPolicyAnnotationsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetAutomatedReasoningPolicyAnnotationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAutomatedReasoningPolicyAnnotationsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `buildWorkflowId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAutomatedReasoningPolicyAnnotationsResponse` | `getAutomatedReasoningPolicyAnnotationsResponseSchema` | `src/models/get-automated-reasoning-policy-annotations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getAutomatedReasoningPolicyBuildWorkflowResultAssets

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAutomatedReasoningPolicyBuildWorkflowResultAssets(request: Operations.GetAutomatedReasoningPolicyBuildWorkflowResultAssetsRequest, options?: RequestOptions): ApiPromise<GetAutomatedReasoningPolicyBuildWorkflowResultAssetsResponse, Operations.GetAutomatedReasoningPolicyBuildWorkflowResultAssetsError>`
- **Wire**: `GET /automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}/result-assets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAutomatedReasoningPolicyBuildWorkflowResultAssetsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetAutomatedReasoningPolicyBuildWorkflowResultAssetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAutomatedReasoningPolicyBuildWorkflowResultAssetsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `buildWorkflowId` | `path` | `string` | yes |
| `assetType` | `query` | `AssetTypeGetAutomatedReasoningPolicyBuildWorkflowResultAssets` | yes |
| `assetId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssetTypeGetAutomatedReasoningPolicyBuildWorkflowResultAssets` | `assetTypeGetAutomatedReasoningPolicyBuildWorkflowResultAssetsSchema` | `src/models/asset-type-get-automated-reasoning-policy-build-workflow-result-assets.ts` |
| `GetAutomatedReasoningPolicyBuildWorkflowResultAssetsResponse` | `getAutomatedReasoningPolicyBuildWorkflowResultAssetsResponseSchema` | `src/models/get-automated-reasoning-policy-build-workflow-result-assets-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getAutomatedReasoningPolicyNextScenario

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAutomatedReasoningPolicyNextScenario(request: Operations.GetAutomatedReasoningPolicyNextScenarioRequest, options?: RequestOptions): ApiPromise<GetAutomatedReasoningPolicyNextScenarioResponse, Operations.GetAutomatedReasoningPolicyNextScenarioError>`
- **Wire**: `GET /automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}/scenarios`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAutomatedReasoningPolicyNextScenarioResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetAutomatedReasoningPolicyNextScenarioError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAutomatedReasoningPolicyNextScenarioRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `buildWorkflowId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAutomatedReasoningPolicyNextScenarioResponse` | `getAutomatedReasoningPolicyNextScenarioResponseSchema` | `src/models/get-automated-reasoning-policy-next-scenario-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getAutomatedReasoningPolicyTestResult

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAutomatedReasoningPolicyTestResult(request: Operations.GetAutomatedReasoningPolicyTestResultRequest, options?: RequestOptions): ApiPromise<GetAutomatedReasoningPolicyTestResultResponse, Operations.GetAutomatedReasoningPolicyTestResultError>`
- **Wire**: `GET /automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}/test-cases/{testCaseId}/test-results`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAutomatedReasoningPolicyTestResultResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetAutomatedReasoningPolicyTestResultError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAutomatedReasoningPolicyTestResultRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `buildWorkflowId` | `path` | `string` | yes |
| `testCaseId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAutomatedReasoningPolicyTestResultResponse` | `getAutomatedReasoningPolicyTestResultResponseSchema` | `src/models/get-automated-reasoning-policy-test-result-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getBlueprintOptimizationStatus

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getBlueprintOptimizationStatus(request: Operations.GetBlueprintOptimizationStatusRequest, options?: RequestOptions): ApiPromise<GetBlueprintOptimizationStatusResponse, Operations.GetBlueprintOptimizationStatusError>`
- **Wire**: `POST /getBlueprintOptimizationStatus/{invocationArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetBlueprintOptimizationStatusResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetBlueprintOptimizationStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetBlueprintOptimizationStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `invocationArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetBlueprintOptimizationStatusResponse` | `getBlueprintOptimizationStatusResponseSchema` | `src/models/get-blueprint-optimization-status-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### getDataAutomationLibraryEntity

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDataAutomationLibraryEntity(request: Operations.GetDataAutomationLibraryEntityRequest, options?: RequestOptions): ApiPromise<GetDataAutomationLibraryEntityResponse, Operations.GetDataAutomationLibraryEntityError>`
- **Wire**: `POST /data-automation-libraries/{libraryArn}/entityType/{entityType}/entities/{entityId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetDataAutomationLibraryEntityResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetDataAutomationLibraryEntityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetDataAutomationLibraryEntityRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `libraryArn` | `path` | `string` | yes |
| `entityType` | `path` | `EntityType` | yes |
| `entityId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntityType` | `entityTypeSchema` | `src/models/entity-type.ts` |
| `GetDataAutomationLibraryEntityResponse` | `getDataAutomationLibraryEntityResponseSchema` | `src/models/get-data-automation-library-entity-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### getDataAutomationStatus

- **Server**: `secondaryAmazonBedrockOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDataAutomationStatus(request: Operations.GetDataAutomationStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetDataAutomationStatusError>`
- **Wire**: `POST /#GetDataAutomationStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetDataAutomationStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetDataAutomationStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDataAutomationStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDataAutomationStatus` | `xAmzTargetGetDataAutomationStatusSchema` | `src/models/xamz-target-get-data-automation-status.ts` |

### getDocumentContent

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDocumentContent(request: Operations.GetDocumentContentRequest, options?: RequestOptions): ApiPromise<GetDocumentContentResponse, Operations.GetDocumentContentError>`
- **Wire**: `POST /knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/documents/{documentId}/content`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetDocumentContentResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetDocumentContentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetDocumentContentRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `dataSourceId` | `path` | `string` | yes |
| `documentId` | `path` | `string` | yes |
| `body` | `body` | `KnowledgebasesDatasourcesDocumentsDocumentIdContentRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `KnowledgebasesDatasourcesDocumentsDocumentIdContentRequest` | `knowledgebasesDatasourcesDocumentsDocumentIdContentRequestSchema` | `src/models/knowledgebases-datasources-documents-document-id-content-request.ts` |
| `GetDocumentContentResponse` | `getDocumentContentResponseSchema` | `src/models/get-document-content-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getExecutionFlowSnapshot

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getExecutionFlowSnapshot(request: Operations.GetExecutionFlowSnapshotRequest, options?: RequestOptions): ApiPromise<GetExecutionFlowSnapshotResponse, Operations.GetExecutionFlowSnapshotError>`
- **Wire**: `GET /flows/{flowIdentifier}/aliases/{flowAliasIdentifier}/executions/{executionIdentifier}/flowsnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetExecutionFlowSnapshotResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetExecutionFlowSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetExecutionFlowSnapshotRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `flowIdentifier` | `path` | `string` | yes |
| `flowAliasIdentifier` | `path` | `string` | yes |
| `executionIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetExecutionFlowSnapshotResponse` | `getExecutionFlowSnapshotResponseSchema` | `src/models/get-execution-flow-snapshot-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getFoundationModelAvailability

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getFoundationModelAvailability(request: Operations.GetFoundationModelAvailabilityRequest, options?: RequestOptions): ApiPromise<GetFoundationModelAvailabilityResponse, Operations.GetFoundationModelAvailabilityError>`
- **Wire**: `GET /foundation-model-availability/{modelId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetFoundationModelAvailabilityResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetFoundationModelAvailabilityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetFoundationModelAvailabilityRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `modelId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetFoundationModelAvailabilityResponse` | `getFoundationModelAvailabilityResponseSchema` | `src/models/get-foundation-model-availability-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getIngestedDocumentAcl

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getIngestedDocumentAcl(request: Operations.GetIngestedDocumentAclRequest, options?: RequestOptions): ApiPromise<GetIngestedDocumentAclResponse, Operations.GetIngestedDocumentAclError>`
- **Wire**: `POST /knowledgebases/{knowledgeBaseId}/datasources/{dataSourceId}/get-ingested-document-acl`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetIngestedDocumentAclResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetIngestedDocumentAclError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetIngestedDocumentAclRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `dataSourceId` | `path` | `string` | yes |
| `body` | `body` | `KnowledgebasesDatasourcesGetIngestedDocumentAclRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `KnowledgebasesDatasourcesGetIngestedDocumentAclRequest` | `knowledgebasesDatasourcesGetIngestedDocumentAclRequestSchema` | `src/models/knowledgebases-datasources-get-ingested-document-acl-request.ts` |
| `GetIngestedDocumentAclResponse` | `getIngestedDocumentAclResponseSchema` | `src/models/get-ingested-document-acl-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getMemory

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getMemory(request: Operations.GetMemoryRequest, options?: RequestOptions): ApiPromise<GetMemoryOutput, Operations.GetMemoryError>`
- **Wire**: `GET /memories/{memoryId}/details`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMemoryOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetMemoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"bedrockAgentcoreControlServiceException"` [500] `BedrockAgentcoreControlServiceException` · `"bedrockAgentcoreControlThrottledException"` [429] `BedrockAgentcoreControlThrottledException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetMemoryRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `view` | `query` | `View` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `View` | `viewSchema` | `src/models/view.ts` |
| `GetMemoryOutput` | `getMemoryOutputSchema` | `src/models/get-memory-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `BedrockAgentcoreControlServiceException` | `bedrockAgentcoreControlServiceExceptionSchema` | `src/models/bedrock-agentcore-control-service-exception.ts` |
| `BedrockAgentcoreControlThrottledException` | `bedrockAgentcoreControlThrottledExceptionSchema` | `src/models/bedrock-agentcore-control-throttled-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getMemoryRecord2

- **Signature**: `getMemoryRecord2(request: Operations.GetMemoryRecord2Request, options?: RequestOptions): ApiPromise<GetMemoryRecordOutput, Operations.GetMemoryRecord2Error>`
- **Wire**: `GET /memories/{memoryId}/memoryRecord/{memoryRecordId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMemoryRecordOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetMemoryRecord2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"invalidInputException"` [400] `InvalidInputException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttledException"` [429] `ThrottledException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetMemoryRecord2Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `memoryRecordId` | `path` | `string` | yes |
| `namespace` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMemoryRecordOutput` | `getMemoryRecordOutputSchema` | `src/models/get-memory-record-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InvalidInputException` | `invalidInputExceptionSchema` | `src/models/invalid-input-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottledException` | `throttledExceptionSchema` | `src/models/throttled-exception.ts` |

### getModelInvocationJob

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getModelInvocationJob(request: Operations.GetModelInvocationJobRequest, options?: RequestOptions): ApiPromise<GetModelInvocationJobResponse, Operations.GetModelInvocationJobError>`
- **Wire**: `GET /model-invocation-job/{jobIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetModelInvocationJobResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetModelInvocationJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetModelInvocationJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetModelInvocationJobResponse` | `getModelInvocationJobResponseSchema` | `src/models/get-model-invocation-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getPolicyEngineSummary

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPolicyEngineSummary(request: Operations.GetPolicyEngineSummaryRequest, options?: RequestOptions): ApiPromise<GetPolicyEngineSummaryResponse, Operations.GetPolicyEngineSummaryError>`
- **Wire**: `GET /policy-engine-summaries/{policyEngineId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPolicyEngineSummaryResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetPolicyEngineSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPolicyEngineSummaryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyEngineId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPolicyEngineSummaryResponse` | `getPolicyEngineSummaryResponseSchema` | `src/models/get-policy-engine-summary-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getPolicyGenerationSummary

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPolicyGenerationSummary(request: Operations.GetPolicyGenerationSummaryRequest, options?: RequestOptions): ApiPromise<GetPolicyGenerationSummaryResponse, Operations.GetPolicyGenerationSummaryError>`
- **Wire**: `GET /policy-engines/{policyEngineId}/policy-generation-summaries/{policyGenerationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPolicyGenerationSummaryResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetPolicyGenerationSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPolicyGenerationSummaryRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyGenerationId` | `path` | `string` | yes |
| `policyEngineId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPolicyGenerationSummaryResponse` | `getPolicyGenerationSummaryResponseSchema` | `src/models/get-policy-generation-summary-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getPolicySummary

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPolicySummary(request: Operations.GetPolicySummaryRequest, options?: RequestOptions): ApiPromise<GetPolicySummaryResponse, Operations.GetPolicySummaryError>`
- **Wire**: `GET /policy-engines/{policyEngineId}/policy-summaries/{policyId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPolicySummaryResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetPolicySummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPolicySummaryRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyEngineId` | `path` | `string` | yes |
| `policyId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPolicySummaryResponse` | `getPolicySummaryResponseSchema` | `src/models/get-policy-summary-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getUseCaseForModelAccess

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getUseCaseForModelAccess(options?: RequestOptions): ApiPromise<GetUseCaseForModelAccessResponse, Operations.GetUseCaseForModelAccessError>`
- **Wire**: `GET /use-case-for-model-access`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetUseCaseForModelAccessResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.GetUseCaseForModelAccessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetUseCaseForModelAccessResponse` | `getUseCaseForModelAccessResponseSchema` | `src/models/get-use-case-for-model-access-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### ingestData

- **Signature**: `ingestData(request: Operations.IngestDataRequest, options?: RequestOptions): ApiPromise<IngestDataOutput, Operations.IngestDataError>`
- **Wire**: `POST /memories/{memoryId}/ingest`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `IngestDataOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.IngestDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttledException"` [429] `ThrottledException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.IngestDataRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `body` | `body` | `MemoriesIngestRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MemoriesIngestRequest` | `memoriesIngestRequestSchema` | `src/models/memories-ingest-request.ts` |
| `IngestDataOutput` | `ingestDataOutputSchema` | `src/models/ingest-data-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottledException` | `throttledExceptionSchema` | `src/models/throttled-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### invokeAgent

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `invokeAgent(request: Operations.InvokeAgentRequest, options?: RequestOptions): ApiPromise<InvokeAgentResponse, Operations.InvokeAgentError>`
- **Wire**: `POST /agents/{agentId}/agentAliases/{agentAliasId}/sessions/{sessionId}/text`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InvokeAgentResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.InvokeAgentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badGatewayException"` [502] `BadGatewayException` · `"conflictException"` [409] `ConflictException` · `"dependencyFailedException"` [424] `DependencyFailedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.InvokeAgentRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `agentId` | `path` | — | `string` | yes |
| `agentAliasId` | `path` | — | `string` | yes |
| `sessionId` | `path` | — | `string` | yes |
| `xAmzSourceArn` | `header` | `x-amz-source-arn` | `string` | no |
| `body` | `body` | — | `AgentsAgentAliasesSessionsSessionIdTextRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentsAgentAliasesSessionsSessionIdTextRequest` | `agentsAgentAliasesSessionsSessionIdTextRequestSchema` | `src/models/agents-agent-aliases-sessions-session-id-text-request.ts` |
| `InvokeAgentResponse` | `invokeAgentResponseSchema` | `src/models/invoke-agent-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DependencyFailedException` | `dependencyFailedExceptionSchema` | `src/models/dependency-failed-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### invokeAgentRuntimeCommand

- **Signature**: `invokeAgentRuntimeCommand(request: Operations.InvokeAgentRuntimeCommandRequest, options?: RequestOptions): ApiPromise<InvokeAgentRuntimeCommandResponse, Operations.InvokeAgentRuntimeCommandError>`
- **Wire**: `POST /runtimes/{agentRuntimeArn}/commands`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InvokeAgentRuntimeCommandResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.InvokeAgentRuntimeCommandError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"retryableConflictException"` [409] `RetryableConflictException` · `"runtimeClientError"` [424] `RuntimeClientError` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.InvokeAgentRuntimeCommandRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `agentRuntimeArn` | `path` | — | `string` | yes |
| `qualifier` | `query` | — | `string` | no |
| `accountId` | `query` | — | `string` | no |
| `accept` | `header` | `Accept` | `string` | no |
| `xAmznBedrockAgentCoreRuntimeSessionId` | `header` | `X-Amzn-Bedrock-AgentCore-Runtime-Session-Id` | `string` | no |
| `xAmznTraceId` | `header` | `X-Amzn-Trace-Id` | `string` | no |
| `traceparent` | `header` | — | `string` | no |
| `tracestate` | `header` | — | `string` | no |
| `baggage` | `header` | — | `string` | no |
| `body` | `body` | — | `InvokeAgentRuntimeCommandRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvokeAgentRuntimeCommandRequestBody` | `invokeAgentRuntimeCommandRequestBodySchema` | `src/models/invoke-agent-runtime-command-request-body.ts` |
| `InvokeAgentRuntimeCommandResponse` | `invokeAgentRuntimeCommandResponseSchema` | `src/models/invoke-agent-runtime-command-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `RetryableConflictException` | `retryableConflictExceptionSchema` | `src/models/retryable-conflict-exception.ts` |
| `RuntimeClientError` | `runtimeClientErrorSchema` | `src/models/runtime-client-error.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### invokeBlueprintOptimizationAsync

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `invokeBlueprintOptimizationAsync(request?: Operations.InvokeBlueprintOptimizationAsyncRequestParams, options?: RequestOptions): ApiPromise<InvokeBlueprintOptimizationAsyncResponse, Operations.InvokeBlueprintOptimizationAsyncError>`
- **Wire**: `POST /invokeBlueprintOptimizationAsync`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InvokeBlueprintOptimizationAsyncResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.InvokeBlueprintOptimizationAsyncError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.InvokeBlueprintOptimizationAsyncRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `InvokeBlueprintOptimizationAsyncRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvokeBlueprintOptimizationAsyncRequest` | `invokeBlueprintOptimizationAsyncRequestSchema` | `src/models/invoke-blueprint-optimization-async-request.ts` |
| `InvokeBlueprintOptimizationAsyncResponse` | `invokeBlueprintOptimizationAsyncResponseSchema` | `src/models/invoke-blueprint-optimization-async-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### invokeCodeInterpreter

- **Signature**: `invokeCodeInterpreter(request: Operations.InvokeCodeInterpreterRequest, options?: RequestOptions): ApiPromise<InvokeCodeInterpreterResponse, Operations.InvokeCodeInterpreterError>`
- **Wire**: `POST /code-interpreters/{codeInterpreterIdentifier}/tools/invoke`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InvokeCodeInterpreterResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.InvokeCodeInterpreterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.InvokeCodeInterpreterRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `codeInterpreterIdentifier` | `path` | — | `string` | yes |
| `xAmznCodeInterpreterSessionId` | `header` | `x-amzn-code-interpreter-session-id` | `string` | no |
| `xAmznTraceId` | `header` | `X-Amzn-Trace-Id` | `string` | no |
| `traceparent` | `header` | — | `string` | no |
| `body` | `body` | — | `CodeInterpretersToolsInvokeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CodeInterpretersToolsInvokeRequest` | `codeInterpretersToolsInvokeRequestSchema` | `src/models/code-interpreters-tools-invoke-request.ts` |
| `InvokeCodeInterpreterResponse` | `invokeCodeInterpreterResponseSchema` | `src/models/invoke-code-interpreter-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### invokeDataAutomation

- **Server**: `secondaryAmazonBedrockOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `invokeDataAutomation(request: Operations.InvokeDataAutomationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.InvokeDataAutomationError>`
- **Wire**: `POST /#InvokeDataAutomation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.InvokeDataAutomationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.InvokeDataAutomationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### invokeDataAutomationAsync

- **Server**: `secondaryAmazonBedrockOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `invokeDataAutomationAsync(request: Operations.InvokeDataAutomationAsyncRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.InvokeDataAutomationAsyncError>`
- **Wire**: `POST /#InvokeDataAutomationAsync`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.InvokeDataAutomationAsyncError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.InvokeDataAutomationAsyncRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetInvokeDataAutomationAsync` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetInvokeDataAutomationAsync` | `xAmzTargetInvokeDataAutomationAsyncSchema` | `src/models/xamz-target-invoke-data-automation-async.ts` |

### invokeGuardrailChecks

- **Server**: `defaultAmazonBedrockAsyncInvokeApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `invokeGuardrailChecks(request?: Operations.InvokeGuardrailChecksRequest, options?: RequestOptions): ApiPromise<InvokeGuardrailChecksResponse, Operations.InvokeGuardrailChecksError>`
- **Wire**: `POST /guardrail-checks/invoke`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InvokeGuardrailChecksResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.InvokeGuardrailChecksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.InvokeGuardrailChecksRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GuardrailChecksInvokeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GuardrailChecksInvokeRequest` | `guardrailChecksInvokeRequestSchema` | `src/models/guardrail-checks-invoke-request.ts` |
| `InvokeGuardrailChecksResponse` | `invokeGuardrailChecksResponseSchema` | `src/models/invoke-guardrail-checks-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### invokeModelWithBidirectionalStream

- **Server**: `defaultAmazonBedrockAsyncInvokeApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `invokeModelWithBidirectionalStream(request: Operations.InvokeModelWithBidirectionalStreamRequest, options?: RequestOptions): ApiPromise<InvokeModelWithBidirectionalStreamResponse, Operations.InvokeModelWithBidirectionalStreamError>`
- **Wire**: `POST /model/{modelId}/invoke-with-bidirectional-stream`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InvokeModelWithBidirectionalStreamResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.InvokeModelWithBidirectionalStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"modelErrorException"` [424] `ModelErrorException` · `"modelNotReadyException"` [429] `ModelNotReadyException` · `"modelTimeoutException"` [408] `ModelTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.InvokeModelWithBidirectionalStreamRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `modelId` | `path` | `string` | yes |
| `body` | `body` | `InvokeModelWithBidirectionalStreamInput` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvokeModelWithBidirectionalStreamInput` | `invokeModelWithBidirectionalStreamInputSchema` | `src/models/invoke-model-with-bidirectional-stream-input.ts` |
| `InvokeModelWithBidirectionalStreamResponse` | `invokeModelWithBidirectionalStreamResponseSchema` | `src/models/invoke-model-with-bidirectional-stream-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ModelErrorException` | `modelErrorExceptionSchema` | `src/models/model-error-exception.ts` |
| `ModelNotReadyException` | `modelNotReadyExceptionSchema` | `src/models/model-not-ready-exception.ts` |
| `ModelTimeoutException` | `modelTimeoutExceptionSchema` | `src/models/model-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### invokeWebSearch

- **Signature**: `invokeWebSearch(request: Operations.InvokeWebSearchRequest, options?: RequestOptions): ApiPromise<InvokeWebSearchOutput, Operations.InvokeWebSearchError>`
- **Wire**: `POST /web-search/{webSearchId}/invoke`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InvokeWebSearchOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.InvokeWebSearchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"bedrockAgentcoreServiceUnavailableException"` [503] `BedrockAgentcoreServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.InvokeWebSearchRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `webSearchId` | `path` | `string` | yes |
| `body` | `body` | `WebSearchInvokeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WebSearchInvokeRequest` | `webSearchInvokeRequestSchema` | `src/models/web-search-invoke-request.ts` |
| `InvokeWebSearchOutput` | `invokeWebSearchOutputSchema` | `src/models/invoke-web-search-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `BedrockAgentcoreServiceUnavailableException` | `bedrockAgentcoreServiceUnavailableExceptionSchema` | `src/models/bedrock-agentcore-service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### listActors

- **Signature**: `listActors(request: Operations.ListActorsRequest, options?: RequestOptions): ApiPromise<ListActorsOutput, Operations.ListActorsError>`
- **Wire**: `POST /memories/{memoryId}/actors`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListActorsOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.ListActorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"invalidInputException"` [400] `InvalidInputException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttledException"` [429] `ThrottledException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListActorsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `body` | `body` | `MemoriesActorsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MemoriesActorsRequest` | `memoriesActorsRequestSchema` | `src/models/memories-actors-request.ts` |
| `ListActorsOutput` | `listActorsOutputSchema` | `src/models/list-actors-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InvalidInputException` | `invalidInputExceptionSchema` | `src/models/invalid-input-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottledException` | `throttledExceptionSchema` | `src/models/throttled-exception.ts` |

### listAgentRuntimeVersionsByCapacityProvider

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAgentRuntimeVersionsByCapacityProvider(request: Operations.ListAgentRuntimeVersionsByCapacityProviderRequest, options?: RequestOptions): ApiPromise<ListAgentRuntimeVersionsByCapacityProviderOutput, Operations.ListAgentRuntimeVersionsByCapacityProviderError>`
- **Wire**: `POST /capacity-providers/{capacityProviderId}/runtime-versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAgentRuntimeVersionsByCapacityProviderOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.ListAgentRuntimeVersionsByCapacityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAgentRuntimeVersionsByCapacityProviderRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `capacityProviderId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAgentRuntimeVersionsByCapacityProviderOutput` | `listAgentRuntimeVersionsByCapacityProviderOutputSchema` | `src/models/list-agent-runtime-versions-by-capacity-provider-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listAutomatedReasoningPolicyTestResults

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAutomatedReasoningPolicyTestResults(request: Operations.ListAutomatedReasoningPolicyTestResultsRequest, options?: RequestOptions): ApiPromise<ListAutomatedReasoningPolicyTestResultsResponse, Operations.ListAutomatedReasoningPolicyTestResultsError>`
- **Wire**: `GET /automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}/test-results`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAutomatedReasoningPolicyTestResultsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.ListAutomatedReasoningPolicyTestResultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAutomatedReasoningPolicyTestResultsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `buildWorkflowId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAutomatedReasoningPolicyTestResultsResponse` | `listAutomatedReasoningPolicyTestResultsResponseSchema` | `src/models/list-automated-reasoning-policy-test-results-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listDataAutomationLibraryEntities

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDataAutomationLibraryEntities(request: Operations.ListDataAutomationLibraryEntitiesRequest, options?: RequestOptions): ApiPromise<ListDataAutomationLibraryEntitiesResponse, Operations.ListDataAutomationLibraryEntitiesError>`
- **Wire**: `POST /data-automation-libraries/{libraryArn}/entityType/{entityType}/entities/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListDataAutomationLibraryEntitiesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.ListDataAutomationLibraryEntitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListDataAutomationLibraryEntitiesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `libraryArn` | `path` | `string` | yes |
| `entityType` | `path` | `EntityType` | yes |
| `body` | `body` | `DataAutomationLibrariesEntityTypeEntitiesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntityType` | `entityTypeSchema` | `src/models/entity-type.ts` |
| `DataAutomationLibrariesEntityTypeEntitiesRequest` | `dataAutomationLibrariesEntityTypeEntitiesRequestSchema` | `src/models/data-automation-libraries-entity-type-entities-request.ts` |
| `ListDataAutomationLibraryEntitiesResponse` | `listDataAutomationLibraryEntitiesResponseSchema` | `src/models/list-data-automation-library-entities-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### listFoundationModelAgreementOffers

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listFoundationModelAgreementOffers(request: Operations.ListFoundationModelAgreementOffersRequest, options?: RequestOptions): ApiPromise<ListFoundationModelAgreementOffersResponse, Operations.ListFoundationModelAgreementOffersError>`
- **Wire**: `GET /list-foundation-model-agreement-offers/{modelId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListFoundationModelAgreementOffersResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.ListFoundationModelAgreementOffersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListFoundationModelAgreementOffersRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `modelId` | `path` | `string` | yes |
| `offerType` | `query` | `OfferType` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OfferType` | `offerTypeSchema` | `src/models/offer-type.ts` |
| `ListFoundationModelAgreementOffersResponse` | `listFoundationModelAgreementOffersResponseSchema` | `src/models/list-foundation-model-agreement-offers-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listMemoryExtractionJobs

- **Signature**: `listMemoryExtractionJobs(request: Operations.ListMemoryExtractionJobsRequest, options?: RequestOptions): ApiPromise<ListMemoryExtractionJobsOutput, Operations.ListMemoryExtractionJobsError>`
- **Wire**: `POST /memories/{memoryId}/extractionJobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListMemoryExtractionJobsOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.ListMemoryExtractionJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttledException"` [429] `ThrottledException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListMemoryExtractionJobsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `body` | `body` | `MemoriesExtractionJobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MemoriesExtractionJobsRequest` | `memoriesExtractionJobsRequestSchema` | `src/models/memories-extraction-jobs-request.ts` |
| `ListMemoryExtractionJobsOutput` | `listMemoryExtractionJobsOutputSchema` | `src/models/list-memory-extraction-jobs-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottledException` | `throttledExceptionSchema` | `src/models/throttled-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### listModelInvocationJobs

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listModelInvocationJobs(request?: Operations.ListModelInvocationJobsRequest, options?: RequestOptions): ApiPromise<ListModelInvocationJobsResponse, Operations.ListModelInvocationJobsError>`
- **Wire**: `GET /model-invocation-jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListModelInvocationJobsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.ListModelInvocationJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListModelInvocationJobsRequest` (8):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `submitTimeAfter` | `query` | `Date` (date-time) | no |
| `submitTimeBefore` | `query` | `Date` (date-time) | no |
| `statusEquals` | `query` | `StatusEqualsAmazonBedrockOperationsApi` | no |
| `nameContains` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `sortBy` | `query` | `SortBy` | no |
| `sortOrder` | `query` | `SortOrder` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusEqualsAmazonBedrockOperationsApi` | `statusEqualsAmazonBedrockOperationsApiSchema` | `src/models/status-equals-amazon-bedrock-operations-api.ts` |
| `SortBy` | `sortBySchema` | `src/models/sort-by.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListModelInvocationJobsResponse` | `listModelInvocationJobsResponseSchema` | `src/models/list-model-invocation-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listPaymentConnectors

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPaymentConnectors(request: Operations.ListPaymentConnectorsRequest, options?: RequestOptions): ApiPromise<ListPaymentConnectorsResponse, Operations.ListPaymentConnectorsError>`
- **Wire**: `POST /payments/managers/{paymentManagerId}/connectors-list`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListPaymentConnectorsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.ListPaymentConnectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPaymentConnectorsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `paymentManagerId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPaymentConnectorsResponse` | `listPaymentConnectorsResponseSchema` | `src/models/list-payment-connectors-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listPolicyEngineSummaries

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPolicyEngineSummaries(request?: Operations.ListPolicyEngineSummariesRequest, options?: RequestOptions): ApiPromise<ListPolicyEngineSummariesResponse, Operations.ListPolicyEngineSummariesError>`
- **Wire**: `GET /policy-engine-summaries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPolicyEngineSummariesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.ListPolicyEngineSummariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPolicyEngineSummariesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPolicyEngineSummariesResponse` | `listPolicyEngineSummariesResponseSchema` | `src/models/list-policy-engine-summaries-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listPolicyGenerationAssets

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPolicyGenerationAssets(request: Operations.ListPolicyGenerationAssetsRequest, options?: RequestOptions): ApiPromise<ListPolicyGenerationAssetsResponse, Operations.ListPolicyGenerationAssetsError>`
- **Wire**: `GET /policy-engines/{policyEngineId}/policy-generations/{policyGenerationId}/assets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPolicyGenerationAssetsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.ListPolicyGenerationAssetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPolicyGenerationAssetsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyGenerationId` | `path` | `string` | yes |
| `policyEngineId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPolicyGenerationAssetsResponse` | `listPolicyGenerationAssetsResponseSchema` | `src/models/list-policy-generation-assets-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listPolicyGenerationSummaries

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPolicyGenerationSummaries(request: Operations.ListPolicyGenerationSummariesRequest, options?: RequestOptions): ApiPromise<ListPolicyGenerationSummariesResponse, Operations.ListPolicyGenerationSummariesError>`
- **Wire**: `GET /policy-engines/{policyEngineId}/policy-generation-summaries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPolicyGenerationSummariesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.ListPolicyGenerationSummariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPolicyGenerationSummariesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyEngineId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPolicyGenerationSummariesResponse` | `listPolicyGenerationSummariesResponseSchema` | `src/models/list-policy-generation-summaries-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listPolicySummaries

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPolicySummaries(request: Operations.ListPolicySummariesRequest, options?: RequestOptions): ApiPromise<ListPolicySummariesResponse, Operations.ListPolicySummariesError>`
- **Wire**: `GET /policy-engines/{policyEngineId}/policy-summaries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPolicySummariesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.ListPolicySummariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPolicySummariesRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyEngineId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `targetResourceScope` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPolicySummariesResponse` | `listPolicySummariesResponseSchema` | `src/models/list-policy-summaries-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listTagsForResource

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResource(request?: Operations.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<ListTagsForResourceResponse, Operations.ListTagsForResourceError>`
- **Wire**: `POST /listTagsForResource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListTagsForResourceResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTagsForResourceRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListTagsForResourceRequestListTagsForResource` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTagsForResourceRequestListTagsForResource` | `listTagsForResourceRequestListTagsForResourceSchema` | `src/models/list-tags-for-resource-request-list-tags-for-resource.ts` |
| `ListTagsForResourceResponse` | `listTagsForResourceResponseSchema` | `src/models/list-tags-for-resource-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listTagsForResourceAmazonBedrockOperationsApi

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResourceAmazonBedrockOperationsApi(request: Operations.ListTagsForResourceAmazonBedrockOperationsApiRequest, options?: RequestOptions): ApiPromise<BedrockAgentListTagsForResourceResponse, Operations.ListTagsForResourceAmazonBedrockOperationsApiError>`
- **Wire**: `GET /tags/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BedrockAgentListTagsForResourceResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.ListTagsForResourceAmazonBedrockOperationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTagsForResourceAmazonBedrockOperationsApiRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BedrockAgentListTagsForResourceResponse` | `bedrockAgentListTagsForResourceResponseSchema` | `src/models/bedrock-agent-list-tags-for-resource-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### listTagsForResourceAmazonBedrockOperationsApiPost

- **Server**: `secondaryAmazonBedrockOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResourceAmazonBedrockOperationsApiPost(request: Operations.ListTagsForResourceAmazonBedrockOperationsApiPostRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListTagsForResourceAmazonBedrockOperationsApiPostError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.ListTagsForResourceAmazonBedrockOperationsApiPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTagsForResourceAmazonBedrockOperationsApiPostRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### optimizePrompt

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `optimizePrompt(request?: Operations.OptimizePromptRequestParams, options?: RequestOptions): ApiPromise<OptimizePromptResponse, Operations.OptimizePromptError>`
- **Wire**: `POST /optimize-prompt`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `OptimizePromptResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.OptimizePromptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badGatewayException"` [502] `BadGatewayException` · `"dependencyFailedException"` [424] `DependencyFailedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.OptimizePromptRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OptimizePromptRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OptimizePromptRequest` | `optimizePromptRequestSchema` | `src/models/optimize-prompt-request.ts` |
| `OptimizePromptResponse` | `optimizePromptResponseSchema` | `src/models/optimize-prompt-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `DependencyFailedException` | `dependencyFailedExceptionSchema` | `src/models/dependency-failed-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### putAccountDataRetention

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putAccountDataRetention(request?: Operations.PutAccountDataRetentionRequest, options?: RequestOptions): ApiPromise<PutAccountDataRetentionResponse, Operations.PutAccountDataRetentionError>`
- **Wire**: `PUT /data-retention`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutAccountDataRetentionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.PutAccountDataRetentionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutAccountDataRetentionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DataRetentionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataRetentionRequest` | `dataRetentionRequestSchema` | `src/models/data-retention-request.ts` |
| `PutAccountDataRetentionResponse` | `putAccountDataRetentionResponseSchema` | `src/models/put-account-data-retention-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### putUseCaseForModelAccess

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putUseCaseForModelAccess(request?: Operations.PutUseCaseForModelAccessRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.PutUseCaseForModelAccessError>`
- **Wire**: `POST /use-case-for-model-access`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.PutUseCaseForModelAccessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutUseCaseForModelAccessRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UseCaseForModelAccessRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UseCaseForModelAccessRequest` | `useCaseForModelAccessRequestSchema` | `src/models/use-case-for-model-access-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### registerMarketplaceModelEndpoint

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `registerMarketplaceModelEndpoint(request: Operations.RegisterMarketplaceModelEndpointRequest, options?: RequestOptions): ApiPromise<RegisterMarketplaceModelEndpointResponse, Operations.RegisterMarketplaceModelEndpointError>`
- **Wire**: `POST /marketplace-model/endpoints/{endpointIdentifier}/registration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterMarketplaceModelEndpointResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.RegisterMarketplaceModelEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RegisterMarketplaceModelEndpointRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `endpointIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MarketplaceModelEndpointsRegistrationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MarketplaceModelEndpointsRegistrationRequest` | `marketplaceModelEndpointsRegistrationRequestSchema` | `src/models/marketplace-model-endpoints-registration-request.ts` |
| `RegisterMarketplaceModelEndpointResponse` | `registerMarketplaceModelEndpointResponseSchema` | `src/models/register-marketplace-model-endpoint-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### rerank

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `rerank(request?: Operations.RerankRequestParams, options?: RequestOptions): ApiPromise<RerankResponse, Operations.RerankError>`
- **Wire**: `POST /rerank`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RerankResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.RerankError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badGatewayException"` [502] `BadGatewayException` · `"conflictException"` [409] `ConflictException` · `"dependencyFailedException"` [424] `DependencyFailedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RerankRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RerankRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RerankRequest` | `rerankRequestSchema` | `src/models/rerank-request.ts` |
| `RerankResponse` | `rerankResponseSchema` | `src/models/rerank-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DependencyFailedException` | `dependencyFailedExceptionSchema` | `src/models/dependency-failed-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### retrieve

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `retrieve(request: Operations.RetrieveRequest, options?: RequestOptions): ApiPromise<RetrieveResponse, Operations.RetrieveError>`
- **Wire**: `POST /knowledgebases/{knowledgeBaseId}/retrieve`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RetrieveResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.RetrieveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badGatewayException"` [502] `BadGatewayException` · `"conflictException"` [409] `ConflictException` · `"dependencyFailedException"` [424] `DependencyFailedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RetrieveRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `knowledgeBaseId` | `path` | `string` | yes |
| `body` | `body` | `KnowledgebasesRetrieveRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `KnowledgebasesRetrieveRequest` | `knowledgebasesRetrieveRequestSchema` | `src/models/knowledgebases-retrieve-request.ts` |
| `RetrieveResponse` | `retrieveResponseSchema` | `src/models/retrieve-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DependencyFailedException` | `dependencyFailedExceptionSchema` | `src/models/dependency-failed-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### retrieveAndGenerate

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `retrieveAndGenerate(request?: Operations.RetrieveAndGenerateRequestParams, options?: RequestOptions): ApiPromise<RetrieveAndGenerateResponse, Operations.RetrieveAndGenerateError>`
- **Wire**: `POST /retrieveAndGenerate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RetrieveAndGenerateResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.RetrieveAndGenerateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badGatewayException"` [502] `BadGatewayException` · `"conflictException"` [409] `ConflictException` · `"dependencyFailedException"` [424] `DependencyFailedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RetrieveAndGenerateRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RetrieveAndGenerateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RetrieveAndGenerateRequest` | `retrieveAndGenerateRequestSchema` | `src/models/retrieve-and-generate-request.ts` |
| `RetrieveAndGenerateResponse` | `retrieveAndGenerateResponseSchema` | `src/models/retrieve-and-generate-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DependencyFailedException` | `dependencyFailedExceptionSchema` | `src/models/dependency-failed-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### retrieveAndGenerateStream

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `retrieveAndGenerateStream(request?: Operations.RetrieveAndGenerateStreamRequestParams, options?: RequestOptions): ApiPromise<RetrieveAndGenerateStreamResponse, Operations.RetrieveAndGenerateStreamError>`
- **Wire**: `POST /retrieveAndGenerateStream`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RetrieveAndGenerateStreamResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.RetrieveAndGenerateStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badGatewayException"` [502] `BadGatewayException` · `"conflictException"` [409] `ConflictException` · `"dependencyFailedException"` [424] `DependencyFailedException` · `"bedrockAgentRuntimeInternalServerException"` [500] `BedrockAgentRuntimeInternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RetrieveAndGenerateStreamRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RetrieveAndGenerateStreamRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RetrieveAndGenerateStreamRequest` | `retrieveAndGenerateStreamRequestSchema` | `src/models/retrieve-and-generate-stream-request.ts` |
| `RetrieveAndGenerateStreamResponse` | `retrieveAndGenerateStreamResponseSchema` | `src/models/retrieve-and-generate-stream-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadGatewayException` | `badGatewayExceptionSchema` | `src/models/bad-gateway-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DependencyFailedException` | `dependencyFailedExceptionSchema` | `src/models/dependency-failed-exception.ts` |
| `BedrockAgentRuntimeInternalServerException` | `bedrockAgentRuntimeInternalServerExceptionSchema` | `src/models/bedrock-agent-runtime-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### retrieveMemoryRecords

- **Signature**: `retrieveMemoryRecords(request: Operations.RetrieveMemoryRecordsRequest, options?: RequestOptions): ApiPromise<RetrieveMemoryRecordsOutput, Operations.RetrieveMemoryRecordsError>`
- **Wire**: `POST /memories/{memoryId}/retrieve`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RetrieveMemoryRecordsOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.RetrieveMemoryRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"invalidInputException"` [400] `InvalidInputException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttledException"` [429] `ThrottledException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RetrieveMemoryRecordsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `body` | `body` | `MemoriesRetrieveRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MemoriesRetrieveRequest` | `memoriesRetrieveRequestSchema` | `src/models/memories-retrieve-request.ts` |
| `RetrieveMemoryRecordsOutput` | `retrieveMemoryRecordsOutputSchema` | `src/models/retrieve-memory-records-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InvalidInputException` | `invalidInputExceptionSchema` | `src/models/invalid-input-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottledException` | `throttledExceptionSchema` | `src/models/throttled-exception.ts` |

### rotatePaymentConnectorCredentials

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `rotatePaymentConnectorCredentials(request: Operations.RotatePaymentConnectorCredentialsRequest, options?: RequestOptions): ApiPromise<RotatePaymentConnectorCredentialsResponse, Operations.RotatePaymentConnectorCredentialsError>`
- **Wire**: `POST /payments/managers/{paymentManagerId}/connectors/{paymentConnectorId}/rotate-credentials`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RotatePaymentConnectorCredentialsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.RotatePaymentConnectorCredentialsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RotatePaymentConnectorCredentialsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `paymentManagerId` | `path` | `string` | yes |
| `paymentConnectorId` | `path` | `string` | yes |
| `body` | `body` | `PaymentsManagersConnectorsRotateCredentialsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaymentsManagersConnectorsRotateCredentialsRequest` | `paymentsManagersConnectorsRotateCredentialsRequestSchema` | `src/models/payments-managers-connectors-rotate-credentials-request.ts` |
| `RotatePaymentConnectorCredentialsResponse` | `rotatePaymentConnectorCredentialsResponseSchema` | `src/models/rotate-payment-connector-credentials-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### saveBrowserSessionProfile

- **Signature**: `saveBrowserSessionProfile(request: Operations.SaveBrowserSessionProfileRequest, options?: RequestOptions): ApiPromise<SaveBrowserSessionProfileResponse, Operations.SaveBrowserSessionProfileError>`
- **Wire**: `PUT /browser-profiles/{profileIdentifier}/save`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SaveBrowserSessionProfileResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.SaveBrowserSessionProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SaveBrowserSessionProfileRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `profileIdentifier` | `path` | — | `string` | yes |
| `xAmznTraceId` | `header` | `X-Amzn-Trace-Id` | `string` | no |
| `traceparent` | `header` | — | `string` | no |
| `body` | `body` | — | `BrowserProfilesSaveRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrowserProfilesSaveRequest` | `browserProfilesSaveRequestSchema` | `src/models/browser-profiles-save-request.ts` |
| `SaveBrowserSessionProfileResponse` | `saveBrowserSessionProfileResponseSchema` | `src/models/save-browser-session-profile-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### searchRegistryRecords

- **Signature**: `searchRegistryRecords(request?: Operations.SearchRegistryRecordsRequest, options?: RequestOptions): ApiPromise<SearchRegistryRecordsResponse, Operations.SearchRegistryRecordsError>`
- **Wire**: `POST /registry-records/search`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchRegistryRecordsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.SearchRegistryRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchRegistryRecordsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RegistryRecordsSearchRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RegistryRecordsSearchRequest` | `registryRecordsSearchRequestSchema` | `src/models/registry-records-search-request.ts` |
| `SearchRegistryRecordsResponse` | `searchRegistryRecordsResponseSchema` | `src/models/search-registry-records-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### startAutomatedReasoningPolicyBuildWorkflow

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startAutomatedReasoningPolicyBuildWorkflow(request: Operations.StartAutomatedReasoningPolicyBuildWorkflowRequest, options?: RequestOptions): ApiPromise<StartAutomatedReasoningPolicyBuildWorkflowResponse, Operations.StartAutomatedReasoningPolicyBuildWorkflowError>`
- **Wire**: `POST /automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowType}/start`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartAutomatedReasoningPolicyBuildWorkflowResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.StartAutomatedReasoningPolicyBuildWorkflowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartAutomatedReasoningPolicyBuildWorkflowRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `policyArn` | `path` | — | `string` | yes |
| `buildWorkflowType` | `path` | — | `BuildWorkflowTypeAmazonBedrockOperationsApi` | yes |
| `xAmzClientToken` | `header` | `x-amz-client-token` | `string` | no |
| `body` | `body` | — | `AutomatedReasoningPolicyBuildWorkflowSource` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BuildWorkflowTypeAmazonBedrockOperationsApi` | `buildWorkflowTypeAmazonBedrockOperationsApiSchema` | `src/models/build-workflow-type-amazon-bedrock-operations-api.ts` |
| `AutomatedReasoningPolicyBuildWorkflowSource` | `automatedReasoningPolicyBuildWorkflowSourceSchema` | `src/models/automated-reasoning-policy-build-workflow-source.ts` |
| `StartAutomatedReasoningPolicyBuildWorkflowResponse` | `startAutomatedReasoningPolicyBuildWorkflowResponseSchema` | `src/models/start-automated-reasoning-policy-build-workflow-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### startAutomatedReasoningPolicyTestWorkflow

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startAutomatedReasoningPolicyTestWorkflow(request: Operations.StartAutomatedReasoningPolicyTestWorkflowRequest, options?: RequestOptions): ApiPromise<StartAutomatedReasoningPolicyTestWorkflowResponse, Operations.StartAutomatedReasoningPolicyTestWorkflowError>`
- **Wire**: `POST /automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}/test-workflows`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartAutomatedReasoningPolicyTestWorkflowResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.StartAutomatedReasoningPolicyTestWorkflowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceInUseException"` [400] `ResourceInUseException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartAutomatedReasoningPolicyTestWorkflowRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `buildWorkflowId` | `path` | `string` | yes |
| `body` | `body` | `AutomatedReasoningPoliciesBuildWorkflowsTestWorkflowsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AutomatedReasoningPoliciesBuildWorkflowsTestWorkflowsRequest` | `automatedReasoningPoliciesBuildWorkflowsTestWorkflowsRequestSchema` | `src/models/automated-reasoning-policies-build-workflows-test-workflows-request.ts` |
| `StartAutomatedReasoningPolicyTestWorkflowResponse` | `startAutomatedReasoningPolicyTestWorkflowResponseSchema` | `src/models/start-automated-reasoning-policy-test-workflow-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceInUseException` | `resourceInUseExceptionSchema` | `src/models/resource-in-use-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### startMemoryExtractionJob

- **Signature**: `startMemoryExtractionJob(request: Operations.StartMemoryExtractionJobRequest, options?: RequestOptions): ApiPromise<StartMemoryExtractionJobOutput, Operations.StartMemoryExtractionJobError>`
- **Wire**: `POST /memories/{memoryId}/extractionJobs/start`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartMemoryExtractionJobOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.StartMemoryExtractionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceException"` [500] `ServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttledException"` [429] `ThrottledException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartMemoryExtractionJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `body` | `body` | `MemoriesExtractionJobsStartRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MemoriesExtractionJobsStartRequest` | `memoriesExtractionJobsStartRequestSchema` | `src/models/memories-extraction-jobs-start-request.ts` |
| `StartMemoryExtractionJobOutput` | `startMemoryExtractionJobOutputSchema` | `src/models/start-memory-extraction-job-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceException` | `serviceExceptionSchema` | `src/models/service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottledException` | `throttledExceptionSchema` | `src/models/throttled-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### stopRuntimeSession

- **Signature**: `stopRuntimeSession(request: Operations.StopRuntimeSessionRequest, options?: RequestOptions): ApiPromise<StopRuntimeSessionResponse, Operations.StopRuntimeSessionError>`
- **Wire**: `POST /runtimes/{agentRuntimeArn}/stopruntimesession`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopRuntimeSessionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.StopRuntimeSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"runtimeClientError"` [424] `RuntimeClientError` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StopRuntimeSessionRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `agentRuntimeArn` | `path` | — | `string` | yes |
| `qualifier` | `query` | — | `string` | no |
| `xAmznBedrockAgentCoreRuntimeSessionId` | `header` | `X-Amzn-Bedrock-AgentCore-Runtime-Session-Id` | `string` | yes |
| `body` | `body` | — | `RuntimesStopruntimesessionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RuntimesStopruntimesessionRequest` | `runtimesStopruntimesessionRequestSchema` | `src/models/runtimes-stopruntimesession-request.ts` |
| `StopRuntimeSessionResponse` | `stopRuntimeSessionResponseSchema` | `src/models/stop-runtime-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `RuntimeClientError` | `runtimeClientErrorSchema` | `src/models/runtime-client-error.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### submitRegistryRecordForApproval

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `submitRegistryRecordForApproval(request: Operations.SubmitRegistryRecordForApprovalRequest, options?: RequestOptions): ApiPromise<SubmitRegistryRecordForApprovalResponse, Operations.SubmitRegistryRecordForApprovalError>`
- **Wire**: `POST /registries/{registryId}/records/{recordId}/submit-for-approval`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SubmitRegistryRecordForApprovalResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.SubmitRegistryRecordForApprovalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SubmitRegistryRecordForApprovalRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `registryId` | `path` | `string` | yes |
| `recordId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubmitRegistryRecordForApprovalResponse` | `submitRegistryRecordForApprovalResponseSchema` | `src/models/submit-registry-record-for-approval-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### synchronizeGatewayTargets

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `synchronizeGatewayTargets(request: Operations.SynchronizeGatewayTargetsRequest, options?: RequestOptions): ApiPromise<SynchronizeGatewayTargetsResponse, Operations.SynchronizeGatewayTargetsError>`
- **Wire**: `PUT /gateways/{gatewayIdentifier}/synchronizeTargets`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SynchronizeGatewayTargetsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.SynchronizeGatewayTargetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SynchronizeGatewayTargetsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayIdentifier` | `path` | `string` | yes |
| `body` | `body` | `GatewaysSynchronizeTargetsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GatewaysSynchronizeTargetsRequest` | `gatewaysSynchronizeTargetsRequestSchema` | `src/models/gateways-synchronize-targets-request.ts` |
| `SynchronizeGatewayTargetsResponse` | `synchronizeGatewayTargetsResponseSchema` | `src/models/synchronize-gateway-targets-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### tagResource

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResource(request?: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.TagResourceError>`
- **Wire**: `POST /tagResource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"tooManyTagsException"` [400] `TooManyTagsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TagResourceRequestTagResource` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagResourceRequestTagResource` | `tagResourceRequestTagResourceSchema` | `src/models/tag-resource-request-tag-resource.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `TooManyTagsException` | `tooManyTagsExceptionSchema` | `src/models/too-many-tags-exception.ts` |

### tagResourceAmazonBedrockOperationsApi

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResourceAmazonBedrockOperationsApi(request: Operations.TagResourceAmazonBedrockOperationsApiRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.TagResourceAmazonBedrockOperationsApiError>`
- **Wire**: `POST /tags/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.TagResourceAmazonBedrockOperationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceAmazonBedrockOperationsApiRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |
| `body` | `body` | `TagsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsRequest` | `tagsRequestSchema` | `src/models/tags-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### tagResourceAmazonBedrockOperationsApiVariantDygmkn

- **Server**: `secondaryAmazonBedrockOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResourceAmazonBedrockOperationsApiVariantDygmkn(request: Operations.TagResourceAmazonBedrockOperationsApiVariantDygmknRequest, options?: RequestOptions): ApiPromise<undefined, Operations.TagResourceAmazonBedrockOperationsApiVariantDygmknError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.TagResourceAmazonBedrockOperationsApiVariantDygmknError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceAmazonBedrockOperationsApiVariantDygmknRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResource(request?: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UntagResourceError>`
- **Wire**: `POST /untagResource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UntagResourceRequestUntagResource` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UntagResourceRequestUntagResource` | `untagResourceRequestUntagResourceSchema` | `src/models/untag-resource-request-untag-resource.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### untagResourceAmazonBedrockOperationsApi

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResourceAmazonBedrockOperationsApi(request: Operations.UntagResourceAmazonBedrockOperationsApiRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UntagResourceAmazonBedrockOperationsApiError>`
- **Wire**: `DELETE /tags/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.UntagResourceAmazonBedrockOperationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceAmazonBedrockOperationsApiRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |
| `tagKeys` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### untagResourceAmazonBedrockOperationsApiPost

- **Server**: `secondaryAmazonBedrockOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResourceAmazonBedrockOperationsApiPost(request: Operations.UntagResourceAmazonBedrockOperationsApiPostRequest, options?: RequestOptions): ApiPromise<undefined, Operations.UntagResourceAmazonBedrockOperationsApiPostError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.UntagResourceAmazonBedrockOperationsApiPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceAmazonBedrockOperationsApiPostRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateAutomatedReasoningPolicyAnnotations

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateAutomatedReasoningPolicyAnnotations(request: Operations.UpdateAutomatedReasoningPolicyAnnotationsRequest, options?: RequestOptions): ApiPromise<UpdateAutomatedReasoningPolicyAnnotationsResponse, Operations.UpdateAutomatedReasoningPolicyAnnotationsError>`
- **Wire**: `PATCH /automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}/annotations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAutomatedReasoningPolicyAnnotationsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.UpdateAutomatedReasoningPolicyAnnotationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateAutomatedReasoningPolicyAnnotationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `buildWorkflowId` | `path` | `string` | yes |
| `body` | `body` | `AutomatedReasoningPoliciesBuildWorkflowsAnnotationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AutomatedReasoningPoliciesBuildWorkflowsAnnotationsRequest` | `automatedReasoningPoliciesBuildWorkflowsAnnotationsRequestSchema` | `src/models/automated-reasoning-policies-build-workflows-annotations-request.ts` |
| `UpdateAutomatedReasoningPolicyAnnotationsResponse` | `updateAutomatedReasoningPolicyAnnotationsResponseSchema` | `src/models/update-automated-reasoning-policy-annotations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateMemory

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateMemory(request: Operations.UpdateMemoryRequest, options?: RequestOptions): ApiPromise<UpdateMemoryOutput, Operations.UpdateMemoryError>`
- **Wire**: `PUT /memories/{memoryId}/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateMemoryOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.UpdateMemoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"bedrockAgentcoreControlServiceException"` [500] `BedrockAgentcoreControlServiceException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"bedrockAgentcoreControlThrottledException"` [429] `BedrockAgentcoreControlThrottledException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateMemoryRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `memoryId` | `path` | `string` | yes |
| `body` | `body` | `MemoriesUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MemoriesUpdateRequest` | `memoriesUpdateRequestSchema` | `src/models/memories-update-request.ts` |
| `UpdateMemoryOutput` | `updateMemoryOutputSchema` | `src/models/update-memory-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `BedrockAgentcoreControlServiceException` | `bedrockAgentcoreControlServiceExceptionSchema` | `src/models/bedrock-agentcore-control-service-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `BedrockAgentcoreControlThrottledException` | `bedrockAgentcoreControlThrottledExceptionSchema` | `src/models/bedrock-agentcore-control-throttled-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updateRegistryRecordStatus

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateRegistryRecordStatus(request: Operations.UpdateRegistryRecordStatusRequest, options?: RequestOptions): ApiPromise<UpdateRegistryRecordStatusResponse, Operations.UpdateRegistryRecordStatusError>`
- **Wire**: `PATCH /registries/{registryId}/records/{recordId}/status`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRegistryRecordStatusResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Operations.UpdateRegistryRecordStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateRegistryRecordStatusRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `registryId` | `path` | `string` | yes |
| `recordId` | `path` | `string` | yes |
| `body` | `body` | `RegistriesRecordsStatusRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RegistriesRecordsStatusRequest` | `registriesRecordsStatusRequestSchema` | `src/models/registries-records-status-request.ts` |
| `UpdateRegistryRecordStatusResponse` | `updateRegistryRecordStatusResponseSchema` | `src/models/update-registry-record-status-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

