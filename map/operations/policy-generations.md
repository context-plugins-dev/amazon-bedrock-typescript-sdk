<!-- Generated file — do not edit; regenerated with the SDK. -->

# PolicyGenerations — operations

Accessor: `client.policyGenerations` · Source: `src/resources/policy-generations.ts` · 3 operations · Request and error types: namespace `PolicyGenerations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getPolicyGeneration

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPolicyGeneration(request: PolicyGenerations.GetPolicyGenerationRequest, options?: RequestOptions): ApiPromise<GetPolicyGenerationResponse, PolicyGenerations.GetPolicyGenerationError>`
- **Wire**: `GET /policy-engines/{policyEngineId}/policy-generations/{policyGenerationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPolicyGenerationResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `PolicyGenerations.GetPolicyGenerationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolicyGenerations.GetPolicyGenerationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyGenerationId` | `path` | `string` | yes |
| `policyEngineId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPolicyGenerationResponse` | `getPolicyGenerationResponseSchema` | `src/models/get-policy-generation-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listPolicyGenerations

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPolicyGenerations(request: PolicyGenerations.ListPolicyGenerationsRequest, options?: RequestOptions): ApiPromise<ListPolicyGenerationsResponse, PolicyGenerations.ListPolicyGenerationsError>`
- **Wire**: `GET /policy-engines/{policyEngineId}/policy-generations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPolicyGenerationsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `PolicyGenerations.ListPolicyGenerationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolicyGenerations.ListPolicyGenerationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyEngineId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPolicyGenerationsResponse` | `listPolicyGenerationsResponseSchema` | `src/models/list-policy-generations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### startPolicyGeneration

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startPolicyGeneration(request: PolicyGenerations.StartPolicyGenerationRequest, options?: RequestOptions): ApiPromise<StartPolicyGenerationResponse, PolicyGenerations.StartPolicyGenerationError>`
- **Wire**: `POST /policy-engines/{policyEngineId}/policy-generations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartPolicyGenerationResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `PolicyGenerations.StartPolicyGenerationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolicyGenerations.StartPolicyGenerationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `policyEngineId` | `path` | `string` | yes |
| `body` | `body` | `PolicyEnginesPolicyGenerationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PolicyEnginesPolicyGenerationsRequest` | `policyEnginesPolicyGenerationsRequestSchema` | `src/models/policy-engines-policy-generations-request.ts` |
| `StartPolicyGenerationResponse` | `startPolicyGenerationResponseSchema` | `src/models/start-policy-generation-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

