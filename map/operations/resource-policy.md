<!-- Generated file — do not edit; regenerated with the SDK. -->

# ResourcePolicy — operations

Accessor: `client.resourcePolicy` · Source: `src/resources/resource-policy.ts` · 6 operations · Request and error types: namespace `ResourcePolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteResourcePolicy

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteResourcePolicy(request: ResourcePolicy.DeleteResourcePolicyRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ResourcePolicy.DeleteResourcePolicyError>`
- **Wire**: `DELETE /resource-policy/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ResourcePolicy.DeleteResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourcePolicy.DeleteResourcePolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteResourcePolicyAmazonBedrockResourcePolicyApi

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteResourcePolicyAmazonBedrockResourcePolicyApi(request: ResourcePolicy.DeleteResourcePolicyAmazonBedrockResourcePolicyApiRequest, options?: RequestOptions): ApiPromise<BedrockAgentDeleteResourcePolicyResponse, ResourcePolicy.DeleteResourcePolicyAmazonBedrockResourcePolicyApiError>`
- **Wire**: `DELETE /resourcepolicy/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BedrockAgentDeleteResourcePolicyResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ResourcePolicy.DeleteResourcePolicyAmazonBedrockResourcePolicyApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourcePolicy.DeleteResourcePolicyAmazonBedrockResourcePolicyApiRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |
| `expectedRevisionId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BedrockAgentDeleteResourcePolicyResponse` | `bedrockAgentDeleteResourcePolicyResponseSchema` | `src/models/bedrock-agent-delete-resource-policy-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### getResourcePolicy

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getResourcePolicy(request: ResourcePolicy.GetResourcePolicyRequest, options?: RequestOptions): ApiPromise<GetResourcePolicyResponse, ResourcePolicy.GetResourcePolicyError>`
- **Wire**: `GET /resource-policy/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetResourcePolicyResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ResourcePolicy.GetResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourcePolicy.GetResourcePolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetResourcePolicyResponse` | `getResourcePolicyResponseSchema` | `src/models/get-resource-policy-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getResourcePolicy1

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getResourcePolicy1(request: ResourcePolicy.GetResourcePolicy1Request, options?: RequestOptions): ApiPromise<BedrockAgentGetResourcePolicyResponse, ResourcePolicy.GetResourcePolicy1Error>`
- **Wire**: `GET /resourcepolicy/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BedrockAgentGetResourcePolicyResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ResourcePolicy.GetResourcePolicy1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourcePolicy.GetResourcePolicy1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BedrockAgentGetResourcePolicyResponse` | `bedrockAgentGetResourcePolicyResponseSchema` | `src/models/bedrock-agent-get-resource-policy-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

### putResourcePolicy

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putResourcePolicy(request?: ResourcePolicy.PutResourcePolicyRequest, options?: RequestOptions): ApiPromise<PutResourcePolicyResponse, ResourcePolicy.PutResourcePolicyError>`
- **Wire**: `POST /resource-policy`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutResourcePolicyResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ResourcePolicy.PutResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourcePolicy.PutResourcePolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ResourcePolicyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourcePolicyRequest` | `resourcePolicyRequestSchema` | `src/models/resource-policy-request.ts` |
| `PutResourcePolicyResponse` | `putResourcePolicyResponseSchema` | `src/models/put-resource-policy-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### putResourcePolicyAmazonBedrockResourcePolicyApi

- **Server**: `defaultAmazonBedrockActiongroupsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putResourcePolicyAmazonBedrockResourcePolicyApi(request: ResourcePolicy.PutResourcePolicyAmazonBedrockResourcePolicyApiRequest, options?: RequestOptions): ApiPromise<BedrockAgentPutResourcePolicyResponse, ResourcePolicy.PutResourcePolicyAmazonBedrockResourcePolicyApiError>`
- **Wire**: `PUT /resourcepolicy/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BedrockAgentPutResourcePolicyResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ResourcePolicy.PutResourcePolicyAmazonBedrockResourcePolicyApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentValidationException"` [400] `BedrockAgentValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourcePolicy.PutResourcePolicyAmazonBedrockResourcePolicyApiRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |
| `body` | `body` | `ResourcepolicyRequestPutResourcePolicy` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourcepolicyRequestPutResourcePolicy` | `resourcepolicyRequestPutResourcePolicySchema` | `src/models/resourcepolicy-request-put-resource-policy.ts` |
| `BedrockAgentPutResourcePolicyResponse` | `bedrockAgentPutResourcePolicyResponseSchema` | `src/models/bedrock-agent-put-resource-policy-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentValidationException` | `bedrockAgentValidationExceptionSchema` | `src/models/bedrock-agent-validation-exception.ts` |

