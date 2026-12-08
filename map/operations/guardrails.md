<!-- Generated file — do not edit; regenerated with the SDK. -->

# Guardrails — operations

Accessor: `client.guardrails` · Source: `src/resources/guardrails.ts` · 6 operations · Request and error types: namespace `Guardrails`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createGuardrail

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createGuardrail(request?: Guardrails.CreateGuardrailRequest, options?: RequestOptions): ApiPromise<CreateGuardrailResponse, Guardrails.CreateGuardrailError>`
- **Wire**: `POST /guardrails`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateGuardrailResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Guardrails.CreateGuardrailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Guardrails.CreateGuardrailRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GuardrailsRequestCreateGuardrail` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GuardrailsRequestCreateGuardrail` | `guardrailsRequestCreateGuardrailSchema` | `src/models/guardrails-request-create-guardrail.ts` |
| `CreateGuardrailResponse` | `createGuardrailResponseSchema` | `src/models/create-guardrail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createGuardrailVersion

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createGuardrailVersion(request: Guardrails.CreateGuardrailVersionRequest, options?: RequestOptions): ApiPromise<CreateGuardrailVersionResponse, Guardrails.CreateGuardrailVersionError>`
- **Wire**: `POST /guardrails/{guardrailIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateGuardrailVersionResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Guardrails.CreateGuardrailVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Guardrails.CreateGuardrailVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `guardrailIdentifier` | `path` | `string` | yes |
| `body` | `body` | `GuardrailsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GuardrailsRequest` | `guardrailsRequestSchema` | `src/models/guardrails-request.ts` |
| `CreateGuardrailVersionResponse` | `createGuardrailVersionResponseSchema` | `src/models/create-guardrail-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteGuardrail

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteGuardrail(request: Guardrails.DeleteGuardrailRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Guardrails.DeleteGuardrailError>`
- **Wire**: `DELETE /guardrails/{guardrailIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Guardrails.DeleteGuardrailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Guardrails.DeleteGuardrailRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `guardrailIdentifier` | `path` | `string` | yes |
| `guardrailVersion` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getGuardrail

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getGuardrail(request: Guardrails.GetGuardrailRequest, options?: RequestOptions): ApiPromise<GetGuardrailResponse, Guardrails.GetGuardrailError>`
- **Wire**: `GET /guardrails/{guardrailIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetGuardrailResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Guardrails.GetGuardrailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Guardrails.GetGuardrailRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `guardrailIdentifier` | `path` | `string` | yes |
| `guardrailVersion` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetGuardrailResponse` | `getGuardrailResponseSchema` | `src/models/get-guardrail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listGuardrails

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listGuardrails(request?: Guardrails.ListGuardrailsRequest, options?: RequestOptions): ApiPromise<ListGuardrailsResponse, Guardrails.ListGuardrailsError>`
- **Wire**: `GET /guardrails`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListGuardrailsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Guardrails.ListGuardrailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Guardrails.ListGuardrailsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `guardrailIdentifier` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListGuardrailsResponse` | `listGuardrailsResponseSchema` | `src/models/list-guardrails-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateGuardrail

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateGuardrail(request: Guardrails.UpdateGuardrailRequest, options?: RequestOptions): ApiPromise<UpdateGuardrailResponse, Guardrails.UpdateGuardrailError>`
- **Wire**: `PUT /guardrails/{guardrailIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateGuardrailResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Guardrails.UpdateGuardrailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Guardrails.UpdateGuardrailRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `guardrailIdentifier` | `path` | `string` | yes |
| `body` | `body` | `GuardrailsRequestUpdateGuardrail` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GuardrailsRequestUpdateGuardrail` | `guardrailsRequestUpdateGuardrailSchema` | `src/models/guardrails-request-update-guardrail.ts` |
| `UpdateGuardrailResponse` | `updateGuardrailResponseSchema` | `src/models/update-guardrail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

