<!-- Generated file — do not edit; regenerated with the SDK. -->

# PromptRouters — operations

Accessor: `client.promptRouters` · Source: `src/resources/prompt-routers.ts` · 4 operations · Request and error types: namespace `PromptRouters`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPromptRouter

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createPromptRouter(request?: PromptRouters.CreatePromptRouterRequest, options?: RequestOptions): ApiPromise<CreatePromptRouterResponse, PromptRouters.CreatePromptRouterError>`
- **Wire**: `POST /prompt-routers`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePromptRouterResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `PromptRouters.CreatePromptRouterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PromptRouters.CreatePromptRouterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PromptRoutersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PromptRoutersRequest` | `promptRoutersRequestSchema` | `src/models/prompt-routers-request.ts` |
| `CreatePromptRouterResponse` | `createPromptRouterResponseSchema` | `src/models/create-prompt-router-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deletePromptRouter

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deletePromptRouter(request: PromptRouters.DeletePromptRouterRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, PromptRouters.DeletePromptRouterError>`
- **Wire**: `DELETE /prompt-routers/{promptRouterArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `PromptRouters.DeletePromptRouterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PromptRouters.DeletePromptRouterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `promptRouterArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getPromptRouter

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPromptRouter(request: PromptRouters.GetPromptRouterRequest, options?: RequestOptions): ApiPromise<GetPromptRouterResponse, PromptRouters.GetPromptRouterError>`
- **Wire**: `GET /prompt-routers/{promptRouterArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPromptRouterResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `PromptRouters.GetPromptRouterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PromptRouters.GetPromptRouterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `promptRouterArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPromptRouterResponse` | `getPromptRouterResponseSchema` | `src/models/get-prompt-router-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listPromptRouters

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPromptRouters(request?: PromptRouters.ListPromptRoutersRequest, options?: RequestOptions): ApiPromise<ListPromptRoutersResponse, PromptRouters.ListPromptRoutersError>`
- **Wire**: `GET /prompt-routers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPromptRoutersResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `PromptRouters.ListPromptRoutersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PromptRouters.ListPromptRoutersRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `type` | `query` | `TypeListPromptRouters` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TypeListPromptRouters` | `typeListPromptRoutersSchema` | `src/models/type-list-prompt-routers.ts` |
| `ListPromptRoutersResponse` | `listPromptRoutersResponseSchema` | `src/models/list-prompt-routers-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

