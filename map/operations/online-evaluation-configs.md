<!-- Generated file — do not edit; regenerated with the SDK. -->

# OnlineEvaluationConfigs — operations

Accessor: `client.onlineEvaluationConfigs` · Source: `src/resources/online-evaluation-configs.ts` · 5 operations · Request and error types: namespace `OnlineEvaluationConfigs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createOnlineEvaluationConfig

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createOnlineEvaluationConfig(request?: OnlineEvaluationConfigs.CreateOnlineEvaluationConfigRequest, options?: RequestOptions): ApiPromise<CreateOnlineEvaluationConfigResponse, OnlineEvaluationConfigs.CreateOnlineEvaluationConfigError>`
- **Wire**: `POST /online-evaluation-configs/create`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateOnlineEvaluationConfigResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `OnlineEvaluationConfigs.CreateOnlineEvaluationConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OnlineEvaluationConfigs.CreateOnlineEvaluationConfigRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OnlineEvaluationConfigsCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OnlineEvaluationConfigsCreateRequest` | `onlineEvaluationConfigsCreateRequestSchema` | `src/models/online-evaluation-configs-create-request.ts` |
| `CreateOnlineEvaluationConfigResponse` | `createOnlineEvaluationConfigResponseSchema` | `src/models/create-online-evaluation-config-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteOnlineEvaluationConfig

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteOnlineEvaluationConfig(request: OnlineEvaluationConfigs.DeleteOnlineEvaluationConfigRequest, options?: RequestOptions): ApiPromise<DeleteOnlineEvaluationConfigResponse, OnlineEvaluationConfigs.DeleteOnlineEvaluationConfigError>`
- **Wire**: `DELETE /online-evaluation-configs/{onlineEvaluationConfigId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteOnlineEvaluationConfigResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `OnlineEvaluationConfigs.DeleteOnlineEvaluationConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OnlineEvaluationConfigs.DeleteOnlineEvaluationConfigRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `onlineEvaluationConfigId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteOnlineEvaluationConfigResponse` | `deleteOnlineEvaluationConfigResponseSchema` | `src/models/delete-online-evaluation-config-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getOnlineEvaluationConfig

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getOnlineEvaluationConfig(request: OnlineEvaluationConfigs.GetOnlineEvaluationConfigRequest, options?: RequestOptions): ApiPromise<GetOnlineEvaluationConfigResponse, OnlineEvaluationConfigs.GetOnlineEvaluationConfigError>`
- **Wire**: `GET /online-evaluation-configs/{onlineEvaluationConfigId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetOnlineEvaluationConfigResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `OnlineEvaluationConfigs.GetOnlineEvaluationConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OnlineEvaluationConfigs.GetOnlineEvaluationConfigRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `onlineEvaluationConfigId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetOnlineEvaluationConfigResponse` | `getOnlineEvaluationConfigResponseSchema` | `src/models/get-online-evaluation-config-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listOnlineEvaluationConfigs

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listOnlineEvaluationConfigs(request?: OnlineEvaluationConfigs.ListOnlineEvaluationConfigsRequest, options?: RequestOptions): ApiPromise<ListOnlineEvaluationConfigsResponse, OnlineEvaluationConfigs.ListOnlineEvaluationConfigsError>`
- **Wire**: `POST /online-evaluation-configs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListOnlineEvaluationConfigsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `OnlineEvaluationConfigs.ListOnlineEvaluationConfigsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OnlineEvaluationConfigs.ListOnlineEvaluationConfigsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListOnlineEvaluationConfigsResponse` | `listOnlineEvaluationConfigsResponseSchema` | `src/models/list-online-evaluation-configs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updateOnlineEvaluationConfig

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateOnlineEvaluationConfig(request: OnlineEvaluationConfigs.UpdateOnlineEvaluationConfigRequest, options?: RequestOptions): ApiPromise<UpdateOnlineEvaluationConfigResponse, OnlineEvaluationConfigs.UpdateOnlineEvaluationConfigError>`
- **Wire**: `PUT /online-evaluation-configs/{onlineEvaluationConfigId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateOnlineEvaluationConfigResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `OnlineEvaluationConfigs.UpdateOnlineEvaluationConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OnlineEvaluationConfigs.UpdateOnlineEvaluationConfigRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `onlineEvaluationConfigId` | `path` | `string` | yes |
| `body` | `body` | `OnlineEvaluationConfigsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OnlineEvaluationConfigsRequest` | `onlineEvaluationConfigsRequestSchema` | `src/models/online-evaluation-configs-request.ts` |
| `UpdateOnlineEvaluationConfigResponse` | `updateOnlineEvaluationConfigResponseSchema` | `src/models/update-online-evaluation-config-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

