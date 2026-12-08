<!-- Generated file — do not edit; regenerated with the SDK. -->

# Enforcedguardrailsconfiguration — operations

Accessor: `client.enforcedguardrailsconfiguration` · Source: `src/resources/enforcedguardrailsconfiguration.ts` · 3 operations · Request and error types: namespace `Enforcedguardrailsconfiguration`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteEnforcedGuardrailConfiguration

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteEnforcedGuardrailConfiguration(request: Enforcedguardrailsconfiguration.DeleteEnforcedGuardrailConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Enforcedguardrailsconfiguration.DeleteEnforcedGuardrailConfigurationError>`
- **Wire**: `DELETE /enforcedGuardrailsConfiguration/{configId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Enforcedguardrailsconfiguration.DeleteEnforcedGuardrailConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Enforcedguardrailsconfiguration.DeleteEnforcedGuardrailConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `configId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listEnforcedGuardrailsConfiguration

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listEnforcedGuardrailsConfiguration(request?: Enforcedguardrailsconfiguration.ListEnforcedGuardrailsConfigurationRequest, options?: RequestOptions): ApiPromise<ListEnforcedGuardrailsConfigurationResponse, Enforcedguardrailsconfiguration.ListEnforcedGuardrailsConfigurationError>`
- **Wire**: `GET /enforcedGuardrailsConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEnforcedGuardrailsConfigurationResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Enforcedguardrailsconfiguration.ListEnforcedGuardrailsConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Enforcedguardrailsconfiguration.ListEnforcedGuardrailsConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEnforcedGuardrailsConfigurationResponse` | `listEnforcedGuardrailsConfigurationResponseSchema` | `src/models/list-enforced-guardrails-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### putEnforcedGuardrailConfiguration

- **Server**: `defaultAmazonBedrockAdvancedPromptOptimizationJobsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putEnforcedGuardrailConfiguration(request?: Enforcedguardrailsconfiguration.PutEnforcedGuardrailConfigurationRequest, options?: RequestOptions): ApiPromise<PutEnforcedGuardrailConfigurationResponse, Enforcedguardrailsconfiguration.PutEnforcedGuardrailConfigurationError>`
- **Wire**: `PUT /enforcedGuardrailsConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutEnforcedGuardrailConfigurationResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Enforcedguardrailsconfiguration.PutEnforcedGuardrailConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [400] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Enforcedguardrailsconfiguration.PutEnforcedGuardrailConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EnforcedGuardrailsConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EnforcedGuardrailsConfigurationRequest` | `enforcedGuardrailsConfigurationRequestSchema` | `src/models/enforced-guardrails-configuration-request.ts` |
| `PutEnforcedGuardrailConfigurationResponse` | `putEnforcedGuardrailConfigurationResponseSchema` | `src/models/put-enforced-guardrail-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

