<!-- Generated file — do not edit; regenerated with the SDK. -->

# Inference — operations

Accessor: `client.inference` · Source: `src/resources/inference.ts` · 2 operations · Request and error types: namespace `Inference`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### invokeModel

- **Server**: `defaultAmazonBedrockAsyncInvokeApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `invokeModel(request: Inference.InvokeModelRequest, options?: RequestOptions): ApiPromise<InvokeModelResponse, Inference.InvokeModelError>`
- **Wire**: `POST /model/{modelId}/invoke`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON string. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InvokeModelResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Inference.InvokeModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"modelErrorException"` [424] `ModelErrorException` · `"modelNotReadyException"` [429] `ModelNotReadyException` · `"modelTimeoutException"` [408] `ModelTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Inference.InvokeModelRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `modelId` | `path` | — | `string` | yes |
| `accept` | `header` | `Accept` | `string` | no |
| `xAmznBedrockTrace` | `header` | `X-Amzn-Bedrock-Trace` | `XAmznBedrockTrace` | no |
| `xAmznBedrockGuardrailIdentifier` | `header` | `X-Amzn-Bedrock-GuardrailIdentifier` | `string` | no |
| `xAmznBedrockGuardrailVersion` | `header` | `X-Amzn-Bedrock-GuardrailVersion` | `string` | no |
| `xAmznBedrockPerformanceConfigLatency` | `header` | `X-Amzn-Bedrock-PerformanceConfig-Latency` | `XAmznBedrockPerformanceConfigLatency` | no |
| `xAmznBedrockServiceTier` | `header` | `X-Amzn-Bedrock-Service-Tier` | `XAmznBedrockServiceTier` | no |
| `xAmznBedrockRequestMetadata` | `header` | `X-Amzn-Bedrock-Request-Metadata` | `string` | no |
| `body` | `body` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmznBedrockTrace` | `xAmznBedrockTraceSchema` | `src/models/xamzn-bedrock-trace.ts` |
| `XAmznBedrockPerformanceConfigLatency` | `xAmznBedrockPerformanceConfigLatencySchema` | `src/models/xamzn-bedrock-performance-config-latency.ts` |
| `XAmznBedrockServiceTier` | `xAmznBedrockServiceTierSchema` | `src/models/xamzn-bedrock-service-tier.ts` |
| `InvokeModelResponse` | `invokeModelResponseSchema` | `src/models/invoke-model-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ModelErrorException` | `modelErrorExceptionSchema` | `src/models/model-error-exception.ts` |
| `ModelNotReadyException` | `modelNotReadyExceptionSchema` | `src/models/model-not-ready-exception.ts` |
| `ModelTimeoutException` | `modelTimeoutExceptionSchema` | `src/models/model-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### invokeModelWithResponseStream

- **Server**: `defaultAmazonBedrockAsyncInvokeApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `invokeModelWithResponseStream(request: Inference.InvokeModelWithResponseStreamRequest, options?: RequestOptions): ApiPromise<InvokeModelWithResponseStreamResponse, Inference.InvokeModelWithResponseStreamError>`
- **Wire**: `POST /model/{modelId}/invoke-with-response-stream`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON string. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InvokeModelWithResponseStreamResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Inference.InvokeModelWithResponseStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"modelErrorException"` [424] `ModelErrorException` · `"modelNotReadyException"` [429] `ModelNotReadyException` · `"modelTimeoutException"` [408] `ModelTimeoutException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Inference.InvokeModelWithResponseStreamRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `modelId` | `path` | — | `string` | yes |
| `xAmznBedrockAccept` | `header` | `X-Amzn-Bedrock-Accept` | `string` | no |
| `xAmznBedrockTrace` | `header` | `X-Amzn-Bedrock-Trace` | `XAmznBedrockTrace` | no |
| `xAmznBedrockGuardrailIdentifier` | `header` | `X-Amzn-Bedrock-GuardrailIdentifier` | `string` | no |
| `xAmznBedrockGuardrailVersion` | `header` | `X-Amzn-Bedrock-GuardrailVersion` | `string` | no |
| `xAmznBedrockPerformanceConfigLatency` | `header` | `X-Amzn-Bedrock-PerformanceConfig-Latency` | `XAmznBedrockPerformanceConfigLatency` | no |
| `xAmznBedrockServiceTier` | `header` | `X-Amzn-Bedrock-Service-Tier` | `XAmznBedrockServiceTier` | no |
| `xAmznBedrockRequestMetadata` | `header` | `X-Amzn-Bedrock-Request-Metadata` | `string` | no |
| `body` | `body` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmznBedrockTrace` | `xAmznBedrockTraceSchema` | `src/models/xamzn-bedrock-trace.ts` |
| `XAmznBedrockPerformanceConfigLatency` | `xAmznBedrockPerformanceConfigLatencySchema` | `src/models/xamzn-bedrock-performance-config-latency.ts` |
| `XAmznBedrockServiceTier` | `xAmznBedrockServiceTierSchema` | `src/models/xamzn-bedrock-service-tier.ts` |
| `InvokeModelWithResponseStreamResponse` | `invokeModelWithResponseStreamResponseSchema` | `src/models/invoke-model-with-response-stream-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ModelErrorException` | `modelErrorExceptionSchema` | `src/models/model-error-exception.ts` |
| `ModelNotReadyException` | `modelNotReadyExceptionSchema` | `src/models/model-not-ready-exception.ts` |
| `ModelTimeoutException` | `modelTimeoutExceptionSchema` | `src/models/model-timeout-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

