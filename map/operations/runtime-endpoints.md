<!-- Generated file — do not edit; regenerated with the SDK. -->

# RuntimeEndpoints — operations

Accessor: `client.runtimeEndpoints` · Source: `src/resources/runtime-endpoints.ts` · 5 operations · Request and error types: namespace `RuntimeEndpoints`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAgentRuntimeEndpoint

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createAgentRuntimeEndpoint(request: RuntimeEndpoints.CreateAgentRuntimeEndpointRequest, options?: RequestOptions): ApiPromise<CreateAgentRuntimeEndpointResponse, RuntimeEndpoints.CreateAgentRuntimeEndpointError>`
- **Wire**: `PUT /runtimes/{agentRuntimeId}/runtime-endpoints/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAgentRuntimeEndpointResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `RuntimeEndpoints.CreateAgentRuntimeEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RuntimeEndpoints.CreateAgentRuntimeEndpointRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentRuntimeId` | `path` | `string` | yes |
| `body` | `body` | `RuntimesRuntimeEndpointsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RuntimesRuntimeEndpointsRequest` | `runtimesRuntimeEndpointsRequestSchema` | `src/models/runtimes-runtime-endpoints-request.ts` |
| `CreateAgentRuntimeEndpointResponse` | `createAgentRuntimeEndpointResponseSchema` | `src/models/create-agent-runtime-endpoint-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteAgentRuntimeEndpoint

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAgentRuntimeEndpoint(request: RuntimeEndpoints.DeleteAgentRuntimeEndpointRequest, options?: RequestOptions): ApiPromise<DeleteAgentRuntimeEndpointResponse, RuntimeEndpoints.DeleteAgentRuntimeEndpointError>`
- **Wire**: `DELETE /runtimes/{agentRuntimeId}/runtime-endpoints/{endpointName}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteAgentRuntimeEndpointResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `RuntimeEndpoints.DeleteAgentRuntimeEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RuntimeEndpoints.DeleteAgentRuntimeEndpointRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentRuntimeId` | `path` | `string` | yes |
| `endpointName` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteAgentRuntimeEndpointResponse` | `deleteAgentRuntimeEndpointResponseSchema` | `src/models/delete-agent-runtime-endpoint-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getAgentRuntimeEndpoint

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAgentRuntimeEndpoint(request: RuntimeEndpoints.GetAgentRuntimeEndpointRequest, options?: RequestOptions): ApiPromise<GetAgentRuntimeEndpointResponse, RuntimeEndpoints.GetAgentRuntimeEndpointError>`
- **Wire**: `GET /runtimes/{agentRuntimeId}/runtime-endpoints/{endpointName}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAgentRuntimeEndpointResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `RuntimeEndpoints.GetAgentRuntimeEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RuntimeEndpoints.GetAgentRuntimeEndpointRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentRuntimeId` | `path` | `string` | yes |
| `endpointName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAgentRuntimeEndpointResponse` | `getAgentRuntimeEndpointResponseSchema` | `src/models/get-agent-runtime-endpoint-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listAgentRuntimeEndpoints

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAgentRuntimeEndpoints(request: RuntimeEndpoints.ListAgentRuntimeEndpointsRequest, options?: RequestOptions): ApiPromise<ListAgentRuntimeEndpointsResponse, RuntimeEndpoints.ListAgentRuntimeEndpointsError>`
- **Wire**: `POST /runtimes/{agentRuntimeId}/runtime-endpoints/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAgentRuntimeEndpointsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `RuntimeEndpoints.ListAgentRuntimeEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RuntimeEndpoints.ListAgentRuntimeEndpointsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentRuntimeId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAgentRuntimeEndpointsResponse` | `listAgentRuntimeEndpointsResponseSchema` | `src/models/list-agent-runtime-endpoints-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updateAgentRuntimeEndpoint

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateAgentRuntimeEndpoint(request: RuntimeEndpoints.UpdateAgentRuntimeEndpointRequest, options?: RequestOptions): ApiPromise<UpdateAgentRuntimeEndpointResponse, RuntimeEndpoints.UpdateAgentRuntimeEndpointError>`
- **Wire**: `PUT /runtimes/{agentRuntimeId}/runtime-endpoints/{endpointName}/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAgentRuntimeEndpointResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `RuntimeEndpoints.UpdateAgentRuntimeEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RuntimeEndpoints.UpdateAgentRuntimeEndpointRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `agentRuntimeId` | `path` | `string` | yes |
| `endpointName` | `path` | `string` | yes |
| `body` | `body` | `RuntimesRuntimeEndpointsRequestUpdateAgentRuntimeEndpoint` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RuntimesRuntimeEndpointsRequestUpdateAgentRuntimeEndpoint` | `runtimesRuntimeEndpointsRequestUpdateAgentRuntimeEndpointSchema` | `src/models/runtimes-runtime-endpoints-request-update-agent-runtime-endpoint.ts` |
| `UpdateAgentRuntimeEndpointResponse` | `updateAgentRuntimeEndpointResponseSchema` | `src/models/update-agent-runtime-endpoint-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

