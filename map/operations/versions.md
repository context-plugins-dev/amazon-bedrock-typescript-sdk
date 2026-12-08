<!-- Generated file — do not edit; regenerated with the SDK. -->

# Versions — operations

Accessor: `client.versions` · Source: `src/resources/versions.ts` · 15 operations · Request and error types: namespace `Versions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAutomatedReasoningPolicyVersion2

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createAutomatedReasoningPolicyVersion2(request: Versions.CreateAutomatedReasoningPolicyVersion2Request, options?: RequestOptions): ApiPromise<CreateAutomatedReasoningPolicyVersionResponse, Versions.CreateAutomatedReasoningPolicyVersion2Error>`
- **Wire**: `POST /automated-reasoning-policies/{policyArn}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAutomatedReasoningPolicyVersionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Versions.CreateAutomatedReasoningPolicyVersion2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.CreateAutomatedReasoningPolicyVersion2Request` (2):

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

### createBlueprintVersion

- **Server**: `defaultAmazonBedrockBlueprintsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createBlueprintVersion(request: Versions.CreateBlueprintVersionRequest, options?: RequestOptions): ApiPromise<CreateBlueprintVersionResponse, Versions.CreateBlueprintVersionError>`
- **Wire**: `POST /blueprints/{blueprintArn}/versions/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateBlueprintVersionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Versions.CreateBlueprintVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockDataAutomationValidationException"` [400] `BedrockDataAutomationValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.CreateBlueprintVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `blueprintArn` | `path` | `string` | yes |
| `body` | `body` | `BlueprintsVersionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BlueprintsVersionsRequest` | `blueprintsVersionsRequestSchema` | `src/models/blueprints-versions-request.ts` |
| `CreateBlueprintVersionResponse` | `createBlueprintVersionResponseSchema` | `src/models/create-blueprint-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockDataAutomationValidationException` | `bedrockDataAutomationValidationExceptionSchema` | `src/models/bedrock-data-automation-validation-exception.ts` |

### createDatasetVersion

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createDatasetVersion(request: Versions.CreateDatasetVersionRequest, options?: RequestOptions): ApiPromise<CreateDatasetVersionResponse, Versions.CreateDatasetVersionError>`
- **Wire**: `POST /datasets/{datasetId}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDatasetVersionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Versions.CreateDatasetVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.CreateDatasetVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datasetId` | `path` | `string` | yes |
| `body` | `body` | `DatasetsVersionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DatasetsVersionsRequest` | `datasetsVersionsRequestSchema` | `src/models/datasets-versions-request.ts` |
| `CreateDatasetVersionResponse` | `createDatasetVersionResponseSchema` | `src/models/create-dataset-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### createFlowVersion

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createFlowVersion(request: Versions.CreateFlowVersionRequest, options?: RequestOptions): ApiPromise<CreateFlowVersionResponse, Versions.CreateFlowVersionError>`
- **Wire**: `POST /flows/{flowIdentifier}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateFlowVersionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Versions.CreateFlowVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.CreateFlowVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `flowIdentifier` | `path` | `string` | yes |
| `body` | `body` | `FlowsVersionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FlowsVersionsRequest` | `flowsVersionsRequestSchema` | `src/models/flows-versions-request.ts` |
| `CreateFlowVersionResponse` | `createFlowVersionResponseSchema` | `src/models/create-flow-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### createPromptVersion

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createPromptVersion(request: Versions.CreatePromptVersionRequest, options?: RequestOptions): ApiPromise<CreatePromptVersionResponse, Versions.CreatePromptVersionError>`
- **Wire**: `POST /prompts/{promptIdentifier}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePromptVersionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Versions.CreatePromptVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.CreatePromptVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `promptIdentifier` | `path` | `string` | yes |
| `body` | `body` | `PromptsVersionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PromptsVersionsRequest` | `promptsVersionsRequestSchema` | `src/models/prompts-versions-request.ts` |
| `CreatePromptVersionResponse` | `createPromptVersionResponseSchema` | `src/models/create-prompt-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### createRetrievalInstructionVersion

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createRetrievalInstructionVersion(request: Versions.CreateRetrievalInstructionVersionRequest, options?: RequestOptions): ApiPromise<CreateRetrievalInstructionVersionResponse, Versions.CreateRetrievalInstructionVersionError>`
- **Wire**: `POST /retrievalinstructions/{retrievalInstructionId}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRetrievalInstructionVersionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Versions.CreateRetrievalInstructionVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.CreateRetrievalInstructionVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `retrievalInstructionId` | `path` | `string` | yes |
| `body` | `body` | `RetrievalinstructionsVersionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RetrievalinstructionsVersionsRequest` | `retrievalinstructionsVersionsRequestSchema` | `src/models/retrievalinstructions-versions-request.ts` |
| `CreateRetrievalInstructionVersionResponse` | `createRetrievalInstructionVersionResponseSchema` | `src/models/create-retrieval-instruction-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### deleteFlowVersion

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteFlowVersion(request: Versions.DeleteFlowVersionRequest, options?: RequestOptions): ApiPromise<DeleteFlowVersionResponse, Versions.DeleteFlowVersionError>`
- **Wire**: `DELETE /flows/{flowIdentifier}/versions/{flowVersion}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteFlowVersionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Versions.DeleteFlowVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.DeleteFlowVersionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `flowIdentifier` | `path` | `string` | yes |
| `flowVersion` | `path` | `string` | yes |
| `skipResourceInUseCheck` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteFlowVersionResponse` | `deleteFlowVersionResponseSchema` | `src/models/delete-flow-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### getConfigurationBundleVersion

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getConfigurationBundleVersion(request: Versions.GetConfigurationBundleVersionRequest, options?: RequestOptions): ApiPromise<GetConfigurationBundleVersionResponse, Versions.GetConfigurationBundleVersionError>`
- **Wire**: `GET /configuration-bundles/{bundleId}/versions/{versionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConfigurationBundleVersionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Versions.GetConfigurationBundleVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.GetConfigurationBundleVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `bundleId` | `path` | `string` | yes |
| `versionId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetConfigurationBundleVersionResponse` | `getConfigurationBundleVersionResponseSchema` | `src/models/get-configuration-bundle-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getFlowVersion

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getFlowVersion(request: Versions.GetFlowVersionRequest, options?: RequestOptions): ApiPromise<GetFlowVersionResponse, Versions.GetFlowVersionError>`
- **Wire**: `GET /flows/{flowIdentifier}/versions/{flowVersion}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetFlowVersionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Versions.GetFlowVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.GetFlowVersionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `flowIdentifier` | `path` | `string` | yes |
| `flowVersion` | `path` | `string` | yes |
| `includedData` | `query` | `IncludedData` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IncludedData` | `includedDataSchema` | `src/models/included-data.ts` |
| `GetFlowVersionResponse` | `getFlowVersionResponseSchema` | `src/models/get-flow-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### listAgentRuntimeVersions

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAgentRuntimeVersions(request: Versions.ListAgentRuntimeVersionsRequest, options?: RequestOptions): ApiPromise<ListAgentRuntimeVersionsResponse, Versions.ListAgentRuntimeVersionsError>`
- **Wire**: `POST /runtimes/{agentRuntimeId}/versions/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAgentRuntimeVersionsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Versions.ListAgentRuntimeVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListAgentRuntimeVersionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentRuntimeId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAgentRuntimeVersionsResponse` | `listAgentRuntimeVersionsResponseSchema` | `src/models/list-agent-runtime-versions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listConfigurationBundleVersions

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listConfigurationBundleVersions(request: Versions.ListConfigurationBundleVersionsRequest, options?: RequestOptions): ApiPromise<ListConfigurationBundleVersionsResponse, Versions.ListConfigurationBundleVersionsError>`
- **Wire**: `POST /configuration-bundles/{bundleId}/versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListConfigurationBundleVersionsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Versions.ListConfigurationBundleVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListConfigurationBundleVersionsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `bundleId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `body` | `body` | `ConfigurationBundlesVersionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigurationBundlesVersionsRequest` | `configurationBundlesVersionsRequestSchema` | `src/models/configuration-bundles-versions-request.ts` |
| `ListConfigurationBundleVersionsResponse` | `listConfigurationBundleVersionsResponseSchema` | `src/models/list-configuration-bundle-versions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listDatasetVersions

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDatasetVersions(request: Versions.ListDatasetVersionsRequest, options?: RequestOptions): ApiPromise<ListDatasetVersionsResponse, Versions.ListDatasetVersionsError>`
- **Wire**: `GET /datasets/{datasetId}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDatasetVersionsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Versions.ListDatasetVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListDatasetVersionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datasetId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDatasetVersionsResponse` | `listDatasetVersionsResponseSchema` | `src/models/list-dataset-versions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listFlowVersions

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listFlowVersions(request: Versions.ListFlowVersionsRequest, options?: RequestOptions): ApiPromise<ListFlowVersionsResponse, Versions.ListFlowVersionsError>`
- **Wire**: `GET /flows/{flowIdentifier}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListFlowVersionsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Versions.ListFlowVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListFlowVersionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `flowIdentifier` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListFlowVersionsResponse` | `listFlowVersionsResponseSchema` | `src/models/list-flow-versions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### listHarnessVersions

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listHarnessVersions(request: Versions.ListHarnessVersionsRequest, options?: RequestOptions): ApiPromise<ListHarnessVersionsResponse, Versions.ListHarnessVersionsError>`
- **Wire**: `GET /harnesses/{harnessId}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListHarnessVersionsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Versions.ListHarnessVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListHarnessVersionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `harnessId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListHarnessVersionsResponse` | `listHarnessVersionsResponseSchema` | `src/models/list-harness-versions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listRetrievalInstructionVersions

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRetrievalInstructionVersions(request: Versions.ListRetrievalInstructionVersionsRequest, options?: RequestOptions): ApiPromise<ListRetrievalInstructionVersionsResponse, Versions.ListRetrievalInstructionVersionsError>`
- **Wire**: `GET /retrievalinstructions/{retrievalInstructionId}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRetrievalInstructionVersionsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Versions.ListRetrievalInstructionVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Versions.ListRetrievalInstructionVersionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `retrievalInstructionId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRetrievalInstructionVersionsResponse` | `listRetrievalInstructionVersionsResponseSchema` | `src/models/list-retrieval-instruction-versions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

