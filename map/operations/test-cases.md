<!-- Generated file — do not edit; regenerated with the SDK. -->

# TestCases — operations

Accessor: `client.testCases` · Source: `src/resources/test-cases.ts` · 5 operations · Request and error types: namespace `TestCases`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAutomatedReasoningPolicyTestCase

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createAutomatedReasoningPolicyTestCase(request: TestCases.CreateAutomatedReasoningPolicyTestCaseRequest, options?: RequestOptions): ApiPromise<CreateAutomatedReasoningPolicyTestCaseResponse, TestCases.CreateAutomatedReasoningPolicyTestCaseError>`
- **Wire**: `POST /automated-reasoning-policies/{policyArn}/test-cases`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAutomatedReasoningPolicyTestCaseResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `TestCases.CreateAutomatedReasoningPolicyTestCaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TestCases.CreateAutomatedReasoningPolicyTestCaseRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `body` | `body` | `AutomatedReasoningPoliciesTestCasesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AutomatedReasoningPoliciesTestCasesRequest` | `automatedReasoningPoliciesTestCasesRequestSchema` | `src/models/automated-reasoning-policies-test-cases-request.ts` |
| `CreateAutomatedReasoningPolicyTestCaseResponse` | `createAutomatedReasoningPolicyTestCaseResponseSchema` | `src/models/create-automated-reasoning-policy-test-case-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteAutomatedReasoningPolicyTestCase

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAutomatedReasoningPolicyTestCase(request: TestCases.DeleteAutomatedReasoningPolicyTestCaseRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, TestCases.DeleteAutomatedReasoningPolicyTestCaseError>`
- **Wire**: `DELETE /automated-reasoning-policies/{policyArn}/test-cases/{testCaseId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `TestCases.DeleteAutomatedReasoningPolicyTestCaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TestCases.DeleteAutomatedReasoningPolicyTestCaseRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `testCaseId` | `path` | `string` | yes |
| `updatedAt` | `query` | `Date` (date-time) | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getAutomatedReasoningPolicyTestCase

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAutomatedReasoningPolicyTestCase(request: TestCases.GetAutomatedReasoningPolicyTestCaseRequest, options?: RequestOptions): ApiPromise<GetAutomatedReasoningPolicyTestCaseResponse, TestCases.GetAutomatedReasoningPolicyTestCaseError>`
- **Wire**: `GET /automated-reasoning-policies/{policyArn}/test-cases/{testCaseId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAutomatedReasoningPolicyTestCaseResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `TestCases.GetAutomatedReasoningPolicyTestCaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TestCases.GetAutomatedReasoningPolicyTestCaseRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `testCaseId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAutomatedReasoningPolicyTestCaseResponse` | `getAutomatedReasoningPolicyTestCaseResponseSchema` | `src/models/get-automated-reasoning-policy-test-case-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAutomatedReasoningPolicyTestCases

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAutomatedReasoningPolicyTestCases(request: TestCases.ListAutomatedReasoningPolicyTestCasesRequest, options?: RequestOptions): ApiPromise<ListAutomatedReasoningPolicyTestCasesResponse, TestCases.ListAutomatedReasoningPolicyTestCasesError>`
- **Wire**: `GET /automated-reasoning-policies/{policyArn}/test-cases`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAutomatedReasoningPolicyTestCasesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `TestCases.ListAutomatedReasoningPolicyTestCasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TestCases.ListAutomatedReasoningPolicyTestCasesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAutomatedReasoningPolicyTestCasesResponse` | `listAutomatedReasoningPolicyTestCasesResponseSchema` | `src/models/list-automated-reasoning-policy-test-cases-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAutomatedReasoningPolicyTestCase

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateAutomatedReasoningPolicyTestCase(request: TestCases.UpdateAutomatedReasoningPolicyTestCaseRequest, options?: RequestOptions): ApiPromise<UpdateAutomatedReasoningPolicyTestCaseResponse, TestCases.UpdateAutomatedReasoningPolicyTestCaseError>`
- **Wire**: `PATCH /automated-reasoning-policies/{policyArn}/test-cases/{testCaseId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAutomatedReasoningPolicyTestCaseResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `TestCases.UpdateAutomatedReasoningPolicyTestCaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TestCases.UpdateAutomatedReasoningPolicyTestCaseRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyArn` | `path` | `string` | yes |
| `testCaseId` | `path` | `string` | yes |
| `body` | `body` | `AutomatedReasoningPoliciesTestCasesRequestUpdateAutomatedReasoningPolicyTestCase` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AutomatedReasoningPoliciesTestCasesRequestUpdateAutomatedReasoningPolicyTestCase` | `automatedReasoningPoliciesTestCasesRequestUpdateAutomatedReasoningPolicyTestCaseSchema` | `src/models/automated-reasoning-policies-test-cases-request-update-automated-reasoning-policy-test-case.ts` |
| `UpdateAutomatedReasoningPolicyTestCaseResponse` | `updateAutomatedReasoningPolicyTestCaseResponseSchema` | `src/models/update-automated-reasoning-policy-test-case-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

