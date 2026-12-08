<!-- Generated file — do not edit; regenerated with the SDK. -->

# AutomatedReasoningPolicies — operations

Accessor: `client.automatedReasoningPolicies` · Source: `src/resources/automated-reasoning-policies.ts` · 5 operations · Request and error types: namespace `AutomatedReasoningPolicies`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAutomatedReasoningPolicy

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createAutomatedReasoningPolicy(request?: AutomatedReasoningPolicies.CreateAutomatedReasoningPolicyRequest, options?: RequestOptions): ApiPromise<CreateAutomatedReasoningPolicyResponse, AutomatedReasoningPolicies.CreateAutomatedReasoningPolicyError>`
- **Wire**: `POST /automated-reasoning-policies`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAutomatedReasoningPolicyResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `AutomatedReasoningPolicies.CreateAutomatedReasoningPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutomatedReasoningPolicies.CreateAutomatedReasoningPolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AutomatedReasoningPoliciesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AutomatedReasoningPoliciesRequest` | `automatedReasoningPoliciesRequestSchema` | `src/models/automated-reasoning-policies-request.ts` |
| `CreateAutomatedReasoningPolicyResponse` | `createAutomatedReasoningPolicyResponseSchema` | `src/models/create-automated-reasoning-policy-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteAutomatedReasoningPolicy

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAutomatedReasoningPolicy(request: AutomatedReasoningPolicies.DeleteAutomatedReasoningPolicyRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AutomatedReasoningPolicies.DeleteAutomatedReasoningPolicyError>`
- **Wire**: `DELETE /automated-reasoning-policies/{policyArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `AutomatedReasoningPolicies.DeleteAutomatedReasoningPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutomatedReasoningPolicies.DeleteAutomatedReasoningPolicyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `force` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getAutomatedReasoningPolicy

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAutomatedReasoningPolicy(request: AutomatedReasoningPolicies.GetAutomatedReasoningPolicyRequest, options?: RequestOptions): ApiPromise<GetAutomatedReasoningPolicyResponse, AutomatedReasoningPolicies.GetAutomatedReasoningPolicyError>`
- **Wire**: `GET /automated-reasoning-policies/{policyArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAutomatedReasoningPolicyResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `AutomatedReasoningPolicies.GetAutomatedReasoningPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutomatedReasoningPolicies.GetAutomatedReasoningPolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAutomatedReasoningPolicyResponse` | `getAutomatedReasoningPolicyResponseSchema` | `src/models/get-automated-reasoning-policy-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAutomatedReasoningPolicies

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAutomatedReasoningPolicies(request?: AutomatedReasoningPolicies.ListAutomatedReasoningPoliciesRequest, options?: RequestOptions): ApiPromise<ListAutomatedReasoningPoliciesResponse, AutomatedReasoningPolicies.ListAutomatedReasoningPoliciesError>`
- **Wire**: `GET /automated-reasoning-policies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAutomatedReasoningPoliciesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `AutomatedReasoningPolicies.ListAutomatedReasoningPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutomatedReasoningPolicies.ListAutomatedReasoningPoliciesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAutomatedReasoningPoliciesResponse` | `listAutomatedReasoningPoliciesResponseSchema` | `src/models/list-automated-reasoning-policies-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAutomatedReasoningPolicy

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateAutomatedReasoningPolicy(request: AutomatedReasoningPolicies.UpdateAutomatedReasoningPolicyRequest, options?: RequestOptions): ApiPromise<UpdateAutomatedReasoningPolicyResponse, AutomatedReasoningPolicies.UpdateAutomatedReasoningPolicyError>`
- **Wire**: `PATCH /automated-reasoning-policies/{policyArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAutomatedReasoningPolicyResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `AutomatedReasoningPolicies.UpdateAutomatedReasoningPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutomatedReasoningPolicies.UpdateAutomatedReasoningPolicyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `body` | `body` | `AutomatedReasoningPoliciesRequestUpdateAutomatedReasoningPolicy` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AutomatedReasoningPoliciesRequestUpdateAutomatedReasoningPolicy` | `automatedReasoningPoliciesRequestUpdateAutomatedReasoningPolicySchema` | `src/models/automated-reasoning-policies-request-update-automated-reasoning-policy.ts` |
| `UpdateAutomatedReasoningPolicyResponse` | `updateAutomatedReasoningPolicyResponseSchema` | `src/models/update-automated-reasoning-policy-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

