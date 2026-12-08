<!-- Generated file — do not edit; regenerated with the SDK. -->

# Targets — operations

Accessor: `client.targets` · Source: `src/resources/targets.ts` · 5 operations · Request and error types: namespace `Targets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createGatewayTarget

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createGatewayTarget(request: Targets.CreateGatewayTargetRequest, options?: RequestOptions): ApiPromise<CreateGatewayTargetResponse, Targets.CreateGatewayTargetError>`
- **Wire**: `POST /gateways/{gatewayIdentifier}/targets/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateGatewayTargetResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Targets.CreateGatewayTargetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Targets.CreateGatewayTargetRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayIdentifier` | `path` | `string` | yes |
| `body` | `body` | `GatewaysTargetsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GatewaysTargetsRequest` | `gatewaysTargetsRequestSchema` | `src/models/gateways-targets-request.ts` |
| `CreateGatewayTargetResponse` | `createGatewayTargetResponseSchema` | `src/models/create-gateway-target-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteGatewayTarget

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteGatewayTarget(request: Targets.DeleteGatewayTargetRequest, options?: RequestOptions): ApiPromise<DeleteGatewayTargetResponse, Targets.DeleteGatewayTargetError>`
- **Wire**: `DELETE /gateways/{gatewayIdentifier}/targets/{targetId}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteGatewayTargetResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Targets.DeleteGatewayTargetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Targets.DeleteGatewayTargetRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayIdentifier` | `path` | `string` | yes |
| `targetId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteGatewayTargetResponse` | `deleteGatewayTargetResponseSchema` | `src/models/delete-gateway-target-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getGatewayTarget

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getGatewayTarget(request: Targets.GetGatewayTargetRequest, options?: RequestOptions): ApiPromise<GetGatewayTargetResponse, Targets.GetGatewayTargetError>`
- **Wire**: `GET /gateways/{gatewayIdentifier}/targets/{targetId}/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetGatewayTargetResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Targets.GetGatewayTargetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Targets.GetGatewayTargetRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayIdentifier` | `path` | `string` | yes |
| `targetId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetGatewayTargetResponse` | `getGatewayTargetResponseSchema` | `src/models/get-gateway-target-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listGatewayTargets

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listGatewayTargets(request: Targets.ListGatewayTargetsRequest, options?: RequestOptions): ApiPromise<ListGatewayTargetsResponse, Targets.ListGatewayTargetsError>`
- **Wire**: `GET /gateways/{gatewayIdentifier}/targets/`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListGatewayTargetsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Targets.ListGatewayTargetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Targets.ListGatewayTargetsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayIdentifier` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListGatewayTargetsResponse` | `listGatewayTargetsResponseSchema` | `src/models/list-gateway-targets-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updateGatewayTarget

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateGatewayTarget(request: Targets.UpdateGatewayTargetRequest, options?: RequestOptions): ApiPromise<UpdateGatewayTargetResponse, Targets.UpdateGatewayTargetError>`
- **Wire**: `PUT /gateways/{gatewayIdentifier}/targets/{targetId}/`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateGatewayTargetResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Targets.UpdateGatewayTargetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Targets.UpdateGatewayTargetRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayIdentifier` | `path` | `string` | yes |
| `targetId` | `path` | `string` | yes |
| `body` | `body` | `GatewaysTargetsRequestUpdateGatewayTarget` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GatewaysTargetsRequestUpdateGatewayTarget` | `gatewaysTargetsRequestUpdateGatewayTargetSchema` | `src/models/gateways-targets-request-update-gateway-target.ts` |
| `UpdateGatewayTargetResponse` | `updateGatewayTargetResponseSchema` | `src/models/update-gateway-target-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

