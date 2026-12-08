<!-- Generated file — do not edit; regenerated with the SDK. -->

# BuildWorkflows — operations

Accessor: `client.buildWorkflows` · Source: `src/resources/build-workflows.ts` · 3 operations · Request and error types: namespace `BuildWorkflows`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAutomatedReasoningPolicyBuildWorkflow

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAutomatedReasoningPolicyBuildWorkflow(request: BuildWorkflows.DeleteAutomatedReasoningPolicyBuildWorkflowRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, BuildWorkflows.DeleteAutomatedReasoningPolicyBuildWorkflowError>`
- **Wire**: `DELETE /automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `BuildWorkflows.DeleteAutomatedReasoningPolicyBuildWorkflowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BuildWorkflows.DeleteAutomatedReasoningPolicyBuildWorkflowRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `buildWorkflowId` | `path` | `string` | yes |
| `updatedAt` | `query` | `Date` (date-time) | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getAutomatedReasoningPolicyBuildWorkflow

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAutomatedReasoningPolicyBuildWorkflow(request: BuildWorkflows.GetAutomatedReasoningPolicyBuildWorkflowRequest, options?: RequestOptions): ApiPromise<GetAutomatedReasoningPolicyBuildWorkflowResponse, BuildWorkflows.GetAutomatedReasoningPolicyBuildWorkflowError>`
- **Wire**: `GET /automated-reasoning-policies/{policyArn}/build-workflows/{buildWorkflowId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAutomatedReasoningPolicyBuildWorkflowResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `BuildWorkflows.GetAutomatedReasoningPolicyBuildWorkflowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BuildWorkflows.GetAutomatedReasoningPolicyBuildWorkflowRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `buildWorkflowId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAutomatedReasoningPolicyBuildWorkflowResponse` | `getAutomatedReasoningPolicyBuildWorkflowResponseSchema` | `src/models/get-automated-reasoning-policy-build-workflow-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAutomatedReasoningPolicyBuildWorkflows

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAutomatedReasoningPolicyBuildWorkflows(request: BuildWorkflows.ListAutomatedReasoningPolicyBuildWorkflowsRequest, options?: RequestOptions): ApiPromise<ListAutomatedReasoningPolicyBuildWorkflowsResponse, BuildWorkflows.ListAutomatedReasoningPolicyBuildWorkflowsError>`
- **Wire**: `GET /automated-reasoning-policies/{policyArn}/build-workflows`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAutomatedReasoningPolicyBuildWorkflowsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `BuildWorkflows.ListAutomatedReasoningPolicyBuildWorkflowsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BuildWorkflows.ListAutomatedReasoningPolicyBuildWorkflowsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAutomatedReasoningPolicyBuildWorkflowsResponse` | `listAutomatedReasoningPolicyBuildWorkflowsResponseSchema` | `src/models/list-automated-reasoning-policy-build-workflows-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

