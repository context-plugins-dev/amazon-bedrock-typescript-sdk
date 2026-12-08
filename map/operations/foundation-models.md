<!-- Generated file — do not edit; regenerated with the SDK. -->

# FoundationModels — operations

Accessor: `client.foundationModels` · Source: `src/resources/foundation-models.ts` · 2 operations · Request and error types: namespace `FoundationModels`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getFoundationModel

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getFoundationModel(request: FoundationModels.GetFoundationModelRequest, options?: RequestOptions): ApiPromise<GetFoundationModelResponse, FoundationModels.GetFoundationModelError>`
- **Wire**: `GET /foundation-models/{modelIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetFoundationModelResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `FoundationModels.GetFoundationModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FoundationModels.GetFoundationModelRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `modelIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetFoundationModelResponse` | `getFoundationModelResponseSchema` | `src/models/get-foundation-model-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listFoundationModels

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listFoundationModels(request?: FoundationModels.ListFoundationModelsRequest, options?: RequestOptions): ApiPromise<ListFoundationModelsResponse, FoundationModels.ListFoundationModelsError>`
- **Wire**: `GET /foundation-models`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListFoundationModelsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `FoundationModels.ListFoundationModelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FoundationModels.ListFoundationModelsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `byProvider` | `query` | `string` | no |
| `byCustomizationType` | `query` | `ByCustomizationType` | no |
| `byOutputModality` | `query` | `ByOutputModality` | no |
| `byInferenceType` | `query` | `ByInferenceType` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ByCustomizationType` | `byCustomizationTypeSchema` | `src/models/by-customization-type.ts` |
| `ByOutputModality` | `byOutputModalitySchema` | `src/models/by-output-modality.ts` |
| `ByInferenceType` | `byInferenceTypeSchema` | `src/models/by-inference-type.ts` |
| `ListFoundationModelsResponse` | `listFoundationModelsResponseSchema` | `src/models/list-foundation-models-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

