<!-- Generated file — do not edit; regenerated with the SDK. -->

# CapacityProviders — operations

Accessor: `client.capacityProviders` · Source: `src/resources/capacity-providers.ts` · 5 operations · Request and error types: namespace `CapacityProviders`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCapacityProvider

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createCapacityProvider(request?: CapacityProviders.CreateCapacityProviderRequest, options?: RequestOptions): ApiPromise<CreateCapacityProviderOutput, CapacityProviders.CreateCapacityProviderError>`
- **Wire**: `PUT /capacity-providers`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCapacityProviderOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `CapacityProviders.CreateCapacityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CapacityProviders.CreateCapacityProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CapacityProvidersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CapacityProvidersRequest` | `capacityProvidersRequestSchema` | `src/models/capacity-providers-request.ts` |
| `CreateCapacityProviderOutput` | `createCapacityProviderOutputSchema` | `src/models/create-capacity-provider-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteCapacityProvider

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteCapacityProvider(request: CapacityProviders.DeleteCapacityProviderRequest, options?: RequestOptions): ApiPromise<DeleteCapacityProviderOutput, CapacityProviders.DeleteCapacityProviderError>`
- **Wire**: `DELETE /capacity-providers/{capacityProviderId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteCapacityProviderOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `CapacityProviders.DeleteCapacityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CapacityProviders.DeleteCapacityProviderRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `capacityProviderId` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteCapacityProviderOutput` | `deleteCapacityProviderOutputSchema` | `src/models/delete-capacity-provider-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getCapacityProvider

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCapacityProvider(request: CapacityProviders.GetCapacityProviderRequest, options?: RequestOptions): ApiPromise<GetCapacityProviderOutput, CapacityProviders.GetCapacityProviderError>`
- **Wire**: `GET /capacity-providers/{capacityProviderId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCapacityProviderOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `CapacityProviders.GetCapacityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CapacityProviders.GetCapacityProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `capacityProviderId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCapacityProviderOutput` | `getCapacityProviderOutputSchema` | `src/models/get-capacity-provider-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listCapacityProviders

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listCapacityProviders(request?: CapacityProviders.ListCapacityProvidersRequest, options?: RequestOptions): ApiPromise<ListCapacityProvidersOutput, CapacityProviders.ListCapacityProvidersError>`
- **Wire**: `POST /capacity-providers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCapacityProvidersOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `CapacityProviders.ListCapacityProvidersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CapacityProviders.ListCapacityProvidersRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCapacityProvidersOutput` | `listCapacityProvidersOutputSchema` | `src/models/list-capacity-providers-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updateCapacityProvider

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCapacityProvider(request: CapacityProviders.UpdateCapacityProviderRequest, options?: RequestOptions): ApiPromise<UpdateCapacityProviderOutput, CapacityProviders.UpdateCapacityProviderError>`
- **Wire**: `PUT /capacity-providers/{capacityProviderId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateCapacityProviderOutput`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `CapacityProviders.UpdateCapacityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CapacityProviders.UpdateCapacityProviderRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `capacityProviderId` | `path` | `string` | yes |
| `body` | `body` | `CapacityProvidersRequestUpdateCapacityProvider` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CapacityProvidersRequestUpdateCapacityProvider` | `capacityProvidersRequestUpdateCapacityProviderSchema` | `src/models/capacity-providers-request-update-capacity-provider.ts` |
| `UpdateCapacityProviderOutput` | `updateCapacityProviderOutputSchema` | `src/models/update-capacity-provider-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

