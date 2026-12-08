<!-- Generated file — do not edit; regenerated with the SDK. -->

# Endpoints — operations

Accessor: `client.endpoints` · Source: `src/resources/endpoints.ts` · 5 operations · Request and error types: namespace `Endpoints`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createHarnessEndpoint

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createHarnessEndpoint(request: Endpoints.CreateHarnessEndpointRequest, options?: RequestOptions): ApiPromise<CreateHarnessEndpointResponse, Endpoints.CreateHarnessEndpointError>`
- **Wire**: `POST /harnesses/{harnessId}/endpoints`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateHarnessEndpointResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Endpoints.CreateHarnessEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Endpoints.CreateHarnessEndpointRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `harnessId` | `path` | `string` | yes |
| `body` | `body` | `HarnessesEndpointsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `HarnessesEndpointsRequest` | `harnessesEndpointsRequestSchema` | `src/models/harnesses-endpoints-request.ts` |
| `CreateHarnessEndpointResponse` | `createHarnessEndpointResponseSchema` | `src/models/create-harness-endpoint-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteHarnessEndpoint

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteHarnessEndpoint(request: Endpoints.DeleteHarnessEndpointRequest, options?: RequestOptions): ApiPromise<DeleteHarnessEndpointResponse, Endpoints.DeleteHarnessEndpointError>`
- **Wire**: `DELETE /harnesses/{harnessId}/endpoints/{endpointName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteHarnessEndpointResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Endpoints.DeleteHarnessEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Endpoints.DeleteHarnessEndpointRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `harnessId` | `path` | `string` | yes |
| `endpointName` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteHarnessEndpointResponse` | `deleteHarnessEndpointResponseSchema` | `src/models/delete-harness-endpoint-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getHarnessEndpoint

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getHarnessEndpoint(request: Endpoints.GetHarnessEndpointRequest, options?: RequestOptions): ApiPromise<GetHarnessEndpointResponse, Endpoints.GetHarnessEndpointError>`
- **Wire**: `GET /harnesses/{harnessId}/endpoints/{endpointName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetHarnessEndpointResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Endpoints.GetHarnessEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Endpoints.GetHarnessEndpointRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `harnessId` | `path` | `string` | yes |
| `endpointName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetHarnessEndpointResponse` | `getHarnessEndpointResponseSchema` | `src/models/get-harness-endpoint-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listHarnessEndpoints

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listHarnessEndpoints(request: Endpoints.ListHarnessEndpointsRequest, options?: RequestOptions): ApiPromise<ListHarnessEndpointsResponse, Endpoints.ListHarnessEndpointsError>`
- **Wire**: `GET /harnesses/{harnessId}/endpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListHarnessEndpointsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Endpoints.ListHarnessEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Endpoints.ListHarnessEndpointsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `harnessId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListHarnessEndpointsResponse` | `listHarnessEndpointsResponseSchema` | `src/models/list-harness-endpoints-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updateHarnessEndpoint

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateHarnessEndpoint(request: Endpoints.UpdateHarnessEndpointRequest, options?: RequestOptions): ApiPromise<UpdateHarnessEndpointResponse, Endpoints.UpdateHarnessEndpointError>`
- **Wire**: `PATCH /harnesses/{harnessId}/endpoints/{endpointName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateHarnessEndpointResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Endpoints.UpdateHarnessEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Endpoints.UpdateHarnessEndpointRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `harnessId` | `path` | `string` | yes |
| `endpointName` | `path` | `string` | yes |
| `body` | `body` | `HarnessesEndpointsRequestUpdateHarnessEndpoint` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `HarnessesEndpointsRequestUpdateHarnessEndpoint` | `harnessesEndpointsRequestUpdateHarnessEndpointSchema` | `src/models/harnesses-endpoints-request-update-harness-endpoint.ts` |
| `UpdateHarnessEndpointResponse` | `updateHarnessEndpointResponseSchema` | `src/models/update-harness-endpoint-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

