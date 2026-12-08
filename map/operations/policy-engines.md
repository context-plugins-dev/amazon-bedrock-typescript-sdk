<!-- Generated file — do not edit; regenerated with the SDK. -->

# PolicyEngines — operations

Accessor: `client.policyEngines` · Source: `src/resources/policy-engines.ts` · 5 operations · Request and error types: namespace `PolicyEngines`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPolicyEngine

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createPolicyEngine(request?: PolicyEngines.CreatePolicyEngineRequest, options?: RequestOptions): ApiPromise<CreatePolicyEngineResponse, PolicyEngines.CreatePolicyEngineError>`
- **Wire**: `POST /policy-engines`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePolicyEngineResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `PolicyEngines.CreatePolicyEngineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolicyEngines.CreatePolicyEngineRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PolicyEnginesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PolicyEnginesRequest` | `policyEnginesRequestSchema` | `src/models/policy-engines-request.ts` |
| `CreatePolicyEngineResponse` | `createPolicyEngineResponseSchema` | `src/models/create-policy-engine-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deletePolicyEngine

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deletePolicyEngine(request: PolicyEngines.DeletePolicyEngineRequest, options?: RequestOptions): ApiPromise<DeletePolicyEngineResponse, PolicyEngines.DeletePolicyEngineError>`
- **Wire**: `DELETE /policy-engines/{policyEngineId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeletePolicyEngineResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `PolicyEngines.DeletePolicyEngineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolicyEngines.DeletePolicyEngineRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyEngineId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletePolicyEngineResponse` | `deletePolicyEngineResponseSchema` | `src/models/delete-policy-engine-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getPolicyEngine

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPolicyEngine(request: PolicyEngines.GetPolicyEngineRequest, options?: RequestOptions): ApiPromise<GetPolicyEngineResponse, PolicyEngines.GetPolicyEngineError>`
- **Wire**: `GET /policy-engines/{policyEngineId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPolicyEngineResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `PolicyEngines.GetPolicyEngineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolicyEngines.GetPolicyEngineRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyEngineId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPolicyEngineResponse` | `getPolicyEngineResponseSchema` | `src/models/get-policy-engine-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listPolicyEngines

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPolicyEngines(request?: PolicyEngines.ListPolicyEnginesRequest, options?: RequestOptions): ApiPromise<ListPolicyEnginesResponse, PolicyEngines.ListPolicyEnginesError>`
- **Wire**: `GET /policy-engines`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPolicyEnginesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `PolicyEngines.ListPolicyEnginesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolicyEngines.ListPolicyEnginesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPolicyEnginesResponse` | `listPolicyEnginesResponseSchema` | `src/models/list-policy-engines-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updatePolicyEngine

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updatePolicyEngine(request: PolicyEngines.UpdatePolicyEngineRequest, options?: RequestOptions): ApiPromise<UpdatePolicyEngineResponse, PolicyEngines.UpdatePolicyEngineError>`
- **Wire**: `PATCH /policy-engines/{policyEngineId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePolicyEngineResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `PolicyEngines.UpdatePolicyEngineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolicyEngines.UpdatePolicyEngineRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyEngineId` | `path` | `string` | yes |
| `body` | `body` | `PolicyEnginesRequestUpdatePolicyEngine` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PolicyEnginesRequestUpdatePolicyEngine` | `policyEnginesRequestUpdatePolicyEngineSchema` | `src/models/policy-engines-request-update-policy-engine.ts` |
| `UpdatePolicyEngineResponse` | `updatePolicyEngineResponseSchema` | `src/models/update-policy-engine-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

