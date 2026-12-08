<!-- Generated file — do not edit; regenerated with the SDK. -->

# Identities — operations

Accessor: `client.identities` · Source: `src/resources/identities.ts` · 35 operations · Request and error types: namespace `Identities`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-bedrock`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### completeResourceTokenAuth

- **Signature**: `completeResourceTokenAuth(request?: Identities.CompleteResourceTokenAuthRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Identities.CompleteResourceTokenAuthError>`
- **Wire**: `POST /identities/CompleteResourceTokenAuth`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.CompleteResourceTokenAuthError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.CompleteResourceTokenAuthRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesCompleteResourceTokenAuthRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesCompleteResourceTokenAuthRequest` | `identitiesCompleteResourceTokenAuthRequestSchema` | `src/models/identities-complete-resource-token-auth-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### createApiKeyCredentialProvider

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createApiKeyCredentialProvider(request?: Identities.CreateApiKeyCredentialProviderRequest, options?: RequestOptions): ApiPromise<CreateApiKeyCredentialProviderResponse, Identities.CreateApiKeyCredentialProviderError>`
- **Wire**: `POST /identities/CreateApiKeyCredentialProvider`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateApiKeyCredentialProviderResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.CreateApiKeyCredentialProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"decryptionFailure"` [400] `DecryptionFailure` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.CreateApiKeyCredentialProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesCreateApiKeyCredentialProviderRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesCreateApiKeyCredentialProviderRequest` | `identitiesCreateApiKeyCredentialProviderRequestSchema` | `src/models/identities-create-api-key-credential-provider-request.ts` |
| `CreateApiKeyCredentialProviderResponse` | `createApiKeyCredentialProviderResponseSchema` | `src/models/create-api-key-credential-provider-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DecryptionFailure` | `decryptionFailureSchema` | `src/models/decryption-failure.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### createConsentPortal

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createConsentPortal(request?: Identities.CreateConsentPortalRequest, options?: RequestOptions): ApiPromise<CreateConsentPortalResponse, Identities.CreateConsentPortalError>`
- **Wire**: `POST /identities/CreateConsentPortal`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateConsentPortalResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.CreateConsentPortalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.CreateConsentPortalRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesCreateConsentPortalRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesCreateConsentPortalRequest` | `identitiesCreateConsentPortalRequestSchema` | `src/models/identities-create-consent-portal-request.ts` |
| `CreateConsentPortalResponse` | `createConsentPortalResponseSchema` | `src/models/create-consent-portal-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### createOauth2CredentialProvider

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createOauth2CredentialProvider(request?: Identities.CreateOauth2CredentialProviderRequest, options?: RequestOptions): ApiPromise<CreateOauth2CredentialProviderResponse, Identities.CreateOauth2CredentialProviderError>`
- **Wire**: `POST /identities/CreateOauth2CredentialProvider`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateOauth2CredentialProviderResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.CreateOauth2CredentialProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"decryptionFailure"` [400] `DecryptionFailure` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.CreateOauth2CredentialProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesCreateOauth2CredentialProviderRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesCreateOauth2CredentialProviderRequest` | `identitiesCreateOauth2CredentialProviderRequestSchema` | `src/models/identities-create-oauth2-credential-provider-request.ts` |
| `CreateOauth2CredentialProviderResponse` | `createOauth2CredentialProviderResponseSchema` | `src/models/create-oauth2-credential-provider-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DecryptionFailure` | `decryptionFailureSchema` | `src/models/decryption-failure.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### createPaymentCredentialProvider

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createPaymentCredentialProvider(request?: Identities.CreatePaymentCredentialProviderRequest, options?: RequestOptions): ApiPromise<CreatePaymentCredentialProviderResponse, Identities.CreatePaymentCredentialProviderError>`
- **Wire**: `POST /identities/CreatePaymentCredentialProvider`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePaymentCredentialProviderResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.CreatePaymentCredentialProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"decryptionFailure"` [400] `DecryptionFailure` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.CreatePaymentCredentialProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesCreatePaymentCredentialProviderRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesCreatePaymentCredentialProviderRequest` | `identitiesCreatePaymentCredentialProviderRequestSchema` | `src/models/identities-create-payment-credential-provider-request.ts` |
| `CreatePaymentCredentialProviderResponse` | `createPaymentCredentialProviderResponseSchema` | `src/models/create-payment-credential-provider-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DecryptionFailure` | `decryptionFailureSchema` | `src/models/decryption-failure.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### createWorkloadIdentity

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createWorkloadIdentity(request?: Identities.CreateWorkloadIdentityRequest, options?: RequestOptions): ApiPromise<CreateWorkloadIdentityResponse, Identities.CreateWorkloadIdentityError>`
- **Wire**: `POST /identities/CreateWorkloadIdentity`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateWorkloadIdentityResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.CreateWorkloadIdentityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.CreateWorkloadIdentityRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesCreateWorkloadIdentityRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesCreateWorkloadIdentityRequest` | `identitiesCreateWorkloadIdentityRequestSchema` | `src/models/identities-create-workload-identity-request.ts` |
| `CreateWorkloadIdentityResponse` | `createWorkloadIdentityResponseSchema` | `src/models/create-workload-identity-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteApiKeyCredentialProvider

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteApiKeyCredentialProvider(request?: Identities.DeleteApiKeyCredentialProviderRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Identities.DeleteApiKeyCredentialProviderError>`
- **Wire**: `POST /identities/DeleteApiKeyCredentialProvider`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.DeleteApiKeyCredentialProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.DeleteApiKeyCredentialProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesDeleteApiKeyCredentialProviderRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesDeleteApiKeyCredentialProviderRequest` | `identitiesDeleteApiKeyCredentialProviderRequestSchema` | `src/models/identities-delete-api-key-credential-provider-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteConsentPortal

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteConsentPortal(request?: Identities.DeleteConsentPortalRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Identities.DeleteConsentPortalError>`
- **Wire**: `POST /identities/DeleteConsentPortal`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.DeleteConsentPortalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.DeleteConsentPortalRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesDeleteConsentPortalRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesDeleteConsentPortalRequest` | `identitiesDeleteConsentPortalRequestSchema` | `src/models/identities-delete-consent-portal-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteOauth2CredentialProvider

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteOauth2CredentialProvider(request?: Identities.DeleteOauth2CredentialProviderRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Identities.DeleteOauth2CredentialProviderError>`
- **Wire**: `POST /identities/DeleteOauth2CredentialProvider`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.DeleteOauth2CredentialProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.DeleteOauth2CredentialProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesDeleteOauth2CredentialProviderRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesDeleteOauth2CredentialProviderRequest` | `identitiesDeleteOauth2CredentialProviderRequestSchema` | `src/models/identities-delete-oauth2-credential-provider-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deletePaymentCredentialProvider

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deletePaymentCredentialProvider(request?: Identities.DeletePaymentCredentialProviderRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Identities.DeletePaymentCredentialProviderError>`
- **Wire**: `POST /identities/DeletePaymentCredentialProvider`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.DeletePaymentCredentialProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.DeletePaymentCredentialProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesDeletePaymentCredentialProviderRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesDeletePaymentCredentialProviderRequest` | `identitiesDeletePaymentCredentialProviderRequestSchema` | `src/models/identities-delete-payment-credential-provider-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### deleteWorkloadIdentity

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteWorkloadIdentity(request?: Identities.DeleteWorkloadIdentityRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Identities.DeleteWorkloadIdentityError>`
- **Wire**: `POST /identities/DeleteWorkloadIdentity`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.DeleteWorkloadIdentityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.DeleteWorkloadIdentityRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesDeleteWorkloadIdentityRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesDeleteWorkloadIdentityRequest` | `identitiesDeleteWorkloadIdentityRequestSchema` | `src/models/identities-delete-workload-identity-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getApiKeyCredentialProvider

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiKeyCredentialProvider(request?: Identities.GetApiKeyCredentialProviderRequest, options?: RequestOptions): ApiPromise<GetApiKeyCredentialProviderResponse, Identities.GetApiKeyCredentialProviderError>`
- **Wire**: `POST /identities/GetApiKeyCredentialProvider`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetApiKeyCredentialProviderResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.GetApiKeyCredentialProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"decryptionFailure"` [400] `DecryptionFailure` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.GetApiKeyCredentialProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesGetApiKeyCredentialProviderRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesGetApiKeyCredentialProviderRequest` | `identitiesGetApiKeyCredentialProviderRequestSchema` | `src/models/identities-get-api-key-credential-provider-request.ts` |
| `GetApiKeyCredentialProviderResponse` | `getApiKeyCredentialProviderResponseSchema` | `src/models/get-api-key-credential-provider-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DecryptionFailure` | `decryptionFailureSchema` | `src/models/decryption-failure.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getConsentPortal

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getConsentPortal(request?: Identities.GetConsentPortalRequest, options?: RequestOptions): ApiPromise<GetConsentPortalResponse, Identities.GetConsentPortalError>`
- **Wire**: `POST /identities/GetConsentPortal`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetConsentPortalResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.GetConsentPortalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.GetConsentPortalRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesGetConsentPortalRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesGetConsentPortalRequest` | `identitiesGetConsentPortalRequestSchema` | `src/models/identities-get-consent-portal-request.ts` |
| `GetConsentPortalResponse` | `getConsentPortalResponseSchema` | `src/models/get-consent-portal-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getOauth2CredentialProvider

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getOauth2CredentialProvider(request?: Identities.GetOauth2CredentialProviderRequest, options?: RequestOptions): ApiPromise<GetOauth2CredentialProviderResponse, Identities.GetOauth2CredentialProviderError>`
- **Wire**: `POST /identities/GetOauth2CredentialProvider`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetOauth2CredentialProviderResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.GetOauth2CredentialProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"decryptionFailure"` [400] `DecryptionFailure` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.GetOauth2CredentialProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesGetOauth2CredentialProviderRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesGetOauth2CredentialProviderRequest` | `identitiesGetOauth2CredentialProviderRequestSchema` | `src/models/identities-get-oauth2-credential-provider-request.ts` |
| `GetOauth2CredentialProviderResponse` | `getOauth2CredentialProviderResponseSchema` | `src/models/get-oauth2-credential-provider-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DecryptionFailure` | `decryptionFailureSchema` | `src/models/decryption-failure.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getPaymentCredentialProvider

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPaymentCredentialProvider(request?: Identities.GetPaymentCredentialProviderRequest, options?: RequestOptions): ApiPromise<GetPaymentCredentialProviderResponse, Identities.GetPaymentCredentialProviderError>`
- **Wire**: `POST /identities/GetPaymentCredentialProvider`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetPaymentCredentialProviderResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.GetPaymentCredentialProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"decryptionFailure"` [400] `DecryptionFailure` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.GetPaymentCredentialProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesGetPaymentCredentialProviderRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesGetPaymentCredentialProviderRequest` | `identitiesGetPaymentCredentialProviderRequestSchema` | `src/models/identities-get-payment-credential-provider-request.ts` |
| `GetPaymentCredentialProviderResponse` | `getPaymentCredentialProviderResponseSchema` | `src/models/get-payment-credential-provider-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DecryptionFailure` | `decryptionFailureSchema` | `src/models/decryption-failure.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getResourceApiKey

- **Signature**: `getResourceApiKey(request?: Identities.GetResourceApiKeyRequest, options?: RequestOptions): ApiPromise<GetResourceApiKeyResponse, Identities.GetResourceApiKeyError>`
- **Wire**: `POST /identities/api-key`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetResourceApiKeyResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.GetResourceApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.GetResourceApiKeyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesApiKeyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesApiKeyRequest` | `identitiesApiKeyRequestSchema` | `src/models/identities-api-key-request.ts` |
| `GetResourceApiKeyResponse` | `getResourceApiKeyResponseSchema` | `src/models/get-resource-api-key-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### getResourceOauth2Token

- **Signature**: `getResourceOauth2Token(request?: Identities.GetResourceOauth2TokenRequest, options?: RequestOptions): ApiPromise<GetResourceOauth2TokenResponse, Identities.GetResourceOauth2TokenError>`
- **Wire**: `POST /identities/oauth2/token`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetResourceOauth2TokenResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.GetResourceOauth2TokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.GetResourceOauth2TokenRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesOauth2TokenRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesOauth2TokenRequest` | `identitiesOauth2TokenRequestSchema` | `src/models/identities-oauth2-token-request.ts` |
| `GetResourceOauth2TokenResponse` | `getResourceOauth2TokenResponseSchema` | `src/models/get-resource-oauth2-token-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### getResourcePaymentToken

- **Signature**: `getResourcePaymentToken(request?: Identities.GetResourcePaymentTokenRequest, options?: RequestOptions): ApiPromise<GetResourcePaymentTokenResponse, Identities.GetResourcePaymentTokenError>`
- **Wire**: `POST /identities/payment/token`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetResourcePaymentTokenResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.GetResourcePaymentTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.GetResourcePaymentTokenRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesPaymentTokenRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesPaymentTokenRequest` | `identitiesPaymentTokenRequestSchema` | `src/models/identities-payment-token-request.ts` |
| `GetResourcePaymentTokenResponse` | `getResourcePaymentTokenResponseSchema` | `src/models/get-resource-payment-token-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### getTokenVault

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getTokenVault(request?: Identities.GetTokenVaultRequest, options?: RequestOptions): ApiPromise<GetTokenVaultResponse, Identities.GetTokenVaultError>`
- **Wire**: `POST /identities/get-token-vault`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetTokenVaultResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.GetTokenVaultError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.GetTokenVaultRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesGetTokenVaultRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesGetTokenVaultRequest` | `identitiesGetTokenVaultRequestSchema` | `src/models/identities-get-token-vault-request.ts` |
| `GetTokenVaultResponse` | `getTokenVaultResponseSchema` | `src/models/get-token-vault-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### getWorkloadAccessToken

- **Signature**: `getWorkloadAccessToken(request?: Identities.GetWorkloadAccessTokenRequest, options?: RequestOptions): ApiPromise<GetWorkloadAccessTokenResponse, Identities.GetWorkloadAccessTokenError>`
- **Wire**: `POST /identities/GetWorkloadAccessToken`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetWorkloadAccessTokenResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.GetWorkloadAccessTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.GetWorkloadAccessTokenRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesGetWorkloadAccessTokenRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesGetWorkloadAccessTokenRequest` | `identitiesGetWorkloadAccessTokenRequestSchema` | `src/models/identities-get-workload-access-token-request.ts` |
| `GetWorkloadAccessTokenResponse` | `getWorkloadAccessTokenResponseSchema` | `src/models/get-workload-access-token-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### getWorkloadAccessTokenForJwt

- **Signature**: `getWorkloadAccessTokenForJwt(request?: Identities.GetWorkloadAccessTokenForJwtRequest, options?: RequestOptions): ApiPromise<GetWorkloadAccessTokenForJwtResponse, Identities.GetWorkloadAccessTokenForJwtError>`
- **Wire**: `POST /identities/GetWorkloadAccessTokenForJWT`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetWorkloadAccessTokenForJwtResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.GetWorkloadAccessTokenForJwtError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.GetWorkloadAccessTokenForJwtRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesGetWorkloadAccessTokenForJwtRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesGetWorkloadAccessTokenForJwtRequest` | `identitiesGetWorkloadAccessTokenForJwtRequestSchema` | `src/models/identities-get-workload-access-token-for-jwt-request.ts` |
| `GetWorkloadAccessTokenForJwtResponse` | `getWorkloadAccessTokenForJwtResponseSchema` | `src/models/get-workload-access-token-for-jwt-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### getWorkloadAccessTokenForUserId

- **Signature**: `getWorkloadAccessTokenForUserId(request?: Identities.GetWorkloadAccessTokenForUserIdRequest, options?: RequestOptions): ApiPromise<GetWorkloadAccessTokenForUserIdResponse, Identities.GetWorkloadAccessTokenForUserIdError>`
- **Wire**: `POST /identities/GetWorkloadAccessTokenForUserId`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetWorkloadAccessTokenForUserIdResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.GetWorkloadAccessTokenForUserIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreValidationException"` [400] `BedrockAgentcoreValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.GetWorkloadAccessTokenForUserIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesGetWorkloadAccessTokenForUserIdRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesGetWorkloadAccessTokenForUserIdRequest` | `identitiesGetWorkloadAccessTokenForUserIdRequestSchema` | `src/models/identities-get-workload-access-token-for-user-id-request.ts` |
| `GetWorkloadAccessTokenForUserIdResponse` | `getWorkloadAccessTokenForUserIdResponseSchema` | `src/models/get-workload-access-token-for-user-id-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreValidationException` | `bedrockAgentcoreValidationExceptionSchema` | `src/models/bedrock-agentcore-validation-exception.ts` |

### getWorkloadIdentity

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getWorkloadIdentity(request?: Identities.GetWorkloadIdentityRequest, options?: RequestOptions): ApiPromise<GetWorkloadIdentityResponse, Identities.GetWorkloadIdentityError>`
- **Wire**: `POST /identities/GetWorkloadIdentity`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetWorkloadIdentityResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.GetWorkloadIdentityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.GetWorkloadIdentityRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesGetWorkloadIdentityRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesGetWorkloadIdentityRequest` | `identitiesGetWorkloadIdentityRequestSchema` | `src/models/identities-get-workload-identity-request.ts` |
| `GetWorkloadIdentityResponse` | `getWorkloadIdentityResponseSchema` | `src/models/get-workload-identity-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listApiKeyCredentialProviders

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listApiKeyCredentialProviders(request?: Identities.ListApiKeyCredentialProvidersRequest, options?: RequestOptions): ApiPromise<ListApiKeyCredentialProvidersResponse, Identities.ListApiKeyCredentialProvidersError>`
- **Wire**: `POST /identities/ListApiKeyCredentialProviders`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListApiKeyCredentialProvidersResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.ListApiKeyCredentialProvidersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.ListApiKeyCredentialProvidersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesListApiKeyCredentialProvidersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesListApiKeyCredentialProvidersRequest` | `identitiesListApiKeyCredentialProvidersRequestSchema` | `src/models/identities-list-api-key-credential-providers-request.ts` |
| `ListApiKeyCredentialProvidersResponse` | `listApiKeyCredentialProvidersResponseSchema` | `src/models/list-api-key-credential-providers-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listConsentPortals

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listConsentPortals(request?: Identities.ListConsentPortalsRequest, options?: RequestOptions): ApiPromise<ListConsentPortalsResponse, Identities.ListConsentPortalsError>`
- **Wire**: `POST /identities/ListConsentPortals`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListConsentPortalsResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.ListConsentPortalsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.ListConsentPortalsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesListConsentPortalsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesListConsentPortalsRequest` | `identitiesListConsentPortalsRequestSchema` | `src/models/identities-list-consent-portals-request.ts` |
| `ListConsentPortalsResponse` | `listConsentPortalsResponseSchema` | `src/models/list-consent-portals-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listOauth2CredentialProviders

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listOauth2CredentialProviders(request?: Identities.ListOauth2CredentialProvidersRequest, options?: RequestOptions): ApiPromise<ListOauth2CredentialProvidersResponse, Identities.ListOauth2CredentialProvidersError>`
- **Wire**: `POST /identities/ListOauth2CredentialProviders`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListOauth2CredentialProvidersResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.ListOauth2CredentialProvidersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.ListOauth2CredentialProvidersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesListOauth2CredentialProvidersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesListOauth2CredentialProvidersRequest` | `identitiesListOauth2CredentialProvidersRequestSchema` | `src/models/identities-list-oauth2-credential-providers-request.ts` |
| `ListOauth2CredentialProvidersResponse` | `listOauth2CredentialProvidersResponseSchema` | `src/models/list-oauth2-credential-providers-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listPaymentCredentialProviders

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPaymentCredentialProviders(request?: Identities.ListPaymentCredentialProvidersRequest, options?: RequestOptions): ApiPromise<ListPaymentCredentialProvidersResponse, Identities.ListPaymentCredentialProvidersError>`
- **Wire**: `POST /identities/ListPaymentCredentialProviders`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListPaymentCredentialProvidersResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.ListPaymentCredentialProvidersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.ListPaymentCredentialProvidersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesListPaymentCredentialProvidersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesListPaymentCredentialProvidersRequest` | `identitiesListPaymentCredentialProvidersRequestSchema` | `src/models/identities-list-payment-credential-providers-request.ts` |
| `ListPaymentCredentialProvidersResponse` | `listPaymentCredentialProvidersResponseSchema` | `src/models/list-payment-credential-providers-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### listWorkloadIdentities

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listWorkloadIdentities(request?: Identities.ListWorkloadIdentitiesRequest, options?: RequestOptions): ApiPromise<ListWorkloadIdentitiesResponse, Identities.ListWorkloadIdentitiesError>`
- **Wire**: `POST /identities/ListWorkloadIdentities`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListWorkloadIdentitiesResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.ListWorkloadIdentitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.ListWorkloadIdentitiesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesListWorkloadIdentitiesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesListWorkloadIdentitiesRequest` | `identitiesListWorkloadIdentitiesRequestSchema` | `src/models/identities-list-workload-identities-request.ts` |
| `ListWorkloadIdentitiesResponse` | `listWorkloadIdentitiesResponseSchema` | `src/models/list-workload-identities-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### resetTokenVaultKeyMaterial

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `resetTokenVaultKeyMaterial(request?: Identities.ResetTokenVaultKeyMaterialRequest, options?: RequestOptions): ApiPromise<ResetTokenVaultKeyMaterialResponse, Identities.ResetTokenVaultKeyMaterialError>`
- **Wire**: `POST /identities/reset-token-vault-key-material`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ResetTokenVaultKeyMaterialResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.ResetTokenVaultKeyMaterialError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.ResetTokenVaultKeyMaterialRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesResetTokenVaultKeyMaterialRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesResetTokenVaultKeyMaterialRequest` | `identitiesResetTokenVaultKeyMaterialRequestSchema` | `src/models/identities-reset-token-vault-key-material-request.ts` |
| `ResetTokenVaultKeyMaterialResponse` | `resetTokenVaultKeyMaterialResponseSchema` | `src/models/reset-token-vault-key-material-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### setTokenVaultCmk

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `setTokenVaultCmk(request?: Identities.SetTokenVaultCmkRequest, options?: RequestOptions): ApiPromise<SetTokenVaultCmkResponse, Identities.SetTokenVaultCmkError>`
- **Wire**: `POST /identities/set-token-vault-cmk`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SetTokenVaultCmkResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.SetTokenVaultCmkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"concurrentModificationException"` [409] `ConcurrentModificationException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.SetTokenVaultCmkRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesSetTokenVaultCmkRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesSetTokenVaultCmkRequest` | `identitiesSetTokenVaultCmkRequestSchema` | `src/models/identities-set-token-vault-cmk-request.ts` |
| `SetTokenVaultCmkResponse` | `setTokenVaultCmkResponseSchema` | `src/models/set-token-vault-cmk-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConcurrentModificationException` | `concurrentModificationExceptionSchema` | `src/models/concurrent-modification-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updateApiKeyCredentialProvider

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateApiKeyCredentialProvider(request?: Identities.UpdateApiKeyCredentialProviderRequest, options?: RequestOptions): ApiPromise<UpdateApiKeyCredentialProviderResponse, Identities.UpdateApiKeyCredentialProviderError>`
- **Wire**: `POST /identities/UpdateApiKeyCredentialProvider`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateApiKeyCredentialProviderResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.UpdateApiKeyCredentialProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"decryptionFailure"` [400] `DecryptionFailure` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.UpdateApiKeyCredentialProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesUpdateApiKeyCredentialProviderRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesUpdateApiKeyCredentialProviderRequest` | `identitiesUpdateApiKeyCredentialProviderRequestSchema` | `src/models/identities-update-api-key-credential-provider-request.ts` |
| `UpdateApiKeyCredentialProviderResponse` | `updateApiKeyCredentialProviderResponseSchema` | `src/models/update-api-key-credential-provider-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DecryptionFailure` | `decryptionFailureSchema` | `src/models/decryption-failure.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateConsentPortal

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateConsentPortal(request?: Identities.UpdateConsentPortalRequest, options?: RequestOptions): ApiPromise<UpdateConsentPortalResponse, Identities.UpdateConsentPortalError>`
- **Wire**: `POST /identities/UpdateConsentPortal`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateConsentPortalResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.UpdateConsentPortalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.UpdateConsentPortalRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesUpdateConsentPortalRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesUpdateConsentPortalRequest` | `identitiesUpdateConsentPortalRequestSchema` | `src/models/identities-update-consent-portal-request.ts` |
| `UpdateConsentPortalResponse` | `updateConsentPortalResponseSchema` | `src/models/update-consent-portal-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

### updateOauth2CredentialProvider

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateOauth2CredentialProvider(request?: Identities.UpdateOauth2CredentialProviderRequest, options?: RequestOptions): ApiPromise<UpdateOauth2CredentialProviderResponse, Identities.UpdateOauth2CredentialProviderError>`
- **Wire**: `POST /identities/UpdateOauth2CredentialProvider`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateOauth2CredentialProviderResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.UpdateOauth2CredentialProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"decryptionFailure"` [400] `DecryptionFailure` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.UpdateOauth2CredentialProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesUpdateOauth2CredentialProviderRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesUpdateOauth2CredentialProviderRequest` | `identitiesUpdateOauth2CredentialProviderRequestSchema` | `src/models/identities-update-oauth2-credential-provider-request.ts` |
| `UpdateOauth2CredentialProviderResponse` | `updateOauth2CredentialProviderResponseSchema` | `src/models/update-oauth2-credential-provider-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DecryptionFailure` | `decryptionFailureSchema` | `src/models/decryption-failure.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updatePaymentCredentialProvider

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updatePaymentCredentialProvider(request?: Identities.UpdatePaymentCredentialProviderRequest, options?: RequestOptions): ApiPromise<UpdatePaymentCredentialProviderResponse, Identities.UpdatePaymentCredentialProviderError>`
- **Wire**: `POST /identities/UpdatePaymentCredentialProvider`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePaymentCredentialProviderResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.UpdatePaymentCredentialProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"decryptionFailure"` [400] `DecryptionFailure` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.UpdatePaymentCredentialProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesUpdatePaymentCredentialProviderRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesUpdatePaymentCredentialProviderRequest` | `identitiesUpdatePaymentCredentialProviderRequestSchema` | `src/models/identities-update-payment-credential-provider-request.ts` |
| `UpdatePaymentCredentialProviderResponse` | `updatePaymentCredentialProviderResponseSchema` | `src/models/update-payment-credential-provider-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DecryptionFailure` | `decryptionFailureSchema` | `src/models/decryption-failure.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateWorkloadIdentity

- **Server**: `defaultAmazonBedrockBrowserProfilesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateWorkloadIdentity(request?: Identities.UpdateWorkloadIdentityRequest, options?: RequestOptions): ApiPromise<UpdateWorkloadIdentityResponse, Identities.UpdateWorkloadIdentityError>`
- **Wire**: `POST /identities/UpdateWorkloadIdentity`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateWorkloadIdentityResponse`
- **Error**: `AmazonBedrockError` with `kind: "api"`, an instance of `Identities.UpdateWorkloadIdentityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"bedrockAgentcoreControlValidationException"` [400] `BedrockAgentcoreControlValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Identities.UpdateWorkloadIdentityRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentitiesUpdateWorkloadIdentityRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentitiesUpdateWorkloadIdentityRequest` | `identitiesUpdateWorkloadIdentityRequestSchema` | `src/models/identities-update-workload-identity-request.ts` |
| `UpdateWorkloadIdentityResponse` | `updateWorkloadIdentityResponseSchema` | `src/models/update-workload-identity-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |
| `BedrockAgentcoreControlValidationException` | `bedrockAgentcoreControlValidationExceptionSchema` | `src/models/bedrock-agentcore-control-validation-exception.ts` |

