<!-- Generated file — do not edit; regenerated with the SDK. -->

# Registries — operations

Accessor: `client.registries` · Source: `src/resources/registries.ts` · 5 operations · Request and error types: namespace `Registries`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRegistry

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createRegistry(request?: Registries.CreateRegistryRequest, options?: RequestOptions): ApiPromise<CreateRegistryResponse, Registries.CreateRegistryError>`
- **Wire**: `POST /registries`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRegistryResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Registries.CreateRegistryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registries.CreateRegistryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RegistriesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RegistriesRequest` | `registriesRequestSchema` | `src/models/registries-request.ts` |
| `CreateRegistryResponse` | `createRegistryResponseSchema` | `src/models/create-registry-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteRegistry

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteRegistry(request: Registries.DeleteRegistryRequest, options?: RequestOptions): ApiPromise<DeleteRegistryResponse, Registries.DeleteRegistryError>`
- **Wire**: `DELETE /registries/{registryId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteRegistryResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Registries.DeleteRegistryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registries.DeleteRegistryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `registryId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteRegistryResponse` | `deleteRegistryResponseSchema` | `src/models/delete-registry-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getRegistry

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRegistry(request: Registries.GetRegistryRequest, options?: RequestOptions): ApiPromise<GetRegistryResponse, Registries.GetRegistryError>`
- **Wire**: `GET /registries/{registryId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRegistryResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Registries.GetRegistryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registries.GetRegistryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `registryId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRegistryResponse` | `getRegistryResponseSchema` | `src/models/get-registry-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listRegistries

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRegistries(request?: Registries.ListRegistriesRequest, options?: RequestOptions): ApiPromise<ListRegistriesResponse, Registries.ListRegistriesError>`
- **Wire**: `GET /registries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRegistriesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Registries.ListRegistriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registries.ListRegistriesRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `status` | `query` | `StatusListRegistries` | no |
| `authorizerType` | `query` | `AuthorizerTypeListRegistries` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListRegistries` | `statusListRegistriesSchema` | `src/models/status-list-registries.ts` |
| `AuthorizerTypeListRegistries` | `authorizerTypeListRegistriesSchema` | `src/models/authorizer-type-list-registries.ts` |
| `ListRegistriesResponse` | `listRegistriesResponseSchema` | `src/models/list-registries-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updateRegistry

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateRegistry(request: Registries.UpdateRegistryRequest, options?: RequestOptions): ApiPromise<UpdateRegistryResponse, Registries.UpdateRegistryError>`
- **Wire**: `PATCH /registries/{registryId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRegistryResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Registries.UpdateRegistryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Registries.UpdateRegistryRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `registryId` | `path` | `string` | yes |
| `body` | `body` | `RegistriesRequestUpdateRegistry` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RegistriesRequestUpdateRegistry` | `registriesRequestUpdateRegistrySchema` | `src/models/registries-request-update-registry.ts` |
| `UpdateRegistryResponse` | `updateRegistryResponseSchema` | `src/models/update-registry-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

