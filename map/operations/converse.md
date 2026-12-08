<!-- Generated file — do not edit; regenerated with the SDK. -->

# Converse — operations

Accessor: `client.converse` · Source: `src/resources/converse.ts` · 2 operations · Request and error types: namespace `Converse`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### converse

- **Server**: `defaultAmazonBedrockAsyncInvokeApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `converse(request: Converse.ConverseRequest, options?: RequestOptions): ApiPromise<ConverseResponse, Converse.ConverseError>`
- **Wire**: `POST /model/{modelId}/converse`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConverseResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Converse.ConverseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"modelErrorException"` [424] `ModelErrorException` · `"modelNotReadyException"` [429] `ModelNotReadyException` · `"modelTimeoutException"` [408] `ModelTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Converse.ConverseRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `modelId` | `path` | `string` | yes |
| `body` | `body` | `ModelConverseRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ModelConverseRequest` | `modelConverseRequestSchema` | `src/models/model-converse-request.ts` |
| `ConverseResponse` | `converseResponseSchema` | `src/models/converse-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ModelErrorException` | `modelErrorExceptionSchema` | `src/models/model-error-exception.ts` |
| `ModelNotReadyException` | `modelNotReadyExceptionSchema` | `src/models/model-not-ready-exception.ts` |
| `ModelTimeoutException` | `modelTimeoutExceptionSchema` | `src/models/model-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### converseStream

- **Server**: `defaultAmazonBedrockAsyncInvokeApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `converseStream(request: Converse.ConverseStreamRequest, options?: RequestOptions): ApiPromise<ConverseStreamResponse, Converse.ConverseStreamError>`
- **Wire**: `POST /model/{modelId}/converse-stream`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConverseStreamResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Converse.ConverseStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"modelErrorException"` [424] `ModelErrorException` · `"modelNotReadyException"` [429] `ModelNotReadyException` · `"modelTimeoutException"` [408] `ModelTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Converse.ConverseStreamRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `modelId` | `path` | `string` | yes |
| `body` | `body` | `ModelConverseStreamRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ModelConverseStreamRequest` | `modelConverseStreamRequestSchema` | `src/models/model-converse-stream-request.ts` |
| `ConverseStreamResponse` | `converseStreamResponseSchema` | `src/models/converse-stream-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ModelErrorException` | `modelErrorExceptionSchema` | `src/models/model-error-exception.ts` |
| `ModelNotReadyException` | `modelNotReadyExceptionSchema` | `src/models/model-not-ready-exception.ts` |
| `ModelTimeoutException` | `modelTimeoutExceptionSchema` | `src/models/model-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

