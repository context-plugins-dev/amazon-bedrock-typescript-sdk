<!-- Generated file — do not edit; regenerated with the SDK. -->

# ModelCustomization — operations

Accessor: `client.modelCustomization` · Source: `src/resources/model-customization.ts` · 8 operations · Request and error types: namespace `ModelCustomization`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCustomModelDeployment

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createCustomModelDeployment(request?: ModelCustomization.CreateCustomModelDeploymentRequest, options?: RequestOptions): ApiPromise<CreateCustomModelDeploymentResponse, ModelCustomization.CreateCustomModelDeploymentError>`
- **Wire**: `POST /model-customization/custom-model-deployments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCustomModelDeploymentResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ModelCustomization.CreateCustomModelDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [400] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelCustomization.CreateCustomModelDeploymentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ModelCustomizationCustomModelDeploymentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ModelCustomizationCustomModelDeploymentsRequest` | `modelCustomizationCustomModelDeploymentsRequestSchema` | `src/models/model-customization-custom-model-deployments-request.ts` |
| `CreateCustomModelDeploymentResponse` | `createCustomModelDeploymentResponseSchema` | `src/models/create-custom-model-deployment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createModelCustomizationJob

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createModelCustomizationJob(request?: ModelCustomization.CreateModelCustomizationJobRequest, options?: RequestOptions): ApiPromise<CreateModelCustomizationJobResponse, ModelCustomization.CreateModelCustomizationJobError>`
- **Wire**: `POST /model-customization-jobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateModelCustomizationJobResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ModelCustomization.CreateModelCustomizationJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelCustomization.CreateModelCustomizationJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ModelCustomizationJobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ModelCustomizationJobsRequest` | `modelCustomizationJobsRequestSchema` | `src/models/model-customization-jobs-request.ts` |
| `CreateModelCustomizationJobResponse` | `createModelCustomizationJobResponseSchema` | `src/models/create-model-customization-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteCustomModelDeployment

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteCustomModelDeployment(request: ModelCustomization.DeleteCustomModelDeploymentRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ModelCustomization.DeleteCustomModelDeploymentError>`
- **Wire**: `DELETE /model-customization/custom-model-deployments/{customModelDeploymentIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ModelCustomization.DeleteCustomModelDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelCustomization.DeleteCustomModelDeploymentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `customModelDeploymentIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getCustomModelDeployment

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCustomModelDeployment(request: ModelCustomization.GetCustomModelDeploymentRequest, options?: RequestOptions): ApiPromise<GetCustomModelDeploymentResponse, ModelCustomization.GetCustomModelDeploymentError>`
- **Wire**: `GET /model-customization/custom-model-deployments/{customModelDeploymentIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCustomModelDeploymentResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ModelCustomization.GetCustomModelDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelCustomization.GetCustomModelDeploymentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `customModelDeploymentIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCustomModelDeploymentResponse` | `getCustomModelDeploymentResponseSchema` | `src/models/get-custom-model-deployment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getModelCustomizationJob

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getModelCustomizationJob(request: ModelCustomization.GetModelCustomizationJobRequest, options?: RequestOptions): ApiPromise<GetModelCustomizationJobResponse, ModelCustomization.GetModelCustomizationJobError>`
- **Wire**: `GET /model-customization-jobs/{jobIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetModelCustomizationJobResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ModelCustomization.GetModelCustomizationJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelCustomization.GetModelCustomizationJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetModelCustomizationJobResponse` | `getModelCustomizationJobResponseSchema` | `src/models/get-model-customization-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCustomModelDeployments

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listCustomModelDeployments(request?: ModelCustomization.ListCustomModelDeploymentsRequest, options?: RequestOptions): ApiPromise<ListCustomModelDeploymentsResponse, ModelCustomization.ListCustomModelDeploymentsError>`
- **Wire**: `GET /model-customization/custom-model-deployments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCustomModelDeploymentsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ModelCustomization.ListCustomModelDeploymentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelCustomization.ListCustomModelDeploymentsRequest` (9):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `createdBefore` | `query` | `Date` (date-time) | no |
| `createdAfter` | `query` | `Date` (date-time) | no |
| `nameContains` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `sortBy` | `query` | `SortBy` | no |
| `sortOrder` | `query` | `SortOrder` | no |
| `statusEquals` | `query` | `StatusEqualsAmazonBedrockModelCustomizationApi` | no |
| `modelArnEquals` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortBy` | `sortBySchema` | `src/models/sort-by.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `StatusEqualsAmazonBedrockModelCustomizationApi` | `statusEqualsAmazonBedrockModelCustomizationApiSchema` | `src/models/status-equals-amazon-bedrock-model-customization-api.ts` |
| `ListCustomModelDeploymentsResponse` | `listCustomModelDeploymentsResponseSchema` | `src/models/list-custom-model-deployments-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listModelCustomizationJobs

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listModelCustomizationJobs(request?: ModelCustomization.ListModelCustomizationJobsRequest, options?: RequestOptions): ApiPromise<ListModelCustomizationJobsResponse, ModelCustomization.ListModelCustomizationJobsError>`
- **Wire**: `GET /model-customization-jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListModelCustomizationJobsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ModelCustomization.ListModelCustomizationJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelCustomization.ListModelCustomizationJobsRequest` (8):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `creationTimeAfter` | `query` | `Date` (date-time) | no |
| `creationTimeBefore` | `query` | `Date` (date-time) | no |
| `statusEquals` | `query` | `StatusEqualsListModelCustomizationJobs` | no |
| `nameContains` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `sortBy` | `query` | `SortBy` | no |
| `sortOrder` | `query` | `SortOrder` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusEqualsListModelCustomizationJobs` | `statusEqualsListModelCustomizationJobsSchema` | `src/models/status-equals-list-model-customization-jobs.ts` |
| `SortBy` | `sortBySchema` | `src/models/sort-by.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ListModelCustomizationJobsResponse` | `listModelCustomizationJobsResponseSchema` | `src/models/list-model-customization-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateCustomModelDeployment

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCustomModelDeployment(request: ModelCustomization.UpdateCustomModelDeploymentRequest, options?: RequestOptions): ApiPromise<UpdateCustomModelDeploymentResponse, ModelCustomization.UpdateCustomModelDeploymentError>`
- **Wire**: `PATCH /model-customization/custom-model-deployments/{customModelDeploymentIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateCustomModelDeploymentResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `ModelCustomization.UpdateCustomModelDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ModelCustomization.UpdateCustomModelDeploymentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `customModelDeploymentIdentifier` | `path` | `string` | yes |
| `body` | `body` | `ModelCustomizationCustomModelDeploymentsRequestUpdateCustomModelDeployment` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ModelCustomizationCustomModelDeploymentsRequestUpdateCustomModelDeployment` | `modelCustomizationCustomModelDeploymentsRequestUpdateCustomModelDeploymentSchema` | `src/models/model-customization-custom-model-deployments-request-update-custom-model-deployment.ts` |
| `UpdateCustomModelDeploymentResponse` | `updateCustomModelDeploymentResponseSchema` | `src/models/update-custom-model-deployment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

