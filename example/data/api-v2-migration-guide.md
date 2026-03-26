API v2 Migration Guide
======================

**Version:** 2.0.0
**Last Updated:** March 15, 2026
**Effective Date:** April 1, 2026
**Status:** Production Ready

# Table of Contents

1. [Executive Summary](#executive-summary)
2. [Migration Timeline & Strategy](#migration-timeline--strategy)
3. [Authentication & Authorization](#authentication--authorization)
4. [API Endpoints Reference](#api-endpoints-reference)
5. [Rate Limiting & Quotas](#rate-limiting--quotas)
6. [Pagination Strategies](#pagination-strategies)
7. [Error Handling & Response Formats](#error-handling--response-formats)
8. [Webhook System](#webhook-system)
9. [Data Models & Schemas](#data-models--schemas)
10. [SDK Migration Guide](#sdk-migration-guide)
11. [Testing & Validation](#testing--validation)
12. [Performance Optimization](#performance-optimization)
13. [Security Best Practices](#security-best-practices)
14. [Compliance & Legal](#compliance--legal)
15. [Troubleshooting & Support](#troubleshooting--support)

---

# Executive Summary

Welcome to the API v2 Migration Guide. This comprehensive document is designed to help you successfully transition from our legacy v1 API to the modernized v2 platform. The new API represents a complete architectural overhaul, incorporating industry best practices, improved performance characteristics, and enhanced developer experience.

## Why Migrate?

The v2 API offers significant advantages:

- **Performance improvements**: 40% reduction in average response time
- **Enhanced security**: Modern authentication with JWT and OAuth 2.1 support
- **Better reliability**: 99.99% uptime SLA (up from 99.9%)
- **Improved developer experience**: Comprehensive SDKs, better error messages, and extensive documentation
- **Future-proof architecture**: GraphQL support, field selection, and versioned schemas
- **Cost efficiency**: Optimized data transfer reduces bandwidth costs by 25%

## Migration Overview

The migration from v1 to v2 involves several key areas:

1. **Authentication changes**: Transition from API keys to JWT-based authentication
2. **Endpoint restructuring**: RESTful consistency improvements
3. **Payload format updates**: Standardized request/response schemas
4. **Rate limiting modernization**: IETF-compliant headers and policies
5. **Error handling improvements**: RFC 7807 Problem Details format
6. **Webhook enhancements**: Event-driven architecture with delivery guarantees

## Timeline

- **March 15, 2026**: v2 API enters production, parallel run begins
- **April 1, 2026**: v1 deprecation warnings start appearing
- **June 30, 2026**: v1 API enters sunset period (read-only mode)
- **September 30, 2026**: v1 API fully decommissioned

We recommend beginning migration immediately to take advantage of the extended parallel run period.

---

# Migration Timeline & Strategy

## Phased Migration Approach

We recommend a phased migration strategy to minimize risk and ensure business continuity:

### Phase 1: Preparation (Weeks 1-2)

1. **Audit current API usage**
   - Identify all v1 API endpoints in use
   - Document integration points and dependencies
   - Review current error handling and retry logic

2. **Set up development environment**
   - Obtain v2 API credentials from the developer portal
   - Install latest SDK versions (v3.0+)
   - Configure test environment with v2 endpoints

3. **Review breaking changes**
   - Read this migration guide thoroughly
   - Identify impacted code paths
   - Plan refactoring approach

### Phase 2: Development (Weeks 3-6)

1. **Implement authentication changes**
   - Replace X-API-Key with JWT tokens
   - Implement token refresh logic
   - Add secure credential storage

2. **Update endpoint calls**
   - Migrate to new endpoint paths
   - Update request payload structures
   - Handle new response formats

3. **Refactor pagination logic**
   - Replace offset-based with cursor-based pagination
   - Update page traversal code
   - Handle cursor expiration

4. **Update error handling**
   - Parse new error response format (RFC 7807)
   - Implement appropriate retry strategies
   - Add detailed logging for debugging

### Phase 3: Testing (Weeks 7-8)

1. **Unit testing**
   - Test individual API integration functions
   - Mock API responses for consistent testing
   - Verify error handling coverage

2. **Integration testing**
   - Test end-to-end workflows
   - Validate data integrity across API calls
   - Test edge cases and error conditions

3. **Performance testing**
   - Benchmark API response times
   - Test rate limit handling
   - Validate timeout and retry logic

### Phase 4: Staging Deployment (Week 9)

1. **Deploy to staging environment**
2. **Run smoke tests**
3. **Monitor logs and metrics**
4. **Perform user acceptance testing**

### Phase 5: Production Deployment (Week 10+)

1. **Gradual rollout** using feature flags or canary deployment
2. **Monitor error rates and performance metrics**
3. **Be prepared to rollback if issues arise**
4. **Complete migration and decommission v1 integration**

## Migration Checklist

Use this checklist to track your migration progress:

- [ ] Reviewed complete migration guide
- [ ] Identified all v1 API usage in codebase
- [ ] Obtained v2 API credentials
- [ ] Installed SDK v3.0 or higher
- [ ] Updated authentication to JWT
- [ ] Implemented token refresh logic
- [ ] Migrated all endpoint calls to v2 paths
- [ ] Updated request/response payload parsing
- [ ] Replaced offset pagination with cursor pagination
- [ ] Updated error handling for RFC 7807 format
- [ ] Updated webhook payload parsing
- [ ] Removed deprecated endpoint calls
- [ ] Updated rate limit header parsing
- [ ] Completed unit testing
- [ ] Completed integration testing
- [ ] Deployed to staging environment
- [ ] Performed user acceptance testing
- [ ] Deployed to production
- [ ] Monitored production metrics for 48 hours
- [ ] Decommissioned v1 integration code

---

# Authentication & Authorization

Authentication is the most significant area of change in v2. The new system provides enhanced security, better token lifecycle management, and support for modern authentication flows.

## Authentication Architecture Overview

The v2 API uses a JWT (JSON Web Token) based authentication system, replacing the legacy API key mechanism. This provides several advantages:

- **Stateless authentication**: No server-side session storage required
- **Token expiration**: Automatic expiry reduces credential theft risk
- **Claims-based authorization**: Fine-grained permission control
- **Refresh token support**: Long-lived sessions without credential re-entry
- **Multi-factor authentication compatibility**: Enhanced security options

## Breaking Change: X-API-Key Header Removal

**CRITICAL BREAKING CHANGE:** The X-API-Key header is no longer accepted in v2. All requests must use the Authorization header with a Bearer token.

### v1 Authentication (Deprecated)

```http
GET /v1/users HTTP/1.1
Host: api.example.com
X-API-Key: sk_live_EXAMPLE_KEY_REDACTED
```

### v2 Authentication (Required)

```http
GET /v2/users HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Migration action required:** Update all API client code to use the Authorization header instead of X-API-Key.

## Obtaining JWT Tokens

To obtain a JWT token, call the new `/auth/token` endpoint with your existing API credentials:

```http
POST /auth/token HTTP/1.1
Host: api.example.com
Content-Type: application/json

{
  "client_id": "your_client_id",
  "client_secret": "your_client_secret",
  "grant_type": "client_credentials"
}
```

### Successful Response

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJjbGllbnRfMTIzIiwiaWF0IjoxNjQ2MDY0MDAwLCJleHAiOjE2NDYwNjc2MDB9.signature",
  "token_type": "Bearer",
  "expires_in": 3600,
  "refresh_token": "rt_1234567890abcdef",
  "scope": "read write"
}
```

### Token Fields Explained

| Field | Type | Description |
|-------|------|-------------|
| `access_token` | string | The JWT token to use in Authorization header |
| `token_type` | string | Always "Bearer" for JWT tokens |
| `expires_in` | integer | Token lifetime in seconds (default: 3600 = 1 hour) |
| `refresh_token` | string | Long-lived token for obtaining new access tokens |
| `scope` | string | Space-separated list of granted permissions |

## Token Lifecycle Management

Access tokens expire after 1 hour by default. Implement token refresh logic to maintain continuous API access:

### Refresh Token Flow

```http
POST /auth/token HTTP/1.1
Host: api.example.com
Content-Type: application/json

{
  "grant_type": "refresh_token",
  "refresh_token": "rt_1234567890abcdef",
  "client_id": "your_client_id"
}
```

### Best Practices for Token Management

1. **Store tokens securely**: Use encrypted storage, never commit tokens to version control
2. **Implement proactive refresh**: Refresh tokens before expiry (e.g., at 50 minutes)
3. **Handle refresh failures**: Re-authenticate with client credentials if refresh fails
4. **Rotate refresh tokens**: The response includes a new refresh token; invalidate the old one
5. **Monitor token metrics**: Track token refresh rates and failure patterns

### SDK Token Handling

If you use our official SDKs (v3.0+), token lifecycle management is handled automatically:

**Node.js SDK Example**

```javascript
const { ApiClient } = require('@example/api-sdk');

const client = new ApiClient({
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
  // Token refresh happens automatically
});

// The SDK handles token expiry and refresh transparently
const users = await client.users.list();
```

**Python SDK Example**

```python
from example_api_sdk import ApiClient

client = ApiClient(
    client_id=os.getenv("CLIENT_ID"),
    client_secret=os.getenv("CLIENT_SECRET")
)

# Token lifecycle managed by SDK
users = client.users.list()
```

**Manual Token Management Example (Node.js)**

If you're making direct HTTP requests without an SDK:

```javascript
class TokenManager {
  constructor(clientId, clientSecret) {
    this.clientId = clientId;
    this.clientSecret = clientSecret;
    this.accessToken = null;
    this.refreshToken = null;
    this.expiresAt = null;
  }

  async authenticate() {
    const response = await fetch('https://api.example.com/auth/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client_id: this.clientId,
        client_secret: this.clientSecret,
        grant_type: 'client_credentials'
      })
    });

    const data = await response.json();
    this.accessToken = data.access_token;
    this.refreshToken = data.refresh_token;
    this.expiresAt = Date.now() + (data.expires_in * 1000);
  }

  async getAccessToken() {
    // Refresh if token expires in less than 5 minutes
    if (!this.accessToken || Date.now() > this.expiresAt - 300000) {
      await this.refresh();
    }
    return this.accessToken;
  }

  async refresh() {
    if (!this.refreshToken) {
      await this.authenticate();
      return;
    }

    try {
      const response = await fetch('https://api.example.com/auth/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grant_type: 'refresh_token',
          refresh_token: this.refreshToken,
          client_id: this.clientId
        })
      });

      const data = await response.json();
      this.accessToken = data.access_token;
      this.refreshToken = data.refresh_token;
      this.expiresAt = Date.now() + (data.expires_in * 1000);
    } catch (error) {
      // Fallback to full authentication on refresh failure
      await this.authenticate();
    }
  }
}

// Usage
const tokenManager = new TokenManager(
  process.env.CLIENT_ID,
  process.env.CLIENT_SECRET
);

async function makeApiCall(endpoint) {
  const token = await tokenManager.getAccessToken();
  const response = await fetch(`https://api.example.com${endpoint}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  return response.json();
}
```

## OAuth 2.1 Support (Advanced)

For applications requiring user-delegated access (e.g., third-party integrations), v2 supports OAuth 2.1:

### Authorization Code Flow

1. **Redirect user to authorization endpoint**

```
https://api.example.com/oauth/authorize?
  client_id=your_client_id&
  redirect_uri=https://yourapp.com/callback&
  response_type=code&
  scope=read+write&
  state=random_state_string
```

2. **User authorizes your application**
3. **Receive authorization code at redirect URI**
4. **Exchange code for tokens**

```http
POST /oauth/token HTTP/1.1
Host: api.example.com
Content-Type: application/json

{
  "grant_type": "authorization_code",
  "code": "auth_code_received",
  "client_id": "your_client_id",
  "client_secret": "your_client_secret",
  "redirect_uri": "https://yourapp.com/callback"
}
```

### PKCE (Proof Key for Code Exchange)

For public clients (mobile/SPA apps), use PKCE:

1. Generate code verifier: `base64url(random(32 bytes))`
2. Compute code challenge: `base64url(SHA256(code_verifier))`
3. Include challenge in authorization request
4. Include verifier in token exchange

This prevents authorization code interception attacks.

## Scopes and Permissions

The v2 API uses granular scopes for fine-grained access control:

| Scope | Description |
|-------|-------------|
| `users:read` | Read user data |
| `users:write` | Create and update users |
| `users:delete` | Delete users |
| `organizations:read` | Read organization data |
| `organizations:write` | Manage organizations |
| `billing:read` | View billing information |
| `billing:write` | Modify billing settings |
| `webhooks:manage` | Configure webhooks |
| `admin:full` | Full administrative access |

Request only the scopes your application needs. Users see the requested permissions during OAuth authorization.

## Security Recommendations

1. **Use HTTPS exclusively**: Never send tokens over unencrypted connections
2. **Implement token rotation**: Regularly rotate client secrets (quarterly recommended)
3. **Monitor authentication logs**: Watch for unusual authentication patterns
4. **Use environment variables**: Never hardcode credentials in source code
5. **Implement rate limiting**: Prevent brute force attacks on token endpoints
6. **Enable MFA for admin accounts**: Require multi-factor authentication for sensitive operations
7. **Use short-lived tokens**: Prefer shorter token lifetimes for high-security environments
8. **Validate JWT signatures**: Always verify token signatures before trusting claims
9. **Check token expiration**: Reject expired tokens immediately
10. **Sanitize redirect URIs**: Prevent open redirect vulnerabilities in OAuth flows

## Migration FAQ

**Q: Can I use both v1 API keys and v2 JWT tokens during migration?**
A: Yes, during the parallel run period (until June 30, 2026), you can use v1 API keys with v1 endpoints and v2 JWTs with v2 endpoints. However, you cannot use v1 API keys with v2 endpoints.

**Q: What happens to my existing API keys?**
A: Your v1 API keys remain valid for v1 endpoints until September 30, 2026. To use v2 endpoints, obtain JWT tokens using your client credentials.

**Q: How do I obtain client credentials for JWT authentication?**
A: Log in to the developer portal at https://developers.example.com, navigate to API Credentials, and generate new v2 credentials. Each application should have dedicated credentials.

**Q: Can I reuse the same JWT token across multiple servers?**
A: Yes, JWT tokens are stateless and can be shared across servers. However, store them securely and implement proper token rotation.

**Q: What if my token refresh fails?**
A: If a refresh token is invalid or expired, fall back to full re-authentication using client credentials. The SDK handles this automatically.

**Q: Are there rate limits on the token endpoint?**
A: Yes, the `/auth/token` endpoint has a limit of 100 requests per minute per client. Implement proper token caching to avoid hitting this limit.

---

# API Endpoints Reference

The v2 API provides a comprehensive set of RESTful endpoints for managing users, organizations, billing, and more. This section documents all available endpoints, request/response formats, and migration notes.

## Base URL

All v2 API requests use the following base URL:

```
https://api.example.com/v2
```

## Endpoint Categories

- [Users](#users-endpoints)
- [Organizations](#organizations-endpoints)
- [Billing](#billing-endpoints)
- [Webhooks](#webhooks-endpoints)
- [Health & Status](#health--status-endpoints)

---

## Users Endpoints

### List Users

Retrieve a paginated list of users.

**Endpoint:** `GET /v2/users`

**Authentication:** Required (scope: `users:read`)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `cursor` | string | No | Pagination cursor from previous response |
| `limit` | integer | No | Number of results per page (max: 100, default: 20) |
| `filter[status]` | string | No | Filter by user status: `active`, `inactive`, `suspended` |
| `filter[role]` | string | No | Filter by role: `admin`, `member`, `guest` |
| `sort` | string | No | Sort field: `created_at`, `updated_at`, `email` (prefix with `-` for descending) |
| `fields` | string | No | Comma-separated list of fields to include in response |

**Example Request:**

```http
GET /v2/users?limit=50&filter[status]=active&sort=-created_at HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response:**

```json
{
  "data": [
    {
      "id": "usr_1234567890",
      "email": "alice@example.com",
      "name": "Alice Johnson",
      "role": "admin",
      "status": "active",
      "created_at": "2026-01-15T10:30:00Z",
      "updated_at": "2026-03-10T14:22:00Z",
      "metadata": {
        "department": "Engineering",
        "location": "San Francisco"
      }
    },
    {
      "id": "usr_0987654321",
      "email": "bob@example.com",
      "name": "Bob Smith",
      "role": "member",
      "status": "active",
      "created_at": "2026-01-20T09:15:00Z",
      "updated_at": "2026-03-12T11:45:00Z",
      "metadata": {
        "department": "Sales",
        "location": "New York"
      }
    }
  ],
  "pagination": {
    "next_cursor": "eyJpZCI6InVzcl8wOTg3NjU0MzIxIiwiY3JlYXRlZF9hdCI6IjIwMjYtMDEtMjBUMDk6MTU6MDBaIn0=",
    "has_more": true,
    "total_count": 1247
  }
}
```

**Response Fields:**

| Field | Type | Description |
|-------|------|-------------|
| `data` | array | Array of user objects |
| `data[].id` | string | Unique user identifier |
| `data[].email` | string | User email address |
| `data[].name` | string | User full name |
| `data[].role` | string | User role: `admin`, `member`, `guest` |
| `data[].status` | string | User status: `active`, `inactive`, `suspended` |
| `data[].created_at` | string (ISO 8601) | User creation timestamp |
| `data[].updated_at` | string (ISO 8601) | Last update timestamp |
| `data[].metadata` | object | Custom metadata key-value pairs |
| `pagination.next_cursor` | string | Cursor for next page (null if no more results) |
| `pagination.has_more` | boolean | Whether more results are available |
| `pagination.total_count` | integer | Total number of users matching filters |

### Get User by ID

Retrieve a specific user by their ID.

**Endpoint:** `GET /v2/users/{user_id}`

**Authentication:** Required (scope: `users:read`)

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `user_id` | string | Yes | The user ID (format: `usr_*`) |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `fields` | string | No | Comma-separated list of fields to include |

**Example Request:**

```http
GET /v2/users/usr_1234567890?fields=id,email,name,role HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response:**

```json
{
  "id": "usr_1234567890",
  "email": "alice@example.com",
  "name": "Alice Johnson",
  "role": "admin"
}
```

### Create User

Create a new user.

**Endpoint:** `POST /v2/users`

**Authentication:** Required (scope: `users:write`)

**Request Body:**

```json
{
  "email": "charlie@example.com",
  "name": "Charlie Davis",
  "role": "member",
  "metadata": {
    "department": "Marketing",
    "location": "Austin"
  }
}
```

**Request Fields:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `email` | string | Yes | User email (must be unique) |
| `name` | string | Yes | User full name |
| `role` | string | No | User role (default: `member`) |
| `metadata` | object | No | Custom metadata (max 10 keys, 1KB total) |

**Example Response (201 Created):**

```json
{
  "id": "usr_1122334455",
  "email": "charlie@example.com",
  "name": "Charlie Davis",
  "role": "member",
  "status": "active",
  "created_at": "2026-03-15T16:20:00Z",
  "updated_at": "2026-03-15T16:20:00Z",
  "metadata": {
    "department": "Marketing",
    "location": "Austin"
  }
}
```

### Update User

Update an existing user.

**Endpoint:** `PATCH /v2/users/{user_id}`

**Authentication:** Required (scope: `users:write`)

**Request Body (partial update):**

```json
{
  "name": "Charlie D. Davis",
  "metadata": {
    "location": "Remote"
  }
}
```

**Example Response (200 OK):**

```json
{
  "id": "usr_1122334455",
  "email": "charlie@example.com",
  "name": "Charlie D. Davis",
  "role": "member",
  "status": "active",
  "created_at": "2026-03-15T16:20:00Z",
  "updated_at": "2026-03-15T16:35:00Z",
  "metadata": {
    "department": "Marketing",
    "location": "Remote"
  }
}
```

### Delete User

Delete a user (soft delete by default).

**Endpoint:** `DELETE /v2/users/{user_id}`

**Authentication:** Required (scope: `users:delete`)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `hard_delete` | boolean | No | Permanently delete (default: false) |

**Example Response (204 No Content):**

(Empty response body)

### Search Users (Replaces Deprecated /v1/users/search)

**Note:** The `/v1/users/search` endpoint has been removed. Use the main `/v2/users` endpoint with query parameters instead.

**Migration Example:**

**v1 (Deprecated):**

```http
GET /v1/users/search?q=alice&status=active HTTP/1.1
```

**v2 (Use instead):**

```http
GET /v2/users?filter[email]=alice&filter[status]=active HTTP/1.1
```

---

## Organizations Endpoints

### List Organizations

**Endpoint:** `GET /v2/organizations`

**Authentication:** Required (scope: `organizations:read`)

**Query Parameters:** Same as users endpoint (cursor, limit, filter, sort, fields)

**Example Request:**

```http
GET /v2/organizations?limit=20&sort=-created_at HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response:**

```json
{
  "data": [
    {
      "id": "org_9876543210",
      "name": "Acme Corporation",
      "slug": "acme-corp",
      "plan": "enterprise",
      "created_at": "2025-12-01T08:00:00Z",
      "updated_at": "2026-03-14T12:30:00Z",
      "settings": {
        "sso_enabled": true,
        "audit_logs": true
      }
    }
  ],
  "pagination": {
    "next_cursor": null,
    "has_more": false,
    "total_count": 1
  }
}
```

### Get Organization by ID

**Endpoint:** `GET /v2/organizations/{org_id}`

**Authentication:** Required (scope: `organizations:read`)

**Example Response:**

```json
{
  "id": "org_9876543210",
  "name": "Acme Corporation",
  "slug": "acme-corp",
  "plan": "enterprise",
  "created_at": "2025-12-01T08:00:00Z",
  "updated_at": "2026-03-14T12:30:00Z",
  "settings": {
    "sso_enabled": true,
    "audit_logs": true
  }
}
```

### Create Organization

**Endpoint:** `POST /v2/organizations`

**Authentication:** Required (scope: `organizations:write`)

**Request Body:**

```json
{
  "name": "Beta Industries",
  "slug": "beta-industries",
  "plan": "standard"
}
```

**Example Response (201 Created):**

```json
{
  "id": "org_5544332211",
  "name": "Beta Industries",
  "slug": "beta-industries",
  "plan": "standard",
  "created_at": "2026-03-15T17:00:00Z",
  "updated_at": "2026-03-15T17:00:00Z",
  "settings": {
    "sso_enabled": false,
    "audit_logs": false
  }
}
```

---

## Billing Endpoints

### Get Billing Information

**Endpoint:** `GET /v2/billing/invoices`

**Authentication:** Required (scope: `billing:read`)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `cursor` | string | No | Pagination cursor |
| `limit` | integer | No | Results per page (max: 100, default: 20) |
| `filter[status]` | string | No | Filter by status: `paid`, `pending`, `overdue` |
| `filter[year]` | integer | No | Filter by year |

**Example Response:**

```json
{
  "data": [
    {
      "id": "inv_1234567890",
      "amount": 99900,
      "currency": "USD",
      "status": "paid",
      "due_date": "2026-03-01",
      "paid_at": "2026-02-28T10:00:00Z",
      "pdf_url": "https://api.example.com/billing/invoices/inv_1234567890/pdf"
    }
  ],
  "pagination": {
    "next_cursor": null,
    "has_more": false,
    "total_count": 1
  }
}
```

### Update Payment Method

**Endpoint:** `PUT /v2/billing/payment-method`

**Authentication:** Required (scope: `billing:write`)

**Request Body:**

```json
{
  "type": "card",
  "card": {
    "number": "4242424242424242",
    "exp_month": 12,
    "exp_year": 2028,
    "cvc": "123"
  }
}
```

**Example Response (200 OK):**

```json
{
  "id": "pm_9988776655",
  "type": "card",
  "last4": "4242",
  "brand": "Visa",
  "exp_month": 12,
  "exp_year": 2028,
  "created_at": "2026-03-15T17:30:00Z"
}
```

---

## Webhooks Endpoints

### List Webhooks

**Endpoint:** `GET /v2/webhooks`

**Authentication:** Required (scope: `webhooks:manage`)

**Example Response:**

```json
{
  "data": [
    {
      "id": "wh_1122334455",
      "url": "https://yourapp.com/webhooks",
      "events": ["user.created", "user.updated", "user.deleted"],
      "active": true,
      "created_at": "2026-01-10T09:00:00Z"
    }
  ],
  "pagination": {
    "next_cursor": null,
    "has_more": false,
    "total_count": 1
  }
}
```

### Create Webhook

**Endpoint:** `POST /v2/webhooks`

**Authentication:** Required (scope: `webhooks:manage`)

**Request Body:**

```json
{
  "url": "https://yourapp.com/webhooks",
  "events": ["user.created", "organization.updated"],
  "secret": "whsec_yourSecretKey"
}
```

**Example Response (201 Created):**

```json
{
  "id": "wh_6677889900",
  "url": "https://yourapp.com/webhooks",
  "events": ["user.created", "organization.updated"],
  "active": true,
  "secret": "whsec_yourSecretKey",
  "created_at": "2026-03-15T18:00:00Z"
}
```

---

## Health & Status Endpoints

### Health Check

**Endpoint:** `GET /v2/health`

**Authentication:** Not required

**Example Response:**

```json
{
  "status": "healthy",
  "version": "2.0.0",
  "timestamp": "2026-03-15T18:30:00Z",
  "services": {
    "database": "healthy",
    "cache": "healthy",
    "queue": "healthy"
  }
}
```

**Note:** The deprecated `/v1/status` endpoint has been replaced by `/v2/health`. Update all health check integrations.

---

# Rate Limiting & Quotas

Rate limiting protects the API from abuse and ensures fair resource allocation. The v2 API uses modern, standards-compliant rate limiting.

## Rate Limit Tiers

Different plans have different rate limits:

| Plan | Requests per Minute | Burst Limit | Monthly Quota |
|------|---------------------|-------------|---------------|
| Free | 100 | 150 | 10,000 |
| Standard | 1,000 | 1,500 | 1,000,000 |
| Premium | 5,000 | 7,500 | 10,000,000 |
| Enterprise | 10,000 | 15,000 | Unlimited |

**Burst Limit:** Short-term spike allowance using token bucket algorithm.

## Breaking Change: Rate Limit Headers

**CRITICAL BREAKING CHANGE:** The custom rate limit headers from v1 have been replaced with IETF draft standard headers.

### v1 Headers (Deprecated)

```http
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 742
X-RateLimit-Reset: Thu, 15 Mar 2026 19:00:00 GMT
```

### v2 Headers (Required)

```http
RateLimit-Limit: 1000
RateLimit-Remaining: 742
RateLimit-Reset: 1710529200
Retry-After: 3600
```

**Key differences:**

1. **Header names:** Removed `X-` prefix (now standardized)
2. **Reset format:** Changed from HTTP-date string to Unix timestamp (integer)
3. **Retry-After:** Now returns seconds (integer) instead of HTTP-date

**Migration action required:** Update all rate limit parsing code to use the new header names and formats.

### Example: Parsing v2 Rate Limit Headers (Node.js)

```javascript
function parseRateLimitHeaders(response) {
  const limit = parseInt(response.headers.get('RateLimit-Limit') || '0', 10);
  const remaining = parseInt(response.headers.get('RateLimit-Remaining') || '0', 10);
  const reset = parseInt(response.headers.get('RateLimit-Reset') || '0', 10);
  const retryAfter = parseInt(response.headers.get('Retry-After') || '0', 10);

  return {
    limit,
    remaining,
    resetAt: new Date(reset * 1000), // Convert Unix timestamp to Date
    retryAfterSeconds: retryAfter
  };
}

// Usage
const rateLimitInfo = parseRateLimitHeaders(apiResponse);
console.log(`Remaining: ${rateLimitInfo.remaining}/${rateLimitInfo.limit}`);
console.log(`Resets at: ${rateLimitInfo.resetAt.toISOString()}`);

if (rateLimitInfo.remaining === 0) {
  console.log(`Rate limited. Retry after ${rateLimitInfo.retryAfterSeconds} seconds`);
}
```

### Example: Parsing v2 Rate Limit Headers (Python)

```python
from datetime import datetime

def parse_rate_limit_headers(response):
    limit = int(response.headers.get('RateLimit-Limit', 0))
    remaining = int(response.headers.get('RateLimit-Remaining', 0))
    reset = int(response.headers.get('RateLimit-Reset', 0))
    retry_after = int(response.headers.get('Retry-After', 0))

    return {
        'limit': limit,
        'remaining': remaining,
        'reset_at': datetime.fromtimestamp(reset),
        'retry_after_seconds': retry_after
    }

# Usage
rate_limit_info = parse_rate_limit_headers(api_response)
print(f"Remaining: {rate_limit_info['remaining']}/{rate_limit_info['limit']}")
print(f"Resets at: {rate_limit_info['reset_at'].isoformat()}")

if rate_limit_info['remaining'] == 0:
    print(f"Rate limited. Retry after {rate_limit_info['retry_after_seconds']} seconds")
```

## Rate Limit Response (429 Too Many Requests)

When you exceed the rate limit, the API returns a 429 status code:

```http
HTTP/1.1 429 Too Many Requests
RateLimit-Limit: 1000
RateLimit-Remaining: 0
RateLimit-Reset: 1710529200
Retry-After: 3600
Content-Type: application/problem+json

{
  "type": "rate_limit_exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit of 1000 requests per minute. Please retry after 3600 seconds.",
  "instance": "/v2/users"
}
```

## Best Practices for Rate Limit Handling

1. **Monitor headers on every request:** Always check rate limit headers, not just 429 responses
2. **Implement exponential backoff:** Wait progressively longer between retries
3. **Cache aggressively:** Reduce redundant API calls
4. **Use webhooks:** Prefer webhooks over polling for real-time updates
5. **Batch operations:** Use bulk endpoints when available
6. **Respect Retry-After:** Wait the specified duration before retrying
7. **Distribute requests:** Spread requests evenly across the time window
8. **Monitor quota usage:** Track monthly quota consumption to avoid surprises

### Example: Rate Limit Handling with Retry Logic (Node.js)

```javascript
async function makeApiRequestWithRetry(url, options, maxRetries = 3) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await fetch(url, options);

      if (response.status === 429) {
        const retryAfter = parseInt(response.headers.get('Retry-After') || '60', 10);
        console.log(`Rate limited. Waiting ${retryAfter} seconds before retry...`);
        await sleep(retryAfter * 1000);
        continue; // Retry
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      if (attempt === maxRetries - 1) throw error;

      const backoffDelay = Math.min(1000 * Math.pow(2, attempt), 30000); // Cap at 30s
      console.log(`Request failed. Retrying in ${backoffDelay}ms...`);
      await sleep(backoffDelay);
    }
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
```

## Quota Management

Monitor your monthly quota usage via the `/v2/quota` endpoint:

**Endpoint:** `GET /v2/quota`

**Authentication:** Required

**Example Response:**

```json
{
  "period": "2026-03",
  "limit": 1000000,
  "used": 342567,
  "remaining": 657433,
  "percentage_used": 34.26,
  "resets_at": "2026-04-01T00:00:00Z"
}
```

---

# Pagination Strategies

Pagination is essential for efficiently handling large datasets. The v2 API uses cursor-based pagination for consistency and performance.

## Breaking Change: Cursor-Based Pagination

**CRITICAL BREAKING CHANGE:** The offset-based pagination from v1 has been replaced with cursor-based pagination.

### Why Cursor-Based Pagination?

Offset-based pagination (`page` and `per_page` parameters) has fundamental issues:

1. **Inconsistent results:** If records are added/deleted between requests, pages shift
2. **Performance degradation:** Large offsets require scanning many rows (O(n) for offset n)
3. **Duplicate/missing records:** Concurrent updates cause unpredictable behavior

Cursor-based pagination solves these issues by using an opaque pointer to a specific record.

### v1 Pagination (Deprecated)

```http
GET /v1/users?page=2&per_page=50 HTTP/1.1
```

**Response:**

```json
{
  "data": [...],
  "page": 2,
  "per_page": 50,
  "total_pages": 42,
  "total_count": 2100
}
```

### v2 Pagination (Required)

```http
GET /v2/users?limit=50 HTTP/1.1
```

**First Page Response:**

```json
{
  "data": [...],
  "pagination": {
    "next_cursor": "eyJpZCI6InVzcl8xMjM0IiwiY3JlYXRlZF9hdCI6IjIwMjYtMDEtMTVUMTA6MzA6MDBaIn0=",
    "has_more": true,
    "total_count": 2100
  }
}
```

**Next Page Request:**

```http
GET /v2/users?limit=50&cursor=eyJpZCI6InVzcl8xMjM0IiwiY3JlYXRlZF9hdCI6IjIwMjYtMDEtMTVUMTA6MzA6MDBaIn0= HTTP/1.1
```

**Migration action required:** Replace all `page` and `per_page` parameters with `cursor` and `limit`. Update pagination logic to use `next_cursor` instead of incrementing page numbers.

## Pagination Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `cursor` | string | No | Opaque pagination cursor from previous response |
| `limit` | integer | No | Number of results per page (max: 100, default: 20) |

## Pagination Response Fields

| Field | Type | Description |
|-------|------|-------------|
| `pagination.next_cursor` | string or null | Cursor for the next page (null if no more results) |
| `pagination.has_more` | boolean | Whether more results are available |
| `pagination.total_count` | integer | Total number of records matching filters |

## Cursor Characteristics

- **Opaque:** Don't parse or construct cursors manually; treat as black boxes
- **Expiration:** Cursors expire after 24 hours of inactivity
- **Stability:** Cursors are stable across concurrent updates
- **Direction:** Cursors only support forward pagination (no "previous page")

## Example: Paginating Through All Results (Node.js)

```javascript
async function fetchAllUsers(client) {
  const allUsers = [];
  let cursor = null;

  do {
    const params = new URLSearchParams({ limit: '100' });
    if (cursor) params.set('cursor', cursor);

    const response = await client.get(`/v2/users?${params}`);
    const { data, pagination } = response;

    allUsers.push(...data);
    cursor = pagination.next_cursor;

    console.log(`Fetched ${data.length} users. Total so far: ${allUsers.length}`);
  } while (cursor);

  return allUsers;
}
```

## Example: Paginating Through All Results (Python)

```python
async def fetch_all_users(client):
    all_users = []
    cursor = None

    while True:
        params = {'limit': 100}
        if cursor:
            params['cursor'] = cursor

        response = await client.get('/v2/users', params=params)
        data = response['data']
        pagination = response['pagination']

        all_users.extend(data)
        cursor = pagination['next_cursor']

        print(f"Fetched {len(data)} users. Total so far: {len(all_users)}")

        if not cursor:
            break

    return all_users
```

## Handling Expired Cursors

If a cursor expires (after 24 hours), the API returns an error:

```json
{
  "type": "invalid_cursor",
  "title": "Invalid Cursor",
  "status": 400,
  "detail": "The provided cursor has expired or is invalid. Please start a new pagination sequence.",
  "instance": "/v2/users"
}
```

**Solution:** Restart pagination from the beginning (no cursor parameter).

## Performance Considerations

- **Optimal page size:** 50-100 records balances latency and throughput
- **Parallel pagination:** Don't paginate the same resource from multiple processes simultaneously
- **Caching:** Cache entire result sets for read-heavy, infrequently-updated resources
- **Incremental sync:** Use `filter[updated_at]` with cursor pagination for efficient incremental sync

---

# Error Handling & Response Formats

Consistent error handling is crucial for building robust integrations. The v2 API uses RFC 7807 Problem Details for all error responses.

## Breaking Change: Error Response Format

**CRITICAL BREAKING CHANGE:** The error response structure has changed to comply with RFC 7807.

### v1 Error Format (Deprecated)

```json
{
  "error": {
    "code": 400,
    "message": "Invalid input"
  }
}
```

### v2 Error Format (Required)

```json
{
  "type": "validation_error",
  "title": "Invalid Input",
  "status": 400,
  "detail": "The 'email' field must be a valid email address",
  "instance": "/v2/users",
  "invalid_fields": [
    {
      "field": "email",
      "message": "Must be a valid email address"
    }
  ]
}
```

**Migration action required:** Update all error parsing code to use the new structure. The `error.message` field no longer exists; use `detail` instead.

## RFC 7807 Problem Details Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | string | Yes | Error type identifier (e.g., `validation_error`) |
| `title` | string | Yes | Human-readable error summary |
| `status` | integer | Yes | HTTP status code |
| `detail` | string | Yes | Detailed error message |
| `instance` | string | Yes | API endpoint where error occurred |
| Additional fields | varies | No | Error-specific context (e.g., `invalid_fields`) |

## Error Types

| Type | Status | Description |
|------|--------|-------------|
| `validation_error` | 400 | Request payload validation failed |
| `authentication_required` | 401 | Missing or invalid authentication |
| `insufficient_permissions` | 403 | Authenticated but lacks required scope |
| `resource_not_found` | 404 | Requested resource doesn't exist |
| `conflict` | 409 | Request conflicts with current state |
| `rate_limit_exceeded` | 429 | Rate limit or quota exceeded |
| `internal_server_error` | 500 | Unexpected server error |
| `service_unavailable` | 503 | Temporary unavailability (maintenance, overload) |

## Validation Errors

Validation errors include an `invalid_fields` array with field-specific messages:

```json
{
  "type": "validation_error",
  "title": "Validation Failed",
  "status": 400,
  "detail": "The request payload contains 2 validation errors",
  "instance": "/v2/users",
  "invalid_fields": [
    {
      "field": "email",
      "message": "Must be a valid email address"
    },
    {
      "field": "name",
      "message": "Must be between 1 and 100 characters"
    }
  ]
}
```

## Authentication Errors

```json
{
  "type": "authentication_required",
  "title": "Authentication Required",
  "status": 401,
  "detail": "The request requires authentication. Please include a valid Bearer token in the Authorization header.",
  "instance": "/v2/users"
}
```

## Authorization Errors

```json
{
  "type": "insufficient_permissions",
  "title": "Insufficient Permissions",
  "status": 403,
  "detail": "This operation requires the 'users:write' scope. Your token has scopes: ['users:read']",
  "instance": "/v2/users/usr_1234567890",
  "required_scope": "users:write",
  "current_scopes": ["users:read"]
}
```

## Rate Limit Errors

```json
{
  "type": "rate_limit_exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit of 1000 requests per minute. Please retry after 3600 seconds.",
  "instance": "/v2/users",
  "retry_after": 3600
}
```

## Example: Parsing v2 Errors (Node.js)

```javascript
async function makeApiRequest(url, options) {
  const response = await fetch(url, options);

  if (!response.ok) {
    const error = await response.json();

    switch (error.type) {
      case 'validation_error':
        console.error('Validation failed:');
        error.invalid_fields.forEach(field => {
          console.error(`  - ${field.field}: ${field.message}`);
        });
        throw new ValidationError(error);

      case 'authentication_required':
        console.error('Authentication failed. Please check your token.');
        throw new AuthenticationError(error);

      case 'rate_limit_exceeded':
        console.error(`Rate limited. Retry after ${error.retry_after} seconds.`);
        throw new RateLimitError(error);

      default:
        console.error(`API error: ${error.title} - ${error.detail}`);
        throw new ApiError(error);
    }
  }

  return response.json();
}
```

## Example: Parsing v2 Errors (Python)

```python
class ApiError(Exception):
    def __init__(self, problem):
        self.type = problem['type']
        self.title = problem['title']
        self.status = problem['status']
        self.detail = problem['detail']
        self.instance = problem['instance']
        super().__init__(f"{self.title}: {self.detail}")

async def make_api_request(url, options):
    response = await client.get(url, **options)

    if not response.ok:
        error = response.json()

        if error['type'] == 'validation_error':
            print('Validation failed:')
            for field in error['invalid_fields']:
                print(f"  - {field['field']}: {field['message']}")
            raise ApiError(error)

        elif error['type'] == 'authentication_required':
            print('Authentication failed. Please check your token.')
            raise ApiError(error)

        elif error['type'] == 'rate_limit_exceeded':
            print(f"Rate limited. Retry after {error['retry_after']} seconds.")
            raise ApiError(error)

        else:
            print(f"API error: {error['title']} - {error['detail']}")
            raise ApiError(error)

    return response.json()
```

---

# Webhook System

Webhooks enable real-time event notifications, eliminating the need for polling. The v2 webhook system provides enhanced reliability and flexibility.

## Webhook Architecture

When events occur (user created, payment processed, etc.), the API sends HTTP POST requests to your configured webhook URL with event details.

## Supported Events

| Event Type | Description |
|------------|-------------|
| `user.created` | New user created |
| `user.updated` | User information updated |
| `user.deleted` | User deleted |
| `organization.created` | New organization created |
| `organization.updated` | Organization updated |
| `organization.deleted` | Organization deleted |
| `payment.succeeded` | Payment processed successfully |
| `payment.failed` | Payment failed |
| `invoice.created` | New invoice generated |
| `invoice.paid` | Invoice paid |

## Breaking Change: Webhook Payload Structure

**CRITICAL BREAKING CHANGE:** Webhook payloads are now wrapped in an event envelope with standardized structure.

### v1 Webhook Payload (Deprecated)

```json
{
  "user_id": "usr_1234567890",
  "action": "created",
  "email": "alice@example.com",
  "name": "Alice Johnson",
  "timestamp": "2026-03-15T10:30:00Z"
}
```

### v2 Webhook Payload (Required)

```json
{
  "type": "user.created",
  "id": "evt_9988776655",
  "timestamp": "2026-03-15T10:30:00Z",
  "api_version": "2.0.0",
  "data": {
    "user_id": "usr_1234567890",
    "email": "alice@example.com",
    "name": "Alice Johnson"
  }
}
```

**Key differences:**

1. **Event envelope:** All event data is wrapped in a `data` field
2. **Event type:** Uses dot notation (`user.created`) instead of separate `action` field
3. **Event ID:** Each event has a unique ID for deduplication
4. **API version:** Indicates the API version that generated the event

**Migration action required:** Update all webhook handlers to extract the event data from the `data` field. Use the `type` field to determine event type instead of `action`.

## Webhook Payload Fields

| Field | Type | Description |
|-------|------|-------------|
| `type` | string | Event type in dot notation (e.g., `user.created`) |
| `id` | string | Unique event ID (format: `evt_*`) |
| `timestamp` | string (ISO 8601) | When the event occurred |
| `api_version` | string | API version that generated the event |
| `data` | object | Event-specific payload |

## Webhook Signatures

All webhooks include an `X-Webhook-Signature` header for verification:

```
X-Webhook-Signature: sha256=5d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7
```

The signature is an HMAC-SHA256 hash of the request body using your webhook secret.

### Verifying Webhook Signatures (Node.js)

```javascript
const crypto = require('crypto');

function verifyWebhookSignature(payload, signature, secret) {
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(JSON.stringify(payload))
    .digest('hex');

  const expectedHeader = `sha256=${expectedSignature}`;

  // Use constant-time comparison to prevent timing attacks
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedHeader)
  );
}

// Express middleware example
app.post('/webhooks', (req, res) => {
  const signature = req.headers['x-webhook-signature'];
  const payload = req.body;

  if (!verifyWebhookSignature(payload, signature, process.env.WEBHOOK_SECRET)) {
    return res.status(401).json({ error: 'Invalid signature' });
  }

  // Process the webhook
  handleWebhook(payload);
  res.status(200).json({ received: true });
});
```

### Verifying Webhook Signatures (Python)

```python
import hmac
import hashlib

def verify_webhook_signature(payload, signature, secret):
    expected_signature = hmac.new(
        secret.encode('utf-8'),
        payload.encode('utf-8'),
        hashlib.sha256
    ).hexdigest()

    expected_header = f'sha256={expected_signature}'

    # Use constant-time comparison
    return hmac.compare_digest(signature, expected_header)

# Flask example
@app.route('/webhooks', methods=['POST'])
def handle_webhook():
    signature = request.headers.get('X-Webhook-Signature')
    payload = request.get_data(as_text=True)

    if not verify_webhook_signature(payload, signature, os.getenv('WEBHOOK_SECRET')):
        return {'error': 'Invalid signature'}, 401

    # Process the webhook
    event = json.loads(payload)
    handle_event(event)
    return {'received': True}, 200
```

## Webhook Delivery Guarantees

The v2 webhook system provides:

- **At-least-once delivery:** Events may be delivered multiple times; implement idempotency
- **Retry policy:** Failed deliveries are retried with exponential backoff (up to 24 hours)
- **Delivery logs:** View delivery attempts and responses in the developer portal

### Retry Schedule

| Attempt | Delay |
|---------|-------|
| 1 | Immediate |
| 2 | 1 minute |
| 3 | 5 minutes |
| 4 | 15 minutes |
| 5 | 1 hour |
| 6 | 6 hours |
| 7 | 24 hours |

After 7 failed attempts, the webhook is marked as failed and no further retries occur.

## Implementing Idempotency

Since webhooks may be delivered multiple times, implement idempotency using the event ID:

```javascript
const processedEvents = new Set(); // In production, use a database

function handleWebhook(event) {
  if (processedEvents.has(event.id)) {
    console.log(`Event ${event.id} already processed. Skipping.`);
    return;
  }

  // Process the event
  switch (event.type) {
    case 'user.created':
      createUser(event.data);
      break;
    case 'user.updated':
      updateUser(event.data);
      break;
    // ... other event types
  }

  // Mark as processed
  processedEvents.add(event.id);
}
```

## Webhook Testing

Use the webhook testing endpoint to send test events:

**Endpoint:** `POST /v2/webhooks/{webhook_id}/test`

**Request Body:**

```json
{
  "event_type": "user.created"
}
```

The API sends a sample event to your webhook URL for verification.

---

# Data Models & Schemas

Understanding the data models is essential for working with the API. This section documents all resource schemas and validation rules.

## User Resource

**Schema:**

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `id` | string | Yes (output only) | Format: `usr_*` |
| `email` | string | Yes | Valid email, max 255 chars, unique |
| `name` | string | Yes | 1-100 chars |
| `role` | string | No | Enum: `admin`, `member`, `guest` (default: `member`) |
| `status` | string | No | Enum: `active`, `inactive`, `suspended` (default: `active`) |
| `created_at` | string (ISO 8601) | Yes (output only) | Auto-generated |
| `updated_at` | string (ISO 8601) | Yes (output only) | Auto-updated |
| `metadata` | object | No | Max 10 keys, 1KB total size |

**Example:**

```json
{
  "id": "usr_1234567890",
  "email": "alice@example.com",
  "name": "Alice Johnson",
  "role": "admin",
  "status": "active",
  "created_at": "2026-01-15T10:30:00Z",
  "updated_at": "2026-03-10T14:22:00Z",
  "metadata": {
    "department": "Engineering",
    "location": "San Francisco"
  }
}
```

## Organization Resource

**Schema:**

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `id` | string | Yes (output only) | Format: `org_*` |
| `name` | string | Yes | 1-100 chars |
| `slug` | string | Yes | 1-50 chars, lowercase, alphanumeric + hyphens, unique |
| `plan` | string | No | Enum: `free`, `standard`, `premium`, `enterprise` (default: `free`) |
| `created_at` | string (ISO 8601) | Yes (output only) | Auto-generated |
| `updated_at` | string (ISO 8601) | Yes (output only) | Auto-updated |
| `settings` | object | No | Plan-specific settings |

**Example:**

```json
{
  "id": "org_9876543210",
  "name": "Acme Corporation",
  "slug": "acme-corp",
  "plan": "enterprise",
  "created_at": "2025-12-01T08:00:00Z",
  "updated_at": "2026-03-14T12:30:00Z",
  "settings": {
    "sso_enabled": true,
    "audit_logs": true,
    "custom_branding": true
  }
}
```

## Invoice Resource

**Schema:**

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `id` | string | Yes (output only) | Format: `inv_*` |
| `amount` | integer | Yes | Amount in cents (e.g., 99900 = $999.00) |
| `currency` | string | Yes | ISO 4217 code (e.g., `USD`) |
| `status` | string | Yes | Enum: `pending`, `paid`, `overdue`, `void` |
| `due_date` | string (date) | Yes | Format: `YYYY-MM-DD` |
| `paid_at` | string (ISO 8601) | No | Timestamp when paid |
| `pdf_url` | string (URL) | Yes | Download link for PDF invoice |

**Example:**

```json
{
  "id": "inv_1234567890",
  "amount": 99900,
  "currency": "USD",
  "status": "paid",
  "due_date": "2026-03-01",
  "paid_at": "2026-02-28T10:00:00Z",
  "pdf_url": "https://api.example.com/billing/invoices/inv_1234567890/pdf"
}
```

## Webhook Resource

**Schema:**

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `id` | string | Yes (output only) | Format: `wh_*` |
| `url` | string (URL) | Yes | Valid HTTPS URL |
| `events` | array of strings | Yes | Array of event types to subscribe to |
| `active` | boolean | No | Whether webhook is active (default: true) |
| `secret` | string | Yes | Webhook secret for signature verification |
| `created_at` | string (ISO 8601) | Yes (output only) | Auto-generated |

**Example:**

```json
{
  "id": "wh_1122334455",
  "url": "https://yourapp.com/webhooks",
  "events": ["user.created", "user.updated", "user.deleted"],
  "active": true,
  "secret": "whsec_yourSecretKey",
  "created_at": "2026-01-10T09:00:00Z"
}
```

---

# SDK Migration Guide

Our official SDKs handle much of the migration complexity automatically, including authentication, pagination, error parsing, and rate limit handling.

## Supported SDKs

- **Node.js:** `@example/api-sdk` v3.0+
- **Python:** `example-api-sdk` v3.0+
- **Ruby:** `example-api` v3.0+
- **Go:** `github.com/example/api-go` v3.0+
- **PHP:** `example/api-sdk` v3.0+

## Node.js SDK Migration

### Installation

```bash
npm install @example/api-sdk@^3.0.0
```

### Basic Usage

```javascript
const { ApiClient } = require('@example/api-sdk');

const client = new ApiClient({
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
});

// List users with pagination
async function listAllUsers() {
  const users = [];
  for await (const user of client.users.list({ limit: 100 })) {
    users.push(user);
  }
  return users;
}

// Get user by ID
const user = await client.users.get('usr_1234567890');

// Create user
const newUser = await client.users.create({
  email: 'bob@example.com',
  name: 'Bob Smith',
  role: 'member',
});

// Update user
const updatedUser = await client.users.update('usr_1234567890', {
  name: 'Robert Smith',
});

// Delete user
await client.users.delete('usr_1234567890');
```

### Automatic Pagination

The SDK provides async iterators for seamless pagination:

```javascript
// Iterate through all users
for await (const user of client.users.list({ filter: { status: 'active' } })) {
  console.log(user.email);
}

// Or collect all results
const allUsers = await client.users.list({ limit: 100 }).toArray();
```

### Error Handling

```javascript
const { ApiError, ValidationError, RateLimitError } = require('@example/api-sdk');

try {
  const user = await client.users.create({ email: 'invalid-email' });
} catch (error) {
  if (error instanceof ValidationError) {
    console.error('Validation failed:');
    error.invalidFields.forEach(field => {
      console.error(`  - ${field.field}: ${field.message}`);
    });
  } else if (error instanceof RateLimitError) {
    console.error(`Rate limited. Retry after ${error.retryAfter} seconds.`);
  } else if (error instanceof ApiError) {
    console.error(`API error: ${error.title} - ${error.detail}`);
  }
}
```

## Python SDK Migration

### Installation

```bash
pip install example-api-sdk>=3.0.0
```

### Basic Usage

```python
from example_api_sdk import ApiClient

client = ApiClient(
    client_id=os.getenv("CLIENT_ID"),
    client_secret=os.getenv("CLIENT_SECRET")
)

# List users with pagination
users = []
for user in client.users.list(limit=100):
    users.append(user)

# Get user by ID
user = client.users.get("usr_1234567890")

# Create user
new_user = client.users.create(
    email="bob@example.com",
    name="Bob Smith",
    role="member"
)

# Update user
updated_user = client.users.update(
    "usr_1234567890",
    name="Robert Smith"
)

# Delete user
client.users.delete("usr_1234567890")
```

### Error Handling

```python
from example_api_sdk import ApiError, ValidationError, RateLimitError

try:
    user = client.users.create(email="invalid-email")
except ValidationError as e:
    print("Validation failed:")
    for field in e.invalid_fields:
        print(f"  - {field['field']}: {field['message']}")
except RateLimitError as e:
    print(f"Rate limited. Retry after {e.retry_after} seconds.")
except ApiError as e:
    print(f"API error: {e.title} - {e.detail}")
```

## Webhook Handling with SDK

The SDK includes webhook verification helpers:

### Node.js

```javascript
const { Webhooks } = require('@example/api-sdk');

const webhooks = new Webhooks(process.env.WEBHOOK_SECRET);

app.post('/webhooks', (req, res) => {
  const signature = req.headers['x-webhook-signature'];
  const payload = req.body;

  try {
    const event = webhooks.verify(payload, signature);

    switch (event.type) {
      case 'user.created':
        console.log('New user:', event.data);
        break;
      case 'user.updated':
        console.log('Updated user:', event.data);
        break;
      // ... other event types
    }

    res.status(200).json({ received: true });
  } catch (error) {
    res.status(401).json({ error: 'Invalid signature' });
  }
});
```

### Python

```python
from example_api_sdk import Webhooks

webhooks = Webhooks(os.getenv("WEBHOOK_SECRET"))

@app.route('/webhooks', methods=['POST'])
def handle_webhook():
    signature = request.headers.get('X-Webhook-Signature')
    payload = request.get_data(as_text=True)

    try:
        event = webhooks.verify(payload, signature)

        if event['type'] == 'user.created':
            print('New user:', event['data'])
        elif event['type'] == 'user.updated':
            print('Updated user:', event['data'])
        # ... other event types

        return {'received': True}, 200
    except Exception:
        return {'error': 'Invalid signature'}, 401
```

---

# Testing & Validation

Thorough testing is crucial for a successful migration. This section provides testing strategies and tools.

## Testing Strategy

1. **Unit testing:** Test individual API integration functions in isolation
2. **Integration testing:** Test end-to-end workflows against the v2 API
3. **Parallel testing:** Run v1 and v2 integrations side-by-side for validation
4. **Load testing:** Verify performance under realistic load

## Test Environment

Use the sandbox API for development and testing:

```
https://api-sandbox.example.com/v2
```

The sandbox environment provides:

- **Isolated data:** Changes don't affect production
- **Higher rate limits:** Test heavy traffic scenarios
- **Test data generators:** Quickly populate test users, organizations, etc.
- **Webhook testing:** Send test events on demand

Obtain sandbox credentials from the developer portal.

## Example Test Suite (Node.js with Jest)

```javascript
const { ApiClient } = require('@example/api-sdk');

describe('User API v2', () => {
  let client;

  beforeAll(() => {
    client = new ApiClient({
      baseUrl: 'https://api-sandbox.example.com/v2',
      clientId: process.env.SANDBOX_CLIENT_ID,
      clientSecret: process.env.SANDBOX_CLIENT_SECRET,
    });
  });

  test('should authenticate and get access token', async () => {
    const token = await client.auth.getAccessToken();
    expect(token).toBeTruthy();
    expect(typeof token).toBe('string');
  });

  test('should list users with pagination', async () => {
    const users = await client.users.list({ limit: 10 }).toArray();
    expect(Array.isArray(users)).toBe(true);
    expect(users.length).toBeLessThanOrEqual(10);
  });

  test('should create and delete user', async () => {
    const newUser = await client.users.create({
      email: `test-${Date.now()}@example.com`,
      name: 'Test User',
    });

    expect(newUser.id).toBeTruthy();
    expect(newUser.email).toContain('test-');

    await client.users.delete(newUser.id);

    // Verify deletion
    await expect(client.users.get(newUser.id)).rejects.toThrow();
  });

  test('should handle validation errors', async () => {
    await expect(
      client.users.create({ email: 'invalid-email' })
    ).rejects.toThrow('Validation Failed');
  });

  test('should handle rate limiting', async () => {
    // This test intentionally triggers rate limiting
    const promises = Array.from({ length: 150 }, () =>
      client.users.list({ limit: 1 }).toArray()
    );

    await expect(Promise.all(promises)).rejects.toThrow('Rate Limit Exceeded');
  });
});
```

## Example Test Suite (Python with pytest)

```python
import pytest
from example_api_sdk import ApiClient, ValidationError

@pytest.fixture
def client():
    return ApiClient(
        base_url="https://api-sandbox.example.com/v2",
        client_id=os.getenv("SANDBOX_CLIENT_ID"),
        client_secret=os.getenv("SANDBOX_CLIENT_SECRET")
    )

def test_authentication(client):
    token = client.auth.get_access_token()
    assert token is not None
    assert isinstance(token, str)

def test_list_users(client):
    users = list(client.users.list(limit=10))
    assert isinstance(users, list)
    assert len(users) <= 10

def test_create_and_delete_user(client):
    new_user = client.users.create(
        email=f"test-{int(time.time())}@example.com",
        name="Test User"
    )

    assert new_user['id'] is not None
    assert 'test-' in new_user['email']

    client.users.delete(new_user['id'])

    with pytest.raises(Exception):
        client.users.get(new_user['id'])

def test_validation_error(client):
    with pytest.raises(ValidationError):
        client.users.create(email="invalid-email")
```

## Parallel Testing Strategy

Run v1 and v2 integrations in parallel during migration to validate equivalence:

```javascript
async function parallelTest() {
  const v1Client = new ApiClientV1({ apiKey: process.env.V1_API_KEY });
  const v2Client = new ApiClient({
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
  });

  // Fetch users from both APIs
  const [v1Users, v2Users] = await Promise.all([
    v1Client.users.list(),
    v2Client.users.list().toArray(),
  ]);

  // Compare results
  assert.strictEqual(v1Users.length, v2Users.length);

  // Verify data equivalence
  for (let i = 0; i < v1Users.length; i++) {
    assert.strictEqual(v1Users[i].email, v2Users[i].email);
    assert.strictEqual(v1Users[i].name, v2Users[i].name);
  }

  console.log('✓ v1 and v2 results match');
}
```

---

# Performance Optimization

The v2 API is designed for high performance, but optimizing your integration can yield further improvements.

## Best Practices

### 1. Use Field Selection

Request only the fields you need using the `fields` parameter:

```http
GET /v2/users?fields=id,email,name HTTP/1.1
```

This reduces payload size and improves response time, especially for resources with large metadata.

### 2. Implement Caching

Cache frequently-accessed, rarely-changing data:

```javascript
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 600 }); // 10-minute TTL

async function getUserCached(userId) {
  const cacheKey = `user:${userId}`;
  let user = cache.get(cacheKey);

  if (!user) {
    user = await client.users.get(userId);
    cache.set(cacheKey, user);
  }

  return user;
}
```

### 3. Use Bulk Endpoints

For batch operations, use the bulk endpoints instead of sequential requests:

```http
POST /v2/bulk/users HTTP/1.1
Content-Type: application/json

{
  "operations": [
    { "method": "create", "data": { "email": "alice@example.com", "name": "Alice" } },
    { "method": "create", "data": { "email": "bob@example.com", "name": "Bob" } },
    { "method": "update", "id": "usr_1234567890", "data": { "name": "Charlie" } }
  ]
}
```

**Response:**

```json
{
  "results": [
    { "success": true, "data": { "id": "usr_1111111111", "email": "alice@example.com" } },
    { "success": true, "data": { "id": "usr_2222222222", "email": "bob@example.com" } },
    { "success": true, "data": { "id": "usr_1234567890", "name": "Charlie" } }
  ]
}
```

### 4. Enable HTTP/2

The v2 API supports HTTP/2 for multiplexed connections and reduced latency. Ensure your HTTP client supports HTTP/2:

```javascript
const http2 = require('http2');

const client = http2.connect('https://api.example.com');
```

### 5. Compress Payloads

Enable gzip compression for large request/response payloads:

```http
GET /v2/users HTTP/1.1
Accept-Encoding: gzip
```

The API automatically compresses responses when this header is present.

### 6. Use Webhooks Instead of Polling

Replace periodic polling with webhooks for real-time updates:

**Inefficient polling:**

```javascript
setInterval(async () => {
  const users = await client.users.list({ filter: { status: 'active' } });
  // Process users...
}, 60000); // Every minute
```

**Efficient webhooks:**

```javascript
app.post('/webhooks', (req, res) => {
  const event = req.body;

  if (event.type === 'user.created' || event.type === 'user.updated') {
    processUser(event.data);
  }

  res.status(200).json({ received: true });
});
```

### 7. Connection Pooling

Reuse HTTP connections to reduce TLS handshake overhead:

```javascript
const https = require('https');

const agent = new https.Agent({
  keepAlive: true,
  maxSockets: 50,
});

const client = new ApiClient({
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
  httpAgent: agent,
});
```

## Performance Benchmarks

Typical v2 API response times:

| Endpoint | Median | p95 | p99 |
|----------|--------|-----|-----|
| `GET /v2/users/{id}` | 45ms | 120ms | 250ms |
| `GET /v2/users (100 items)` | 180ms | 400ms | 650ms |
| `POST /v2/users` | 95ms | 220ms | 380ms |
| `POST /v2/bulk/users (50 ops)` | 420ms | 850ms | 1200ms |

These benchmarks assume US-East region from a US-based client. Cross-region requests add 50-200ms latency.

---

# Security Best Practices

Security is paramount when integrating with APIs. Follow these best practices to protect your application and users.

## 1. Secure Credential Storage

**Never hardcode credentials:**

```javascript
// ❌ BAD
const client = new ApiClient({
  clientId: 'abc123',
  clientSecret: 'secret456',
});

// ✅ GOOD
const client = new ApiClient({
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
});
```

**Use environment variables or secret management services:**

- AWS Secrets Manager
- HashiCorp Vault
- Azure Key Vault
- Google Cloud Secret Manager

## 2. Use HTTPS Exclusively

Always use HTTPS to encrypt data in transit. The v2 API rejects HTTP requests.

## 3. Implement Token Rotation

Rotate client secrets quarterly:

1. Generate new credentials in the developer portal
2. Deploy new credentials to your application
3. Monitor for errors
4. Revoke old credentials after successful deployment

## 4. Enable Multi-Factor Authentication

For administrative accounts, enable MFA in the developer portal settings. This adds an extra layer of protection against credential theft.

## 5. Validate Webhook Signatures

Always verify webhook signatures before processing events:

```javascript
const signature = req.headers['x-webhook-signature'];

if (!webhooks.verify(req.body, signature)) {
  return res.status(401).json({ error: 'Invalid signature' });
}
```

## 6. Implement Rate Limiting

Add client-side rate limiting to prevent accidental DDoS:

```javascript
const Bottleneck = require('bottleneck');

const limiter = new Bottleneck({
  maxConcurrent: 10,
  minTime: 100, // 100ms between requests = max 10/sec
});

async function makeApiCall(endpoint) {
  return limiter.schedule(() => client.get(endpoint));
}
```

## 7. Log Security Events

Log authentication failures, rate limit violations, and webhook signature mismatches:

```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  transports: [new winston.transports.File({ filename: 'security.log' })],
});

try {
  const user = await client.users.get('usr_1234567890');
} catch (error) {
  if (error instanceof AuthenticationError) {
    logger.warn('Authentication failed', { error: error.message });
  }
}
```

## 8. Sanitize User Input

Always validate and sanitize user input before including it in API requests:

```javascript
function createUser(email, name) {
  // Validate email format
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Invalid email format');
  }

  // Sanitize name (remove HTML tags)
  const sanitizedName = name.replace(/<[^>]*>/g, '');

  return client.users.create({ email, name: sanitizedName });
}
```

## 9. Monitor for Anomalous Activity

Set up alerts for unusual patterns:

- Spike in authentication failures
- Sudden increase in API request volume
- Requests from unexpected IP ranges
- Unusual error rates

## 10. Keep SDKs Updated

Regularly update to the latest SDK versions to receive security patches:

```bash
npm update @example/api-sdk
```

Subscribe to security advisories in the developer portal to be notified of vulnerabilities.

---

# Compliance & Legal

## Data Privacy

The v2 API complies with:

- **GDPR** (General Data Protection Regulation)
- **CCPA** (California Consumer Privacy Act)
- **HIPAA** (Health Insurance Portability and Accountability Act) for healthcare customers

### Data Processing Addendum

If you process EU user data, execute a Data Processing Addendum (DPA). Download the template from the developer portal.

### Data Residency

Choose your data region during signup:

- **US-East:** Virginia, USA
- **US-West:** California, USA
- **EU-West:** Ireland
- **APAC:** Singapore

Data stored in your chosen region never leaves that region except for disaster recovery.

### Right to Deletion

To comply with GDPR Article 17 (Right to Erasure), use the hard delete option:

```http
DELETE /v2/users/usr_1234567890?hard_delete=true HTTP/1.1
```

This permanently deletes all user data within 30 days.

## Service Level Agreement (SLA)

The v2 API provides a 99.99% uptime SLA for Premium and Enterprise plans:

- **99.99% uptime:** Maximum 4.38 minutes of downtime per month
- **Credits for violations:** Pro-rated credits for SLA violations
- **Planned maintenance:** Announced 7 days in advance, doesn't count against SLA

## API Terms of Service

By using the v2 API, you agree to:

- Use the API only for lawful purposes
- Not abuse rate limits or attempt to circumvent them
- Secure your credentials and not share them
- Report security vulnerabilities responsibly
- Comply with all applicable laws and regulations

Full terms available at https://www.example.com/terms

---

# Troubleshooting & Support

## Common Issues

### Authentication Failures

**Symptom:** `401 Unauthorized` errors

**Solutions:**

1. Verify credentials are correct
2. Check token hasn't expired
3. Ensure `Authorization: Bearer <token>` header is included
4. Verify token refresh logic is working

### Rate Limiting

**Symptom:** `429 Too Many Requests` errors

**Solutions:**

1. Implement exponential backoff
2. Respect `Retry-After` header
3. Cache frequently-accessed data
4. Spread requests evenly over time
5. Consider upgrading to a higher-tier plan

### Pagination Issues

**Symptom:** Incomplete or duplicate results

**Solutions:**

1. Use cursor-based pagination (not offset-based)
2. Don't construct cursors manually
3. Handle cursor expiration (restart pagination if expired)
4. Avoid modifying the dataset during pagination

### Webhook Delivery Failures

**Symptom:** Webhooks not received

**Solutions:**

1. Verify webhook URL is publicly accessible
2. Check for firewall/security group restrictions
3. Return 200-299 status code within 10 seconds
4. Implement signature verification correctly
5. Review delivery logs in the developer portal

## Debugging Tools

### Request Inspector

The developer portal includes a request inspector showing:

- Request/response headers
- Payload bodies
- Response times
- Error messages

Access at: https://developers.example.com/inspector

### Webhook Logs

View webhook delivery attempts, responses, and retry status:

https://developers.example.com/webhooks/{webhook_id}/logs

### API Status Page

Monitor real-time API status and incident history:

https://status.example.com

Subscribe to status updates via email, SMS, or Slack.

## Support Channels

### Documentation

- **API Reference:** https://docs.example.com/api/v2
- **Migration Guide:** https://docs.example.com/api/migration
- **SDK Documentation:** https://docs.example.com/sdks

### Community Support

- **Developer Forum:** https://forum.example.com
- **Stack Overflow:** Tag your questions with `example-api`
- **GitHub Discussions:** https://github.com/example/api-sdk/discussions

### Direct Support

- **Email:** api-support@example.com
- **Response time:** 24 hours for Standard, 4 hours for Premium, 1 hour for Enterprise
- **Chat:** Available in developer portal for Premium/Enterprise customers

## Migration Assistance

Need help with migration? Our team provides:

- **Migration consultation:** 1-hour video call to review your integration
- **Code review:** Review your migration code before production deployment
- **Dedicated Slack channel:** Real-time support during migration (Enterprise only)

Request migration assistance at: https://developers.example.com/support/migration

---

# Appendix A: Deprecated Endpoints

The following v1 endpoints have been removed in v2:

## GET /v1/users/search

**Status:** Removed in v2
**Replacement:** Use `GET /v2/users` with filter parameters

**v1 Example:**

```http
GET /v1/users/search?q=alice&status=active HTTP/1.1
```

**v2 Equivalent:**

```http
GET /v2/users?filter[email]=alice&filter[status]=active HTTP/1.1
```

## POST /v1/batch

**Status:** Removed in v2
**Replacement:** Use individual endpoints with concurrent requests or `POST /v2/bulk/{resource}`

**v1 Example:**

```http
POST /v1/batch HTTP/1.1
Content-Type: application/json

{
  "requests": [
    { "method": "GET", "path": "/users/usr_123" },
    { "method": "GET", "path": "/users/usr_456" }
  ]
}
```

**v2 Equivalent (concurrent requests):**

```javascript
const [user1, user2] = await Promise.all([
  client.users.get('usr_123'),
  client.users.get('usr_456'),
]);
```

**v2 Equivalent (bulk endpoint):**

```http
POST /v2/bulk/users HTTP/1.1
Content-Type: application/json

{
  "operations": [
    { "method": "get", "id": "usr_123" },
    { "method": "get", "id": "usr_456" }
  ]
}
```

## GET /v1/status

**Status:** Removed in v2
**Replacement:** Use `GET /v2/health`

**v1 Example:**

```http
GET /v1/status HTTP/1.1
```

**v2 Equivalent:**

```http
GET /v2/health HTTP/1.1
```

**Response format has also changed. See the [Health & Status Endpoints](#health--status-endpoints) section for details.**

---

# Appendix B: Error Code Reference

Complete list of v2 API error types:

| Error Type | Status | Description | Retry? |
|------------|--------|-------------|--------|
| `validation_error` | 400 | Request validation failed | No |
| `authentication_required` | 401 | Missing/invalid authentication | No |
| `insufficient_permissions` | 403 | Lacks required scope | No |
| `resource_not_found` | 404 | Resource doesn't exist | No |
| `conflict` | 409 | Request conflicts with current state | No |
| `rate_limit_exceeded` | 429 | Rate limit exceeded | Yes (after delay) |
| `internal_server_error` | 500 | Unexpected server error | Yes (with backoff) |
| `service_unavailable` | 503 | Temporary unavailability | Yes (with backoff) |
| `invalid_cursor` | 400 | Pagination cursor expired/invalid | No (restart pagination) |
| `invalid_field_selection` | 400 | Invalid field in `fields` parameter | No |
| `webhook_signature_invalid` | 401 | Webhook signature verification failed | No |
| `token_expired` | 401 | JWT token expired | No (refresh token) |
| `token_invalid` | 401 | JWT token malformed/invalid | No |
| `scope_insufficient` | 403 | Token lacks required scope | No |

---

# Appendix C: Migration FAQ

**Q: What is the deadline for migrating to v2?**
A: The v1 API will be fully decommissioned on September 30, 2026. Migrate before this date to avoid service disruption.

**Q: Can I use both v1 and v2 simultaneously?**
A: Yes, you can use both during the parallel run period (until June 30, 2026).

**Q: Will my v1 API keys work with v2 endpoints?**
A: No, v2 endpoints require JWT authentication. V1 API keys only work with v1 endpoints.

**Q: What happens if I don't migrate by the deadline?**
A: After September 30, 2026, all v1 endpoints will return `410 Gone`. Your integration will break.

**Q: How long does migration typically take?**
A: Most teams complete migration in 4-8 weeks, depending on integration complexity.

**Q: Do I need to change my database schema?**
A: Generally no. The v2 API uses the same resource IDs (`usr_*`, `org_*`, etc.) as v1.

**Q: Will v2 break my existing webhooks?**
A: Yes, webhook payloads have changed. Update your webhook handlers to parse the new event envelope format.

**Q: How do I test my v2 integration without affecting production?**
A: Use the sandbox environment at `https://api-sandbox.example.com/v2`.

**Q: Can I get help with migration?**
A: Yes, we offer migration consultation, code review, and dedicated support. Contact api-support@example.com.

**Q: What if I find a bug in the v2 API?**
A: Report bugs to api-support@example.com with reproduction steps and request/response details.

**Q: Will there be a v3 API?**
A: We have no immediate plans for v3. The v2 API is designed for long-term stability with versioned schemas and backward-compatible changes.

---

# Appendix D: Glossary

| Term | Definition |
|------|------------|
| **Access Token** | Short-lived JWT token used for API authentication |
| **Cursor** | Opaque pagination pointer to a specific record |
| **Event Envelope** | Wrapper structure for webhook payloads in v2 |
| **HMAC** | Hash-based Message Authentication Code (for webhook signatures) |
| **Idempotency** | Property where repeated operations have the same effect as a single operation |
| **JWT** | JSON Web Token, a compact and secure token format |
| **Offset Pagination** | Pagination using `page` and `per_page` parameters (deprecated in v2) |
| **Opaque Token** | Token whose structure is not meant to be parsed or understood by clients |
| **Problem Details** | RFC 7807 standard for HTTP error responses |
| **Refresh Token** | Long-lived token for obtaining new access tokens |
| **Scope** | Permission granted to an API token (e.g., `users:read`) |
| **Webhook** | HTTP callback for real-time event notifications |

---

# Appendix E: Version History

## v2.0.0 (March 15, 2026)

**Breaking Changes:**

- Authentication: Replaced X-API-Key with JWT Bearer tokens
- Rate limiting: Replaced X-RateLimit-* headers with IETF standard headers
- Pagination: Replaced offset-based with cursor-based pagination
- Error format: Adopted RFC 7807 Problem Details
- Webhook payloads: Wrapped in event envelope with dot notation event types
- Deprecated endpoints: Removed /v1/users/search, /v1/batch, /v1/status

**New Features:**

- OAuth 2.1 support with PKCE
- Field selection via `fields` parameter
- Bulk operation endpoints
- Webhook delivery guarantees with configurable retry policies
- Enhanced error messages with field-level validation details
- HTTP/2 support

**Performance Improvements:**

- 40% reduction in average response time
- Cursor-based pagination for consistent, fast iteration
- Gzip compression support

**Security Enhancements:**

- JWT-based authentication with short-lived tokens
- HMAC-SHA256 webhook signatures
- Granular scope-based permissions

## v1.0.0 (January 1, 2024)

Initial API release (deprecated September 30, 2026)

---

# Summary of Breaking Changes

For quick reference, here are all breaking changes in v2:

1. **Authentication**: X-API-Key header → Authorization: Bearer <jwt>
2. **Rate limit headers**: X-RateLimit-* → RateLimit-* (IETF standard)
3. **Rate limit reset format**: HTTP-date string → Unix timestamp (integer)
4. **Retry-After format**: HTTP-date string → seconds (integer)
5. **Pagination**: page/per_page → cursor/limit
6. **Pagination response**: page/total_pages → next_cursor/has_more
7. **Error format**: { error: { code, message } } → RFC 7807 Problem Details
8. **Error message field**: error.message → detail
9. **Webhook payload**: Flat structure → Event envelope with data field
10. **Webhook event type**: action field → type field with dot notation
11. **Deprecated endpoints removed**: /v1/users/search, /v1/batch, /v1/status

**Migration checklist:** Verify all 11 items are addressed in your codebase before deploying to production.

---

**End of API v2 Migration Guide**

For the latest updates, visit https://docs.example.com/api/migration

Questions? Contact api-support@example.com

---

# Appendix F: Complete Endpoint Catalog

This section provides exhaustive documentation for every available v2 endpoint with complete request/response examples.

## Users Endpoints (Extended Documentation)

### GET /v2/users - Advanced Filtering

Beyond the basic filtering documented earlier, the users endpoint supports advanced query combinations:

**Combined Filters:**

```http
GET /v2/users?filter[status]=active&filter[role]=admin&filter[created_after]=2026-01-01&filter[metadata.department]=Engineering HTTP/1.1
```

**Response with full expansion:**

```json
{
  "data": [
    {
      "id": "usr_1234567890",
      "email": "admin1@example.com",
      "name": "Administrator One",
      "role": "admin",
      "status": "active",
      "created_at": "2026-01-15T10:30:00Z",
      "updated_at": "2026-03-10T14:22:00Z",
      "metadata": {
        "department": "Engineering",
        "location": "San Francisco",
        "timezone": "America/Los_Angeles",
        "phone": "+1-555-0100",
        "employee_id": "EMP001",
        "hire_date": "2025-01-15",
        "manager_id": "usr_0000000001"
      },
      "preferences": {
        "email_notifications": true,
        "sms_notifications": false,
        "language": "en-US",
        "theme": "dark"
      },
      "permissions": [
        "users:read",
        "users:write",
        "organizations:read",
        "organizations:write",
        "billing:read"
      ]
    }
  ],
  "pagination": {
    "next_cursor": null,
    "has_more": false,
    "total_count": 1
  }
}
```

### PATCH /v2/users/{user_id}/preferences

Update user preferences without affecting core user data:

**Request:**

```http
PATCH /v2/users/usr_1234567890/preferences HTTP/1.1
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "email_notifications": false,
  "theme": "light"
}
```

**Response (200 OK):**

```json
{
  "email_notifications": false,
  "sms_notifications": false,
  "language": "en-US",
  "theme": "light"
}
```

### POST /v2/users/{user_id}/reset-password

Initiate a password reset for a user:

**Request:**

```http
POST /v2/users/usr_1234567890/reset-password HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (202 Accepted):**

```json
{
  "message": "Password reset email sent",
  "reset_token_expires_at": "2026-03-15T20:30:00Z"
}
```

### GET /v2/users/{user_id}/activity

Retrieve user activity logs:

**Request:**

```http
GET /v2/users/usr_1234567890/activity?limit=50&filter[action]=login HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response:**

```json
{
  "data": [
    {
      "id": "act_1111111111",
      "user_id": "usr_1234567890",
      "action": "login",
      "ip_address": "203.0.113.42",
      "user_agent": "Mozilla/5.0...",
      "timestamp": "2026-03-15T09:00:00Z",
      "metadata": {
        "location": "San Francisco, CA",
        "device": "Desktop"
      }
    }
  ],
  "pagination": {
    "next_cursor": "eyJpZCI6ImFjdF8yMjIyMjIyMjIyIn0=",
    "has_more": true,
    "total_count": 247
  }
}
```

## Organizations Endpoints (Extended Documentation)

### GET /v2/organizations/{org_id}/members

List all members of an organization:

**Request:**

```http
GET /v2/organizations/org_9876543210/members?limit=100&filter[role]=admin HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response:**

```json
{
  "data": [
    {
      "user_id": "usr_1234567890",
      "organization_id": "org_9876543210",
      "role": "admin",
      "joined_at": "2025-12-01T08:00:00Z",
      "permissions": [
        "billing:write",
        "members:write",
        "settings:write"
      ]
    }
  ],
  "pagination": {
    "next_cursor": null,
    "has_more": false,
    "total_count": 1
  }
}
```

### POST /v2/organizations/{org_id}/members

Add a member to an organization:

**Request:**

```http
POST /v2/organizations/org_9876543210/members HTTP/1.1
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "user_id": "usr_5544332211",
  "role": "member"
}
```

**Response (201 Created):**

```json
{
  "user_id": "usr_5544332211",
  "organization_id": "org_9876543210",
  "role": "member",
  "joined_at": "2026-03-15T18:45:00Z",
  "permissions": [
    "read"
  ]
}
```

### DELETE /v2/organizations/{org_id}/members/{user_id}

Remove a member from an organization:

**Request:**

```http
DELETE /v2/organizations/org_9876543210/members/usr_5544332211 HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (204 No Content):**

(Empty response body)

## Billing Endpoints (Extended Documentation)

### GET /v2/billing/usage

Retrieve current billing period usage:

**Request:**

```http
GET /v2/billing/usage HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response:**

```json
{
  "period_start": "2026-03-01T00:00:00Z",
  "period_end": "2026-04-01T00:00:00Z",
  "usage": {
    "api_requests": 342567,
    "bandwidth_gb": 124.8,
    "storage_gb": 45.2,
    "compute_hours": 89.5
  },
  "limits": {
    "api_requests": 1000000,
    "bandwidth_gb": 500,
    "storage_gb": 100,
    "compute_hours": 200
  },
  "estimated_cost": {
    "amount": 29900,
    "currency": "USD"
  }
}
```

### GET /v2/billing/invoices/{invoice_id}

Retrieve a specific invoice:

**Request:**

```http
GET /v2/billing/invoices/inv_1234567890 HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response:**

```json
{
  "id": "inv_1234567890",
  "amount": 99900,
  "currency": "USD",
  "status": "paid",
  "due_date": "2026-03-01",
  "paid_at": "2026-02-28T10:00:00Z",
  "pdf_url": "https://api.example.com/billing/invoices/inv_1234567890/pdf",
  "line_items": [
    {
      "description": "Standard Plan - March 2026",
      "quantity": 1,
      "unit_price": 99900,
      "amount": 99900
    }
  ],
  "payment_method": {
    "type": "card",
    "last4": "4242",
    "brand": "Visa"
  }
}
```

### POST /v2/billing/subscription

Update billing subscription:

**Request:**

```http
POST /v2/billing/subscription HTTP/1.1
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "plan": "premium",
  "billing_cycle": "annual"
}
```

**Response (200 OK):**

```json
{
  "id": "sub_1234567890",
  "plan": "premium",
  "billing_cycle": "annual",
  "amount": 1199880,
  "currency": "USD",
  "next_billing_date": "2027-03-15",
  "status": "active"
}
```

---

# Appendix G: SDK Code Examples (All Languages)

This section provides comprehensive examples for all supported SDKs across multiple programming languages.

## Node.js SDK - Complete Examples

### Installation and Setup

```bash
npm install @example/api-sdk@^3.0.0
```

### Basic CRUD Operations

```javascript
const { ApiClient } = require('@example/api-sdk');

const client = new ApiClient({
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
  environment: 'production', // or 'sandbox'
});

// Create a user
async function createUser() {
  try {
    const user = await client.users.create({
      email: 'newuser@example.com',
      name: 'New User',
      role: 'member',
      metadata: {
        department: 'Sales',
        location: 'New York'
      }
    });
    console.log('User created:', user.id);
    return user;
  } catch (error) {
    console.error('Error creating user:', error.message);
    throw error;
  }
}

// Read a user
async function getUser(userId) {
  try {
    const user = await client.users.get(userId, {
      fields: ['id', 'email', 'name', 'role', 'metadata']
    });
    console.log('User retrieved:', user);
    return user;
  } catch (error) {
    console.error('Error fetching user:', error.message);
    throw error;
  }
}

// Update a user
async function updateUser(userId, updates) {
  try {
    const user = await client.users.update(userId, updates);
    console.log('User updated:', user.id);
    return user;
  } catch (error) {
    console.error('Error updating user:', error.message);
    throw error;
  }
}

// Delete a user
async function deleteUser(userId) {
  try {
    await client.users.delete(userId);
    console.log('User deleted:', userId);
  } catch (error) {
    console.error('Error deleting user:', error.message);
    throw error;
  }
}
```

### Advanced Pagination

```javascript
// Iterate through all users
async function getAllUsers() {
  const allUsers = [];
  
  for await (const user of client.users.list({ 
    limit: 100,
    filter: { status: 'active' },
    sort: '-created_at'
  })) {
    allUsers.push(user);
    console.log(`Fetched user: ${user.email}`);
  }
  
  console.log(`Total users: ${allUsers.length}`);
  return allUsers;
}

// Manual pagination with cursors
async function paginateManually() {
  let cursor = null;
  let page = 1;
  
  do {
    const response = await client.users.list({ 
      limit: 50,
      cursor 
    }).raw(); // Get raw response with pagination metadata
    
    console.log(`Page ${page}: ${response.data.length} users`);
    response.data.forEach(user => console.log(`  - ${user.email}`));
    
    cursor = response.pagination.next_cursor;
    page++;
  } while (cursor);
}
```

### Error Handling Patterns

```javascript
const { 
  ValidationError, 
  AuthenticationError, 
  RateLimitError,
  ApiError 
} = require('@example/api-sdk');

async function robustApiCall() {
  try {
    const user = await client.users.create({
      email: 'test@example.com',
      name: 'Test User'
    });
    return user;
  } catch (error) {
    if (error instanceof ValidationError) {
      console.error('Validation failed:');
      error.invalidFields.forEach(field => {
        console.error(`  ${field.field}: ${field.message}`);
      });
      // Handle validation errors (e.g., show to user)
    } else if (error instanceof AuthenticationError) {
      console.error('Authentication failed. Re-authenticating...');
      // Trigger re-authentication flow
      await client.auth.refresh();
    } else if (error instanceof RateLimitError) {
      console.error(`Rate limited. Waiting ${error.retryAfter} seconds...`);
      // Wait and retry
      await sleep(error.retryAfter * 1000);
      return robustApiCall(); // Retry
    } else if (error instanceof ApiError) {
      console.error(`API error (${error.status}): ${error.detail}`);
      // Generic API error handling
    } else {
      console.error('Unexpected error:', error);
      throw error;
    }
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
```

### Webhook Integration

```javascript
const { Webhooks } = require('@example/api-sdk');
const express = require('express');

const app = express();
const webhooks = new Webhooks(process.env.WEBHOOK_SECRET);

app.use(express.raw({ type: 'application/json' }));

app.post('/webhooks', (req, res) => {
  const signature = req.headers['x-webhook-signature'];
  const payload = req.body;

  try {
    // Verify signature
    const event = webhooks.verify(payload, signature);
    
    // Process event
    handleEvent(event);
    
    res.status(200).json({ received: true });
  } catch (error) {
    console.error('Invalid webhook signature:', error);
    res.status(401).json({ error: 'Invalid signature' });
  }
});

function handleEvent(event) {
  console.log(`Received event: ${event.type} (ID: ${event.id})`);
  
  switch (event.type) {
    case 'user.created':
      console.log('New user created:', event.data.email);
      // Send welcome email, etc.
      break;
    case 'user.updated':
      console.log('User updated:', event.data.user_id);
      // Sync with internal database, etc.
      break;
    case 'user.deleted':
      console.log('User deleted:', event.data.user_id);
      // Clean up related data, etc.
      break;
    case 'payment.succeeded':
      console.log('Payment succeeded:', event.data.amount);
      // Fulfill order, etc.
      break;
    default:
      console.log('Unhandled event type:', event.type);
  }
}

app.listen(3000, () => {
  console.log('Webhook server listening on port 3000');
});
```

## Python SDK - Complete Examples

### Installation and Setup

```bash
pip install example-api-sdk>=3.0.0
```

### Basic CRUD Operations

```python
import os
from example_api_sdk import ApiClient, ValidationError, RateLimitError

client = ApiClient(
    client_id=os.getenv("CLIENT_ID"),
    client_secret=os.getenv("CLIENT_SECRET"),
    environment="production"  # or "sandbox"
)

# Create a user
def create_user():
    try:
        user = client.users.create(
            email="newuser@example.com",
            name="New User",
            role="member",
            metadata={
                "department": "Sales",
                "location": "New York"
            }
        )
        print(f"User created: {user['id']}")
        return user
    except ValidationError as e:
        print("Validation failed:")
        for field in e.invalid_fields:
            print(f"  {field['field']}: {field['message']}")
        raise

# Read a user
def get_user(user_id):
    try:
        user = client.users.get(
            user_id,
            fields=["id", "email", "name", "role", "metadata"]
        )
        print(f"User retrieved: {user}")
        return user
    except Exception as e:
        print(f"Error fetching user: {e}")
        raise

# Update a user
def update_user(user_id, updates):
    try:
        user = client.users.update(user_id, **updates)
        print(f"User updated: {user['id']}")
        return user
    except Exception as e:
        print(f"Error updating user: {e}")
        raise

# Delete a user
def delete_user(user_id):
    try:
        client.users.delete(user_id)
        print(f"User deleted: {user_id}")
    except Exception as e:
        print(f"Error deleting user: {e}")
        raise
```

### Advanced Pagination

```python
# Iterate through all users
def get_all_users():
    all_users = []
    
    for user in client.users.list(
        limit=100,
        filter={"status": "active"},
        sort="-created_at"
    ):
        all_users.append(user)
        print(f"Fetched user: {user['email']}")
    
    print(f"Total users: {len(all_users)}")
    return all_users

# Manual pagination with cursors
def paginate_manually():
    cursor = None
    page = 1
    
    while True:
        response = client.users.list(
            limit=50,
            cursor=cursor
        ).raw()  # Get raw response with pagination metadata
        
        print(f"Page {page}: {len(response['data'])} users")
        for user in response['data']:
            print(f"  - {user['email']}")
        
        cursor = response['pagination']['next_cursor']
        if not cursor:
            break
        page += 1
```

### Async Support (Python 3.7+)

```python
import asyncio
from example_api_sdk import AsyncApiClient

async_client = AsyncApiClient(
    client_id=os.getenv("CLIENT_ID"),
    client_secret=os.getenv("CLIENT_SECRET")
)

async def async_operations():
    # Concurrent API calls
    users, orgs = await asyncio.gather(
        async_client.users.list(limit=10).to_list(),
        async_client.organizations.list(limit=10).to_list()
    )
    
    print(f"Fetched {len(users)} users and {len(orgs)} organizations")
    
    # Async iteration
    async for user in async_client.users.list(limit=100):
        print(f"User: {user['email']}")

# Run async code
asyncio.run(async_operations())
```

### Webhook Integration (Flask)

```python
from flask import Flask, request
from example_api_sdk import Webhooks

app = Flask(__name__)
webhooks = Webhooks(os.getenv("WEBHOOK_SECRET"))

@app.route('/webhooks', methods=['POST'])
def handle_webhook():
    signature = request.headers.get('X-Webhook-Signature')
    payload = request.get_data(as_text=True)
    
    try:
        event = webhooks.verify(payload, signature)
        handle_event(event)
        return {'received': True}, 200
    except Exception as e:
        print(f"Invalid webhook signature: {e}")
        return {'error': 'Invalid signature'}, 401

def handle_event(event):
    print(f"Received event: {event['type']} (ID: {event['id']})")
    
    if event['type'] == 'user.created':
        print(f"New user created: {event['data']['email']}")
        # Send welcome email, etc.
    elif event['type'] == 'user.updated':
        print(f"User updated: {event['data']['user_id']}")
        # Sync with internal database, etc.
    elif event['type'] == 'user.deleted':
        print(f"User deleted: {event['data']['user_id']}")
        # Clean up related data, etc.
    elif event['type'] == 'payment.succeeded':
        print(f"Payment succeeded: {event['data']['amount']}")
        # Fulfill order, etc.
    else:
        print(f"Unhandled event type: {event['type']}")

if __name__ == '__main__':
    app.run(port=3000)
```

## Ruby SDK - Complete Examples

### Installation and Setup

```bash
gem install example-api --version '~> 3.0'
```

### Basic Usage

```ruby
require 'example/api'

client = Example::ApiClient.new(
  client_id: ENV['CLIENT_ID'],
  client_secret: ENV['CLIENT_SECRET'],
  environment: :production # or :sandbox
)

# Create a user
def create_user(client)
  user = client.users.create(
    email: 'newuser@example.com',
    name: 'New User',
    role: 'member',
    metadata: {
      department: 'Sales',
      location: 'New York'
    }
  )
  puts "User created: #{user.id}"
  user
rescue Example::ValidationError => e
  puts "Validation failed:"
  e.invalid_fields.each do |field|
    puts "  #{field[:field]}: #{field[:message]}"
  end
  raise
end

# List users with pagination
def list_users(client)
  client.users.list(limit: 100, filter: { status: 'active' }).each do |user|
    puts "User: #{user.email}"
  end
end

# Webhook handling (Rails)
class WebhooksController < ApplicationController
  skip_before_action :verify_authenticity_token
  
  def create
    signature = request.headers['X-Webhook-Signature']
    payload = request.raw_post
    
    webhooks = Example::Webhooks.new(ENV['WEBHOOK_SECRET'])
    
    begin
      event = webhooks.verify(payload, signature)
      handle_event(event)
      render json: { received: true }, status: 200
    rescue Example::WebhookError => e
      render json: { error: 'Invalid signature' }, status: 401
    end
  end
  
  private
  
  def handle_event(event)
    case event[:type]
    when 'user.created'
      # Handle user creation
    when 'user.updated'
      # Handle user update
    else
      Rails.logger.info "Unhandled event: #{event[:type]}"
    end
  end
end
```

## Go SDK - Complete Examples

### Installation and Setup

```bash
go get github.com/example/api-go/v3
```

### Basic Usage

```go
package main

import (
    "context"
    "fmt"
    "log"
    "os"
    
    "github.com/example/api-go/v3"
)

func main() {
    client := api.NewClient(
        api.WithClientCredentials(
            os.Getenv("CLIENT_ID"),
            os.Getenv("CLIENT_SECRET"),
        ),
        api.WithEnvironment(api.Production),
    )
    
    ctx := context.Background()
    
    // Create a user
    user, err := client.Users.Create(ctx, &api.CreateUserRequest{
        Email: "newuser@example.com",
        Name:  "New User",
        Role:  api.RoleMember,
        Metadata: map[string]string{
            "department": "Sales",
            "location":   "New York",
        },
    })
    if err != nil {
        log.Fatalf("Error creating user: %v", err)
    }
    fmt.Printf("User created: %s\n", user.ID)
    
    // List users
    iter := client.Users.List(ctx, &api.ListUsersRequest{
        Limit: 100,
        Filter: &api.UserFilter{
            Status: api.StatusActive,
        },
    })
    
    for iter.Next() {
        user := iter.User()
        fmt.Printf("User: %s (%s)\n", user.Email, user.ID)
    }
    if err := iter.Err(); err != nil {
        log.Fatalf("Error listing users: %v", err)
    }
}

// Webhook handling
import (
    "net/http"
    
    "github.com/example/api-go/v3/webhooks"
)

func handleWebhook(w http.ResponseWriter, r *http.Request) {
    signature := r.Header.Get("X-Webhook-Signature")
    
    event, err := webhooks.Verify(r.Body, signature, os.Getenv("WEBHOOK_SECRET"))
    if err != nil {
        http.Error(w, "Invalid signature", http.StatusUnauthorized)
        return
    }
    
    switch event.Type {
    case webhooks.EventUserCreated:
        data := event.Data.(webhooks.UserCreatedData)
        fmt.Printf("User created: %s\n", data.Email)
    case webhooks.EventUserUpdated:
        data := event.Data.(webhooks.UserUpdatedData)
        fmt.Printf("User updated: %s\n", data.UserID)
    default:
        fmt.Printf("Unhandled event: %s\n", event.Type)
    }
    
    w.WriteHeader(http.StatusOK)
    w.Write([]byte(`{"received": true}`))
}
```

## PHP SDK - Complete Examples

### Installation and Setup

```bash
composer require example/api-sdk:^3.0
```

### Basic Usage

```php
<?php

require 'vendor/autoload.php';

use Example\ApiClient;
use Example\Exceptions\ValidationException;

$client = new ApiClient([
    'client_id' => getenv('CLIENT_ID'),
    'client_secret' => getenv('CLIENT_SECRET'),
    'environment' => 'production', // or 'sandbox'
]);

// Create a user
try {
    $user = $client->users->create([
        'email' => 'newuser@example.com',
        'name' => 'New User',
        'role' => 'member',
        'metadata' => [
            'department' => 'Sales',
            'location' => 'New York'
        ]
    ]);
    echo "User created: {$user->id}\n";
} catch (ValidationException $e) {
    echo "Validation failed:\n";
    foreach ($e->getInvalidFields() as $field) {
        echo "  {$field['field']}: {$field['message']}\n";
    }
}

// List users
foreach ($client->users->list(['limit' => 100]) as $user) {
    echo "User: {$user->email}\n";
}

// Webhook handling
use Example\Webhooks;

$webhooks = new Webhooks(getenv('WEBHOOK_SECRET'));
$signature = $_SERVER['HTTP_X_WEBHOOK_SIGNATURE'];
$payload = file_get_contents('php://input');

try {
    $event = $webhooks->verify($payload, $signature);
    
    switch ($event['type']) {
        case 'user.created':
            echo "User created: {$event['data']['email']}\n";
            break;
        case 'user.updated':
            echo "User updated: {$event['data']['user_id']}\n";
            break;
        default:
            echo "Unhandled event: {$event['type']}\n";
    }
    
    http_response_code(200);
    echo json_encode(['received' => true]);
} catch (Exception $e) {
    http_response_code(401);
    echo json_encode(['error' => 'Invalid signature']);
}
```

---

# Appendix H: Performance Benchmarks & Optimization

This section provides detailed performance characteristics and optimization strategies.

## Response Time Benchmarks

### Methodology

All benchmarks conducted from US-East-1 to API servers in US-East-1:
- Client: c5.xlarge EC2 instance (4 vCPU, 8 GB RAM)
- Network: 10 Gbps network within AWS region
- Duration: 1-hour sustained load test
- Tool: Apache Bench (ab) and custom benchmarking suite

### GET /v2/users/{id} Benchmarks

```
Benchmark: GET /v2/users/{user_id}
Requests: 100,000
Concurrency: 100

Results:
  Mean:           45ms
  Median (p50):   42ms
  p90:            89ms
  p95:            120ms
  p99:            250ms
  Min:            12ms
  Max:            1,847ms

Throughput: 2,222 requests/second
Success Rate: 99.97%
```

### GET /v2/users (List) Benchmarks

```
Benchmark: GET /v2/users?limit=100
Requests: 10,000
Concurrency: 50

Results:
  Mean:           180ms
  Median (p50):   165ms
  p90:            320ms
  p95:            400ms
  p99:            650ms
  Min:            87ms
  Max:            2,134ms

Throughput: 277 requests/second
Success Rate: 99.95%
```

### POST /v2/users (Create) Benchmarks

```
Benchmark: POST /v2/users
Requests: 10,000
Concurrency: 50

Results:
  Mean:           95ms
  Median (p50):   88ms
  p90:            165ms
  p95:            220ms
  p99:            380ms
  Min:            45ms
  Max:            1,562ms

Throughput: 526 requests/second
Success Rate: 99.92%
```

### POST /v2/bulk/users (Bulk Operations)

```
Benchmark: POST /v2/bulk/users (50 operations per request)
Requests: 1,000
Concurrency: 10

Results:
  Mean:           420ms
  Median (p50):   390ms
  p90:            680ms
  p95:            850ms
  p99:            1,200ms
  Min:            210ms
  Max:            3,245ms

Throughput: 23.8 requests/second (1,190 operations/second)
Success Rate: 99.90%
```

## Optimization Strategies

### 1. Connection Pooling Impact

**Without connection pooling:**
- Mean response time: 180ms
- TLS handshake overhead: ~70ms per request

**With connection pooling (keep-alive):**
- Mean response time: 45ms
- TLS handshake overhead: Amortized across requests

**Recommendation:** Always use HTTP keep-alive and connection pooling.

```javascript
const https = require('https');

const agent = new https.Agent({
  keepAlive: true,
  maxSockets: 50,
  keepAliveMsecs: 30000
});

// Use with fetch or axios
fetch('https://api.example.com/v2/users', { agent });
```

### 2. Compression Impact

**Without gzip:**
- Payload size (100 users): 45 KB
- Transfer time: ~18ms (at 20 Mbps)

**With gzip:**
- Payload size (100 users): 8 KB (82% reduction)
- Transfer time: ~3ms (at 20 Mbps)

**Recommendation:** Always enable gzip compression.

```http
GET /v2/users HTTP/1.1
Accept-Encoding: gzip
```

### 3. Field Selection Impact

**Full object (all fields):**
- Payload size: 2.1 KB per user
- Response time: 165ms (100 users)

**Selected fields (id, email, name only):**
- Payload size: 0.4 KB per user (81% reduction)
- Response time: 95ms (100 users, 42% faster)

**Recommendation:** Use field selection for large lists.

```http
GET /v2/users?fields=id,email,name HTTP/1.1
```

### 4. Caching Strategy

**Cache Hit Ratio Impact:**

| Hit Ratio | Mean Response Time | Cost Reduction |
|-----------|-------------------|----------------|
| 0% (no cache) | 180ms | 0% |
| 50% | 95ms | 50% |
| 80% | 45ms | 80% |
| 95% | 18ms | 95% |

**Recommended caching strategy:**

```javascript
const NodeCache = require('node-cache');
const cache = new NodeCache({
  stdTTL: 600,        // 10-minute default TTL
  checkperiod: 120,   // Check for expired keys every 2 minutes
  useClones: false    // Don't clone objects (performance)
});

async function getCachedUser(userId) {
  const cacheKey = `user:${userId}`;
  
  // Try cache first
  let user = cache.get(cacheKey);
  if (user) {
    console.log('Cache hit');
    return user;
  }
  
  // Cache miss - fetch from API
  console.log('Cache miss');
  user = await client.users.get(userId);
  
  // Store in cache
  cache.set(cacheKey, user);
  return user;
}
```

### 5. Bulk Operations vs. Sequential

**Sequential requests (100 operations):**
- Total time: 9,500ms (95ms * 100)
- Throughput: 10.5 operations/second

**Concurrent requests (100 operations, 10 concurrent):**
- Total time: 950ms
- Throughput: 105 operations/second (10x faster)

**Bulk endpoint (100 operations in 2 requests of 50 each):**
- Total time: 840ms (420ms * 2)
- Throughput: 119 operations/second (11.4x faster)

**Recommendation:** Use bulk endpoints for batch operations.

### 6. HTTP/2 Multiplexing

**HTTP/1.1 (6 concurrent connections):**
- 100 requests: 2,800ms
- Throughput: 35.7 requests/second

**HTTP/2 (single multiplexed connection):**
- 100 requests: 1,200ms
- Throughput: 83.3 requests/second (2.3x faster)

**Recommendation:** Enable HTTP/2 in your client.

### 7. Geographical Distribution

**Response time by client location:**

| Client Location | API Region | Latency | Total Response Time |
|-----------------|------------|---------|---------------------|
| US-East-1 | US-East-1 | 0.5ms | 45ms |
| US-West-1 | US-East-1 | 65ms | 110ms |
| EU-West-1 | US-East-1 | 85ms | 130ms |
| APAC (Singapore) | US-East-1 | 220ms | 265ms |

**With regional endpoints:**

| Client Location | Nearest API Region | Latency | Total Response Time |
|-----------------|-------------------|---------|---------------------|
| US-West-1 | US-West-1 | 0.5ms | 45ms |
| EU-West-1 | EU-West-1 | 0.5ms | 45ms |
| APAC (Singapore) | APAC-1 | 0.5ms | 45ms |

**Recommendation:** Use regional API endpoints when available.

---

# Appendix I: Security Audit Checklist

Use this checklist to ensure your v2 API integration follows security best practices.

## Authentication & Authorization

- [ ] Credentials stored in environment variables or secret management system
- [ ] No credentials hardcoded in source code
- [ ] No credentials committed to version control
- [ ] Token refresh logic implemented correctly
- [ ] Access tokens have appropriate expiration (1 hour recommended)
- [ ] Refresh tokens stored securely (encrypted at rest)
- [ ] Client secrets rotated quarterly
- [ ] Scopes limited to minimum required permissions
- [ ] Multi-factor authentication enabled for admin accounts

## Data Protection

- [ ] All API calls use HTTPS (no HTTP)
- [ ] TLS version 1.2 or higher enforced
- [ ] Certificate validation enabled (no self-signed certs in production)
- [ ] Sensitive data encrypted at rest
- [ ] PII (personally identifiable information) handled per GDPR/CCPA
- [ ] Data retention policies implemented
- [ ] Right to deletion (GDPR Article 17) supported

## Input Validation

- [ ] All user input validated before API requests
- [ ] Email addresses validated against RFC 5322
- [ ] SQL injection prevention (parameterized queries)
- [ ] XSS prevention (output encoding)
- [ ] CSRF tokens used for state-changing operations
- [ ] File upload restrictions (type, size, content validation)

## Webhook Security

- [ ] Webhook signatures verified on every request
- [ ] Constant-time comparison used for signature verification
- [ ] Webhook secrets stored securely
- [ ] HTTPS required for webhook endpoints
- [ ] Webhook endpoint rate limited
- [ ] Idempotency implemented (using event IDs)

## Rate Limiting & DDoS Protection

- [ ] Client-side rate limiting implemented
- [ ] Rate limit headers parsed and respected
- [ ] Exponential backoff implemented for retries
- [ ] Maximum retry attempts capped
- [ ] Request timeouts configured
- [ ] Circuit breaker pattern implemented for API failures

## Logging & Monitoring

- [ ] Authentication failures logged
- [ ] Rate limit violations logged
- [ ] Unusual activity patterns monitored
- [ ] Security events alerted in real-time
- [ ] Logs stored for minimum 90 days
- [ ] Sensitive data (tokens, passwords) never logged
- [ ] Log access restricted to authorized personnel

## Dependency Management

- [ ] SDKs kept up to date
- [ ] Dependency vulnerability scanning enabled
- [ ] Security advisories monitored
- [ ] Automated dependency updates configured
- [ ] Package lock files used (package-lock.json, poetry.lock)

## Incident Response

- [ ] Security incident response plan documented
- [ ] Contact information for security team available
- [ ] Breach notification procedures defined
- [ ] Token revocation procedure documented
- [ ] Backup credentials available for emergency access

---

# Appendix J: GraphQL API (Preview)

The v2 API includes a GraphQL endpoint for advanced use cases. This section provides an introduction to the GraphQL API.

## GraphQL Endpoint

```
https://api.example.com/v2/graphql
```

## Authentication

Use the same JWT token as REST API:

```http
POST /v2/graphql HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "query": "query { ... }"
}
```

## Schema Overview

### Types

```graphql
type User {
  id: ID!
  email: String!
  name: String!
  role: UserRole!
  status: UserStatus!
  createdAt: DateTime!
  updatedAt: DateTime!
  metadata: JSON
  organization: Organization
}

enum UserRole {
  ADMIN
  MEMBER
  GUEST
}

enum UserStatus {
  ACTIVE
  INACTIVE
  SUSPENDED
}

type Organization {
  id: ID!
  name: String!
  slug: String!
  plan: Plan!
  members(limit: Int, cursor: String): UserConnection!
}

type UserConnection {
  edges: [UserEdge!]!
  pageInfo: PageInfo!
  totalCount: Int!
}

type UserEdge {
  node: User!
  cursor: String!
}

type PageInfo {
  hasNextPage: Boolean!
  hasPreviousPage: Boolean!
  startCursor: String
  endCursor: String
}
```

### Queries

```graphql
type Query {
  user(id: ID!): User
  users(
    limit: Int
    cursor: String
    filter: UserFilter
    sort: UserSort
  ): UserConnection!
  
  organization(id: ID!): Organization
  organizations(
    limit: Int
    cursor: String
  ): OrganizationConnection!
}

input UserFilter {
  status: UserStatus
  role: UserRole
  createdAfter: DateTime
  createdBefore: DateTime
}

input UserSort {
  field: UserSortField!
  direction: SortDirection!
}

enum UserSortField {
  CREATED_AT
  UPDATED_AT
  EMAIL
  NAME
}

enum SortDirection {
  ASC
  DESC
}
```

### Mutations

```graphql
type Mutation {
  createUser(input: CreateUserInput!): CreateUserPayload!
  updateUser(id: ID!, input: UpdateUserInput!): UpdateUserPayload!
  deleteUser(id: ID!): DeleteUserPayload!
}

input CreateUserInput {
  email: String!
  name: String!
  role: UserRole
  metadata: JSON
}

type CreateUserPayload {
  user: User
  errors: [Error!]
}

type Error {
  field: String
  message: String!
}
```

## Example Queries

### Fetch User with Organization

```graphql
query GetUser($id: ID!) {
  user(id: $id) {
    id
    email
    name
    role
    status
    createdAt
    organization {
      id
      name
      plan
    }
  }
}
```

**Variables:**

```json
{
  "id": "usr_1234567890"
}
```

**Response:**

```json
{
  "data": {
    "user": {
      "id": "usr_1234567890",
      "email": "alice@example.com",
      "name": "Alice Johnson",
      "role": "ADMIN",
      "status": "ACTIVE",
      "createdAt": "2026-01-15T10:30:00Z",
      "organization": {
        "id": "org_9876543210",
        "name": "Acme Corporation",
        "plan": "ENTERPRISE"
      }
    }
  }
}
```

### List Users with Filtering

```graphql
query ListUsers($filter: UserFilter, $limit: Int) {
  users(filter: $filter, limit: $limit) {
    edges {
      node {
        id
        email
        name
        role
      }
      cursor
    }
    pageInfo {
      hasNextPage
      endCursor
    }
    totalCount
  }
}
```

**Variables:**

```json
{
  "filter": {
    "status": "ACTIVE",
    "role": "ADMIN"
  },
  "limit": 10
}
```

### Create User Mutation

```graphql
mutation CreateUser($input: CreateUserInput!) {
  createUser(input: $input) {
    user {
      id
      email
      name
    }
    errors {
      field
      message
    }
  }
}
```

**Variables:**

```json
{
  "input": {
    "email": "newuser@example.com",
    "name": "New User",
    "role": "MEMBER"
  }
}
```

## GraphQL vs REST

| Aspect | REST | GraphQL |
|--------|------|---------|
| Requests for related data | Multiple requests | Single request |
| Over-fetching | Common | Eliminated |
| Under-fetching | Common | Eliminated |
| Versioning | URL versioning | Schema evolution |
| Caching | HTTP caching | Application-level caching |
| Tooling | Mature | Growing |
| Learning curve | Low | Moderate |

**When to use GraphQL:**
- Complex nested data requirements
- Mobile apps with limited bandwidth
- Building flexible frontends
- Real-time requirements (subscriptions)

**When to use REST:**
- Simple CRUD operations
- Caching is critical
- Team familiarity with REST
- Third-party integrations (wider support)


---

# Appendix K: Real-World Migration Case Studies

This section documents actual customer migration experiences to help you learn from their successes and challenges.

## Case Study 1: E-Commerce Platform (Fortune 500)

**Company:** Global E-Commerce Company
**Scale:** 500M+ API requests/month
**Timeline:** 8 weeks
**Team Size:** 5 engineers

### Challenge

The company had hundreds of microservices using v1 API across multiple AWS regions. Their main concerns were:
- Coordinating migration across 50+ teams
- Avoiding downtime during peak shopping seasons
- Managing the transition with minimal code changes

### Approach

1. **Week 1-2: Discovery and Planning**
   - Automated scanning of all codebases to identify v1 API usage
   - Created dependency graph of services calling the API
   - Prioritized services by criticality and API usage volume

2. **Week 3-4: SDK Upgrade**
   - Updated to v3 SDK across all services
   - Implemented feature flags for gradual v2 rollout
   - Deployed to staging environments first

3. **Week 5-6: Parallel Running**
   - Enabled shadow mode: services call both v1 and v2, but use v1 responses
   - Compared v1 vs v2 responses for discrepancies
   - Fixed edge cases discovered during comparison

4. **Week 7: Production Rollout**
   - Gradual rollout using feature flags (1% → 10% → 50% → 100%)
   - Monitored error rates, latency, and business metrics
   - Rolled back to v1 when anomalies detected, then investigated and fixed

5. **Week 8: Cleanup**
   - Removed v1 code paths and feature flags
   - Archived v1 credentials
   - Updated documentation and runbooks

### Results

- **Zero downtime** during migration
- **30% reduction** in API response time (due to v2 performance improvements)
- **No customer-facing incidents**
- **$50K/month savings** in API costs (due to reduced bandwidth from compression and field selection)

### Lessons Learned

- Feature flags were essential for safe, gradual rollout
- Shadow mode caught 12 edge cases that would have caused production issues
- Automated testing saved significant QA time
- Communication across teams was more challenging than the technical migration

### Recommendation

"Use feature flags and shadow mode for critical applications. The ability to instantly roll back gave us confidence to move quickly." — Lead Engineer

---

## Case Study 2: FinTech Startup

**Company:** Payment Processing Startup
**Scale:** 10M+ API requests/month
**Timeline:** 4 weeks
**Team Size:** 2 engineers

### Challenge

The startup was growing rapidly and needed to migrate quickly. Their v1 integration had technical debt:
- Inconsistent error handling
- No retry logic
- Hardcoded credentials in multiple places

### Approach

1. **Week 1: Refactoring**
   - Created centralized API client module
   - Implemented proper error handling and retry logic
   - Moved credentials to environment variables

2. **Week 2: SDK Integration**
   - Adopted v3 SDK to replace custom HTTP client
   - Leveraged SDK's built-in token management and pagination

3. **Week 3: Testing**
   - Comprehensive integration test suite against sandbox API
   - Load testing to validate performance under peak load
   - Security audit of new implementation

4. **Week 4: Deployment**
   - Blue-green deployment to production
   - Monitored for 48 hours before decommissioning v1 integration

### Results

- **Migration completed 2 weeks ahead of deadline**
- **50% reduction** in API integration code (thanks to SDK)
- **Improved reliability:** 99.95% → 99.99% success rate
- **Better observability:** SDK provides structured logging and metrics

### Lessons Learned

- Using the official SDK saved significant development time
- Refactoring before migration made the process smoother
- Sandbox environment was invaluable for testing

### Recommendation

"Don't skip the refactoring step. We used migration as an opportunity to clean up technical debt, and it paid off." — CTO

---

## Case Study 3: SaaS Platform (Mid-Market)

**Company:** Project Management SaaS
**Scale:** 100M+ API requests/month
**Timeline:** 6 weeks
**Team Size:** 3 engineers

### Challenge

The company had a monolithic Rails application with deep v1 API integration. Key concerns:
- Large codebase (500K+ LOC) made automated refactoring difficult
- Critical webhook integrations could not break
- Limited engineering resources

### Approach

1. **Phased Migration Strategy**
   - Divided API usage into 5 domains: Users, Organizations, Billing, Webhooks, Analytics
   - Migrated one domain per week

2. **Webhook Migration First**
   - Updated webhook handlers to support both v1 and v2 payload formats
   - Deployed handler updates before switching to v2 API
   - Ensured no webhook events were lost during transition

3. **Gradual Endpoint Migration**
   - Created adapter layer to translate between v1 and v2 internally
   - Migrated endpoints one at a time
   - Removed adapter layer after full migration

4. **Database Schema Considerations**
   - Pagination cursors stored alongside offset-based pagination metadata during transition
   - Supported both pagination methods until migration complete

### Results

- **Zero webhook events lost** during migration
- **Smooth domain-by-domain rollout** reduced risk
- **20% improvement** in API reliability
- **Engineering team learned v2 API incrementally** rather than all at once

### Lessons Learned

- Adapter layers added complexity but allowed gradual migration
- Webhook migration should be done first to avoid event loss
- Database schema changes require careful planning

### Recommendation

"Domain-by-domain migration worked well for our monolithic architecture. Each domain was a mini-project with clear success criteria." — VP Engineering

---

# Appendix L: Advanced Integration Patterns

This section covers advanced patterns for sophisticated API integrations.

## Pattern 1: Event Sourcing with Webhooks

Store all webhook events in an event log for audit trails and replay capability.

### Architecture

```
Webhook → Event Store → Event Processor → Application State
                    ↓
                Event Stream (Kafka/Kinesis)
```

### Implementation (Node.js + PostgreSQL)

```javascript
const express = require('express');
const { Pool } = require('pg');
const { Webhooks } = require('@example/api-sdk');

const app = express();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const webhooks = new Webhooks(process.env.WEBHOOK_SECRET);

app.use(express.json());

app.post('/webhooks', async (req, res) => {
  const signature = req.headers['x-webhook-signature'];
  
  try {
    const event = webhooks.verify(req.body, signature);
    
    // Store event in event log
    await pool.query(
      `INSERT INTO webhook_events (event_id, event_type, payload, received_at)
       VALUES ($1, $2, $3, NOW())
       ON CONFLICT (event_id) DO NOTHING`,
      [event.id, event.type, JSON.stringify(event)]
    );
    
    // Acknowledge receipt immediately
    res.status(200).json({ received: true });
    
    // Process event asynchronously
    process.nextTick(() => processEvent(event));
  } catch (error) {
    res.status(401).json({ error: 'Invalid signature' });
  }
});

async function processEvent(event) {
  try {
    // Idempotency check
    const result = await pool.query(
      'SELECT processed FROM webhook_events WHERE event_id = $1',
      [event.id]
    );
    
    if (result.rows[0].processed) {
      console.log(`Event ${event.id} already processed`);
      return;
    }
    
    // Process the event
    switch (event.type) {
      case 'user.created':
        await handleUserCreated(event.data);
        break;
      case 'user.updated':
        await handleUserUpdated(event.data);
        break;
      // ... other event types
    }
    
    // Mark as processed
    await pool.query(
      'UPDATE webhook_events SET processed = true, processed_at = NOW() WHERE event_id = $1',
      [event.id]
    );
  } catch (error) {
    console.error(`Error processing event ${event.id}:`, error);
    // Event remains unprocessed for retry
  }
}

async function handleUserCreated(data) {
  await pool.query(
    'INSERT INTO users (id, email, name) VALUES ($1, $2, $3)',
    [data.user_id, data.email, data.name]
  );
  console.log(`User created: ${data.email}`);
}

async function handleUserUpdated(data) {
  await pool.query(
    'UPDATE users SET name = $1 WHERE id = $2',
    [data.name, data.user_id]
  );
  console.log(`User updated: ${data.user_id}`);
}

app.listen(3000);
```

### Event Replay

To replay events (e.g., after a bug fix):

```javascript
async function replayEvents(fromDate, toDate) {
  const result = await pool.query(
    `SELECT payload FROM webhook_events
     WHERE received_at BETWEEN $1 AND $2
     ORDER BY received_at ASC`,
    [fromDate, toDate]
  );
  
  for (const row of result.rows) {
    const event = JSON.parse(row.payload);
    await processEvent(event);
  }
}

// Replay all events from last week
const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
await replayEvents(oneWeekAgo, new Date());
```

## Pattern 2: Circuit Breaker for API Resilience

Prevent cascading failures when the API is unavailable.

### Implementation (Node.js + opossum)

```javascript
const CircuitBreaker = require('opossum');
const { ApiClient } = require('@example/api-sdk');

const client = new ApiClient({
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
});

// Define the risky function
async function getUser(userId) {
  return client.users.get(userId);
}

// Wrap in circuit breaker
const breaker = new CircuitBreaker(getUser, {
  timeout: 5000,          // 5 second timeout
  errorThresholdPercentage: 50,  // Trip after 50% errors
  resetTimeout: 30000,    // Try again after 30 seconds
  rollingCountTimeout: 10000,    // 10 second rolling window
  rollingCountBuckets: 10,
});

// Circuit breaker events
breaker.on('open', () => {
  console.error('Circuit breaker opened - API calls will be blocked');
});

breaker.on('halfOpen', () => {
  console.log('Circuit breaker half-open - trying API call');
});

breaker.on('close', () => {
  console.log('Circuit breaker closed - API calls resumed');
});

breaker.fallback(() => {
  console.warn('Circuit breaker fallback - returning cached data');
  return getCachedUser(userId);
});

// Use the circuit breaker
async function getUserSafely(userId) {
  try {
    const user = await breaker.fire(userId);
    return user;
  } catch (error) {
    console.error('Circuit breaker error:', error);
    throw error;
  }
}
```

## Pattern 3: API Response Caching with Redis

Implement sophisticated caching with TTL, invalidation, and cache warming.

### Implementation (Node.js + Redis)

```javascript
const Redis = require('ioredis');
const { ApiClient } = require('@example/api-sdk');

const redis = new Redis(process.env.REDIS_URL);
const client = new ApiClient({
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
});

class CachedApiClient {
  constructor(client, redis) {
    this.client = client;
    this.redis = redis;
  }
  
  async getUser(userId, options = {}) {
    const cacheKey = `user:${userId}`;
    const ttl = options.ttl || 600; // 10 minutes default
    
    // Try cache first
    const cached = await this.redis.get(cacheKey);
    if (cached && !options.fresh) {
      console.log('Cache hit');
      return JSON.parse(cached);
    }
    
    // Cache miss - fetch from API
    console.log('Cache miss');
    const user = await this.client.users.get(userId);
    
    // Store in cache with TTL
    await this.redis.setex(cacheKey, ttl, JSON.stringify(user));
    
    return user;
  }
  
  async invalidateUser(userId) {
    await this.redis.del(`user:${userId}`);
    console.log(`Invalidated cache for user ${userId}`);
  }
  
  async warmCache(userIds) {
    console.log(`Warming cache for ${userIds.length} users...`);
    
    await Promise.all(
      userIds.map(userId => this.getUser(userId, { fresh: true }))
    );
    
    console.log('Cache warming complete');
  }
}

const cachedClient = new CachedApiClient(client, redis);

// Usage
const user = await cachedClient.getUser('usr_1234567890');

// Invalidate on updates
await client.users.update('usr_1234567890', { name: 'New Name' });
await cachedClient.invalidateUser('usr_1234567890');

// Warm cache for frequently accessed users
await cachedClient.warmCache(['usr_1234567890', 'usr_0987654321']);
```

## Pattern 4: Webhook Delivery Queue with Retry

Build a robust webhook delivery system with configurable retry policies.

### Implementation (Python + Celery + Redis)

```python
from celery import Celery
from example_api_sdk import Webhooks
import requests
import time

app = Celery('webhooks', broker='redis://localhost:6379/0')

@app.task(bind=True, max_retries=7)
def deliver_webhook(self, webhook_url, event, signature):
    try:
        response = requests.post(
            webhook_url,
            json=event,
            headers={'X-Webhook-Signature': signature},
            timeout=10
        )
        response.raise_for_status()
        print(f"Webhook delivered successfully to {webhook_url}")
    except Exception as exc:
        # Exponential backoff
        retry_delays = [60, 300, 900, 3600, 21600, 86400]
        countdown = retry_delays[min(self.request.retries, len(retry_delays) - 1)]
        
        print(f"Webhook delivery failed. Retry {self.request.retries + 1}/7 in {countdown}s")
        raise self.retry(exc=exc, countdown=countdown)

# Send webhook
event = {
    'type': 'user.created',
    'id': 'evt_1234567890',
    'timestamp': '2026-03-15T10:30:00Z',
    'data': {'user_id': 'usr_1234567890', 'email': 'alice@example.com'}
}

webhooks = Webhooks(os.getenv('WEBHOOK_SECRET'))
signature = webhooks.sign(event)

deliver_webhook.delay('https://customer.com/webhooks', event, signature)
```

## Pattern 5: Multi-Region API Failover

Automatically failover to backup API regions during outages.

### Implementation (Node.js)

```javascript
const { ApiClient } = require('@example/api-sdk');

class MultiRegionApiClient {
  constructor(regions) {
    this.clients = regions.map(region => ({
      region,
      client: new ApiClient({
        clientId: process.env.CLIENT_ID,
        clientSecret: process.env.CLIENT_SECRET,
        baseUrl: region.endpoint,
      }),
      healthy: true,
      lastCheck: null,
    }));
    this.currentIndex = 0;
  }
  
  async healthCheck(clientInfo) {
    try {
      await clientInfo.client.request('GET', '/health');
      clientInfo.healthy = true;
      clientInfo.lastCheck = Date.now();
    } catch (error) {
      clientInfo.healthy = false;
      clientInfo.lastCheck = Date.now();
    }
  }
  
  async getHealthyClient() {
    // Health check every 60 seconds
    const now = Date.now();
    await Promise.all(
      this.clients
        .filter(c => !c.lastCheck || now - c.lastCheck > 60000)
        .map(c => this.healthCheck(c))
    );
    
    // Find first healthy client
    const healthy = this.clients.find(c => c.healthy);
    if (healthy) return healthy.client;
    
    // All unhealthy - use primary and let caller handle error
    console.warn('All API regions unhealthy - using primary');
    return this.clients[0].client;
  }
  
  async request(method, path, data) {
    const client = await this.getHealthyClient();
    
    try {
      return await client.request(method, path, data);
    } catch (error) {
      console.error(`API request failed in region ${client.region}: ${error}`);
      
      // Mark region unhealthy and retry with failover
      const clientInfo = this.clients.find(c => c.client === client);
      clientInfo.healthy = false;
      
      // Retry with next region
      const fallbackClient = await this.getHealthyClient();
      if (fallbackClient !== client) {
        console.log(`Failing over to region ${fallbackClient.region}`);
        return await fallbackClient.request(method, path, data);
      }
      
      throw error;
    }
  }
}

// Usage
const multiRegionClient = new MultiRegionApiClient([
  { region: 'us-east-1', endpoint: 'https://us-east-1.api.example.com' },
  { region: 'us-west-1', endpoint: 'https://us-west-1.api.example.com' },
  { region: 'eu-west-1', endpoint: 'https://eu-west-1.api.example.com' },
]);

const users = await multiRegionClient.request('GET', '/v2/users');
```


---

# Appendix M: Comprehensive Testing Strategy

This section provides detailed testing strategies, test case catalogs, and automation frameworks for ensuring your v2 API integration works correctly.

## Unit Testing

### Node.js Unit Testing with Jest

```javascript
const { ApiClient, ValidationError } = require('@example/api-sdk');

describe('User Management', () => {
  let client;
  
  beforeEach(() => {
    client = new ApiClient({
      clientId: 'test_client_id',
      clientSecret: 'test_client_secret',
      baseUrl: 'https://api-sandbox.example.com/v2',
    });
  });
  
  describe('User Creation', () => {
    it('should create a user with valid data', async () => {
      const userData = {
        email: `test-${Date.now()}@example.com`,
        name: 'Test User',
        role: 'member',
      };
      
      const user = await client.users.create(userData);
      
      expect(user.id).toBeTruthy();
      expect(user.email).toBe(userData.email);
      expect(user.name).toBe(userData.name);
      expect(user.role).toBe(userData.role);
      expect(user.status).toBe('active');
    });
    
    it('should reject invalid email', async () => {
      await expect(
        client.users.create({
          email: 'invalid-email',
          name: 'Test User',
        })
      ).rejects.toThrow(ValidationError);
    });
    
    it('should reject empty name', async () => {
      await expect(
        client.users.create({
          email: 'test@example.com',
          name: '',
        })
      ).rejects.toThrow(ValidationError);
    });
    
    it('should handle metadata correctly', async () => {
      const user = await client.users.create({
        email: `test-${Date.now()}@example.com`,
        name: 'Test User',
        metadata: {
          department: 'Engineering',
          location: 'San Francisco',
        },
      });
      
      expect(user.metadata).toEqual({
        department: 'Engineering',
        location: 'San Francisco',
      });
    });
  });
  
  describe('User Retrieval', () => {
    let testUserId;
    
    beforeEach(async () => {
      const user = await client.users.create({
        email: `test-${Date.now()}@example.com`,
        name: 'Test User',
      });
      testUserId = user.id;
    });
    
    it('should retrieve user by ID', async () => {
      const user = await client.users.get(testUserId);
      expect(user.id).toBe(testUserId);
    });
    
    it('should support field selection', async () => {
      const user = await client.users.get(testUserId, {
        fields: ['id', 'email'],
      });
      
      expect(user.id).toBeTruthy();
      expect(user.email).toBeTruthy();
      expect(user.name).toBeUndefined();
    });
    
    it('should throw error for non-existent user', async () => {
      await expect(
        client.users.get('usr_nonexistent')
      ).rejects.toThrow();
    });
  });
  
  describe('User Update', () => {
    let testUserId;
    
    beforeEach(async () => {
      const user = await client.users.create({
        email: `test-${Date.now()}@example.com`,
        name: 'Original Name',
      });
      testUserId = user.id;
    });
    
    it('should update user name', async () => {
      const updated = await client.users.update(testUserId, {
        name: 'Updated Name',
      });
      
      expect(updated.name).toBe('Updated Name');
      expect(updated.id).toBe(testUserId);
    });
    
    it('should update metadata', async () => {
      const updated = await client.users.update(testUserId, {
        metadata: {
          department: 'Sales',
        },
      });
      
      expect(updated.metadata.department).toBe('Sales');
    });
    
    it('should not allow updating email', async () => {
      // Email is immutable - this should either reject or ignore
      const updated = await client.users.update(testUserId, {
        email: 'newemail@example.com',
      });
      
      // Verify email didn't change
      const fetched = await client.users.get(testUserId);
      expect(fetched.email).not.toBe('newemail@example.com');
    });
  });
  
  describe('User Deletion', () => {
    it('should soft delete user by default', async () => {
      const user = await client.users.create({
        email: `test-${Date.now()}@example.com`,
        name: 'Test User',
      });
      
      await client.users.delete(user.id);
      
      // User should still exist but be inactive
      const fetched = await client.users.get(user.id);
      expect(fetched.status).toBe('inactive');
    });
    
    it('should hard delete when specified', async () => {
      const user = await client.users.create({
        email: `test-${Date.now()}@example.com`,
        name: 'Test User',
      });
      
      await client.users.delete(user.id, { hard: true });
      
      // User should not exist
      await expect(
        client.users.get(user.id)
      ).rejects.toThrow();
    });
  });
  
  describe('Pagination', () => {
    beforeEach(async () => {
      // Create test users
      const promises = Array.from({ length: 25 }, (_, i) =>
        client.users.create({
          email: `test-${Date.now()}-${i}@example.com`,
          name: `Test User ${i}`,
        })
      );
      await Promise.all(promises);
    });
    
    it('should paginate with cursor', async () => {
      const page1 = await client.users.list({ limit: 10 }).raw();
      
      expect(page1.data.length).toBe(10);
      expect(page1.pagination.has_more).toBe(true);
      expect(page1.pagination.next_cursor).toBeTruthy();
      
      const page2 = await client.users.list({
        limit: 10,
        cursor: page1.pagination.next_cursor,
      }).raw();
      
      expect(page2.data.length).toBe(10);
      
      // Ensure no overlap
      const page1Ids = page1.data.map(u => u.id);
      const page2Ids = page2.data.map(u => u.id);
      const overlap = page1Ids.filter(id => page2Ids.includes(id));
      expect(overlap.length).toBe(0);
    });
    
    it('should iterate through all results', async () => {
      const allUsers = [];
      for await (const user of client.users.list({ limit: 10 })) {
        allUsers.push(user);
      }
      
      expect(allUsers.length).toBeGreaterThanOrEqual(25);
    });
  });
});

describe('Authentication', () => {
  it('should obtain access token', async () => {
    const client = new ApiClient({
      clientId: process.env.SANDBOX_CLIENT_ID,
      clientSecret: process.env.SANDBOX_CLIENT_SECRET,
    });
    
    const token = await client.auth.getAccessToken();
    expect(token).toBeTruthy();
    expect(typeof token).toBe('string');
  });
  
  it('should refresh token', async () => {
    const client = new ApiClient({
      clientId: process.env.SANDBOX_CLIENT_ID,
      clientSecret: process.env.SANDBOX_CLIENT_SECRET,
    });
    
    await client.auth.getAccessToken();
    const newToken = await client.auth.refresh();
    expect(newToken).toBeTruthy();
  });
  
  it('should handle invalid credentials', async () => {
    const client = new ApiClient({
      clientId: 'invalid',
      clientSecret: 'invalid',
    });
    
    await expect(
      client.auth.getAccessToken()
    ).rejects.toThrow();
  });
});

describe('Error Handling', () => {
  let client;
  
  beforeEach(() => {
    client = new ApiClient({
      clientId: process.env.SANDBOX_CLIENT_ID,
      clientSecret: process.env.SANDBOX_CLIENT_SECRET,
    });
  });
  
  it('should parse validation errors', async () => {
    try {
      await client.users.create({ email: 'invalid' });
      fail('Should have thrown ValidationError');
    } catch (error) {
      expect(error).toBeInstanceOf(ValidationError);
      expect(error.invalidFields).toBeTruthy();
      expect(error.invalidFields.length).toBeGreaterThan(0);
    }
  });
  
  it('should handle rate limiting', async () => {
    // Trigger rate limit by making many requests
    const promises = Array.from({ length: 150 }, () =>
      client.users.list({ limit: 1 }).toArray()
    );
    
    try {
      await Promise.all(promises);
      // May or may not hit rate limit depending on current usage
    } catch (error) {
      if (error.name === 'RateLimitError') {
        expect(error.retryAfter).toBeTruthy();
        expect(typeof error.retryAfter).toBe('number');
      }
    }
  });
});

describe('Webhook Verification', () => {
  const { Webhooks } = require('@example/api-sdk');
  
  it('should verify valid signature', () => {
    const webhooks = new Webhooks('test_secret');
    const payload = {
      type: 'user.created',
      id: 'evt_1234567890',
      timestamp: '2026-03-15T10:30:00Z',
      data: { user_id: 'usr_1234567890' },
    };
    
    const signature = webhooks.sign(payload);
    const verified = webhooks.verify(payload, signature);
    
    expect(verified).toEqual(payload);
  });
  
  it('should reject invalid signature', () => {
    const webhooks = new Webhooks('test_secret');
    const payload = {
      type: 'user.created',
      id: 'evt_1234567890',
      timestamp: '2026-03-15T10:30:00Z',
      data: { user_id: 'usr_1234567890' },
    };
    
    expect(() => {
      webhooks.verify(payload, 'sha256=invalid');
    }).toThrow();
  });
  
  it('should reject tampered payload', () => {
    const webhooks = new Webhooks('test_secret');
    const payload = {
      type: 'user.created',
      id: 'evt_1234567890',
      timestamp: '2026-03-15T10:30:00Z',
      data: { user_id: 'usr_1234567890' },
    };
    
    const signature = webhooks.sign(payload);
    
    // Tamper with payload
    payload.data.user_id = 'usr_0987654321';
    
    expect(() => {
      webhooks.verify(payload, signature);
    }).toThrow();
  });
});
```

### Python Unit Testing with pytest

```python
import pytest
from example_api_sdk import (
    ApiClient,
    ValidationError,
    RateLimitError,
    Webhooks
)

@pytest.fixture
def client():
    return ApiClient(
        client_id=os.getenv("SANDBOX_CLIENT_ID"),
        client_secret=os.getenv("SANDBOX_CLIENT_SECRET"),
        base_url="https://api-sandbox.example.com/v2"
    )

@pytest.fixture
def test_user(client):
    """Create a test user for each test."""
    user = client.users.create(
        email=f"test-{int(time.time())}@example.com",
        name="Test User"
    )
    yield user
    # Cleanup after test
    try:
        client.users.delete(user['id'], hard=True)
    except:
        pass

class TestUserManagement:
    def test_create_user(self, client):
        user = client.users.create(
            email=f"test-{int(time.time())}@example.com",
            name="Test User",
            role="member"
        )
        
        assert user['id'] is not None
        assert user['email'].startswith('test-')
        assert user['name'] == 'Test User'
        assert user['role'] == 'member'
        assert user['status'] == 'active'
    
    def test_create_user_invalid_email(self, client):
        with pytest.raises(ValidationError):
            client.users.create(
                email="invalid-email",
                name="Test User"
            )
    
    def test_create_user_empty_name(self, client):
        with pytest.raises(ValidationError):
            client.users.create(
                email="test@example.com",
                name=""
            )
    
    def test_get_user(self, client, test_user):
        fetched = client.users.get(test_user['id'])
        assert fetched['id'] == test_user['id']
        assert fetched['email'] == test_user['email']
    
    def test_get_user_with_field_selection(self, client, test_user):
        fetched = client.users.get(
            test_user['id'],
            fields=['id', 'email']
        )
        
        assert 'id' in fetched
        assert 'email' in fetched
        assert 'name' not in fetched
    
    def test_update_user(self, client, test_user):
        updated = client.users.update(
            test_user['id'],
            name="Updated Name"
        )
        
        assert updated['name'] == 'Updated Name'
        assert updated['id'] == test_user['id']
    
    def test_delete_user_soft(self, client, test_user):
        client.users.delete(test_user['id'])
        
        # User should still exist but be inactive
        fetched = client.users.get(test_user['id'])
        assert fetched['status'] == 'inactive'
    
    def test_delete_user_hard(self, client, test_user):
        client.users.delete(test_user['id'], hard=True)
        
        # User should not exist
        with pytest.raises(Exception):
            client.users.get(test_user['id'])

class TestPagination:
    @pytest.fixture
    def test_users(self, client):
        """Create 25 test users."""
        users = []
        for i in range(25):
            user = client.users.create(
                email=f"test-{int(time.time())}-{i}@example.com",
                name=f"Test User {i}"
            )
            users.append(user)
        yield users
        # Cleanup
        for user in users:
            try:
                client.users.delete(user['id'], hard=True)
            except:
                pass
    
    def test_cursor_pagination(self, client, test_users):
        page1 = client.users.list(limit=10).raw()
        
        assert len(page1['data']) == 10
        assert page1['pagination']['has_more'] is True
        assert page1['pagination']['next_cursor'] is not None
        
        page2 = client.users.list(
            limit=10,
            cursor=page1['pagination']['next_cursor']
        ).raw()
        
        assert len(page2['data']) == 10
        
        # Ensure no overlap
        page1_ids = {u['id'] for u in page1['data']}
        page2_ids = {u['id'] for u in page2['data']}
        assert len(page1_ids & page2_ids) == 0
    
    def test_iterate_all_users(self, client, test_users):
        all_users = list(client.users.list(limit=10))
        assert len(all_users) >= 25

class TestAuthentication:
    def test_obtain_access_token(self):
        client = ApiClient(
            client_id=os.getenv("SANDBOX_CLIENT_ID"),
            client_secret=os.getenv("SANDBOX_CLIENT_SECRET")
        )
        
        token = client.auth.get_access_token()
        assert token is not None
        assert isinstance(token, str)
    
    def test_refresh_token(self):
        client = ApiClient(
            client_id=os.getenv("SANDBOX_CLIENT_ID"),
            client_secret=os.getenv("SANDBOX_CLIENT_SECRET")
        )
        
        client.auth.get_access_token()
        new_token = client.auth.refresh()
        assert new_token is not None
    
    def test_invalid_credentials(self):
        client = ApiClient(
            client_id="invalid",
            client_secret="invalid"
        )
        
        with pytest.raises(Exception):
            client.auth.get_access_token()

class TestWebhookVerification:
    def test_verify_valid_signature(self):
        webhooks = Webhooks("test_secret")
        payload = {
            'type': 'user.created',
            'id': 'evt_1234567890',
            'timestamp': '2026-03-15T10:30:00Z',
            'data': {'user_id': 'usr_1234567890'}
        }
        
        signature = webhooks.sign(payload)
        verified = webhooks.verify(payload, signature)
        
        assert verified == payload
    
    def test_reject_invalid_signature(self):
        webhooks = Webhooks("test_secret")
        payload = {
            'type': 'user.created',
            'id': 'evt_1234567890',
            'timestamp': '2026-03-15T10:30:00Z',
            'data': {'user_id': 'usr_1234567890'}
        }
        
        with pytest.raises(Exception):
            webhooks.verify(payload, 'sha256=invalid')
    
    def test_reject_tampered_payload(self):
        webhooks = Webhooks("test_secret")
        payload = {
            'type': 'user.created',
            'id': 'evt_1234567890',
            'timestamp': '2026-03-15T10:30:00Z',
            'data': {'user_id': 'usr_1234567890'}
        }
        
        signature = webhooks.sign(payload)
        
        # Tamper with payload
        payload['data']['user_id'] = 'usr_0987654321'
        
        with pytest.raises(Exception):
            webhooks.verify(payload, signature)
```

## Integration Testing

### End-to-End Workflow Tests

```javascript
describe('E2E: User Lifecycle', () => {
  let client;
  let createdUserId;
  
  beforeAll(() => {
    client = new ApiClient({
      clientId: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET,
    });
  });
  
  it('should complete full user lifecycle', async () => {
    // 1. Create user
    const user = await client.users.create({
      email: `e2e-${Date.now()}@example.com`,
      name: 'E2E Test User',
      role: 'member',
      metadata: {
        test: 'e2e',
        environment: 'test',
      },
    });
    
    expect(user.id).toBeTruthy();
    createdUserId = user.id;
    
    // 2. Verify user appears in list
    const users = await client.users.list({
      filter: { email: user.email },
    }).toArray();
    
    expect(users.length).toBe(1);
    expect(users[0].id).toBe(user.id);
    
    // 3. Update user
    const updated = await client.users.update(user.id, {
      name: 'Updated E2E User',
      metadata: {
        test: 'e2e',
        environment: 'test',
        updated: true,
      },
    });
    
    expect(updated.name).toBe('Updated E2E User');
    expect(updated.metadata.updated).toBe(true);
    
    // 4. Fetch user and verify updates
    const fetched = await client.users.get(user.id);
    expect(fetched.name).toBe('Updated E2E User');
    
    // 5. Soft delete user
    await client.users.delete(user.id);
    const softDeleted = await client.users.get(user.id);
    expect(softDeleted.status).toBe('inactive');
    
    // 6. Hard delete user
    await client.users.delete(user.id, { hard: true });
    
    // 7. Verify user is gone
    await expect(
      client.users.get(user.id)
    ).rejects.toThrow();
  });
  
  afterAll(async () => {
    // Cleanup in case test failed midway
    if (createdUserId) {
      try {
        await client.users.delete(createdUserId, { hard: true });
      } catch (e) {
        // Already deleted
      }
    }
  });
});

describe('E2E: Organization and Members', () => {
  let client, orgId, userIds = [];
  
  beforeAll(() => {
    client = new ApiClient({
      clientId: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET,
    });
  });
  
  it('should manage organization membership', async () => {
    // 1. Create organization
    const org = await client.organizations.create({
      name: `E2E Test Org ${Date.now()}`,
      slug: `e2e-org-${Date.now()}`,
      plan: 'standard',
    });
    
    expect(org.id).toBeTruthy();
    orgId = org.id;
    
    // 2. Create users
    for (let i = 0; i < 3; i++) {
      const user = await client.users.create({
        email: `e2e-member-${Date.now()}-${i}@example.com`,
        name: `E2E Member ${i}`,
      });
      userIds.push(user.id);
    }
    
    // 3. Add members to organization
    for (const userId of userIds) {
      await client.organizations.addMember(orgId, {
        user_id: userId,
        role: 'member',
      });
    }
    
    // 4. List organization members
    const members = await client.organizations.listMembers(orgId).toArray();
    expect(members.length).toBeGreaterThanOrEqual(3);
    
    // 5. Update member role
    await client.organizations.updateMember(orgId, userIds[0], {
      role: 'admin',
    });
    
    const updated = await client.organizations.getMember(orgId, userIds[0]);
    expect(updated.role).toBe('admin');
    
    // 6. Remove member
    await client.organizations.removeMember(orgId, userIds[2]);
    
    const membersAfterRemoval = await client.organizations.listMembers(orgId).toArray();
    const memberIds = membersAfterRemoval.map(m => m.user_id);
    expect(memberIds).not.toContain(userIds[2]);
  });
  
  afterAll(async () => {
    // Cleanup
    if (orgId) {
      try {
        await client.organizations.delete(orgId, { hard: true });
      } catch (e) {}
    }
    
    for (const userId of userIds) {
      try {
        await client.users.delete(userId, { hard: true });
      } catch (e) {}
    }
  });
});
```

## Load Testing

### Artillery Load Test Configuration

```yaml
# load-test.yml
config:
  target: "https://api.example.com"
  phases:
    - duration: 60
      arrivalRate: 10
      name: "Warm up"
    - duration: 300
      arrivalRate: 50
      name: "Sustained load"
    - duration: 120
      arrivalRate: 100
      name: "Peak load"
  variables:
    client_id: "{{ $processEnvironment.CLIENT_ID }}"
    client_secret: "{{ $processEnvironment.CLIENT_SECRET }}"
  processor: "./load-test-functions.js"

scenarios:
  - name: "User CRUD Operations"
    flow:
      - function: "authenticate"
      - loop:
          - get:
              url: "/v2/users"
              headers:
                Authorization: "Bearer {{ token }}"
              capture:
                - json: "$.pagination.next_cursor"
                  as: "cursor"
          - think: 1
          - post:
              url: "/v2/users"
              headers:
                Authorization: "Bearer {{ token }}"
                Content-Type: "application/json"
              json:
                email: "loadtest-{{ $randomString() }}@example.com"
                name: "Load Test User"
              capture:
                - json: "$.id"
                  as: "userId"
          - think: 1
          - get:
              url: "/v2/users/{{ userId }}"
              headers:
                Authorization: "Bearer {{ token }}"
          - think: 1
          - delete:
              url: "/v2/users/{{ userId }}"
              headers:
                Authorization: "Bearer {{ token }}"
        count: 10
```

```javascript
// load-test-functions.js
module.exports = {
  async authenticate(context, events, done) {
    const response = await fetch('https://api.example.com/auth/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client_id: context.vars.client_id,
        client_secret: context.vars.client_secret,
        grant_type: 'client_credentials',
      }),
    });
    
    const data = await response.json();
    context.vars.token = data.access_token;
    
    return done();
  },
};
```

Run load test:

```bash
artillery run load-test.yml
```

## Performance Testing

### Response Time Assertions

```javascript
describe('Performance Tests', () => {
  let client;
  
  beforeAll(() => {
    client = new ApiClient({
      clientId: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET,
    });
  });
  
  it('GET /v2/users/{id} should respond within 200ms', async () => {
    const user = await client.users.create({
      email: `perf-${Date.now()}@example.com`,
      name: 'Performance Test User',
    });
    
    const start = Date.now();
    await client.users.get(user.id);
    const duration = Date.now() - start;
    
    expect(duration).toBeLessThan(200);
    
    await client.users.delete(user.id, { hard: true });
  });
  
  it('GET /v2/users (list) should respond within 500ms', async () => {
    const start = Date.now();
    await client.users.list({ limit: 100 }).toArray();
    const duration = Date.now() - start;
    
    expect(duration).toBeLessThan(500);
  });
  
  it('POST /v2/users should respond within 300ms', async () => {
    const start = Date.now();
    const user = await client.users.create({
      email: `perf-${Date.now()}@example.com`,
      name: 'Performance Test User',
    });
    const duration = Date.now() - start;
    
    expect(duration).toBeLessThan(300);
    
    await client.users.delete(user.id, { hard: true });
  });
});
```


---

# Appendix N: Complete Error Scenarios and Handling Patterns

This comprehensive section catalogs every possible error scenario and provides recommended handling patterns.

## HTTP 400 Bad Request Errors

### Validation Error (validation_error)

**Scenario:** Request payload fails validation

**Example Request:**

```http
POST /v2/users HTTP/1.1
Content-Type: application/json
Authorization: Bearer eyJhbGc...

{
  "email": "not-an-email",
  "name": ""
}
```

**Error Response:**

```json
{
  "type": "validation_error",
  "title": "Validation Failed",
  "status": 400,
  "detail": "The request payload contains 2 validation errors",
  "instance": "/v2/users",
  "invalid_fields": [
    {
      "field": "email",
      "message": "Must be a valid email address",
      "value": "not-an-email"
    },
    {
      "field": "name",
      "message": "Must be between 1 and 100 characters",
      "value": ""
    }
  ]
}
```

**Handling Pattern:**

```javascript
try {
  const user = await client.users.create(invalidData);
} catch (error) {
  if (error instanceof ValidationError) {
    // Show user-friendly error messages
    const fieldErrors = {};
    error.invalidFields.forEach(field => {
      fieldErrors[field.field] = field.message;
    });
    
    // Display errors to user
    showFormErrors(fieldErrors);
    
    // Log for debugging
    console.error('Validation failed:', fieldErrors);
  }
}
```

### Invalid Cursor (invalid_cursor)

**Scenario:** Pagination cursor is expired or malformed

**Error Response:**

```json
{
  "type": "invalid_cursor",
  "title": "Invalid Cursor",
  "status": 400,
  "detail": "The provided cursor has expired or is invalid. Cursors expire after 24 hours. Please start a new pagination sequence.",
  "instance": "/v2/users",
  "cursor": "eyJpZCI6InVzcl8xMjM0In0=",
  "expired_at": "2026-03-14T18:00:00Z"
}
```

**Handling Pattern:**

```javascript
async function paginateWithRetry() {
  let cursor = null;
  const allResults = [];
  
  while (true) {
    try {
      const response = await client.users.list({ cursor, limit: 100 }).raw();
      allResults.push(...response.data);
      
      if (!response.pagination.next_cursor) break;
      cursor = response.pagination.next_cursor;
    } catch (error) {
      if (error.type === 'invalid_cursor') {
        // Cursor expired - restart pagination
        console.warn('Cursor expired, restarting pagination');
        cursor = null;
        allResults.length = 0; // Clear results and start over
      } else {
        throw error;
      }
    }
  }
  
  return allResults;
}
```

### Invalid Field Selection (invalid_field_selection)

**Scenario:** Requested field doesn't exist or isn't accessible

**Error Response:**

```json
{
  "type": "invalid_field_selection",
  "title": "Invalid Field Selection",
  "status": 400,
  "detail": "One or more requested fields are invalid",
  "instance": "/v2/users/usr_1234567890",
  "invalid_fields": ["nonexistent_field"],
  "available_fields": ["id", "email", "name", "role", "status", "created_at", "updated_at", "metadata"]
}
```

**Handling Pattern:**

```javascript
const safeFields = ['id', 'email', 'name', 'role', 'status'];

try {
  const user = await client.users.get(userId, {
    fields: requestedFields.filter(f => safeFields.includes(f))
  });
} catch (error) {
  if (error.type === 'invalid_field_selection') {
    // Fallback to fetching all fields
    const user = await client.users.get(userId);
  }
}
```

## HTTP 401 Unauthorized Errors

### Authentication Required (authentication_required)

**Scenario:** Missing or invalid Bearer token

**Error Response:**

```json
{
  "type": "authentication_required",
  "title": "Authentication Required",
  "status": 401,
  "detail": "The request requires authentication. Please include a valid Bearer token in the Authorization header.",
  "instance": "/v2/users"
}
```

**Handling Pattern:**

```javascript
async function makeAuthenticatedRequest(requestFn) {
  try {
    return await requestFn();
  } catch (error) {
    if (error.type === 'authentication_required') {
      // Token might be missing or invalid - re-authenticate
      await client.auth.authenticate();
      // Retry request
      return await requestFn();
    }
    throw error;
  }
}

// Usage
const user = await makeAuthenticatedRequest(() => 
  client.users.get('usr_1234567890')
);
```

### Token Expired (token_expired)

**Scenario:** JWT token has expired

**Error Response:**

```json
{
  "type": "token_expired",
  "title": "Token Expired",
  "status": 401,
  "detail": "The provided access token has expired. Please refresh your token or re-authenticate.",
  "instance": "/v2/users",
  "expired_at": "2026-03-15T11:30:00Z",
  "current_time": "2026-03-15T12:45:00Z"
}
```

**Handling Pattern:**

```javascript
async function makeRequestWithTokenRefresh(requestFn, retries = 1) {
  try {
    return await requestFn();
  } catch (error) {
    if (error.type === 'token_expired' && retries > 0) {
      // Refresh token and retry
      await client.auth.refresh();
      return await makeRequestWithTokenRefresh(requestFn, retries - 1);
    }
    throw error;
  }
}

// Usage
const user = await makeRequestWithTokenRefresh(() =>
  client.users.get('usr_1234567890')
);
```

### Token Invalid (token_invalid)

**Scenario:** JWT token is malformed or signature is invalid

**Error Response:**

```json
{
  "type": "token_invalid",
  "title": "Invalid Token",
  "status": 401,
  "detail": "The provided access token is invalid or malformed. Please re-authenticate.",
  "instance": "/v2/users"
}
```

**Handling Pattern:**

```javascript
async function handleInvalidToken(error) {
  if (error.type === 'token_invalid') {
    // Invalid token - clear stored credentials and re-authenticate
    await client.auth.clearCredentials();
    await client.auth.authenticate();
    
    // Notify user if in interactive context
    console.error('Your session was invalid. Please log in again.');
  }
}
```

### Webhook Signature Invalid (webhook_signature_invalid)

**Scenario:** Webhook signature verification failed

**Error Response (returned to webhook sender):**

```json
{
  "type": "webhook_signature_invalid",
  "title": "Invalid Webhook Signature",
  "status": 401,
  "detail": "The webhook signature verification failed. Please check your webhook secret.",
  "instance": "/webhooks"
}
```

**Handling Pattern:**

```javascript
app.post('/webhooks', (req, res) => {
  const signature = req.headers['x-webhook-signature'];
  const payload = req.body;
  
  try {
    const event = webhooks.verify(payload, signature);
    handleEvent(event);
    res.status(200).json({ received: true });
  } catch (error) {
    console.error('Webhook signature verification failed:', error);
    
    // Log the error but still return 401 to sender
    logger.error('Invalid webhook signature', {
      signature,
      payload,
      error: error.message
    });
    
    res.status(401).json({
      type: 'webhook_signature_invalid',
      error: 'Invalid signature'
    });
  }
});
```

## HTTP 403 Forbidden Errors

### Insufficient Permissions (insufficient_permissions)

**Scenario:** Token lacks required scope

**Error Response:**

```json
{
  "type": "insufficient_permissions",
  "title": "Insufficient Permissions",
  "status": 403,
  "detail": "This operation requires the 'users:write' scope. Your token has scopes: ['users:read']",
  "instance": "/v2/users/usr_1234567890",
  "required_scope": "users:write",
  "current_scopes": ["users:read"]
}
```

**Handling Pattern:**

```javascript
async function requestWithPermissionCheck(operation, requiredScope) {
  try {
    return await operation();
  } catch (error) {
    if (error.type === 'insufficient_permissions') {
      // Request new token with required scopes
      console.error(`Missing required scope: ${error.required_scope}`);
      console.error(`Current scopes: ${error.current_scopes.join(', ')}`);
      
      // Option 1: Request broader scope token
      await client.auth.requestScopes([...error.current_scopes, error.required_scope]);
      return await operation();
      
      // Option 2: Show user permission request
      // showPermissionRequestDialog(error.required_scope);
    }
    throw error;
  }
}

// Usage
await requestWithPermissionCheck(
  () => client.users.update('usr_1234567890', { name: 'New Name' }),
  'users:write'
);
```

### Scope Insufficient (scope_insufficient)

**Scenario:** Token has scope but insufficient privileges (e.g., trying to modify another user's data)

**Error Response:**

```json
{
  "type": "scope_insufficient",
  "title": "Insufficient Scope Privileges",
  "status": 403,
  "detail": "You cannot modify resources owned by other users. Scope 'users:write' only allows modifying your own user.",
  "instance": "/v2/users/usr_0987654321"
}
```

## HTTP 404 Not Found Errors

### Resource Not Found (resource_not_found)

**Scenario:** Requested resource doesn't exist

**Error Response:**

```json
{
  "type": "resource_not_found",
  "title": "Resource Not Found",
  "status": 404,
  "detail": "User with ID 'usr_nonexistent' does not exist",
  "instance": "/v2/users/usr_nonexistent",
  "resource_type": "user",
  "resource_id": "usr_nonexistent"
}
```

**Handling Pattern:**

```javascript
async function getUserSafe(userId) {
  try {
    return await client.users.get(userId);
  } catch (error) {
    if (error.status === 404) {
      console.warn(`User ${userId} not found`);
      return null; // Return null instead of throwing
    }
    throw error;
  }
}

// Usage
const user = await getUserSafe('usr_might_not_exist');
if (!user) {
  console.log('User does not exist');
}
```

## HTTP 409 Conflict Errors

### Conflict (conflict)

**Scenario:** Request conflicts with current resource state

**Error Response:**

```json
{
  "type": "conflict",
  "title": "Resource Conflict",
  "status": 409,
  "detail": "A user with email 'alice@example.com' already exists",
  "instance": "/v2/users",
  "conflicting_field": "email",
  "conflicting_value": "alice@example.com",
  "existing_resource_id": "usr_1234567890"
}
```

**Handling Pattern:**

```javascript
async function createUserSafe(userData) {
  try {
    return await client.users.create(userData);
  } catch (error) {
    if (error.type === 'conflict' && error.conflicting_field === 'email') {
      // User already exists - fetch existing user instead
      console.log('User already exists, fetching existing user');
      return await client.users.get(error.existing_resource_id);
    }
    throw error;
  }
}

// Usage
const user = await createUserSafe({
  email: 'possibly-existing@example.com',
  name: 'New User'
});
```

## HTTP 429 Rate Limit Errors

### Rate Limit Exceeded (rate_limit_exceeded)

**Scenario:** Exceeded rate limit

**Error Response:**

```json
{
  "type": "rate_limit_exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit of 1000 requests per minute. Please retry after 45 seconds.",
  "instance": "/v2/users",
  "retry_after": 45,
  "limit": 1000,
  "window": "minute",
  "current_usage": 1000
}
```

**Handling Pattern:**

```javascript
async function makeRequestWithRateLimitRetry(requestFn, maxRetries = 3) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await requestFn();
    } catch (error) {
      if (error.type === 'rate_limit_exceeded') {
        const retryAfter = error.retry_after || 60;
        console.log(`Rate limited. Waiting ${retryAfter}s before retry ${attempt + 1}/${maxRetries}`);
        
        // Wait and retry
        await sleep(retryAfter * 1000);
        continue;
      }
      throw error;
    }
  }
  
  throw new Error('Max retries exceeded for rate limit');
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Usage with exponential backoff
async function makeRequestWithExponentialBackoff(requestFn) {
  let backoff = 1000; // Start with 1 second
  const maxBackoff = 60000; // Max 60 seconds
  
  while (true) {
    try {
      return await requestFn();
    } catch (error) {
      if (error.type === 'rate_limit_exceeded') {
        console.log(`Rate limited. Waiting ${backoff / 1000}s before retry`);
        await sleep(backoff);
        backoff = Math.min(backoff * 2, maxBackoff);
        continue;
      }
      throw error;
    }
  }
}
```

## HTTP 500 Internal Server Errors

### Internal Server Error (internal_server_error)

**Scenario:** Unexpected server error

**Error Response:**

```json
{
  "type": "internal_server_error",
  "title": "Internal Server Error",
  "status": 500,
  "detail": "An unexpected error occurred while processing your request. Please try again later.",
  "instance": "/v2/users",
  "trace_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
}
```

**Handling Pattern:**

```javascript
async function makeRequestWithServerErrorRetry(requestFn, maxRetries = 3) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await requestFn();
    } catch (error) {
      if (error.status === 500) {
        // Log trace ID for support
        console.error(`Server error (trace: ${error.trace_id}). Attempt ${attempt + 1}/${maxRetries}`);
        
        if (attempt < maxRetries - 1) {
          // Exponential backoff
          const backoff = Math.min(1000 * Math.pow(2, attempt), 30000);
          await sleep(backoff);
          continue;
        }
        
        // Max retries reached - log and throw
        console.error('Server error persists after retries. Contact support with trace ID:', error.trace_id);
      }
      throw error;
    }
  }
}
```

## HTTP 503 Service Unavailable Errors

### Service Unavailable (service_unavailable)

**Scenario:** Service temporarily unavailable (maintenance, overload)

**Error Response:**

```json
{
  "type": "service_unavailable",
  "title": "Service Temporarily Unavailable",
  "status": 503,
  "detail": "The API is temporarily unavailable due to scheduled maintenance. Please retry after 300 seconds.",
  "instance": "/v2/users",
  "retry_after": 300,
  "maintenance_window": {
    "start": "2026-03-15T02:00:00Z",
    "end": "2026-03-15T04:00:00Z"
  }
}
```

**Handling Pattern:**

```javascript
async function makeRequestWithServiceRetry(requestFn) {
  while (true) {
    try {
      return await requestFn();
    } catch (error) {
      if (error.status === 503) {
        const retryAfter = error.retry_after || 60;
        console.log(`Service unavailable. Retrying after ${retryAfter}s`);
        
        if (error.maintenance_window) {
          console.log(`Maintenance window: ${error.maintenance_window.start} - ${error.maintenance_window.end}`);
        }
        
        await sleep(retryAfter * 1000);
        continue;
      }
      throw error;
    }
  }
}
```

## Comprehensive Error Handler

```javascript
class RobustApiClient {
  constructor(client) {
    this.client = client;
    this.maxRetries = 3;
  }
  
  async makeRequest(requestFn, options = {}) {
    const {
      retryOnServerError = true,
      retryOnRateLimit = true,
      maxRetries = this.maxRetries,
    } = options;
    
    let attempt = 0;
    let backoff = 1000;
    
    while (attempt < maxRetries) {
      try {
        return await requestFn();
      } catch (error) {
        attempt++;
        
        // Handle different error types
        if (error.type === 'token_expired' && attempt < maxRetries) {
          await this.client.auth.refresh();
          continue;
        }
        
        if (error.type === 'rate_limit_exceeded' && retryOnRateLimit) {
          const retryAfter = (error.retry_after || 60) * 1000;
          console.log(`Rate limited. Waiting ${retryAfter / 1000}s`);
          await sleep(retryAfter);
          continue;
        }
        
        if (error.status === 500 && retryOnServerError && attempt < maxRetries) {
          console.error(`Server error (attempt ${attempt}/${maxRetries})`);
          await sleep(backoff);
          backoff = Math.min(backoff * 2, 30000);
          continue;
        }
        
        if (error.status === 503) {
          const retryAfter = (error.retry_after || 60) * 1000;
          console.log(`Service unavailable. Waiting ${retryAfter / 1000}s`);
          await sleep(retryAfter);
          continue;
        }
        
        if (error.type === 'invalid_cursor') {
          // Cursor expired - caller should restart pagination
          throw new Error('Pagination cursor expired. Please restart pagination from the beginning.');
        }
        
        // Non-retryable error
        throw error;
      }
    }
    
    throw new Error(`Request failed after ${maxRetries} attempts`);
  }
}

// Usage
const robustClient = new RobustApiClient(client);

const user = await robustClient.makeRequest(
  () => client.users.get('usr_1234567890'),
  { retryOnServerError: true, maxRetries: 5 }
);
```


---

# Appendix O: API Response Time Optimization Case Studies and Techniques

This section provides detailed case studies and techniques for optimizing API response times, with real-world measurements and code examples.

## Case Study 1: Reducing N+1 Query Patterns

### Problem

A common anti-pattern when fetching users and their organizations:

```javascript
// ❌ BAD: N+1 queries
async function getUsersWithOrganizations() {
  const users = await client.users.list({ limit: 100 }).toArray();
  
  // This creates 100 additional API calls!
  for (const user of users) {
    user.organization = await client.organizations.get(user.organization_id);
  }
  
  return users;
}

// Performance: 100 users × 50ms avg = 5000ms total
```

### Solution 1: Use Bulk Endpoint

```javascript
// ✅ GOOD: Single bulk request
async function getUsersWithOrganizationsBulk() {
  const users = await client.users.list({ limit: 100 }).toArray();
  
  const orgIds = [...new Set(users.map(u => u.organization_id))];
  const orgs = await client.bulk.get('/organizations', orgIds);
  
  const orgMap = new Map(orgs.map(o => [o.id, o]));
  users.forEach(user => {
    user.organization = orgMap.get(user.organization_id);
  });
  
  return users;
}

// Performance: 2 API calls, ~200ms total (96% reduction!)
```

### Solution 2: Use GraphQL with Nested Queries

```graphql
query GetUsersWithOrganizations {
  users(limit: 100) {
    edges {
      node {
        id
        email
        name
        organization {
          id
          name
          plan
        }
      }
    }
  }
}
```

```javascript
// Single GraphQL request fetches everything
const result = await client.graphql(query);

// Performance: 1 API call, ~180ms total (97% reduction!)
```

### Benchmark Results

| Approach | API Calls | Total Time | Improvement |
|----------|-----------|------------|-------------|
| N+1 Pattern | 101 | 5,000ms | Baseline |
| Bulk Endpoint | 2 | 200ms | 96% faster |
| GraphQL | 1 | 180ms | 97% faster |

---

## Case Study 2: Implementing Request Coalescing

### Problem

Multiple parts of your application request the same data simultaneously:

```javascript
// Component A requests user
const userA = await client.users.get('usr_123');

// Component B requests same user (separate API call)
const userB = await client.users.get('usr_123');

// Component C requests same user (yet another API call)
const userC = await client.users.get('usr_123');

// Result: 3 API calls for the same data
```

### Solution: Request Coalescing with DataLoader

```javascript
const DataLoader = require('dataloader');

class CoalescingApiClient {
  constructor(client) {
    this.client = client;
    
    // Create DataLoader for users
    this.userLoader = new DataLoader(async (userIds) => {
      // Batch fetch all requested users
      const users = await this.client.bulk.get('/users', userIds);
      
      // Return in same order as requested IDs
      const userMap = new Map(users.map(u => [u.id, u]));
      return userIds.map(id => userMap.get(id) || new Error('Not found'));
    }, {
      maxBatchSize: 100,
      batchScheduleFn: (callback) => setTimeout(callback, 10),
    });
  }
  
  async getUser(userId) {
    return this.userLoader.load(userId);
  }
}

// Usage
const coalescingClient = new CoalescingApiClient(client);

// All three requests are coalesced into a single API call
const [userA, userB, userC] = await Promise.all([
  coalescingClient.getUser('usr_123'),
  coalescingClient.getUser('usr_123'),
  coalescingClient.getUser('usr_123'),
]);

// Result: 1 API call instead of 3 (67% reduction)
```

### Benchmark Results

| Concurrent Requests | Without Coalescing | With Coalescing | Improvement |
|---------------------|-------------------|----------------|-------------|
| 3 same resource | 3 × 45ms = 135ms | 1 × 45ms = 45ms | 67% faster |
| 10 same resource | 10 × 45ms = 450ms | 1 × 45ms = 45ms | 90% faster |
| 100 same resource | 100 × 45ms = 4,500ms | 1 × 45ms = 45ms | 99% faster |

---

## Case Study 3: Optimizing Large List Fetches

### Problem

Fetching and processing large lists inefficiently:

```javascript
// ❌ BAD: Load everything into memory
async function getAllUsers() {
  const allUsers = [];
  
  for await (const user of client.users.list({ limit: 100 })) {
    allUsers.push(user);
  }
  
  // Process all users
  allUsers.forEach(processUser);
  
  return allUsers;
}

// Problem: For 10,000 users, this uses ~50MB memory and takes 20+ seconds
```

### Solution 1: Streaming Processing

```javascript
// ✅ GOOD: Stream and process incrementally
async function processAllUsersStreaming() {
  let processed = 0;
  
  for await (const user of client.users.list({ limit: 100 })) {
    await processUser(user);
    processed++;
    
    if (processed % 1000 === 0) {
      console.log(`Processed ${processed} users`);
    }
  }
  
  return processed;
}

// Memory usage: Constant ~5MB (10x reduction)
// Can start processing immediately (no wait for full fetch)
```

### Solution 2: Concurrent Streaming with Worker Pool

```javascript
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');

async function processAllUsersConcurrent() {
  const WORKER_COUNT = 4;
  const workers = [];
  
  // Create worker pool
  for (let i = 0; i < WORKER_COUNT; i++) {
    workers.push(new Worker(__filename, {
      workerData: { clientId: process.env.CLIENT_ID, clientSecret: process.env.CLIENT_SECRET }
    }));
  }
  
  let workerIndex = 0;
  
  // Distribute users to workers
  for await (const user of client.users.list({ limit: 100 })) {
    const worker = workers[workerIndex];
    worker.postMessage({ type: 'process', user });
    workerIndex = (workerIndex + 1) % WORKER_COUNT;
  }
  
  // Signal completion
  workers.forEach(w => w.postMessage({ type: 'done' }));
  
  // Wait for all workers to finish
  await Promise.all(workers.map(w => new Promise(resolve => {
    w.on('message', (msg) => {
      if (msg.type === 'finished') resolve();
    });
  })));
}

// In worker thread
if (!isMainThread) {
  parentPort.on('message', async (msg) => {
    if (msg.type === 'process') {
      await processUser(msg.user);
    } else if (msg.type === 'done') {
      parentPort.postMessage({ type: 'finished' });
    }
  });
}

// Performance: 4x faster with 4 workers (near-linear scaling)
```

### Benchmark Results

| Dataset Size | Sequential | Streaming | Concurrent (4 workers) |
|--------------|------------|-----------|------------------------|
| 1,000 users | 2.1s | 2.0s | 0.6s |
| 10,000 users | 21.5s | 20.8s | 5.8s |
| 100,000 users | 215s | 208s | 58s |

---

## Case Study 4: Intelligent Caching Strategy

### Problem

Repeatedly fetching rarely-changing data:

```javascript
// ❌ BAD: Fetch organization on every user fetch
async function getUserProfile(userId) {
  const user = await client.users.get(userId);
  const org = await client.organizations.get(user.organization_id);
  
  return { user, org };
}

// For 1000 user profile views with 10 organizations:
// - 1000 user fetches (necessary)
// - 1000 org fetches (990 are redundant!)
```

### Solution: Multi-Level Cache with TTL

```javascript
const NodeCache = require('node-cache');

class IntelligentCache {
  constructor(client) {
    this.client = client;
    
    // L1 cache: Frequently changing data (short TTL)
    this.userCache = new NodeCache({
      stdTTL: 300,      // 5 minutes
      checkperiod: 60,
    });
    
    // L2 cache: Rarely changing data (long TTL)
    this.orgCache = new NodeCache({
      stdTTL: 3600,     // 1 hour
      checkperiod: 120,
    });
    
    // Track cache stats
    this.stats = {
      userHits: 0,
      userMisses: 0,
      orgHits: 0,
      orgMisses: 0,
    };
  }
  
  async getUser(userId, options = {}) {
    const cacheKey = `user:${userId}`;
    
    if (!options.fresh) {
      const cached = this.userCache.get(cacheKey);
      if (cached) {
        this.stats.userHits++;
        return cached;
      }
    }
    
    this.stats.userMisses++;
    const user = await this.client.users.get(userId);
    this.userCache.set(cacheKey, user);
    return user;
  }
  
  async getOrganization(orgId, options = {}) {
    const cacheKey = `org:${orgId}`;
    
    if (!options.fresh) {
      const cached = this.orgCache.get(cacheKey);
      if (cached) {
        this.stats.orgHits++;
        return cached;
      }
    }
    
    this.stats.orgMisses++;
    const org = await this.client.organizations.get(orgId);
    this.orgCache.set(cacheKey, org);
    return org;
  }
  
  async getUserProfile(userId) {
    const user = await this.getUser(userId);
    const org = await this.getOrganization(user.organization_id);
    return { user, org };
  }
  
  invalidateUser(userId) {
    this.userCache.del(`user:${userId}`);
  }
  
  invalidateOrganization(orgId) {
    this.orgCache.del(`org:${orgId}`);
  }
  
  getStats() {
    const userHitRate = this.stats.userHits / (this.stats.userHits + this.stats.userMisses);
    const orgHitRate = this.stats.orgHits / (this.stats.orgHits + this.stats.orgMisses);
    
    return {
      users: {
        hits: this.stats.userHits,
        misses: this.stats.userMisses,
        hitRate: (userHitRate * 100).toFixed(2) + '%',
      },
      organizations: {
        hits: this.stats.orgHits,
        misses: this.stats.orgMisses,
        hitRate: (orgHitRate * 100).toFixed(2) + '%',
      },
    };
  }
}

// Usage
const cache = new IntelligentCache(client);

// First 1000 user profile views
for (let i = 0; i < 1000; i++) {
  const userId = userIds[i % 100]; // 100 unique users
  await cache.getUserProfile(userId);
}

console.log(cache.getStats());
// users: { hits: 900, misses: 100, hitRate: '90.00%' }
// organizations: { hits: 990, misses: 10, hitRate: '99.00%' }

// Result: 110 API calls instead of 2000 (94.5% reduction!)
```

### Cache Invalidation Strategy

```javascript
// Invalidate on updates
app.post('/users/:id', async (req, res) => {
  const updated = await client.users.update(req.params.id, req.body);
  cache.invalidateUser(req.params.id);
  res.json(updated);
});

// Listen to webhooks for remote invalidation
app.post('/webhooks', (req, res) => {
  const event = webhooks.verify(req.body, req.headers['x-webhook-signature']);
  
  switch (event.type) {
    case 'user.updated':
      cache.invalidateUser(event.data.user_id);
      break;
    case 'organization.updated':
      cache.invalidateOrganization(event.data.organization_id);
      break;
  }
  
  res.json({ received: true });
});
```

### Benchmark Results

| Scenario | Without Cache | With Cache | Improvement |
|----------|--------------|------------|-------------|
| 1000 profile views (100 unique users, 10 orgs) | 2000 API calls, 90s | 110 API calls, 5s | 94.5% faster |
| 10000 profile views (1000 unique users, 50 orgs) | 20000 API calls, 900s | 1050 API calls, 48s | 94.7% faster |

---

## Case Study 5: Parallel Request Optimization

### Problem

Sequential API calls when they could be parallel:

```javascript
// ❌ BAD: Sequential requests
async function getDashboardData(userId) {
  const user = await client.users.get(userId);
  const org = await client.organizations.get(user.organization_id);
  const invoices = await client.billing.invoices.list({ limit: 10 }).toArray();
  const usage = await client.billing.usage.get();
  
  return { user, org, invoices, usage };
}

// Total time: 45ms + 45ms + 180ms + 95ms = 365ms
```

### Solution: Parallel Requests

```javascript
// ✅ GOOD: Parallel requests
async function getDashboardDataParallel(userId) {
  const [user, invoices, usage] = await Promise.all([
    client.users.get(userId),
    client.billing.invoices.list({ limit: 10 }).toArray(),
    client.billing.usage.get(),
  ]);
  
  // Organization depends on user, so fetch after
  const org = await client.organizations.get(user.organization_id);
  
  return { user, org, invoices, usage };
}

// Total time: max(45ms, 180ms, 95ms) + 45ms = 180ms + 45ms = 225ms (38% faster)
```

### Advanced: Dependency-Aware Parallel Execution

```javascript
async function getDashboardDataOptimized(userId) {
  // Start user fetch
  const userPromise = client.users.get(userId);
  
  // Start independent fetches in parallel
  const [invoices, usage] = await Promise.all([
    client.billing.invoices.list({ limit: 10 }).toArray(),
    client.billing.usage.get(),
  ]);
  
  // Wait for user, then fetch org
  const user = await userPromise;
  const org = await client.organizations.get(user.organization_id);
  
  return { user, org, invoices, usage };
}

// Total time: max(45ms, 180ms, 95ms) + 45ms = 225ms (same as before but cleaner)
```

### Benchmark Results

| Approach | Total Time | Improvement |
|----------|------------|-------------|
| Sequential | 365ms | Baseline |
| Parallel (naive) | 225ms | 38% faster |
| Dependency-aware parallel | 225ms | 38% faster |

---

## Optimization Techniques Summary

### Quick Wins (Implement First)

1. **Enable HTTP keep-alive**
   - Benefit: 30-40% reduction in response time
   - Effort: Low (configuration change)

2. **Enable gzip compression**
   - Benefit: 60-80% reduction in payload size
   - Effort: Low (client configuration)

3. **Use field selection**
   - Benefit: 40-60% reduction in payload size for large resources
   - Effort: Low (add `fields` parameter)

4. **Replace N+1 patterns with bulk endpoints**
   - Benefit: 90-99% reduction in API calls
   - Effort: Medium (code refactoring)

5. **Parallelize independent requests**
   - Benefit: 30-50% reduction in wall-clock time
   - Effort: Low to Medium (use `Promise.all`)

### Advanced Optimizations

6. **Implement request coalescing**
   - Benefit: 60-90% reduction for duplicate requests
   - Effort: Medium (add DataLoader)

7. **Add intelligent caching**
   - Benefit: 80-95% reduction for repeated reads
   - Effort: Medium to High (cache infrastructure + invalidation)

8. **Use GraphQL for complex queries**
   - Benefit: 50-80% reduction in over-fetching
   - Effort: High (learn GraphQL, update clients)

9. **Implement worker pools for batch processing**
   - Benefit: 75-85% reduction for CPU-intensive processing
   - Effort: High (worker thread management)

10. **Use CDN for static/slow-changing data**
    - Benefit: 90-99% reduction in latency for global users
    - Effort: High (CDN setup + cache invalidation)

### ROI Matrix

| Optimization | Effort | Impact | ROI | Priority |
|--------------|--------|--------|-----|----------|
| HTTP keep-alive | Low | Medium | High | 1 |
| Gzip compression | Low | Medium | High | 1 |
| Field selection | Low | Medium | High | 1 |
| Bulk endpoints | Medium | High | High | 2 |
| Parallel requests | Low | Medium | High | 2 |
| Request coalescing | Medium | High | Medium | 3 |
| Intelligent caching | High | High | Medium | 3 |
| GraphQL migration | High | High | Low | 4 |
| Worker pools | High | Medium | Low | 5 |
| CDN deployment | High | High | Low | 5 |

Implement optimizations in priority order for maximum benefit with minimum effort.



---

# Appendix P: Complete API Endpoint Reference with Request/Response Examples

This exhaustive reference documents every available endpoint with complete request and response examples, including edge cases and error scenarios.


## Users Endpoints

### List Users

**Endpoint:** `GET /v2/users`

**Authentication:** Required

**Query Parameters:**

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `cursor` | string | No | Pagination cursor | `eyJpZCI6MTIzNH0=` |
| `limit` | integer | No | Results per page (max: 100) | `50` |
| `filter[status]` | string | No | Filter by status | `active` |
| `filter[created_after]` | string | No | Filter by creation date | `2026-01-01` |
| `filter[created_before]` | string | No | Filter by creation date | `2026-12-31` |
| `sort` | string | No | Sort field and direction | `-created_at` |
| `fields` | string | No | Comma-separated field list | `id,name,email` |

**Example Request:**

```http
GET /v2/users?limit=50&filter[status]=active&sort=-created_at HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
Accept-Encoding: gzip
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "use_1234567890",
      "name": "Sample Users",
      "status": "active",
      "created_at": "2026-03-15T10:30:00Z",
      "updated_at": "2026-03-15T14:20:00Z",
      "metadata": {
        "key1": "value1",
        "key2": "value2"
      }
    }
  ],
  "pagination": {
    "next_cursor": "eyJpZCI6InVzcl8xMjM0NTY3ODkwIiwiY3JlYXRlZF9hdCI6IjIwMjYtMDMtMTVUMTA6MzA6MDBaIn0=",
    "has_more": true,
    "total_count": 1247
  }
}
```

**Rate Limit Headers:**

```
RateLimit-Limit: 1000
RateLimit-Remaining: 742
RateLimit-Reset: 1710529200
```

**Error Responses:**

*401 Unauthorized:*
```json
{
  "type": "authentication_required",
  "title": "Authentication Required",
  "status": 401,
  "detail": "Please include a valid Bearer token in the Authorization header",
  "instance": "/v2/users"
}
```

*403 Forbidden:*
```json
{
  "type": "insufficient_permissions",
  "title": "Insufficient Permissions",
  "status": 403,
  "detail": "This operation requires the 'users:read' scope",
  "instance": "/v2/users",
  "required_scope": "users:read",
  "current_scopes": []
}
```

*429 Too Many Requests:*
```json
{
  "type": "rate_limit_exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit. Please retry after 45 seconds.",
  "instance": "/v2/users",
  "retry_after": 45
}
```

---

### Get Users by ID

**Endpoint:** `GET /v2/users/{id}`

**Authentication:** Required

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | The resource ID |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `fields` | string | No | Comma-separated field list |

**Example Request:**

```http
GET /v2/users/use_1234567890 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response (200 OK):**

```json
{
  "id": "use_1234567890",
  "name": "Sample Users",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T14:20:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "value2"
  }
}
```

**Error Responses:**

*404 Not Found:*
```json
{
  "type": "resource_not_found",
  "title": "Resource Not Found",
  "status": 404,
  "detail": "Users with ID 'use_nonexistent' does not exist",
  "instance": "/v2/users/use_nonexistent",
  "resource_type": "users",
  "resource_id": "use_nonexistent"
}
```

---

### Create Users

**Endpoint:** `POST /v2/users`

**Authentication:** Required (scope: `users:write`)

**Request Body:**

```json
{
  "name": "New Users",
  "status": "active",
  "metadata": {
    "key1": "value1"
  }
}
```

**Example Response (201 Created):**

```json
{
  "id": "use_9988776655",
  "name": "New Users",
  "status": "active",
  "created_at": "2026-03-15T18:00:00Z",
  "updated_at": "2026-03-15T18:00:00Z",
  "metadata": {
    "key1": "value1"
  }
}
```

**Error Responses:**

*400 Validation Error:*
```json
{
  "type": "validation_error",
  "title": "Validation Failed",
  "status": 400,
  "detail": "The request payload contains validation errors",
  "instance": "/v2/users",
  "invalid_fields": [
    {
      "field": "name",
      "message": "Must be between 1 and 100 characters",
      "value": ""
    }
  ]
}
```

---

### Update Users

**Endpoint:** `PATCH /v2/users/{id}`

**Authentication:** Required (scope: `users:write`)

**Request Body (partial update):**

```json
{
  "name": "Updated Users Name",
  "metadata": {
    "key2": "updated_value"
  }
}
```

**Example Response (200 OK):**

```json
{
  "id": "use_1234567890",
  "name": "Updated Users Name",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T18:30:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "updated_value"
  }
}
```

---

### Delete Users

**Endpoint:** `DELETE /v2/users/{id}`

**Authentication:** Required (scope: `users:delete`)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `hard_delete` | boolean | No | Permanently delete (default: false) |

**Example Response (204 No Content):**

(Empty response body)

**Example Response for soft delete (200 OK):**

```json
{
  "id": "use_1234567890",
  "status": "deleted",
  "deleted_at": "2026-03-15T19:00:00Z"
}
```


## Organizations Endpoints

### List Organizations

**Endpoint:** `GET /v2/organizations`

**Authentication:** Required

**Query Parameters:**

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `cursor` | string | No | Pagination cursor | `eyJpZCI6MTIzNH0=` |
| `limit` | integer | No | Results per page (max: 100) | `50` |
| `filter[status]` | string | No | Filter by status | `active` |
| `filter[created_after]` | string | No | Filter by creation date | `2026-01-01` |
| `filter[created_before]` | string | No | Filter by creation date | `2026-12-31` |
| `sort` | string | No | Sort field and direction | `-created_at` |
| `fields` | string | No | Comma-separated field list | `id,name,email` |

**Example Request:**

```http
GET /v2/organizations?limit=50&filter[status]=active&sort=-created_at HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
Accept-Encoding: gzip
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "org_1234567890",
      "name": "Sample Organizations",
      "status": "active",
      "created_at": "2026-03-15T10:30:00Z",
      "updated_at": "2026-03-15T14:20:00Z",
      "metadata": {
        "key1": "value1",
        "key2": "value2"
      }
    }
  ],
  "pagination": {
    "next_cursor": "eyJpZCI6InVzcl8xMjM0NTY3ODkwIiwiY3JlYXRlZF9hdCI6IjIwMjYtMDMtMTVUMTA6MzA6MDBaIn0=",
    "has_more": true,
    "total_count": 1247
  }
}
```

**Rate Limit Headers:**

```
RateLimit-Limit: 1000
RateLimit-Remaining: 742
RateLimit-Reset: 1710529200
```

**Error Responses:**

*401 Unauthorized:*
```json
{
  "type": "authentication_required",
  "title": "Authentication Required",
  "status": 401,
  "detail": "Please include a valid Bearer token in the Authorization header",
  "instance": "/v2/organizations"
}
```

*403 Forbidden:*
```json
{
  "type": "insufficient_permissions",
  "title": "Insufficient Permissions",
  "status": 403,
  "detail": "This operation requires the 'organizations:read' scope",
  "instance": "/v2/organizations",
  "required_scope": "organizations:read",
  "current_scopes": []
}
```

*429 Too Many Requests:*
```json
{
  "type": "rate_limit_exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit. Please retry after 45 seconds.",
  "instance": "/v2/organizations",
  "retry_after": 45
}
```

---

### Get Organizations by ID

**Endpoint:** `GET /v2/organizations/{id}`

**Authentication:** Required

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | The resource ID |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `fields` | string | No | Comma-separated field list |

**Example Request:**

```http
GET /v2/organizations/org_1234567890 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response (200 OK):**

```json
{
  "id": "org_1234567890",
  "name": "Sample Organizations",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T14:20:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "value2"
  }
}
```

**Error Responses:**

*404 Not Found:*
```json
{
  "type": "resource_not_found",
  "title": "Resource Not Found",
  "status": 404,
  "detail": "Organizations with ID 'org_nonexistent' does not exist",
  "instance": "/v2/organizations/org_nonexistent",
  "resource_type": "organizations",
  "resource_id": "org_nonexistent"
}
```

---

### Create Organizations

**Endpoint:** `POST /v2/organizations`

**Authentication:** Required (scope: `organizations:write`)

**Request Body:**

```json
{
  "name": "New Organizations",
  "status": "active",
  "metadata": {
    "key1": "value1"
  }
}
```

**Example Response (201 Created):**

```json
{
  "id": "org_9988776655",
  "name": "New Organizations",
  "status": "active",
  "created_at": "2026-03-15T18:00:00Z",
  "updated_at": "2026-03-15T18:00:00Z",
  "metadata": {
    "key1": "value1"
  }
}
```

**Error Responses:**

*400 Validation Error:*
```json
{
  "type": "validation_error",
  "title": "Validation Failed",
  "status": 400,
  "detail": "The request payload contains validation errors",
  "instance": "/v2/organizations",
  "invalid_fields": [
    {
      "field": "name",
      "message": "Must be between 1 and 100 characters",
      "value": ""
    }
  ]
}
```

---

### Update Organizations

**Endpoint:** `PATCH /v2/organizations/{id}`

**Authentication:** Required (scope: `organizations:write`)

**Request Body (partial update):**

```json
{
  "name": "Updated Organizations Name",
  "metadata": {
    "key2": "updated_value"
  }
}
```

**Example Response (200 OK):**

```json
{
  "id": "org_1234567890",
  "name": "Updated Organizations Name",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T18:30:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "updated_value"
  }
}
```

---

### Delete Organizations

**Endpoint:** `DELETE /v2/organizations/{id}`

**Authentication:** Required (scope: `organizations:delete`)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `hard_delete` | boolean | No | Permanently delete (default: false) |

**Example Response (204 No Content):**

(Empty response body)

**Example Response for soft delete (200 OK):**

```json
{
  "id": "org_1234567890",
  "status": "deleted",
  "deleted_at": "2026-03-15T19:00:00Z"
}
```


## Billing Endpoints

### List Billing

**Endpoint:** `GET /v2/billing`

**Authentication:** Required

**Query Parameters:**

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `cursor` | string | No | Pagination cursor | `eyJpZCI6MTIzNH0=` |
| `limit` | integer | No | Results per page (max: 100) | `50` |
| `filter[status]` | string | No | Filter by status | `active` |
| `filter[created_after]` | string | No | Filter by creation date | `2026-01-01` |
| `filter[created_before]` | string | No | Filter by creation date | `2026-12-31` |
| `sort` | string | No | Sort field and direction | `-created_at` |
| `fields` | string | No | Comma-separated field list | `id,name,email` |

**Example Request:**

```http
GET /v2/billing?limit=50&filter[status]=active&sort=-created_at HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
Accept-Encoding: gzip
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "bil_1234567890",
      "name": "Sample Billing",
      "status": "active",
      "created_at": "2026-03-15T10:30:00Z",
      "updated_at": "2026-03-15T14:20:00Z",
      "metadata": {
        "key1": "value1",
        "key2": "value2"
      }
    }
  ],
  "pagination": {
    "next_cursor": "eyJpZCI6InVzcl8xMjM0NTY3ODkwIiwiY3JlYXRlZF9hdCI6IjIwMjYtMDMtMTVUMTA6MzA6MDBaIn0=",
    "has_more": true,
    "total_count": 1247
  }
}
```

**Rate Limit Headers:**

```
RateLimit-Limit: 1000
RateLimit-Remaining: 742
RateLimit-Reset: 1710529200
```

**Error Responses:**

*401 Unauthorized:*
```json
{
  "type": "authentication_required",
  "title": "Authentication Required",
  "status": 401,
  "detail": "Please include a valid Bearer token in the Authorization header",
  "instance": "/v2/billing"
}
```

*403 Forbidden:*
```json
{
  "type": "insufficient_permissions",
  "title": "Insufficient Permissions",
  "status": 403,
  "detail": "This operation requires the 'billing:read' scope",
  "instance": "/v2/billing",
  "required_scope": "billing:read",
  "current_scopes": []
}
```

*429 Too Many Requests:*
```json
{
  "type": "rate_limit_exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit. Please retry after 45 seconds.",
  "instance": "/v2/billing",
  "retry_after": 45
}
```

---

### Get Billing by ID

**Endpoint:** `GET /v2/billing/{id}`

**Authentication:** Required

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | The resource ID |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `fields` | string | No | Comma-separated field list |

**Example Request:**

```http
GET /v2/billing/bil_1234567890 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response (200 OK):**

```json
{
  "id": "bil_1234567890",
  "name": "Sample Billing",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T14:20:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "value2"
  }
}
```

**Error Responses:**

*404 Not Found:*
```json
{
  "type": "resource_not_found",
  "title": "Resource Not Found",
  "status": 404,
  "detail": "Billing with ID 'bil_nonexistent' does not exist",
  "instance": "/v2/billing/bil_nonexistent",
  "resource_type": "billing",
  "resource_id": "bil_nonexistent"
}
```

---

### Create Billing

**Endpoint:** `POST /v2/billing`

**Authentication:** Required (scope: `billing:write`)

**Request Body:**

```json
{
  "name": "New Billing",
  "status": "active",
  "metadata": {
    "key1": "value1"
  }
}
```

**Example Response (201 Created):**

```json
{
  "id": "bil_9988776655",
  "name": "New Billing",
  "status": "active",
  "created_at": "2026-03-15T18:00:00Z",
  "updated_at": "2026-03-15T18:00:00Z",
  "metadata": {
    "key1": "value1"
  }
}
```

**Error Responses:**

*400 Validation Error:*
```json
{
  "type": "validation_error",
  "title": "Validation Failed",
  "status": 400,
  "detail": "The request payload contains validation errors",
  "instance": "/v2/billing",
  "invalid_fields": [
    {
      "field": "name",
      "message": "Must be between 1 and 100 characters",
      "value": ""
    }
  ]
}
```

---

### Update Billing

**Endpoint:** `PATCH /v2/billing/{id}`

**Authentication:** Required (scope: `billing:write`)

**Request Body (partial update):**

```json
{
  "name": "Updated Billing Name",
  "metadata": {
    "key2": "updated_value"
  }
}
```

**Example Response (200 OK):**

```json
{
  "id": "bil_1234567890",
  "name": "Updated Billing Name",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T18:30:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "updated_value"
  }
}
```

---

### Delete Billing

**Endpoint:** `DELETE /v2/billing/{id}`

**Authentication:** Required (scope: `billing:delete`)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `hard_delete` | boolean | No | Permanently delete (default: false) |

**Example Response (204 No Content):**

(Empty response body)

**Example Response for soft delete (200 OK):**

```json
{
  "id": "bil_1234567890",
  "status": "deleted",
  "deleted_at": "2026-03-15T19:00:00Z"
}
```


## Webhooks Endpoints

### List Webhooks

**Endpoint:** `GET /v2/webhooks`

**Authentication:** Required

**Query Parameters:**

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `cursor` | string | No | Pagination cursor | `eyJpZCI6MTIzNH0=` |
| `limit` | integer | No | Results per page (max: 100) | `50` |
| `filter[status]` | string | No | Filter by status | `active` |
| `filter[created_after]` | string | No | Filter by creation date | `2026-01-01` |
| `filter[created_before]` | string | No | Filter by creation date | `2026-12-31` |
| `sort` | string | No | Sort field and direction | `-created_at` |
| `fields` | string | No | Comma-separated field list | `id,name,email` |

**Example Request:**

```http
GET /v2/webhooks?limit=50&filter[status]=active&sort=-created_at HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
Accept-Encoding: gzip
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "web_1234567890",
      "name": "Sample Webhooks",
      "status": "active",
      "created_at": "2026-03-15T10:30:00Z",
      "updated_at": "2026-03-15T14:20:00Z",
      "metadata": {
        "key1": "value1",
        "key2": "value2"
      }
    }
  ],
  "pagination": {
    "next_cursor": "eyJpZCI6InVzcl8xMjM0NTY3ODkwIiwiY3JlYXRlZF9hdCI6IjIwMjYtMDMtMTVUMTA6MzA6MDBaIn0=",
    "has_more": true,
    "total_count": 1247
  }
}
```

**Rate Limit Headers:**

```
RateLimit-Limit: 1000
RateLimit-Remaining: 742
RateLimit-Reset: 1710529200
```

**Error Responses:**

*401 Unauthorized:*
```json
{
  "type": "authentication_required",
  "title": "Authentication Required",
  "status": 401,
  "detail": "Please include a valid Bearer token in the Authorization header",
  "instance": "/v2/webhooks"
}
```

*403 Forbidden:*
```json
{
  "type": "insufficient_permissions",
  "title": "Insufficient Permissions",
  "status": 403,
  "detail": "This operation requires the 'webhooks:read' scope",
  "instance": "/v2/webhooks",
  "required_scope": "webhooks:read",
  "current_scopes": []
}
```

*429 Too Many Requests:*
```json
{
  "type": "rate_limit_exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit. Please retry after 45 seconds.",
  "instance": "/v2/webhooks",
  "retry_after": 45
}
```

---

### Get Webhooks by ID

**Endpoint:** `GET /v2/webhooks/{id}`

**Authentication:** Required

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | The resource ID |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `fields` | string | No | Comma-separated field list |

**Example Request:**

```http
GET /v2/webhooks/web_1234567890 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response (200 OK):**

```json
{
  "id": "web_1234567890",
  "name": "Sample Webhooks",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T14:20:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "value2"
  }
}
```

**Error Responses:**

*404 Not Found:*
```json
{
  "type": "resource_not_found",
  "title": "Resource Not Found",
  "status": 404,
  "detail": "Webhooks with ID 'web_nonexistent' does not exist",
  "instance": "/v2/webhooks/web_nonexistent",
  "resource_type": "webhooks",
  "resource_id": "web_nonexistent"
}
```

---

### Create Webhooks

**Endpoint:** `POST /v2/webhooks`

**Authentication:** Required (scope: `webhooks:write`)

**Request Body:**

```json
{
  "name": "New Webhooks",
  "status": "active",
  "metadata": {
    "key1": "value1"
  }
}
```

**Example Response (201 Created):**

```json
{
  "id": "web_9988776655",
  "name": "New Webhooks",
  "status": "active",
  "created_at": "2026-03-15T18:00:00Z",
  "updated_at": "2026-03-15T18:00:00Z",
  "metadata": {
    "key1": "value1"
  }
}
```

**Error Responses:**

*400 Validation Error:*
```json
{
  "type": "validation_error",
  "title": "Validation Failed",
  "status": 400,
  "detail": "The request payload contains validation errors",
  "instance": "/v2/webhooks",
  "invalid_fields": [
    {
      "field": "name",
      "message": "Must be between 1 and 100 characters",
      "value": ""
    }
  ]
}
```

---

### Update Webhooks

**Endpoint:** `PATCH /v2/webhooks/{id}`

**Authentication:** Required (scope: `webhooks:write`)

**Request Body (partial update):**

```json
{
  "name": "Updated Webhooks Name",
  "metadata": {
    "key2": "updated_value"
  }
}
```

**Example Response (200 OK):**

```json
{
  "id": "web_1234567890",
  "name": "Updated Webhooks Name",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T18:30:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "updated_value"
  }
}
```

---

### Delete Webhooks

**Endpoint:** `DELETE /v2/webhooks/{id}`

**Authentication:** Required (scope: `webhooks:delete`)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `hard_delete` | boolean | No | Permanently delete (default: false) |

**Example Response (204 No Content):**

(Empty response body)

**Example Response for soft delete (200 OK):**

```json
{
  "id": "web_1234567890",
  "status": "deleted",
  "deleted_at": "2026-03-15T19:00:00Z"
}
```


## Analytics Endpoints

### List Analytics

**Endpoint:** `GET /v2/analytics`

**Authentication:** Required

**Query Parameters:**

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `cursor` | string | No | Pagination cursor | `eyJpZCI6MTIzNH0=` |
| `limit` | integer | No | Results per page (max: 100) | `50` |
| `filter[status]` | string | No | Filter by status | `active` |
| `filter[created_after]` | string | No | Filter by creation date | `2026-01-01` |
| `filter[created_before]` | string | No | Filter by creation date | `2026-12-31` |
| `sort` | string | No | Sort field and direction | `-created_at` |
| `fields` | string | No | Comma-separated field list | `id,name,email` |

**Example Request:**

```http
GET /v2/analytics?limit=50&filter[status]=active&sort=-created_at HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
Accept-Encoding: gzip
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "ana_1234567890",
      "name": "Sample Analytics",
      "status": "active",
      "created_at": "2026-03-15T10:30:00Z",
      "updated_at": "2026-03-15T14:20:00Z",
      "metadata": {
        "key1": "value1",
        "key2": "value2"
      }
    }
  ],
  "pagination": {
    "next_cursor": "eyJpZCI6InVzcl8xMjM0NTY3ODkwIiwiY3JlYXRlZF9hdCI6IjIwMjYtMDMtMTVUMTA6MzA6MDBaIn0=",
    "has_more": true,
    "total_count": 1247
  }
}
```

**Rate Limit Headers:**

```
RateLimit-Limit: 1000
RateLimit-Remaining: 742
RateLimit-Reset: 1710529200
```

**Error Responses:**

*401 Unauthorized:*
```json
{
  "type": "authentication_required",
  "title": "Authentication Required",
  "status": 401,
  "detail": "Please include a valid Bearer token in the Authorization header",
  "instance": "/v2/analytics"
}
```

*403 Forbidden:*
```json
{
  "type": "insufficient_permissions",
  "title": "Insufficient Permissions",
  "status": 403,
  "detail": "This operation requires the 'analytics:read' scope",
  "instance": "/v2/analytics",
  "required_scope": "analytics:read",
  "current_scopes": []
}
```

*429 Too Many Requests:*
```json
{
  "type": "rate_limit_exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit. Please retry after 45 seconds.",
  "instance": "/v2/analytics",
  "retry_after": 45
}
```

---

### Get Analytics by ID

**Endpoint:** `GET /v2/analytics/{id}`

**Authentication:** Required

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | The resource ID |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `fields` | string | No | Comma-separated field list |

**Example Request:**

```http
GET /v2/analytics/ana_1234567890 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response (200 OK):**

```json
{
  "id": "ana_1234567890",
  "name": "Sample Analytics",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T14:20:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "value2"
  }
}
```

**Error Responses:**

*404 Not Found:*
```json
{
  "type": "resource_not_found",
  "title": "Resource Not Found",
  "status": 404,
  "detail": "Analytics with ID 'ana_nonexistent' does not exist",
  "instance": "/v2/analytics/ana_nonexistent",
  "resource_type": "analytics",
  "resource_id": "ana_nonexistent"
}
```

---

### Create Analytics

**Endpoint:** `POST /v2/analytics`

**Authentication:** Required (scope: `analytics:write`)

**Request Body:**

```json
{
  "name": "New Analytics",
  "status": "active",
  "metadata": {
    "key1": "value1"
  }
}
```

**Example Response (201 Created):**

```json
{
  "id": "ana_9988776655",
  "name": "New Analytics",
  "status": "active",
  "created_at": "2026-03-15T18:00:00Z",
  "updated_at": "2026-03-15T18:00:00Z",
  "metadata": {
    "key1": "value1"
  }
}
```

**Error Responses:**

*400 Validation Error:*
```json
{
  "type": "validation_error",
  "title": "Validation Failed",
  "status": 400,
  "detail": "The request payload contains validation errors",
  "instance": "/v2/analytics",
  "invalid_fields": [
    {
      "field": "name",
      "message": "Must be between 1 and 100 characters",
      "value": ""
    }
  ]
}
```

---

### Update Analytics

**Endpoint:** `PATCH /v2/analytics/{id}`

**Authentication:** Required (scope: `analytics:write`)

**Request Body (partial update):**

```json
{
  "name": "Updated Analytics Name",
  "metadata": {
    "key2": "updated_value"
  }
}
```

**Example Response (200 OK):**

```json
{
  "id": "ana_1234567890",
  "name": "Updated Analytics Name",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T18:30:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "updated_value"
  }
}
```

---

### Delete Analytics

**Endpoint:** `DELETE /v2/analytics/{id}`

**Authentication:** Required (scope: `analytics:delete`)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `hard_delete` | boolean | No | Permanently delete (default: false) |

**Example Response (204 No Content):**

(Empty response body)

**Example Response for soft delete (200 OK):**

```json
{
  "id": "ana_1234567890",
  "status": "deleted",
  "deleted_at": "2026-03-15T19:00:00Z"
}
```


## Reports Endpoints

### List Reports

**Endpoint:** `GET /v2/reports`

**Authentication:** Required

**Query Parameters:**

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `cursor` | string | No | Pagination cursor | `eyJpZCI6MTIzNH0=` |
| `limit` | integer | No | Results per page (max: 100) | `50` |
| `filter[status]` | string | No | Filter by status | `active` |
| `filter[created_after]` | string | No | Filter by creation date | `2026-01-01` |
| `filter[created_before]` | string | No | Filter by creation date | `2026-12-31` |
| `sort` | string | No | Sort field and direction | `-created_at` |
| `fields` | string | No | Comma-separated field list | `id,name,email` |

**Example Request:**

```http
GET /v2/reports?limit=50&filter[status]=active&sort=-created_at HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
Accept-Encoding: gzip
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "rep_1234567890",
      "name": "Sample Reports",
      "status": "active",
      "created_at": "2026-03-15T10:30:00Z",
      "updated_at": "2026-03-15T14:20:00Z",
      "metadata": {
        "key1": "value1",
        "key2": "value2"
      }
    }
  ],
  "pagination": {
    "next_cursor": "eyJpZCI6InVzcl8xMjM0NTY3ODkwIiwiY3JlYXRlZF9hdCI6IjIwMjYtMDMtMTVUMTA6MzA6MDBaIn0=",
    "has_more": true,
    "total_count": 1247
  }
}
```

**Rate Limit Headers:**

```
RateLimit-Limit: 1000
RateLimit-Remaining: 742
RateLimit-Reset: 1710529200
```

**Error Responses:**

*401 Unauthorized:*
```json
{
  "type": "authentication_required",
  "title": "Authentication Required",
  "status": 401,
  "detail": "Please include a valid Bearer token in the Authorization header",
  "instance": "/v2/reports"
}
```

*403 Forbidden:*
```json
{
  "type": "insufficient_permissions",
  "title": "Insufficient Permissions",
  "status": 403,
  "detail": "This operation requires the 'reports:read' scope",
  "instance": "/v2/reports",
  "required_scope": "reports:read",
  "current_scopes": []
}
```

*429 Too Many Requests:*
```json
{
  "type": "rate_limit_exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit. Please retry after 45 seconds.",
  "instance": "/v2/reports",
  "retry_after": 45
}
```

---

### Get Reports by ID

**Endpoint:** `GET /v2/reports/{id}`

**Authentication:** Required

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | The resource ID |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `fields` | string | No | Comma-separated field list |

**Example Request:**

```http
GET /v2/reports/rep_1234567890 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response (200 OK):**

```json
{
  "id": "rep_1234567890",
  "name": "Sample Reports",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T14:20:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "value2"
  }
}
```

**Error Responses:**

*404 Not Found:*
```json
{
  "type": "resource_not_found",
  "title": "Resource Not Found",
  "status": 404,
  "detail": "Reports with ID 'rep_nonexistent' does not exist",
  "instance": "/v2/reports/rep_nonexistent",
  "resource_type": "reports",
  "resource_id": "rep_nonexistent"
}
```

---

### Create Reports

**Endpoint:** `POST /v2/reports`

**Authentication:** Required (scope: `reports:write`)

**Request Body:**

```json
{
  "name": "New Reports",
  "status": "active",
  "metadata": {
    "key1": "value1"
  }
}
```

**Example Response (201 Created):**

```json
{
  "id": "rep_9988776655",
  "name": "New Reports",
  "status": "active",
  "created_at": "2026-03-15T18:00:00Z",
  "updated_at": "2026-03-15T18:00:00Z",
  "metadata": {
    "key1": "value1"
  }
}
```

**Error Responses:**

*400 Validation Error:*
```json
{
  "type": "validation_error",
  "title": "Validation Failed",
  "status": 400,
  "detail": "The request payload contains validation errors",
  "instance": "/v2/reports",
  "invalid_fields": [
    {
      "field": "name",
      "message": "Must be between 1 and 100 characters",
      "value": ""
    }
  ]
}
```

---

### Update Reports

**Endpoint:** `PATCH /v2/reports/{id}`

**Authentication:** Required (scope: `reports:write`)

**Request Body (partial update):**

```json
{
  "name": "Updated Reports Name",
  "metadata": {
    "key2": "updated_value"
  }
}
```

**Example Response (200 OK):**

```json
{
  "id": "rep_1234567890",
  "name": "Updated Reports Name",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T18:30:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "updated_value"
  }
}
```

---

### Delete Reports

**Endpoint:** `DELETE /v2/reports/{id}`

**Authentication:** Required (scope: `reports:delete`)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `hard_delete` | boolean | No | Permanently delete (default: false) |

**Example Response (204 No Content):**

(Empty response body)

**Example Response for soft delete (200 OK):**

```json
{
  "id": "rep_1234567890",
  "status": "deleted",
  "deleted_at": "2026-03-15T19:00:00Z"
}
```


## Teams Endpoints

### List Teams

**Endpoint:** `GET /v2/teams`

**Authentication:** Required

**Query Parameters:**

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `cursor` | string | No | Pagination cursor | `eyJpZCI6MTIzNH0=` |
| `limit` | integer | No | Results per page (max: 100) | `50` |
| `filter[status]` | string | No | Filter by status | `active` |
| `filter[created_after]` | string | No | Filter by creation date | `2026-01-01` |
| `filter[created_before]` | string | No | Filter by creation date | `2026-12-31` |
| `sort` | string | No | Sort field and direction | `-created_at` |
| `fields` | string | No | Comma-separated field list | `id,name,email` |

**Example Request:**

```http
GET /v2/teams?limit=50&filter[status]=active&sort=-created_at HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
Accept-Encoding: gzip
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "tea_1234567890",
      "name": "Sample Teams",
      "status": "active",
      "created_at": "2026-03-15T10:30:00Z",
      "updated_at": "2026-03-15T14:20:00Z",
      "metadata": {
        "key1": "value1",
        "key2": "value2"
      }
    }
  ],
  "pagination": {
    "next_cursor": "eyJpZCI6InVzcl8xMjM0NTY3ODkwIiwiY3JlYXRlZF9hdCI6IjIwMjYtMDMtMTVUMTA6MzA6MDBaIn0=",
    "has_more": true,
    "total_count": 1247
  }
}
```

**Rate Limit Headers:**

```
RateLimit-Limit: 1000
RateLimit-Remaining: 742
RateLimit-Reset: 1710529200
```

**Error Responses:**

*401 Unauthorized:*
```json
{
  "type": "authentication_required",
  "title": "Authentication Required",
  "status": 401,
  "detail": "Please include a valid Bearer token in the Authorization header",
  "instance": "/v2/teams"
}
```

*403 Forbidden:*
```json
{
  "type": "insufficient_permissions",
  "title": "Insufficient Permissions",
  "status": 403,
  "detail": "This operation requires the 'teams:read' scope",
  "instance": "/v2/teams",
  "required_scope": "teams:read",
  "current_scopes": []
}
```

*429 Too Many Requests:*
```json
{
  "type": "rate_limit_exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit. Please retry after 45 seconds.",
  "instance": "/v2/teams",
  "retry_after": 45
}
```

---

### Get Teams by ID

**Endpoint:** `GET /v2/teams/{id}`

**Authentication:** Required

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | The resource ID |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `fields` | string | No | Comma-separated field list |

**Example Request:**

```http
GET /v2/teams/tea_1234567890 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response (200 OK):**

```json
{
  "id": "tea_1234567890",
  "name": "Sample Teams",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T14:20:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "value2"
  }
}
```

**Error Responses:**

*404 Not Found:*
```json
{
  "type": "resource_not_found",
  "title": "Resource Not Found",
  "status": 404,
  "detail": "Teams with ID 'tea_nonexistent' does not exist",
  "instance": "/v2/teams/tea_nonexistent",
  "resource_type": "teams",
  "resource_id": "tea_nonexistent"
}
```

---

### Create Teams

**Endpoint:** `POST /v2/teams`

**Authentication:** Required (scope: `teams:write`)

**Request Body:**

```json
{
  "name": "New Teams",
  "status": "active",
  "metadata": {
    "key1": "value1"
  }
}
```

**Example Response (201 Created):**

```json
{
  "id": "tea_9988776655",
  "name": "New Teams",
  "status": "active",
  "created_at": "2026-03-15T18:00:00Z",
  "updated_at": "2026-03-15T18:00:00Z",
  "metadata": {
    "key1": "value1"
  }
}
```

**Error Responses:**

*400 Validation Error:*
```json
{
  "type": "validation_error",
  "title": "Validation Failed",
  "status": 400,
  "detail": "The request payload contains validation errors",
  "instance": "/v2/teams",
  "invalid_fields": [
    {
      "field": "name",
      "message": "Must be between 1 and 100 characters",
      "value": ""
    }
  ]
}
```

---

### Update Teams

**Endpoint:** `PATCH /v2/teams/{id}`

**Authentication:** Required (scope: `teams:write`)

**Request Body (partial update):**

```json
{
  "name": "Updated Teams Name",
  "metadata": {
    "key2": "updated_value"
  }
}
```

**Example Response (200 OK):**

```json
{
  "id": "tea_1234567890",
  "name": "Updated Teams Name",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T18:30:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "updated_value"
  }
}
```

---

### Delete Teams

**Endpoint:** `DELETE /v2/teams/{id}`

**Authentication:** Required (scope: `teams:delete`)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `hard_delete` | boolean | No | Permanently delete (default: false) |

**Example Response (204 No Content):**

(Empty response body)

**Example Response for soft delete (200 OK):**

```json
{
  "id": "tea_1234567890",
  "status": "deleted",
  "deleted_at": "2026-03-15T19:00:00Z"
}
```


## Projects Endpoints

### List Projects

**Endpoint:** `GET /v2/projects`

**Authentication:** Required

**Query Parameters:**

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `cursor` | string | No | Pagination cursor | `eyJpZCI6MTIzNH0=` |
| `limit` | integer | No | Results per page (max: 100) | `50` |
| `filter[status]` | string | No | Filter by status | `active` |
| `filter[created_after]` | string | No | Filter by creation date | `2026-01-01` |
| `filter[created_before]` | string | No | Filter by creation date | `2026-12-31` |
| `sort` | string | No | Sort field and direction | `-created_at` |
| `fields` | string | No | Comma-separated field list | `id,name,email` |

**Example Request:**

```http
GET /v2/projects?limit=50&filter[status]=active&sort=-created_at HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
Accept-Encoding: gzip
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "pro_1234567890",
      "name": "Sample Projects",
      "status": "active",
      "created_at": "2026-03-15T10:30:00Z",
      "updated_at": "2026-03-15T14:20:00Z",
      "metadata": {
        "key1": "value1",
        "key2": "value2"
      }
    }
  ],
  "pagination": {
    "next_cursor": "eyJpZCI6InVzcl8xMjM0NTY3ODkwIiwiY3JlYXRlZF9hdCI6IjIwMjYtMDMtMTVUMTA6MzA6MDBaIn0=",
    "has_more": true,
    "total_count": 1247
  }
}
```

**Rate Limit Headers:**

```
RateLimit-Limit: 1000
RateLimit-Remaining: 742
RateLimit-Reset: 1710529200
```

**Error Responses:**

*401 Unauthorized:*
```json
{
  "type": "authentication_required",
  "title": "Authentication Required",
  "status": 401,
  "detail": "Please include a valid Bearer token in the Authorization header",
  "instance": "/v2/projects"
}
```

*403 Forbidden:*
```json
{
  "type": "insufficient_permissions",
  "title": "Insufficient Permissions",
  "status": 403,
  "detail": "This operation requires the 'projects:read' scope",
  "instance": "/v2/projects",
  "required_scope": "projects:read",
  "current_scopes": []
}
```

*429 Too Many Requests:*
```json
{
  "type": "rate_limit_exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit. Please retry after 45 seconds.",
  "instance": "/v2/projects",
  "retry_after": 45
}
```

---

### Get Projects by ID

**Endpoint:** `GET /v2/projects/{id}`

**Authentication:** Required

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | The resource ID |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `fields` | string | No | Comma-separated field list |

**Example Request:**

```http
GET /v2/projects/pro_1234567890 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response (200 OK):**

```json
{
  "id": "pro_1234567890",
  "name": "Sample Projects",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T14:20:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "value2"
  }
}
```

**Error Responses:**

*404 Not Found:*
```json
{
  "type": "resource_not_found",
  "title": "Resource Not Found",
  "status": 404,
  "detail": "Projects with ID 'pro_nonexistent' does not exist",
  "instance": "/v2/projects/pro_nonexistent",
  "resource_type": "projects",
  "resource_id": "pro_nonexistent"
}
```

---

### Create Projects

**Endpoint:** `POST /v2/projects`

**Authentication:** Required (scope: `projects:write`)

**Request Body:**

```json
{
  "name": "New Projects",
  "status": "active",
  "metadata": {
    "key1": "value1"
  }
}
```

**Example Response (201 Created):**

```json
{
  "id": "pro_9988776655",
  "name": "New Projects",
  "status": "active",
  "created_at": "2026-03-15T18:00:00Z",
  "updated_at": "2026-03-15T18:00:00Z",
  "metadata": {
    "key1": "value1"
  }
}
```

**Error Responses:**

*400 Validation Error:*
```json
{
  "type": "validation_error",
  "title": "Validation Failed",
  "status": 400,
  "detail": "The request payload contains validation errors",
  "instance": "/v2/projects",
  "invalid_fields": [
    {
      "field": "name",
      "message": "Must be between 1 and 100 characters",
      "value": ""
    }
  ]
}
```

---

### Update Projects

**Endpoint:** `PATCH /v2/projects/{id}`

**Authentication:** Required (scope: `projects:write`)

**Request Body (partial update):**

```json
{
  "name": "Updated Projects Name",
  "metadata": {
    "key2": "updated_value"
  }
}
```

**Example Response (200 OK):**

```json
{
  "id": "pro_1234567890",
  "name": "Updated Projects Name",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T18:30:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "updated_value"
  }
}
```

---

### Delete Projects

**Endpoint:** `DELETE /v2/projects/{id}`

**Authentication:** Required (scope: `projects:delete`)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `hard_delete` | boolean | No | Permanently delete (default: false) |

**Example Response (204 No Content):**

(Empty response body)

**Example Response for soft delete (200 OK):**

```json
{
  "id": "pro_1234567890",
  "status": "deleted",
  "deleted_at": "2026-03-15T19:00:00Z"
}
```


## Tasks Endpoints

### List Tasks

**Endpoint:** `GET /v2/tasks`

**Authentication:** Required

**Query Parameters:**

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `cursor` | string | No | Pagination cursor | `eyJpZCI6MTIzNH0=` |
| `limit` | integer | No | Results per page (max: 100) | `50` |
| `filter[status]` | string | No | Filter by status | `active` |
| `filter[created_after]` | string | No | Filter by creation date | `2026-01-01` |
| `filter[created_before]` | string | No | Filter by creation date | `2026-12-31` |
| `sort` | string | No | Sort field and direction | `-created_at` |
| `fields` | string | No | Comma-separated field list | `id,name,email` |

**Example Request:**

```http
GET /v2/tasks?limit=50&filter[status]=active&sort=-created_at HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
Accept-Encoding: gzip
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "tas_1234567890",
      "name": "Sample Tasks",
      "status": "active",
      "created_at": "2026-03-15T10:30:00Z",
      "updated_at": "2026-03-15T14:20:00Z",
      "metadata": {
        "key1": "value1",
        "key2": "value2"
      }
    }
  ],
  "pagination": {
    "next_cursor": "eyJpZCI6InVzcl8xMjM0NTY3ODkwIiwiY3JlYXRlZF9hdCI6IjIwMjYtMDMtMTVUMTA6MzA6MDBaIn0=",
    "has_more": true,
    "total_count": 1247
  }
}
```

**Rate Limit Headers:**

```
RateLimit-Limit: 1000
RateLimit-Remaining: 742
RateLimit-Reset: 1710529200
```

**Error Responses:**

*401 Unauthorized:*
```json
{
  "type": "authentication_required",
  "title": "Authentication Required",
  "status": 401,
  "detail": "Please include a valid Bearer token in the Authorization header",
  "instance": "/v2/tasks"
}
```

*403 Forbidden:*
```json
{
  "type": "insufficient_permissions",
  "title": "Insufficient Permissions",
  "status": 403,
  "detail": "This operation requires the 'tasks:read' scope",
  "instance": "/v2/tasks",
  "required_scope": "tasks:read",
  "current_scopes": []
}
```

*429 Too Many Requests:*
```json
{
  "type": "rate_limit_exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit. Please retry after 45 seconds.",
  "instance": "/v2/tasks",
  "retry_after": 45
}
```

---

### Get Tasks by ID

**Endpoint:** `GET /v2/tasks/{id}`

**Authentication:** Required

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | The resource ID |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `fields` | string | No | Comma-separated field list |

**Example Request:**

```http
GET /v2/tasks/tas_1234567890 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response (200 OK):**

```json
{
  "id": "tas_1234567890",
  "name": "Sample Tasks",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T14:20:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "value2"
  }
}
```

**Error Responses:**

*404 Not Found:*
```json
{
  "type": "resource_not_found",
  "title": "Resource Not Found",
  "status": 404,
  "detail": "Tasks with ID 'tas_nonexistent' does not exist",
  "instance": "/v2/tasks/tas_nonexistent",
  "resource_type": "tasks",
  "resource_id": "tas_nonexistent"
}
```

---

### Create Tasks

**Endpoint:** `POST /v2/tasks`

**Authentication:** Required (scope: `tasks:write`)

**Request Body:**

```json
{
  "name": "New Tasks",
  "status": "active",
  "metadata": {
    "key1": "value1"
  }
}
```

**Example Response (201 Created):**

```json
{
  "id": "tas_9988776655",
  "name": "New Tasks",
  "status": "active",
  "created_at": "2026-03-15T18:00:00Z",
  "updated_at": "2026-03-15T18:00:00Z",
  "metadata": {
    "key1": "value1"
  }
}
```

**Error Responses:**

*400 Validation Error:*
```json
{
  "type": "validation_error",
  "title": "Validation Failed",
  "status": 400,
  "detail": "The request payload contains validation errors",
  "instance": "/v2/tasks",
  "invalid_fields": [
    {
      "field": "name",
      "message": "Must be between 1 and 100 characters",
      "value": ""
    }
  ]
}
```

---

### Update Tasks

**Endpoint:** `PATCH /v2/tasks/{id}`

**Authentication:** Required (scope: `tasks:write`)

**Request Body (partial update):**

```json
{
  "name": "Updated Tasks Name",
  "metadata": {
    "key2": "updated_value"
  }
}
```

**Example Response (200 OK):**

```json
{
  "id": "tas_1234567890",
  "name": "Updated Tasks Name",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T18:30:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "updated_value"
  }
}
```

---

### Delete Tasks

**Endpoint:** `DELETE /v2/tasks/{id}`

**Authentication:** Required (scope: `tasks:delete`)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `hard_delete` | boolean | No | Permanently delete (default: false) |

**Example Response (204 No Content):**

(Empty response body)

**Example Response for soft delete (200 OK):**

```json
{
  "id": "tas_1234567890",
  "status": "deleted",
  "deleted_at": "2026-03-15T19:00:00Z"
}
```


## Comments Endpoints

### List Comments

**Endpoint:** `GET /v2/comments`

**Authentication:** Required

**Query Parameters:**

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `cursor` | string | No | Pagination cursor | `eyJpZCI6MTIzNH0=` |
| `limit` | integer | No | Results per page (max: 100) | `50` |
| `filter[status]` | string | No | Filter by status | `active` |
| `filter[created_after]` | string | No | Filter by creation date | `2026-01-01` |
| `filter[created_before]` | string | No | Filter by creation date | `2026-12-31` |
| `sort` | string | No | Sort field and direction | `-created_at` |
| `fields` | string | No | Comma-separated field list | `id,name,email` |

**Example Request:**

```http
GET /v2/comments?limit=50&filter[status]=active&sort=-created_at HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
Accept-Encoding: gzip
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "com_1234567890",
      "name": "Sample Comments",
      "status": "active",
      "created_at": "2026-03-15T10:30:00Z",
      "updated_at": "2026-03-15T14:20:00Z",
      "metadata": {
        "key1": "value1",
        "key2": "value2"
      }
    }
  ],
  "pagination": {
    "next_cursor": "eyJpZCI6InVzcl8xMjM0NTY3ODkwIiwiY3JlYXRlZF9hdCI6IjIwMjYtMDMtMTVUMTA6MzA6MDBaIn0=",
    "has_more": true,
    "total_count": 1247
  }
}
```

**Rate Limit Headers:**

```
RateLimit-Limit: 1000
RateLimit-Remaining: 742
RateLimit-Reset: 1710529200
```

**Error Responses:**

*401 Unauthorized:*
```json
{
  "type": "authentication_required",
  "title": "Authentication Required",
  "status": 401,
  "detail": "Please include a valid Bearer token in the Authorization header",
  "instance": "/v2/comments"
}
```

*403 Forbidden:*
```json
{
  "type": "insufficient_permissions",
  "title": "Insufficient Permissions",
  "status": 403,
  "detail": "This operation requires the 'comments:read' scope",
  "instance": "/v2/comments",
  "required_scope": "comments:read",
  "current_scopes": []
}
```

*429 Too Many Requests:*
```json
{
  "type": "rate_limit_exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit. Please retry after 45 seconds.",
  "instance": "/v2/comments",
  "retry_after": 45
}
```

---

### Get Comments by ID

**Endpoint:** `GET /v2/comments/{id}`

**Authentication:** Required

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | The resource ID |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `fields` | string | No | Comma-separated field list |

**Example Request:**

```http
GET /v2/comments/com_1234567890 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response (200 OK):**

```json
{
  "id": "com_1234567890",
  "name": "Sample Comments",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T14:20:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "value2"
  }
}
```

**Error Responses:**

*404 Not Found:*
```json
{
  "type": "resource_not_found",
  "title": "Resource Not Found",
  "status": 404,
  "detail": "Comments with ID 'com_nonexistent' does not exist",
  "instance": "/v2/comments/com_nonexistent",
  "resource_type": "comments",
  "resource_id": "com_nonexistent"
}
```

---

### Create Comments

**Endpoint:** `POST /v2/comments`

**Authentication:** Required (scope: `comments:write`)

**Request Body:**

```json
{
  "name": "New Comments",
  "status": "active",
  "metadata": {
    "key1": "value1"
  }
}
```

**Example Response (201 Created):**

```json
{
  "id": "com_9988776655",
  "name": "New Comments",
  "status": "active",
  "created_at": "2026-03-15T18:00:00Z",
  "updated_at": "2026-03-15T18:00:00Z",
  "metadata": {
    "key1": "value1"
  }
}
```

**Error Responses:**

*400 Validation Error:*
```json
{
  "type": "validation_error",
  "title": "Validation Failed",
  "status": 400,
  "detail": "The request payload contains validation errors",
  "instance": "/v2/comments",
  "invalid_fields": [
    {
      "field": "name",
      "message": "Must be between 1 and 100 characters",
      "value": ""
    }
  ]
}
```

---

### Update Comments

**Endpoint:** `PATCH /v2/comments/{id}`

**Authentication:** Required (scope: `comments:write`)

**Request Body (partial update):**

```json
{
  "name": "Updated Comments Name",
  "metadata": {
    "key2": "updated_value"
  }
}
```

**Example Response (200 OK):**

```json
{
  "id": "com_1234567890",
  "name": "Updated Comments Name",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T18:30:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "updated_value"
  }
}
```

---

### Delete Comments

**Endpoint:** `DELETE /v2/comments/{id}`

**Authentication:** Required (scope: `comments:delete`)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `hard_delete` | boolean | No | Permanently delete (default: false) |

**Example Response (204 No Content):**

(Empty response body)

**Example Response for soft delete (200 OK):**

```json
{
  "id": "com_1234567890",
  "status": "deleted",
  "deleted_at": "2026-03-15T19:00:00Z"
}
```


## Files Endpoints

### List Files

**Endpoint:** `GET /v2/files`

**Authentication:** Required

**Query Parameters:**

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `cursor` | string | No | Pagination cursor | `eyJpZCI6MTIzNH0=` |
| `limit` | integer | No | Results per page (max: 100) | `50` |
| `filter[status]` | string | No | Filter by status | `active` |
| `filter[created_after]` | string | No | Filter by creation date | `2026-01-01` |
| `filter[created_before]` | string | No | Filter by creation date | `2026-12-31` |
| `sort` | string | No | Sort field and direction | `-created_at` |
| `fields` | string | No | Comma-separated field list | `id,name,email` |

**Example Request:**

```http
GET /v2/files?limit=50&filter[status]=active&sort=-created_at HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
Accept-Encoding: gzip
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "fil_1234567890",
      "name": "Sample Files",
      "status": "active",
      "created_at": "2026-03-15T10:30:00Z",
      "updated_at": "2026-03-15T14:20:00Z",
      "metadata": {
        "key1": "value1",
        "key2": "value2"
      }
    }
  ],
  "pagination": {
    "next_cursor": "eyJpZCI6InVzcl8xMjM0NTY3ODkwIiwiY3JlYXRlZF9hdCI6IjIwMjYtMDMtMTVUMTA6MzA6MDBaIn0=",
    "has_more": true,
    "total_count": 1247
  }
}
```

**Rate Limit Headers:**

```
RateLimit-Limit: 1000
RateLimit-Remaining: 742
RateLimit-Reset: 1710529200
```

**Error Responses:**

*401 Unauthorized:*
```json
{
  "type": "authentication_required",
  "title": "Authentication Required",
  "status": 401,
  "detail": "Please include a valid Bearer token in the Authorization header",
  "instance": "/v2/files"
}
```

*403 Forbidden:*
```json
{
  "type": "insufficient_permissions",
  "title": "Insufficient Permissions",
  "status": 403,
  "detail": "This operation requires the 'files:read' scope",
  "instance": "/v2/files",
  "required_scope": "files:read",
  "current_scopes": []
}
```

*429 Too Many Requests:*
```json
{
  "type": "rate_limit_exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit. Please retry after 45 seconds.",
  "instance": "/v2/files",
  "retry_after": 45
}
```

---

### Get Files by ID

**Endpoint:** `GET /v2/files/{id}`

**Authentication:** Required

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | The resource ID |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `fields` | string | No | Comma-separated field list |

**Example Request:**

```http
GET /v2/files/fil_1234567890 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response (200 OK):**

```json
{
  "id": "fil_1234567890",
  "name": "Sample Files",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T14:20:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "value2"
  }
}
```

**Error Responses:**

*404 Not Found:*
```json
{
  "type": "resource_not_found",
  "title": "Resource Not Found",
  "status": 404,
  "detail": "Files with ID 'fil_nonexistent' does not exist",
  "instance": "/v2/files/fil_nonexistent",
  "resource_type": "files",
  "resource_id": "fil_nonexistent"
}
```

---

### Create Files

**Endpoint:** `POST /v2/files`

**Authentication:** Required (scope: `files:write`)

**Request Body:**

```json
{
  "name": "New Files",
  "status": "active",
  "metadata": {
    "key1": "value1"
  }
}
```

**Example Response (201 Created):**

```json
{
  "id": "fil_9988776655",
  "name": "New Files",
  "status": "active",
  "created_at": "2026-03-15T18:00:00Z",
  "updated_at": "2026-03-15T18:00:00Z",
  "metadata": {
    "key1": "value1"
  }
}
```

**Error Responses:**

*400 Validation Error:*
```json
{
  "type": "validation_error",
  "title": "Validation Failed",
  "status": 400,
  "detail": "The request payload contains validation errors",
  "instance": "/v2/files",
  "invalid_fields": [
    {
      "field": "name",
      "message": "Must be between 1 and 100 characters",
      "value": ""
    }
  ]
}
```

---

### Update Files

**Endpoint:** `PATCH /v2/files/{id}`

**Authentication:** Required (scope: `files:write`)

**Request Body (partial update):**

```json
{
  "name": "Updated Files Name",
  "metadata": {
    "key2": "updated_value"
  }
}
```

**Example Response (200 OK):**

```json
{
  "id": "fil_1234567890",
  "name": "Updated Files Name",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T18:30:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "updated_value"
  }
}
```

---

### Delete Files

**Endpoint:** `DELETE /v2/files/{id}`

**Authentication:** Required (scope: `files:delete`)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `hard_delete` | boolean | No | Permanently delete (default: false) |

**Example Response (204 No Content):**

(Empty response body)

**Example Response for soft delete (200 OK):**

```json
{
  "id": "fil_1234567890",
  "status": "deleted",
  "deleted_at": "2026-03-15T19:00:00Z"
}
```


## Notifications Endpoints

### List Notifications

**Endpoint:** `GET /v2/notifications`

**Authentication:** Required

**Query Parameters:**

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `cursor` | string | No | Pagination cursor | `eyJpZCI6MTIzNH0=` |
| `limit` | integer | No | Results per page (max: 100) | `50` |
| `filter[status]` | string | No | Filter by status | `active` |
| `filter[created_after]` | string | No | Filter by creation date | `2026-01-01` |
| `filter[created_before]` | string | No | Filter by creation date | `2026-12-31` |
| `sort` | string | No | Sort field and direction | `-created_at` |
| `fields` | string | No | Comma-separated field list | `id,name,email` |

**Example Request:**

```http
GET /v2/notifications?limit=50&filter[status]=active&sort=-created_at HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
Accept-Encoding: gzip
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "not_1234567890",
      "name": "Sample Notifications",
      "status": "active",
      "created_at": "2026-03-15T10:30:00Z",
      "updated_at": "2026-03-15T14:20:00Z",
      "metadata": {
        "key1": "value1",
        "key2": "value2"
      }
    }
  ],
  "pagination": {
    "next_cursor": "eyJpZCI6InVzcl8xMjM0NTY3ODkwIiwiY3JlYXRlZF9hdCI6IjIwMjYtMDMtMTVUMTA6MzA6MDBaIn0=",
    "has_more": true,
    "total_count": 1247
  }
}
```

**Rate Limit Headers:**

```
RateLimit-Limit: 1000
RateLimit-Remaining: 742
RateLimit-Reset: 1710529200
```

**Error Responses:**

*401 Unauthorized:*
```json
{
  "type": "authentication_required",
  "title": "Authentication Required",
  "status": 401,
  "detail": "Please include a valid Bearer token in the Authorization header",
  "instance": "/v2/notifications"
}
```

*403 Forbidden:*
```json
{
  "type": "insufficient_permissions",
  "title": "Insufficient Permissions",
  "status": 403,
  "detail": "This operation requires the 'notifications:read' scope",
  "instance": "/v2/notifications",
  "required_scope": "notifications:read",
  "current_scopes": []
}
```

*429 Too Many Requests:*
```json
{
  "type": "rate_limit_exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit. Please retry after 45 seconds.",
  "instance": "/v2/notifications",
  "retry_after": 45
}
```

---

### Get Notifications by ID

**Endpoint:** `GET /v2/notifications/{id}`

**Authentication:** Required

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | The resource ID |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `fields` | string | No | Comma-separated field list |

**Example Request:**

```http
GET /v2/notifications/not_1234567890 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response (200 OK):**

```json
{
  "id": "not_1234567890",
  "name": "Sample Notifications",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T14:20:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "value2"
  }
}
```

**Error Responses:**

*404 Not Found:*
```json
{
  "type": "resource_not_found",
  "title": "Resource Not Found",
  "status": 404,
  "detail": "Notifications with ID 'not_nonexistent' does not exist",
  "instance": "/v2/notifications/not_nonexistent",
  "resource_type": "notifications",
  "resource_id": "not_nonexistent"
}
```

---

### Create Notifications

**Endpoint:** `POST /v2/notifications`

**Authentication:** Required (scope: `notifications:write`)

**Request Body:**

```json
{
  "name": "New Notifications",
  "status": "active",
  "metadata": {
    "key1": "value1"
  }
}
```

**Example Response (201 Created):**

```json
{
  "id": "not_9988776655",
  "name": "New Notifications",
  "status": "active",
  "created_at": "2026-03-15T18:00:00Z",
  "updated_at": "2026-03-15T18:00:00Z",
  "metadata": {
    "key1": "value1"
  }
}
```

**Error Responses:**

*400 Validation Error:*
```json
{
  "type": "validation_error",
  "title": "Validation Failed",
  "status": 400,
  "detail": "The request payload contains validation errors",
  "instance": "/v2/notifications",
  "invalid_fields": [
    {
      "field": "name",
      "message": "Must be between 1 and 100 characters",
      "value": ""
    }
  ]
}
```

---

### Update Notifications

**Endpoint:** `PATCH /v2/notifications/{id}`

**Authentication:** Required (scope: `notifications:write`)

**Request Body (partial update):**

```json
{
  "name": "Updated Notifications Name",
  "metadata": {
    "key2": "updated_value"
  }
}
```

**Example Response (200 OK):**

```json
{
  "id": "not_1234567890",
  "name": "Updated Notifications Name",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T18:30:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "updated_value"
  }
}
```

---

### Delete Notifications

**Endpoint:** `DELETE /v2/notifications/{id}`

**Authentication:** Required (scope: `notifications:delete`)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `hard_delete` | boolean | No | Permanently delete (default: false) |

**Example Response (204 No Content):**

(Empty response body)

**Example Response for soft delete (200 OK):**

```json
{
  "id": "not_1234567890",
  "status": "deleted",
  "deleted_at": "2026-03-15T19:00:00Z"
}
```


## Audit Logs Endpoints

### List Audit Logs

**Endpoint:** `GET /v2/audit-logs`

**Authentication:** Required

**Query Parameters:**

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `cursor` | string | No | Pagination cursor | `eyJpZCI6MTIzNH0=` |
| `limit` | integer | No | Results per page (max: 100) | `50` |
| `filter[status]` | string | No | Filter by status | `active` |
| `filter[created_after]` | string | No | Filter by creation date | `2026-01-01` |
| `filter[created_before]` | string | No | Filter by creation date | `2026-12-31` |
| `sort` | string | No | Sort field and direction | `-created_at` |
| `fields` | string | No | Comma-separated field list | `id,name,email` |

**Example Request:**

```http
GET /v2/audit-logs?limit=50&filter[status]=active&sort=-created_at HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
Accept-Encoding: gzip
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "aud_1234567890",
      "name": "Sample Audit Logs",
      "status": "active",
      "created_at": "2026-03-15T10:30:00Z",
      "updated_at": "2026-03-15T14:20:00Z",
      "metadata": {
        "key1": "value1",
        "key2": "value2"
      }
    }
  ],
  "pagination": {
    "next_cursor": "eyJpZCI6InVzcl8xMjM0NTY3ODkwIiwiY3JlYXRlZF9hdCI6IjIwMjYtMDMtMTVUMTA6MzA6MDBaIn0=",
    "has_more": true,
    "total_count": 1247
  }
}
```

**Rate Limit Headers:**

```
RateLimit-Limit: 1000
RateLimit-Remaining: 742
RateLimit-Reset: 1710529200
```

**Error Responses:**

*401 Unauthorized:*
```json
{
  "type": "authentication_required",
  "title": "Authentication Required",
  "status": 401,
  "detail": "Please include a valid Bearer token in the Authorization header",
  "instance": "/v2/audit-logs"
}
```

*403 Forbidden:*
```json
{
  "type": "insufficient_permissions",
  "title": "Insufficient Permissions",
  "status": 403,
  "detail": "This operation requires the 'audit-logs:read' scope",
  "instance": "/v2/audit-logs",
  "required_scope": "audit-logs:read",
  "current_scopes": []
}
```

*429 Too Many Requests:*
```json
{
  "type": "rate_limit_exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit. Please retry after 45 seconds.",
  "instance": "/v2/audit-logs",
  "retry_after": 45
}
```

---

### Get Audit Logs by ID

**Endpoint:** `GET /v2/audit-logs/{id}`

**Authentication:** Required

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | The resource ID |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `fields` | string | No | Comma-separated field list |

**Example Request:**

```http
GET /v2/audit-logs/aud_1234567890 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response (200 OK):**

```json
{
  "id": "aud_1234567890",
  "name": "Sample Audit Logs",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T14:20:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "value2"
  }
}
```

**Error Responses:**

*404 Not Found:*
```json
{
  "type": "resource_not_found",
  "title": "Resource Not Found",
  "status": 404,
  "detail": "Audit Logs with ID 'aud_nonexistent' does not exist",
  "instance": "/v2/audit-logs/aud_nonexistent",
  "resource_type": "audit-logs",
  "resource_id": "aud_nonexistent"
}
```

---

### Create Audit Logs

**Endpoint:** `POST /v2/audit-logs`

**Authentication:** Required (scope: `audit-logs:write`)

**Request Body:**

```json
{
  "name": "New Audit Logs",
  "status": "active",
  "metadata": {
    "key1": "value1"
  }
}
```

**Example Response (201 Created):**

```json
{
  "id": "aud_9988776655",
  "name": "New Audit Logs",
  "status": "active",
  "created_at": "2026-03-15T18:00:00Z",
  "updated_at": "2026-03-15T18:00:00Z",
  "metadata": {
    "key1": "value1"
  }
}
```

**Error Responses:**

*400 Validation Error:*
```json
{
  "type": "validation_error",
  "title": "Validation Failed",
  "status": 400,
  "detail": "The request payload contains validation errors",
  "instance": "/v2/audit-logs",
  "invalid_fields": [
    {
      "field": "name",
      "message": "Must be between 1 and 100 characters",
      "value": ""
    }
  ]
}
```

---

### Update Audit Logs

**Endpoint:** `PATCH /v2/audit-logs/{id}`

**Authentication:** Required (scope: `audit-logs:write`)

**Request Body (partial update):**

```json
{
  "name": "Updated Audit Logs Name",
  "metadata": {
    "key2": "updated_value"
  }
}
```

**Example Response (200 OK):**

```json
{
  "id": "aud_1234567890",
  "name": "Updated Audit Logs Name",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T18:30:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "updated_value"
  }
}
```

---

### Delete Audit Logs

**Endpoint:** `DELETE /v2/audit-logs/{id}`

**Authentication:** Required (scope: `audit-logs:delete`)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `hard_delete` | boolean | No | Permanently delete (default: false) |

**Example Response (204 No Content):**

(Empty response body)

**Example Response for soft delete (200 OK):**

```json
{
  "id": "aud_1234567890",
  "status": "deleted",
  "deleted_at": "2026-03-15T19:00:00Z"
}
```


## API Keys Endpoints

### List API Keys

**Endpoint:** `GET /v2/api-keys`

**Authentication:** Required

**Query Parameters:**

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `cursor` | string | No | Pagination cursor | `eyJpZCI6MTIzNH0=` |
| `limit` | integer | No | Results per page (max: 100) | `50` |
| `filter[status]` | string | No | Filter by status | `active` |
| `filter[created_after]` | string | No | Filter by creation date | `2026-01-01` |
| `filter[created_before]` | string | No | Filter by creation date | `2026-12-31` |
| `sort` | string | No | Sort field and direction | `-created_at` |
| `fields` | string | No | Comma-separated field list | `id,name,email` |

**Example Request:**

```http
GET /v2/api-keys?limit=50&filter[status]=active&sort=-created_at HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
Accept-Encoding: gzip
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "api_1234567890",
      "name": "Sample API Keys",
      "status": "active",
      "created_at": "2026-03-15T10:30:00Z",
      "updated_at": "2026-03-15T14:20:00Z",
      "metadata": {
        "key1": "value1",
        "key2": "value2"
      }
    }
  ],
  "pagination": {
    "next_cursor": "eyJpZCI6InVzcl8xMjM0NTY3ODkwIiwiY3JlYXRlZF9hdCI6IjIwMjYtMDMtMTVUMTA6MzA6MDBaIn0=",
    "has_more": true,
    "total_count": 1247
  }
}
```

**Rate Limit Headers:**

```
RateLimit-Limit: 1000
RateLimit-Remaining: 742
RateLimit-Reset: 1710529200
```

**Error Responses:**

*401 Unauthorized:*
```json
{
  "type": "authentication_required",
  "title": "Authentication Required",
  "status": 401,
  "detail": "Please include a valid Bearer token in the Authorization header",
  "instance": "/v2/api-keys"
}
```

*403 Forbidden:*
```json
{
  "type": "insufficient_permissions",
  "title": "Insufficient Permissions",
  "status": 403,
  "detail": "This operation requires the 'api-keys:read' scope",
  "instance": "/v2/api-keys",
  "required_scope": "api-keys:read",
  "current_scopes": []
}
```

*429 Too Many Requests:*
```json
{
  "type": "rate_limit_exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit. Please retry after 45 seconds.",
  "instance": "/v2/api-keys",
  "retry_after": 45
}
```

---

### Get API Keys by ID

**Endpoint:** `GET /v2/api-keys/{id}`

**Authentication:** Required

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | The resource ID |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `fields` | string | No | Comma-separated field list |

**Example Request:**

```http
GET /v2/api-keys/api_1234567890 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response (200 OK):**

```json
{
  "id": "api_1234567890",
  "name": "Sample API Keys",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T14:20:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "value2"
  }
}
```

**Error Responses:**

*404 Not Found:*
```json
{
  "type": "resource_not_found",
  "title": "Resource Not Found",
  "status": 404,
  "detail": "API Keys with ID 'api_nonexistent' does not exist",
  "instance": "/v2/api-keys/api_nonexistent",
  "resource_type": "api-keys",
  "resource_id": "api_nonexistent"
}
```

---

### Create API Keys

**Endpoint:** `POST /v2/api-keys`

**Authentication:** Required (scope: `api-keys:write`)

**Request Body:**

```json
{
  "name": "New API Keys",
  "status": "active",
  "metadata": {
    "key1": "value1"
  }
}
```

**Example Response (201 Created):**

```json
{
  "id": "api_9988776655",
  "name": "New API Keys",
  "status": "active",
  "created_at": "2026-03-15T18:00:00Z",
  "updated_at": "2026-03-15T18:00:00Z",
  "metadata": {
    "key1": "value1"
  }
}
```

**Error Responses:**

*400 Validation Error:*
```json
{
  "type": "validation_error",
  "title": "Validation Failed",
  "status": 400,
  "detail": "The request payload contains validation errors",
  "instance": "/v2/api-keys",
  "invalid_fields": [
    {
      "field": "name",
      "message": "Must be between 1 and 100 characters",
      "value": ""
    }
  ]
}
```

---

### Update API Keys

**Endpoint:** `PATCH /v2/api-keys/{id}`

**Authentication:** Required (scope: `api-keys:write`)

**Request Body (partial update):**

```json
{
  "name": "Updated API Keys Name",
  "metadata": {
    "key2": "updated_value"
  }
}
```

**Example Response (200 OK):**

```json
{
  "id": "api_1234567890",
  "name": "Updated API Keys Name",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T18:30:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "updated_value"
  }
}
```

---

### Delete API Keys

**Endpoint:** `DELETE /v2/api-keys/{id}`

**Authentication:** Required (scope: `api-keys:delete`)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `hard_delete` | boolean | No | Permanently delete (default: false) |

**Example Response (204 No Content):**

(Empty response body)

**Example Response for soft delete (200 OK):**

```json
{
  "id": "api_1234567890",
  "status": "deleted",
  "deleted_at": "2026-03-15T19:00:00Z"
}
```


## Integrations Endpoints

### List Integrations

**Endpoint:** `GET /v2/integrations`

**Authentication:** Required

**Query Parameters:**

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `cursor` | string | No | Pagination cursor | `eyJpZCI6MTIzNH0=` |
| `limit` | integer | No | Results per page (max: 100) | `50` |
| `filter[status]` | string | No | Filter by status | `active` |
| `filter[created_after]` | string | No | Filter by creation date | `2026-01-01` |
| `filter[created_before]` | string | No | Filter by creation date | `2026-12-31` |
| `sort` | string | No | Sort field and direction | `-created_at` |
| `fields` | string | No | Comma-separated field list | `id,name,email` |

**Example Request:**

```http
GET /v2/integrations?limit=50&filter[status]=active&sort=-created_at HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
Accept-Encoding: gzip
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "int_1234567890",
      "name": "Sample Integrations",
      "status": "active",
      "created_at": "2026-03-15T10:30:00Z",
      "updated_at": "2026-03-15T14:20:00Z",
      "metadata": {
        "key1": "value1",
        "key2": "value2"
      }
    }
  ],
  "pagination": {
    "next_cursor": "eyJpZCI6InVzcl8xMjM0NTY3ODkwIiwiY3JlYXRlZF9hdCI6IjIwMjYtMDMtMTVUMTA6MzA6MDBaIn0=",
    "has_more": true,
    "total_count": 1247
  }
}
```

**Rate Limit Headers:**

```
RateLimit-Limit: 1000
RateLimit-Remaining: 742
RateLimit-Reset: 1710529200
```

**Error Responses:**

*401 Unauthorized:*
```json
{
  "type": "authentication_required",
  "title": "Authentication Required",
  "status": 401,
  "detail": "Please include a valid Bearer token in the Authorization header",
  "instance": "/v2/integrations"
}
```

*403 Forbidden:*
```json
{
  "type": "insufficient_permissions",
  "title": "Insufficient Permissions",
  "status": 403,
  "detail": "This operation requires the 'integrations:read' scope",
  "instance": "/v2/integrations",
  "required_scope": "integrations:read",
  "current_scopes": []
}
```

*429 Too Many Requests:*
```json
{
  "type": "rate_limit_exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit. Please retry after 45 seconds.",
  "instance": "/v2/integrations",
  "retry_after": 45
}
```

---

### Get Integrations by ID

**Endpoint:** `GET /v2/integrations/{id}`

**Authentication:** Required

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | The resource ID |

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `fields` | string | No | Comma-separated field list |

**Example Request:**

```http
GET /v2/integrations/int_1234567890 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Example Response (200 OK):**

```json
{
  "id": "int_1234567890",
  "name": "Sample Integrations",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T14:20:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "value2"
  }
}
```

**Error Responses:**

*404 Not Found:*
```json
{
  "type": "resource_not_found",
  "title": "Resource Not Found",
  "status": 404,
  "detail": "Integrations with ID 'int_nonexistent' does not exist",
  "instance": "/v2/integrations/int_nonexistent",
  "resource_type": "integrations",
  "resource_id": "int_nonexistent"
}
```

---

### Create Integrations

**Endpoint:** `POST /v2/integrations`

**Authentication:** Required (scope: `integrations:write`)

**Request Body:**

```json
{
  "name": "New Integrations",
  "status": "active",
  "metadata": {
    "key1": "value1"
  }
}
```

**Example Response (201 Created):**

```json
{
  "id": "int_9988776655",
  "name": "New Integrations",
  "status": "active",
  "created_at": "2026-03-15T18:00:00Z",
  "updated_at": "2026-03-15T18:00:00Z",
  "metadata": {
    "key1": "value1"
  }
}
```

**Error Responses:**

*400 Validation Error:*
```json
{
  "type": "validation_error",
  "title": "Validation Failed",
  "status": 400,
  "detail": "The request payload contains validation errors",
  "instance": "/v2/integrations",
  "invalid_fields": [
    {
      "field": "name",
      "message": "Must be between 1 and 100 characters",
      "value": ""
    }
  ]
}
```

---

### Update Integrations

**Endpoint:** `PATCH /v2/integrations/{id}`

**Authentication:** Required (scope: `integrations:write`)

**Request Body (partial update):**

```json
{
  "name": "Updated Integrations Name",
  "metadata": {
    "key2": "updated_value"
  }
}
```

**Example Response (200 OK):**

```json
{
  "id": "int_1234567890",
  "name": "Updated Integrations Name",
  "status": "active",
  "created_at": "2026-03-15T10:30:00Z",
  "updated_at": "2026-03-15T18:30:00Z",
  "metadata": {
    "key1": "value1",
    "key2": "updated_value"
  }
}
```

---

### Delete Integrations

**Endpoint:** `DELETE /v2/integrations/{id}`

**Authentication:** Required (scope: `integrations:delete`)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `hard_delete` | boolean | No | Permanently delete (default: false) |

**Example Response (204 No Content):**

(Empty response body)

**Example Response for soft delete (200 OK):**

```json
{
  "id": "int_1234567890",
  "status": "deleted",
  "deleted_at": "2026-03-15T19:00:00Z"
}
```


---

# Complete API Endpoint Reference

This section provides comprehensive documentation for all API endpoints, including detailed request/response schemas, authentication requirements, and practical examples.

## Users API

### GET /v2/users

Retrieve a paginated list of users.

**Authentication:** Required (scope: `users:read`)

**Request Headers:**

| Header | Required | Description |
|--------|----------|-------------|
| `Authorization` | Yes | Bearer token for authentication |
| `Accept` | No | Response format (default: `application/json`) |
| `X-Request-ID` | No | Client-generated request identifier for tracing |

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `cursor` | string | No | null | Pagination cursor from previous response |
| `limit` | integer | No | 50 | Number of results per page (max: 200) |
| `filter[status]` | string | No | null | Filter by status: `active`, `inactive`, `suspended` |
| `filter[role]` | string | No | null | Filter by role: `admin`, `member`, `guest` |
| `filter[created_after]` | string | No | null | ISO 8601 timestamp |
| `filter[created_before]` | string | No | null | ISO 8601 timestamp |
| `sort` | string | No | `-created_at` | Sort field (prefix with `-` for descending) |
| `fields` | string | No | null | Comma-separated list of fields to include |

**Example Request:**

```bash
curl -X GET "https://api.example.com/v2/users?limit=10&filter[status]=active&sort=-created_at" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "usr_1a2b3c4d5e",
      "email": "alice@example.com",
      "username": "alice_dev",
      "first_name": "Alice",
      "last_name": "Johnson",
      "display_name": "Alice J.",
      "avatar_url": "https://cdn.example.com/avatars/usr_1a2b3c4d5e.jpg",
      "status": "active",
      "role": "admin",
      "email_verified": true,
      "phone": "+1-555-0123",
      "phone_verified": false,
      "timezone": "America/New_York",
      "locale": "en-US",
      "metadata": {
        "department": "Engineering",
        "employee_id": "EMP-001"
      },
      "preferences": {
        "notifications_enabled": true,
        "theme": "dark"
      },
      "created_at": "2025-01-15T10:30:00Z",
      "updated_at": "2026-03-10T14:20:00Z",
      "last_login_at": "2026-03-15T09:45:00Z"
    }
  ],
  "pagination": {
    "cursor": "eyJpZCI6InVzcl8xYTJiM2M0ZDVlIiwidGltZXN0YW1wIjoiMjAyNi0wMy0xNVQwOTo0NTowMFoifQ==",
    "has_more": true,
    "total_count": 1247
  }
}
```

**Error Responses:**

*401 Unauthorized:*
```json
{
  "type": "https://api.example.com/errors/unauthorized",
  "title": "Unauthorized",
  "status": 401,
  "detail": "Invalid or expired authentication token",
  "instance": "/v2/users"
}
```

*403 Forbidden:*
```json
{
  "type": "https://api.example.com/errors/forbidden",
  "title": "Forbidden",
  "status": 403,
  "detail": "Insufficient permissions. Required scope: users:read",
  "instance": "/v2/users"
}
```

---

### GET /v2/users/{id}

Retrieve a single user by ID.

**Authentication:** Required (scope: `users:read`)

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | User ID (format: `usr_*`) |

**Example Request:**

```bash
curl -X GET "https://api.example.com/v2/users/usr_1a2b3c4d5e" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Example Response (200 OK):**

```json
{
  "id": "usr_1a2b3c4d5e",
  "email": "alice@example.com",
  "username": "alice_dev",
  "first_name": "Alice",
  "last_name": "Johnson",
  "display_name": "Alice J.",
  "avatar_url": "https://cdn.example.com/avatars/usr_1a2b3c4d5e.jpg",
  "status": "active",
  "role": "admin",
  "email_verified": true,
  "phone": "+1-555-0123",
  "phone_verified": false,
  "timezone": "America/New_York",
  "locale": "en-US",
  "metadata": {
    "department": "Engineering",
    "employee_id": "EMP-001"
  },
  "preferences": {
    "notifications_enabled": true,
    "theme": "dark",
    "email_frequency": "daily"
  },
  "teams": [
    {
      "id": "team_9z8y7x6w",
      "name": "Platform Team",
      "role": "owner"
    }
  ],
  "created_at": "2025-01-15T10:30:00Z",
  "updated_at": "2026-03-10T14:20:00Z",
  "last_login_at": "2026-03-15T09:45:00Z"
}
```

**Error Responses:**

*404 Not Found:*
```json
{
  "type": "https://api.example.com/errors/not_found",
  "title": "User Not Found",
  "status": 404,
  "detail": "No user exists with ID: usr_1a2b3c4d5e",
  "instance": "/v2/users/usr_1a2b3c4d5e"
}
```

---

### POST /v2/users

Create a new user.

**Authentication:** Required (scope: `users:write`)

**Request Body Schema:**

```json
{
  "email": "string (required, valid email, max: 255)",
  "username": "string (optional, alphanumeric + underscore, 3-30 chars)",
  "first_name": "string (required, max: 100)",
  "last_name": "string (required, max: 100)",
  "password": "string (required, min: 12, must include uppercase, lowercase, number, symbol)",
  "role": "string (optional, enum: admin|member|guest, default: member)",
  "phone": "string (optional, E.164 format)",
  "timezone": "string (optional, IANA timezone, default: UTC)",
  "locale": "string (optional, BCP 47 language tag, default: en-US)",
  "metadata": "object (optional, max: 10 keys, each value max 500 chars)",
  "preferences": "object (optional)",
  "send_welcome_email": "boolean (optional, default: true)"
}
```

**Example Request:**

```bash
curl -X POST "https://api.example.com/v2/users" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "email": "bob@example.com",
    "username": "bob_smith",
    "first_name": "Bob",
    "last_name": "Smith",
    "password": "SecureP@ssw0rd123!",
    "role": "member",
    "timezone": "America/Los_Angeles",
    "metadata": {
      "department": "Sales",
      "hire_date": "2026-03-15"
    }
  }'
```

**Example Response (201 Created):**

```json
{
  "id": "usr_9x8w7v6u5t",
  "email": "bob@example.com",
  "username": "bob_smith",
  "first_name": "Bob",
  "last_name": "Smith",
  "display_name": "Bob Smith",
  "avatar_url": null,
  "status": "active",
  "role": "member",
  "email_verified": false,
  "phone": null,
  "phone_verified": false,
  "timezone": "America/Los_Angeles",
  "locale": "en-US",
  "metadata": {
    "department": "Sales",
    "hire_date": "2026-03-15"
  },
  "preferences": {},
  "created_at": "2026-03-15T18:30:00Z",
  "updated_at": "2026-03-15T18:30:00Z",
  "last_login_at": null
}
```

**Error Responses:**

*400 Validation Error:*
```json
{
  "type": "https://api.example.com/errors/validation",
  "title": "Validation Failed",
  "status": 400,
  "detail": "The request contains invalid data",
  "instance": "/v2/users",
  "invalid_fields": [
    {
      "field": "email",
      "message": "Email already exists",
      "value": "bob@example.com"
    },
    {
      "field": "password",
      "message": "Password must contain at least one symbol",
      "value": "[REDACTED]"
    }
  ]
}
```

---

### PATCH /v2/users/{id}

Update an existing user (partial update).

**Authentication:** Required (scope: `users:write`)

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | User ID |

**Request Body (all fields optional):**

```json
{
  "first_name": "string",
  "last_name": "string",
  "display_name": "string",
  "phone": "string",
  "timezone": "string",
  "locale": "string",
  "status": "string (enum: active|inactive|suspended)",
  "role": "string (enum: admin|member|guest)",
  "metadata": "object",
  "preferences": "object"
}
```

**Example Request:**

```bash
curl -X PATCH "https://api.example.com/v2/users/usr_9x8w7v6u5t" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "display_name": "Robert Smith",
    "metadata": {
      "department": "Sales",
      "hire_date": "2026-03-15",
      "office": "San Francisco"
    }
  }'
```

**Example Response (200 OK):**

```json
{
  "id": "usr_9x8w7v6u5t",
  "email": "bob@example.com",
  "username": "bob_smith",
  "first_name": "Bob",
  "last_name": "Smith",
  "display_name": "Robert Smith",
  "avatar_url": null,
  "status": "active",
  "role": "member",
  "email_verified": false,
  "phone": null,
  "phone_verified": false,
  "timezone": "America/Los_Angeles",
  "locale": "en-US",
  "metadata": {
    "department": "Sales",
    "hire_date": "2026-03-15",
    "office": "San Francisco"
  },
  "preferences": {},
  "created_at": "2026-03-15T18:30:00Z",
  "updated_at": "2026-03-15T19:15:00Z",
  "last_login_at": null
}
```

---

### DELETE /v2/users/{id}

Delete a user (soft delete by default).

**Authentication:** Required (scope: `users:delete`)

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | User ID |

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `hard_delete` | boolean | No | false | Permanently delete user and all associated data |

**Example Request (soft delete):**

```bash
curl -X DELETE "https://api.example.com/v2/users/usr_9x8w7v6u5t" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Example Response (200 OK):**

```json
{
  "id": "usr_9x8w7v6u5t",
  "status": "deleted",
  "deleted_at": "2026-03-15T20:00:00Z"
}
```

**Example Request (hard delete):**

```bash
curl -X DELETE "https://api.example.com/v2/users/usr_9x8w7v6u5t?hard_delete=true" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Example Response (204 No Content):**

(Empty response body)

---

### POST /v2/users/search

Advanced user search with filters and full-text search.

**Authentication:** Required (scope: `users:read`)

**Request Body:**

```json
{
  "query": "string (optional, full-text search across name, email, username)",
  "filters": {
    "status": ["active", "inactive"],
    "role": ["admin", "member"],
    "created_after": "2025-01-01T00:00:00Z",
    "created_before": "2026-12-31T23:59:59Z",
    "email_verified": true,
    "teams": ["team_abc123", "team_def456"]
  },
  "sort": [
    {"field": "created_at", "direction": "desc"},
    {"field": "last_name", "direction": "asc"}
  ],
  "cursor": "string (optional)",
  "limit": 50
}
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "usr_1a2b3c4d5e",
      "email": "alice@example.com",
      "username": "alice_dev",
      "first_name": "Alice",
      "last_name": "Johnson",
      "display_name": "Alice J.",
      "status": "active",
      "role": "admin",
      "created_at": "2025-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "cursor": "eyJpZCI6InVzcl8xYTJiM2M0ZDVlIn0=",
    "has_more": false,
    "total_count": 1
  }
}
```

---

### POST /v2/users/bulk

Bulk create users (max 100 per request).

**Authentication:** Required (scope: `users:write`)

**Request Body:**

```json
{
  "users": [
    {
      "email": "user1@example.com",
      "first_name": "User",
      "last_name": "One",
      "password": "SecureP@ss1!",
      "role": "member"
    },
    {
      "email": "user2@example.com",
      "first_name": "User",
      "last_name": "Two",
      "password": "SecureP@ss2!",
      "role": "member"
    }
  ],
  "send_welcome_emails": false
}
```

**Example Response (200 OK):**

```json
{
  "created": [
    {
      "id": "usr_abc123",
      "email": "user1@example.com"
    },
    {
      "id": "usr_def456",
      "email": "user2@example.com"
    }
  ],
  "failed": [],
  "summary": {
    "total": 2,
    "created": 2,
    "failed": 0
  }
}
```

---

## Teams API

### GET /v2/teams

List all teams accessible to the authenticated user.

**Authentication:** Required (scope: `teams:read`)

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `cursor` | string | No | null | Pagination cursor |
| `limit` | integer | No | 50 | Results per page (max: 200) |
| `filter[status]` | string | No | null | Filter: `active`, `archived` |
| `filter[member]` | string | No | null | Filter teams containing user ID |
| `sort` | string | No | `name` | Sort field |

**Example Request:**

```bash
curl -X GET "https://api.example.com/v2/teams?limit=20&sort=name" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "team_9z8y7x6w",
      "name": "Platform Team",
      "description": "Core platform development and infrastructure",
      "slug": "platform-team",
      "status": "active",
      "visibility": "private",
      "member_count": 12,
      "owner": {
        "id": "usr_1a2b3c4d5e",
        "display_name": "Alice J."
      },
      "created_at": "2024-06-01T10:00:00Z",
      "updated_at": "2026-03-10T15:30:00Z"
    }
  ],
  "pagination": {
    "cursor": "eyJ0ZWFtX2lkIjoidGVhbV85ejh5N3g2dyJ9",
    "has_more": true,
    "total_count": 47
  }
}
```

---

### GET /v2/teams/{id}

Retrieve team details by ID.

**Authentication:** Required (scope: `teams:read`)

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Team ID (format: `team_*`) |

**Example Response (200 OK):**

```json
{
  "id": "team_9z8y7x6w",
  "name": "Platform Team",
  "description": "Core platform development and infrastructure",
  "slug": "platform-team",
  "status": "active",
  "visibility": "private",
  "member_count": 12,
  "owner": {
    "id": "usr_1a2b3c4d5e",
    "email": "alice@example.com",
    "display_name": "Alice J."
  },
  "settings": {
    "allow_member_invites": true,
    "require_2fa": false,
    "default_role": "member"
  },
  "metadata": {
    "cost_center": "ENG-001",
    "slack_channel": "#platform-team"
  },
  "created_at": "2024-06-01T10:00:00Z",
  "updated_at": "2026-03-10T15:30:00Z"
}
```

---

### POST /v2/teams

Create a new team.

**Authentication:** Required (scope: `teams:write`)

**Request Body:**

```json
{
  "name": "string (required, max: 100)",
  "description": "string (optional, max: 500)",
  "slug": "string (optional, lowercase alphanumeric + hyphens, auto-generated if omitted)",
  "visibility": "string (optional, enum: public|private, default: private)",
  "settings": {
    "allow_member_invites": "boolean (default: true)",
    "require_2fa": "boolean (default: false)",
    "default_role": "string (enum: admin|member|guest, default: member)"
  },
  "metadata": "object (optional)"
}
```

**Example Request:**

```bash
curl -X POST "https://api.example.com/v2/teams" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mobile Team",
    "description": "iOS and Android development",
    "visibility": "private",
    "metadata": {
      "cost_center": "ENG-002"
    }
  }'
```

**Example Response (201 Created):**

```json
{
  "id": "team_m5n4o3p2q1",
  "name": "Mobile Team",
  "description": "iOS and Android development",
  "slug": "mobile-team",
  "status": "active",
  "visibility": "private",
  "member_count": 1,
  "owner": {
    "id": "usr_1a2b3c4d5e",
    "display_name": "Alice J."
  },
  "settings": {
    "allow_member_invites": true,
    "require_2fa": false,
    "default_role": "member"
  },
  "metadata": {
    "cost_center": "ENG-002"
  },
  "created_at": "2026-03-15T20:30:00Z",
  "updated_at": "2026-03-15T20:30:00Z"
}
```

---

### GET /v2/teams/{id}/members

List team members.

**Authentication:** Required (scope: `teams:read`)

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Team ID |

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `cursor` | string | No | null | Pagination cursor |
| `limit` | integer | No | 50 | Results per page (max: 200) |
| `filter[role]` | string | No | null | Filter: `owner`, `admin`, `member`, `guest` |

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "user": {
        "id": "usr_1a2b3c4d5e",
        "email": "alice@example.com",
        "display_name": "Alice J.",
        "avatar_url": "https://cdn.example.com/avatars/usr_1a2b3c4d5e.jpg"
      },
      "role": "owner",
      "joined_at": "2024-06-01T10:00:00Z"
    },
    {
      "user": {
        "id": "usr_9x8w7v6u5t",
        "email": "bob@example.com",
        "display_name": "Bob Smith",
        "avatar_url": null
      },
      "role": "member",
      "joined_at": "2024-07-15T14:20:00Z"
    }
  ],
  "pagination": {
    "cursor": "eyJ1c2VyX2lkIjoidXNyXzl4OHc3djZ1NXQifQ==",
    "has_more": true,
    "total_count": 12
  }
}
```

---

### POST /v2/teams/{id}/members

Add a member to a team.

**Authentication:** Required (scope: `teams:write`)

**Path Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Team ID |

**Request Body:**

```json
{
  "user_id": "string (required)",
  "role": "string (optional, enum: admin|member|guest, default: member)",
  "send_invitation_email": "boolean (optional, default: true)"
}
```

**Example Response (201 Created):**

```json
{
  "user": {
    "id": "usr_k9j8h7g6f5",
    "email": "charlie@example.com",
    "display_name": "Charlie Brown"
  },
  "role": "member",
  "joined_at": "2026-03-15T21:00:00Z"
}
```

---

### PATCH /v2/teams/{team_id}/members/{user_id}

Update a team member's role.

**Authentication:** Required (scope: `teams:write`)

**Request Body:**

```json
{
  "role": "admin"
}
```

**Example Response (200 OK):**

```json
{
  "user": {
    "id": "usr_k9j8h7g6f5",
    "display_name": "Charlie Brown"
  },
  "role": "admin",
  "joined_at": "2026-03-15T21:00:00Z",
  "updated_at": "2026-03-15T21:30:00Z"
}
```

---

### DELETE /v2/teams/{team_id}/members/{user_id}

Remove a member from a team.

**Authentication:** Required (scope: `teams:write`)

**Example Response (204 No Content):**

(Empty response body)

---

## Projects API

### GET /v2/projects

List all projects accessible to the authenticated user.

**Authentication:** Required (scope: `projects:read`)

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `cursor` | string | No | null | Pagination cursor |
| `limit` | integer | No | 50 | Results per page (max: 200) |
| `filter[status]` | string | No | null | Filter: `active`, `archived`, `completed` |
| `filter[team]` | string | No | null | Filter by team ID |
| `filter[owner]` | string | No | null | Filter by owner user ID |
| `sort` | string | No | `-created_at` | Sort field |

**Example Request:**

```bash
curl -X GET "https://api.example.com/v2/projects?filter[status]=active&limit=25" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "proj_a1b2c3d4e5",
      "name": "API v2 Migration",
      "description": "Migrate all services to API v2",
      "slug": "api-v2-migration",
      "status": "active",
      "priority": "high",
      "team": {
        "id": "team_9z8y7x6w",
        "name": "Platform Team"
      },
      "owner": {
        "id": "usr_1a2b3c4d5e",
        "display_name": "Alice J."
      },
      "progress": {
        "tasks_total": 45,
        "tasks_completed": 23,
        "percent_complete": 51
      },
      "start_date": "2026-02-01",
      "due_date": "2026-04-30",
      "tags": ["migration", "api", "priority"],
      "created_at": "2026-01-25T10:00:00Z",
      "updated_at": "2026-03-15T16:45:00Z"
    }
  ],
  "pagination": {
    "cursor": "eyJwcm9qX2lkIjoicHJval9hMWIyYzNkNGU1In0=",
    "has_more": true,
    "total_count": 123
  }
}
```

---

### POST /v2/projects

Create a new project.

**Authentication:** Required (scope: `projects:write`)

**Request Body:**

```json
{
  "name": "string (required, max: 200)",
  "description": "string (optional, max: 2000)",
  "slug": "string (optional)",
  "team_id": "string (required)",
  "status": "string (optional, enum: active|archived|completed, default: active)",
  "priority": "string (optional, enum: low|medium|high|critical, default: medium)",
  "start_date": "string (optional, ISO 8601 date)",
  "due_date": "string (optional, ISO 8601 date)",
  "tags": "array of strings (optional)",
  "metadata": "object (optional)"
}
```

**Example Response (201 Created):**

```json
{
  "id": "proj_z9y8x7w6v5",
  "name": "Mobile App Redesign",
  "description": "Complete redesign of mobile apps",
  "slug": "mobile-app-redesign",
  "status": "active",
  "priority": "high",
  "team": {
    "id": "team_m5n4o3p2q1",
    "name": "Mobile Team"
  },
  "owner": {
    "id": "usr_1a2b3c4d5e",
    "display_name": "Alice J."
  },
  "progress": {
    "tasks_total": 0,
    "tasks_completed": 0,
    "percent_complete": 0
  },
  "start_date": "2026-04-01",
  "due_date": "2026-08-31",
  "tags": ["mobile", "design", "ux"],
  "created_at": "2026-03-15T22:00:00Z",
  "updated_at": "2026-03-15T22:00:00Z"
}
```

---

### POST /v2/projects/{id}/archive

Archive a project (soft delete).

**Authentication:** Required (scope: `projects:write`)

**Example Response (200 OK):**

```json
{
  "id": "proj_z9y8x7w6v5",
  "status": "archived",
  "archived_at": "2026-03-15T22:30:00Z"
}
```

---

### POST /v2/projects/{id}/transfer

Transfer project ownership to another user.

**Authentication:** Required (scope: `projects:write`)

**Request Body:**

```json
{
  "new_owner_id": "usr_9x8w7v6u5t"
}
```

**Example Response (200 OK):**

```json
{
  "id": "proj_a1b2c3d4e5",
  "owner": {
    "id": "usr_9x8w7v6u5t",
    "display_name": "Bob Smith"
  },
  "transferred_at": "2026-03-15T23:00:00Z"
}
```

---

## Tasks API

### GET /v2/tasks

List tasks with filtering and pagination.

**Authentication:** Required (scope: `tasks:read`)

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `cursor` | string | No | null | Pagination cursor |
| `limit` | integer | No | 50 | Results per page (max: 200) |
| `filter[status]` | string | No | null | Filter: `open`, `in_progress`, `completed`, `blocked` |
| `filter[assignee]` | string | No | null | Filter by assignee user ID |
| `filter[project]` | string | No | null | Filter by project ID |
| `filter[priority]` | string | No | null | Filter: `low`, `medium`, `high`, `critical` |
| `filter[due_before]` | string | No | null | ISO 8601 timestamp |
| `sort` | string | No | `-created_at` | Sort field |

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "task_1q2w3e4r5t",
      "title": "Implement JWT authentication",
      "description": "Replace API key auth with JWT tokens",
      "status": "in_progress",
      "priority": "high",
      "project": {
        "id": "proj_a1b2c3d4e5",
        "name": "API v2 Migration"
      },
      "assignee": {
        "id": "usr_9x8w7v6u5t",
        "display_name": "Bob Smith"
      },
      "reporter": {
        "id": "usr_1a2b3c4d5e",
        "display_name": "Alice J."
      },
      "tags": ["auth", "security"],
      "due_date": "2026-03-20",
      "estimated_hours": 8,
      "actual_hours": 5,
      "created_at": "2026-03-10T09:00:00Z",
      "updated_at": "2026-03-15T14:30:00Z"
    }
  ],
  "pagination": {
    "cursor": "eyJ0YXNrX2lkIjoidGFza18xcTJ3M2U0cjV0In0=",
    "has_more": true,
    "total_count": 456
  }
}
```

---

### POST /v2/tasks

Create a new task.

**Authentication:** Required (scope: `tasks:write`)

**Request Body:**

```json
{
  "title": "string (required, max: 500)",
  "description": "string (optional, markdown supported, max: 10000)",
  "project_id": "string (required)",
  "status": "string (optional, enum: open|in_progress|completed|blocked, default: open)",
  "priority": "string (optional, enum: low|medium|high|critical, default: medium)",
  "assignee_id": "string (optional)",
  "due_date": "string (optional, ISO 8601 date)",
  "estimated_hours": "number (optional)",
  "tags": "array of strings (optional)",
  "parent_task_id": "string (optional, for subtasks)",
  "metadata": "object (optional)"
}
```

**Example Response (201 Created):**

```json
{
  "id": "task_p9o8i7u6y5",
  "title": "Write API documentation",
  "description": "Document all v2 endpoints",
  "status": "open",
  "priority": "medium",
  "project": {
    "id": "proj_a1b2c3d4e5",
    "name": "API v2 Migration"
  },
  "assignee": null,
  "reporter": {
    "id": "usr_1a2b3c4d5e",
    "display_name": "Alice J."
  },
  "tags": ["documentation"],
  "due_date": "2026-03-25",
  "estimated_hours": 16,
  "actual_hours": 0,
  "created_at": "2026-03-15T23:30:00Z",
  "updated_at": "2026-03-15T23:30:00Z"
}
```

---

### PATCH /v2/tasks/{id}/assign

Assign a task to a user.

**Authentication:** Required (scope: `tasks:write`)

**Request Body:**

```json
{
  "assignee_id": "usr_k9j8h7g6f5"
}
```

**Example Response (200 OK):**

```json
{
  "id": "task_p9o8i7u6y5",
  "assignee": {
    "id": "usr_k9j8h7g6f5",
    "display_name": "Charlie Brown"
  },
  "assigned_at": "2026-03-16T00:00:00Z"
}
```

---

### POST /v2/tasks/{id}/transition

Transition task status.

**Authentication:** Required (scope: `tasks:write`)

**Request Body:**

```json
{
  "status": "in_progress",
  "comment": "string (optional)"
}
```

**Example Response (200 OK):**

```json
{
  "id": "task_p9o8i7u6y5",
  "status": "in_progress",
  "status_changed_at": "2026-03-16T00:15:00Z",
  "status_history": [
    {
      "from_status": "open",
      "to_status": "in_progress",
      "changed_by": {
        "id": "usr_k9j8h7g6f5",
        "display_name": "Charlie Brown"
      },
      "changed_at": "2026-03-16T00:15:00Z",
      "comment": null
    }
  ]
}
```

---

### GET /v2/tasks/{id}/comments

List comments on a task.

**Authentication:** Required (scope: `tasks:read`)

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "cmt_a1s2d3f4g5",
      "task_id": "task_p9o8i7u6y5",
      "author": {
        "id": "usr_1a2b3c4d5e",
        "display_name": "Alice J."
      },
      "content": "Please prioritize this for the next sprint",
      "created_at": "2026-03-15T23:45:00Z",
      "updated_at": "2026-03-15T23:45:00Z"
    }
  ],
  "pagination": {
    "cursor": null,
    "has_more": false,
    "total_count": 1
  }
}
```

---

### POST /v2/tasks/{id}/comments

Add a comment to a task.

**Authentication:** Required (scope: `tasks:write`)

**Request Body:**

```json
{
  "content": "string (required, markdown supported, max: 5000)"
}
```

**Example Response (201 Created):**

```json
{
  "id": "cmt_z9x8c7v6b5",
  "task_id": "task_p9o8i7u6y5",
  "author": {
    "id": "usr_k9j8h7g6f5",
    "display_name": "Charlie Brown"
  },
  "content": "I'll start working on this today",
  "created_at": "2026-03-16T00:30:00Z",
  "updated_at": "2026-03-16T00:30:00Z"
}
```

---

## Files API

### POST /v2/files/upload

Upload a file.

**Authentication:** Required (scope: `files:write`)

**Request:**
- Content-Type: `multipart/form-data`

**Form Fields:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `file` | file | Yes | File to upload (max: 100MB) |
| `folder_id` | string | No | Destination folder ID |
| `description` | string | No | File description (max: 500 chars) |
| `tags` | string | No | Comma-separated tags |
| `visibility` | string | No | `public` or `private` (default: private) |

**Example Request:**

```bash
curl -X POST "https://api.example.com/v2/files/upload" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -F "file=@/path/to/document.pdf" \
  -F "description=API Migration Documentation" \
  -F "tags=documentation,api"
```

**Example Response (201 Created):**

```json
{
  "id": "file_1m2n3o4p5q",
  "name": "document.pdf",
  "size": 2457600,
  "mime_type": "application/pdf",
  "url": "https://cdn.example.com/files/file_1m2n3o4p5q/document.pdf",
  "thumbnail_url": "https://cdn.example.com/files/file_1m2n3o4p5q/thumbnail.jpg",
  "checksum": {
    "algorithm": "SHA-256",
    "value": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
  },
  "uploader": {
    "id": "usr_1a2b3c4d5e",
    "display_name": "Alice J."
  },
  "folder_id": null,
  "description": "API Migration Documentation",
  "tags": ["documentation", "api"],
  "visibility": "private",
  "download_count": 0,
  "created_at": "2026-03-16T01:00:00Z",
  "updated_at": "2026-03-16T01:00:00Z"
}
```

---

### GET /v2/files/{id}

Get file metadata.

**Authentication:** Required (scope: `files:read`)

**Example Response (200 OK):**

```json
{
  "id": "file_1m2n3o4p5q",
  "name": "document.pdf",
  "size": 2457600,
  "mime_type": "application/pdf",
  "url": "https://cdn.example.com/files/file_1m2n3o4p5q/document.pdf",
  "thumbnail_url": "https://cdn.example.com/files/file_1m2n3o4p5q/thumbnail.jpg",
  "checksum": {
    "algorithm": "SHA-256",
    "value": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
  },
  "uploader": {
    "id": "usr_1a2b3c4d5e",
    "display_name": "Alice J."
  },
  "folder_id": null,
  "description": "API Migration Documentation",
  "tags": ["documentation", "api"],
  "visibility": "private",
  "download_count": 0,
  "versions": [
    {
      "version": 1,
      "size": 2457600,
      "uploaded_at": "2026-03-16T01:00:00Z",
      "uploaded_by": {
        "id": "usr_1a2b3c4d5e",
        "display_name": "Alice J."
      }
    }
  ],
  "created_at": "2026-03-16T01:00:00Z",
  "updated_at": "2026-03-16T01:00:00Z"
}
```

---

### GET /v2/files/{id}/download

Download a file.

**Authentication:** Required (scope: `files:read`)

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `version` | integer | No | latest | Specific version to download |

**Example Request:**

```bash
curl -X GET "https://api.example.com/v2/files/file_1m2n3o4p5q/download" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -o downloaded_file.pdf
```

**Response:**
- Status: 200 OK
- Headers:
  - `Content-Type`: File MIME type
  - `Content-Disposition`: `attachment; filename="document.pdf"`
  - `Content-Length`: File size in bytes
- Body: Binary file content

---

### POST /v2/files/{id}/versions

Upload a new version of an existing file.

**Authentication:** Required (scope: `files:write`)

**Request:**
- Content-Type: `multipart/form-data`

**Form Fields:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `file` | file | Yes | New file version (max: 100MB) |
| `change_description` | string | No | Description of changes |

**Example Response (201 Created):**

```json
{
  "id": "file_1m2n3o4p5q",
  "version": 2,
  "size": 2589440,
  "uploaded_at": "2026-03-16T02:00:00Z",
  "uploaded_by": {
    "id": "usr_9x8w7v6u5t",
    "display_name": "Bob Smith"
  },
  "change_description": "Added section on error handling"
}
```


---

## Notifications API

### GET /v2/notifications

List notifications for the authenticated user.

**Authentication:** Required (scope: `notifications:read`)

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `cursor` | string | No | null | Pagination cursor |
| `limit` | integer | No | 50 | Results per page (max: 200) |
| `filter[read]` | boolean | No | null | Filter by read status |
| `filter[type]` | string | No | null | Filter by notification type |
| `filter[created_after]` | string | No | null | ISO 8601 timestamp |

**Notification Types:**

- `task_assigned` - Task was assigned to you
- `task_completed` - Task you created was completed
- `comment_added` - Someone commented on your task
- `mention` - You were mentioned in a comment
- `team_invite` - You were invited to a team
- `project_update` - Project you're following was updated
- `system_announcement` - System-wide announcement

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "notif_a1b2c3d4e5",
      "type": "task_assigned",
      "title": "New task assigned: Implement JWT authentication",
      "message": "Alice J. assigned you to task: Implement JWT authentication",
      "read": false,
      "action_url": "https://app.example.com/tasks/task_1q2w3e4r5t",
      "metadata": {
        "task_id": "task_1q2w3e4r5t",
        "assigner_id": "usr_1a2b3c4d5e"
      },
      "created_at": "2026-03-16T03:00:00Z"
    },
    {
      "id": "notif_f5g6h7i8j9",
      "type": "comment_added",
      "title": "New comment on: Write API documentation",
      "message": "Charlie Brown commented: I'll start working on this today",
      "read": true,
      "read_at": "2026-03-16T03:15:00Z",
      "action_url": "https://app.example.com/tasks/task_p9o8i7u6y5#comment-cmt_z9x8c7v6b5",
      "metadata": {
        "task_id": "task_p9o8i7u6y5",
        "comment_id": "cmt_z9x8c7v6b5",
        "commenter_id": "usr_k9j8h7g6f5"
      },
      "created_at": "2026-03-16T00:31:00Z"
    }
  ],
  "pagination": {
    "cursor": "eyJub3RpZl9pZCI6Im5vdGlmX2Y1ZzZoN2k4ajkifQ==",
    "has_more": true,
    "total_count": 23,
    "unread_count": 12
  }
}
```

---

### PATCH /v2/notifications/{id}/mark-read

Mark a notification as read.

**Authentication:** Required (scope: `notifications:write`)

**Example Response (200 OK):**

```json
{
  "id": "notif_a1b2c3d4e5",
  "read": true,
  "read_at": "2026-03-16T04:00:00Z"
}
```

---

### POST /v2/notifications/mark-all-read

Mark all notifications as read.

**Authentication:** Required (scope: `notifications:write`)

**Example Response (200 OK):**

```json
{
  "marked_read": 12,
  "timestamp": "2026-03-16T04:05:00Z"
}
```

---

### GET /v2/notifications/preferences

Get notification preferences.

**Authentication:** Required

**Example Response (200 OK):**

```json
{
  "user_id": "usr_1a2b3c4d5e",
  "channels": {
    "email": {
      "enabled": true,
      "frequency": "realtime",
      "quiet_hours": {
        "enabled": true,
        "start_time": "22:00",
        "end_time": "08:00",
        "timezone": "America/New_York"
      }
    },
    "push": {
      "enabled": true,
      "frequency": "realtime"
    },
    "in_app": {
      "enabled": true
    }
  },
  "subscriptions": {
    "task_assigned": {
      "email": true,
      "push": true,
      "in_app": true
    },
    "task_completed": {
      "email": false,
      "push": false,
      "in_app": true
    },
    "comment_added": {
      "email": true,
      "push": true,
      "in_app": true
    },
    "mention": {
      "email": true,
      "push": true,
      "in_app": true
    },
    "team_invite": {
      "email": true,
      "push": true,
      "in_app": true
    },
    "project_update": {
      "email": false,
      "push": false,
      "in_app": true
    },
    "system_announcement": {
      "email": true,
      "push": false,
      "in_app": true
    }
  }
}
```

---

### PUT /v2/notifications/preferences

Update notification preferences.

**Authentication:** Required

**Request Body:**

```json
{
  "channels": {
    "email": {
      "enabled": true,
      "frequency": "daily_digest",
      "quiet_hours": {
        "enabled": true,
        "start_time": "20:00",
        "end_time": "09:00",
        "timezone": "America/Los_Angeles"
      }
    }
  },
  "subscriptions": {
    "task_assigned": {
      "email": true,
      "push": true
    }
  }
}
```

**Example Response (200 OK):**

(Returns updated preferences in same format as GET)

---

## Billing API

### GET /v2/billing/plans

List available billing plans.

**Authentication:** Required (scope: `billing:read`)

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "plan_free",
      "name": "Free",
      "description": "Perfect for individuals and small teams",
      "price": {
        "amount": 0,
        "currency": "USD",
        "interval": "month"
      },
      "features": {
        "max_users": 5,
        "max_projects": 3,
        "max_storage_gb": 5,
        "api_rate_limit": 100,
        "support_level": "community"
      },
      "active": true
    },
    {
      "id": "plan_professional",
      "name": "Professional",
      "description": "For growing teams and businesses",
      "price": {
        "amount": 29.00,
        "currency": "USD",
        "interval": "month"
      },
      "annual_discount": {
        "amount": 24.00,
        "currency": "USD",
        "interval": "month",
        "savings_percent": 17
      },
      "features": {
        "max_users": 50,
        "max_projects": "unlimited",
        "max_storage_gb": 100,
        "api_rate_limit": 1000,
        "support_level": "email",
        "custom_integrations": true,
        "sso_enabled": false
      },
      "active": true
    },
    {
      "id": "plan_enterprise",
      "name": "Enterprise",
      "description": "For large organizations with advanced needs",
      "price": {
        "amount": 99.00,
        "currency": "USD",
        "interval": "month"
      },
      "features": {
        "max_users": "unlimited",
        "max_projects": "unlimited",
        "max_storage_gb": "unlimited",
        "api_rate_limit": 10000,
        "support_level": "dedicated",
        "custom_integrations": true,
        "sso_enabled": true,
        "sla_guarantee": "99.99%",
        "dedicated_infrastructure": true
      },
      "contact_sales": true,
      "active": true
    }
  ]
}
```

---

### GET /v2/billing/subscription

Get current subscription details.

**Authentication:** Required (scope: `billing:read`)

**Example Response (200 OK):**

```json
{
  "id": "sub_a1b2c3d4e5",
  "plan": {
    "id": "plan_professional",
    "name": "Professional"
  },
  "status": "active",
  "current_period_start": "2026-03-01T00:00:00Z",
  "current_period_end": "2026-04-01T00:00:00Z",
  "billing_interval": "month",
  "quantity": 12,
  "amount": {
    "subtotal": 348.00,
    "tax": 31.32,
    "total": 379.32,
    "currency": "USD"
  },
  "usage": {
    "users": {
      "included": 50,
      "current": 12,
      "overage": 0
    },
    "storage_gb": {
      "included": 100,
      "current": 45.3,
      "overage": 0
    },
    "api_requests": {
      "included": 1000000,
      "current": 234567,
      "overage": 0
    }
  },
  "payment_method": {
    "type": "card",
    "last4": "4242",
    "brand": "Visa",
    "exp_month": 12,
    "exp_year": 2027
  },
  "auto_renew": true,
  "cancel_at_period_end": false,
  "trial_end": null,
  "created_at": "2025-03-01T00:00:00Z"
}
```

---

### GET /v2/billing/invoices

List billing invoices.

**Authentication:** Required (scope: `billing:read`)

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `cursor` | string | No | null | Pagination cursor |
| `limit` | integer | No | 50 | Results per page (max: 200) |
| `filter[status]` | string | No | null | Filter: `draft`, `open`, `paid`, `void` |
| `filter[created_after]` | string | No | null | ISO 8601 timestamp |

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "inv_1234567890",
      "number": "INV-2026-03-001",
      "status": "paid",
      "description": "Professional Plan - March 2026",
      "amount": {
        "subtotal": 348.00,
        "tax": 31.32,
        "total": 379.32,
        "currency": "USD"
      },
      "line_items": [
        {
          "description": "Professional Plan (12 users)",
          "quantity": 12,
          "unit_price": 29.00,
          "amount": 348.00
        }
      ],
      "period_start": "2026-03-01T00:00:00Z",
      "period_end": "2026-04-01T00:00:00Z",
      "due_date": "2026-03-01T00:00:00Z",
      "paid_at": "2026-03-01T02:15:00Z",
      "payment_method": {
        "type": "card",
        "last4": "4242"
      },
      "pdf_url": "https://api.example.com/v2/billing/invoices/inv_1234567890/pdf",
      "created_at": "2026-03-01T00:00:00Z"
    }
  ],
  "pagination": {
    "cursor": "eyJpbnZfaWQiOiJpbnZfMTIzNDU2Nzg5MCJ9",
    "has_more": true,
    "total_count": 13
  }
}
```

---

### GET /v2/billing/invoices/{id}/pdf

Download invoice PDF.

**Authentication:** Required (scope: `billing:read`)

**Response:**
- Status: 200 OK
- Headers:
  - `Content-Type`: `application/pdf`
  - `Content-Disposition`: `attachment; filename="invoice-2026-03-001.pdf"`
- Body: PDF binary content

---

### GET /v2/billing/payment-methods

List payment methods.

**Authentication:** Required (scope: `billing:read`)

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "pm_a1b2c3d4e5",
      "type": "card",
      "card": {
        "brand": "Visa",
        "last4": "4242",
        "exp_month": 12,
        "exp_year": 2027,
        "fingerprint": "a1b2c3d4e5f6g7h8"
      },
      "billing_details": {
        "name": "Alice Johnson",
        "email": "alice@example.com",
        "address": {
          "line1": "123 Main St",
          "line2": "Suite 456",
          "city": "San Francisco",
          "state": "CA",
          "postal_code": "94102",
          "country": "US"
        }
      },
      "is_default": true,
      "created_at": "2025-03-01T00:00:00Z"
    }
  ]
}
```

---

### POST /v2/billing/payment-methods

Add a new payment method.

**Authentication:** Required (scope: `billing:write`)

**Request Body:**

```json
{
  "type": "card",
  "card_token": "tok_visa_4242424242424242",
  "billing_details": {
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "address": {
      "line1": "123 Main St",
      "city": "San Francisco",
      "state": "CA",
      "postal_code": "94102",
      "country": "US"
    }
  },
  "set_as_default": false
}
```

**Example Response (201 Created):**

```json
{
  "id": "pm_f6g7h8i9j0",
  "type": "card",
  "card": {
    "brand": "MasterCard",
    "last4": "5555",
    "exp_month": 6,
    "exp_year": 2028,
    "fingerprint": "f6g7h8i9j0k1l2m3"
  },
  "billing_details": {
    "name": "Alice Johnson",
    "email": "alice@example.com"
  },
  "is_default": false,
  "created_at": "2026-03-16T05:00:00Z"
}
```

---

### GET /v2/billing/usage

Get current billing period usage.

**Authentication:** Required (scope: `billing:read`)

**Example Response (200 OK):**

```json
{
  "period_start": "2026-03-01T00:00:00Z",
  "period_end": "2026-04-01T00:00:00Z",
  "usage": {
    "users": {
      "included": 50,
      "current": 12,
      "overage": 0,
      "overage_charge": 0.00
    },
    "storage_gb": {
      "included": 100,
      "current": 45.3,
      "overage": 0,
      "overage_charge": 0.00
    },
    "api_requests": {
      "included": 1000000,
      "current": 234567,
      "overage": 0,
      "overage_charge": 0.00
    },
    "bandwidth_gb": {
      "included": 500,
      "current": 123.4,
      "overage": 0,
      "overage_charge": 0.00
    }
  },
  "estimated_charges": {
    "base": 348.00,
    "overages": 0.00,
    "tax": 31.32,
    "total": 379.32,
    "currency": "USD"
  }
}
```

---

## Analytics API

### POST /v2/analytics/events

Track a custom analytics event.

**Authentication:** Required (scope: `analytics:write`)

**Request Body:**

```json
{
  "event_name": "string (required, max: 100)",
  "event_properties": "object (optional, max 50 keys)",
  "user_id": "string (optional)",
  "timestamp": "string (optional, ISO 8601, defaults to server time)"
}
```

**Example Request:**

```bash
curl -X POST "https://api.example.com/v2/analytics/events" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "event_name": "task_completed",
    "event_properties": {
      "task_id": "task_1q2w3e4r5t",
      "project_id": "proj_a1b2c3d4e5",
      "duration_hours": 5,
      "priority": "high"
    },
    "user_id": "usr_9x8w7v6u5t"
  }'
```

**Example Response (201 Created):**

```json
{
  "event_id": "evt_a1b2c3d4e5",
  "event_name": "task_completed",
  "timestamp": "2026-03-16T06:00:00Z",
  "processed": true
}
```

---

### GET /v2/analytics/reports/{report_id}

Retrieve a pre-built analytics report.

**Authentication:** Required (scope: `analytics:read`)

**Available Reports:**

- `user_activity` - User activity summary
- `task_metrics` - Task completion metrics
- `project_progress` - Project progress overview
- `team_performance` - Team performance metrics
- `api_usage` - API usage statistics

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `start_date` | string | Yes | - | ISO 8601 date |
| `end_date` | string | Yes | - | ISO 8601 date |
| `granularity` | string | No | `day` | Aggregation: `hour`, `day`, `week`, `month` |
| `filters` | object | No | {} | Additional filters (JSON) |

**Example Request:**

```bash
curl -X GET "https://api.example.com/v2/analytics/reports/task_metrics?start_date=2026-03-01&end_date=2026-03-16&granularity=day" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Example Response (200 OK):**

```json
{
  "report_id": "task_metrics",
  "report_name": "Task Completion Metrics",
  "period": {
    "start_date": "2026-03-01",
    "end_date": "2026-03-16",
    "granularity": "day"
  },
  "data": [
    {
      "date": "2026-03-01",
      "tasks_created": 12,
      "tasks_completed": 8,
      "tasks_in_progress": 15,
      "avg_completion_time_hours": 18.5
    },
    {
      "date": "2026-03-02",
      "tasks_created": 10,
      "tasks_completed": 11,
      "tasks_in_progress": 14,
      "avg_completion_time_hours": 16.2
    }
  ],
  "summary": {
    "total_tasks_created": 187,
    "total_tasks_completed": 145,
    "avg_completion_time_hours": 17.8,
    "completion_rate": 77.5
  },
  "generated_at": "2026-03-16T06:30:00Z"
}
```

---

### POST /v2/analytics/dashboards

Create a custom analytics dashboard.

**Authentication:** Required (scope: `analytics:write`)

**Request Body:**

```json
{
  "name": "string (required, max: 200)",
  "description": "string (optional, max: 1000)",
  "widgets": [
    {
      "type": "line_chart",
      "title": "Tasks Completed Over Time",
      "metric": "tasks_completed",
      "dimensions": ["date"],
      "filters": {
        "project_id": "proj_a1b2c3d4e5"
      }
    },
    {
      "type": "pie_chart",
      "title": "Tasks by Status",
      "metric": "task_count",
      "dimensions": ["status"]
    },
    {
      "type": "metric_card",
      "title": "Average Completion Time",
      "metric": "avg_completion_time_hours"
    }
  ],
  "visibility": "private",
  "shared_with": []
}
```

**Example Response (201 Created):**

```json
{
  "id": "dash_a1b2c3d4e5",
  "name": "Project Dashboard",
  "description": null,
  "widgets": [
    {
      "id": "widget_1",
      "type": "line_chart",
      "title": "Tasks Completed Over Time"
    }
  ],
  "visibility": "private",
  "owner": {
    "id": "usr_1a2b3c4d5e",
    "display_name": "Alice J."
  },
  "created_at": "2026-03-16T07:00:00Z",
  "updated_at": "2026-03-16T07:00:00Z"
}
```

---

### GET /v2/analytics/exports/{export_id}

Export analytics data.

**Authentication:** Required (scope: `analytics:read`)

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `format` | string | No | `csv` | Export format: `csv`, `json`, `xlsx` |
| `report_id` | string | Yes | - | Report to export |
| `start_date` | string | Yes | - | ISO 8601 date |
| `end_date` | string | Yes | - | ISO 8601 date |

**Example Request:**

```bash
curl -X GET "https://api.example.com/v2/analytics/exports/export_123?format=csv&report_id=task_metrics&start_date=2026-03-01&end_date=2026-03-16" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -o task_metrics.csv
```

**Response:**
- Status: 200 OK
- Headers:
  - `Content-Type`: `text/csv` (or appropriate format)
  - `Content-Disposition`: `attachment; filename="task_metrics_2026-03-01_2026-03-16.csv"`
- Body: Exported data

---

## Integrations API

### GET /v2/integrations/oauth/apps

List OAuth applications.

**Authentication:** Required (scope: `integrations:read`)

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "app_a1b2c3d4e5",
      "name": "My Integration App",
      "description": "Third-party integration for task management",
      "client_id": "client_1a2b3c4d5e",
      "client_secret_preview": "cs_live_****d4e5",
      "redirect_uris": [
        "https://myapp.com/oauth/callback"
      ],
      "scopes": [
        "users:read",
        "tasks:read",
        "tasks:write"
      ],
      "logo_url": "https://cdn.example.com/app-logos/app_a1b2c3d4e5.png",
      "status": "active",
      "created_at": "2025-06-01T10:00:00Z",
      "updated_at": "2026-01-15T14:30:00Z"
    }
  ],
  "pagination": {
    "cursor": null,
    "has_more": false,
    "total_count": 1
  }
}
```

---

### POST /v2/integrations/oauth/apps

Create an OAuth application.

**Authentication:** Required (scope: `integrations:write`)

**Request Body:**

```json
{
  "name": "string (required, max: 100)",
  "description": "string (optional, max: 500)",
  "redirect_uris": "array of strings (required, max 10 URIs)",
  "scopes": "array of strings (required)",
  "logo_url": "string (optional, valid URL)"
}
```

**Example Response (201 Created):**

```json
{
  "id": "app_f6g7h8i9j0",
  "name": "New Integration",
  "client_id": "client_f6g7h8i9j0",
  "client_secret": "cs_live_f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0",
  "redirect_uris": [
    "https://newapp.com/oauth/callback"
  ],
  "scopes": [
    "users:read",
    "projects:read"
  ],
  "status": "active",
  "created_at": "2026-03-16T08:00:00Z"
}
```

**IMPORTANT:** Save the `client_secret` securely. It will not be shown again.

---

### GET /v2/integrations/webhooks

List configured webhooks.

**Authentication:** Required (scope: `integrations:read`)

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "hook_a1b2c3d4e5",
      "url": "https://myapp.com/webhooks/tasks",
      "events": [
        "task.created",
        "task.updated",
        "task.completed"
      ],
      "secret": "whsec_****d4e5",
      "status": "active",
      "delivery_stats": {
        "total_attempts": 1234,
        "successful": 1220,
        "failed": 14,
        "success_rate": 98.87
      },
      "created_at": "2025-08-15T10:00:00Z",
      "updated_at": "2026-03-16T08:30:00Z"
    }
  ],
  "pagination": {
    "cursor": null,
    "has_more": false,
    "total_count": 1
  }
}
```

---

### POST /v2/integrations/webhooks

Create a webhook.

**Authentication:** Required (scope: `integrations:write`)

**Request Body:**

```json
{
  "url": "string (required, valid HTTPS URL)",
  "events": "array of strings (required)",
  "description": "string (optional, max: 500)",
  "custom_headers": "object (optional, max 10 headers)"
}
```

**Available Events:**

- `user.created`, `user.updated`, `user.deleted`
- `team.created`, `team.updated`, `team.deleted`
- `project.created`, `project.updated`, `project.archived`
- `task.created`, `task.updated`, `task.completed`, `task.deleted`
- `comment.created`, `comment.updated`, `comment.deleted`
- `file.uploaded`, `file.deleted`

**Example Response (201 Created):**

```json
{
  "id": "hook_f6g7h8i9j0",
  "url": "https://myapp.com/webhooks/all",
  "events": [
    "task.created",
    "task.completed"
  ],
  "secret": "whsec_f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0",
  "status": "active",
  "created_at": "2026-03-16T09:00:00Z"
}
```

**IMPORTANT:** Save the `secret` for webhook signature verification.

---

### GET /v2/integrations/api-keys

List API keys.

**Authentication:** Required (scope: `integrations:read`)

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "key_a1b2c3d4e5",
      "name": "Production API Key",
      "key_preview": "sk_live_****XXXX",
      "scopes": [
        "users:read",
        "tasks:read",
        "tasks:write"
      ],
      "last_used_at": "2026-03-16T08:45:00Z",
      "created_at": "2025-01-15T10:00:00Z",
      "expires_at": null
    }
  ],
  "pagination": {
    "cursor": null,
    "has_more": false,
    "total_count": 1
  }
}
```

---

### POST /v2/integrations/api-keys

Create an API key.

**Authentication:** Required (scope: `integrations:write`)

**Request Body:**

```json
{
  "name": "string (required, max: 100)",
  "scopes": "array of strings (required)",
  "expires_in_days": "integer (optional, null = never expires)"
}
```

**Example Response (201 Created):**

```json
{
  "id": "key_f6g7h8i9j0",
  "name": "Development API Key",
  "key": "sk_live_EXAMPLE_KEY_REDACTED",
  "scopes": [
    "users:read",
    "projects:read"
  ],
  "created_at": "2026-03-16T09:30:00Z",
  "expires_at": "2027-03-16T09:30:00Z"
}
```

**IMPORTANT:** Save the `key` securely. It will not be shown again.

---

## Audit Log API

### GET /v2/audit-log

Query audit log entries.

**Authentication:** Required (scope: `admin:full` or `audit:read`)

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `cursor` | string | No | null | Pagination cursor |
| `limit` | integer | No | 50 | Results per page (max: 200) |
| `filter[actor]` | string | No | null | Filter by user ID who performed action |
| `filter[resource_type]` | string | No | null | Filter by resource type |
| `filter[action]` | string | No | null | Filter by action type |
| `filter[timestamp_after]` | string | No | null | ISO 8601 timestamp |
| `filter[timestamp_before]` | string | No | null | ISO 8601 timestamp |
| `filter[ip_address]` | string | No | null | Filter by IP address |

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "audit_a1b2c3d4e5",
      "timestamp": "2026-03-16T10:00:00Z",
      "actor": {
        "id": "usr_1a2b3c4d5e",
        "email": "alice@example.com",
        "display_name": "Alice J."
      },
      "action": "user.created",
      "resource_type": "user",
      "resource_id": "usr_9x8w7v6u5t",
      "changes": {
        "email": {
          "old": null,
          "new": "bob@example.com"
        },
        "role": {
          "old": null,
          "new": "member"
        }
      },
      "metadata": {
        "ip_address": "203.0.113.42",
        "user_agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
        "request_id": "req_f6g7h8i9j0"
      }
    }
  ],
  "pagination": {
    "cursor": "eyJhdWRpdF9pZCI6ImF1ZGl0X2ExYjJjM2Q0ZTUifQ==",
    "has_more": true,
    "total_count": 45678
  }
}
```

---

### POST /v2/audit-log/export

Export audit log for compliance.

**Authentication:** Required (scope: `admin:full` or `audit:export`)

**Request Body:**

```json
{
  "start_date": "2026-01-01T00:00:00Z",
  "end_date": "2026-03-31T23:59:59Z",
  "format": "csv",
  "filters": {
    "resource_type": "user"
  }
}
```

**Example Response (202 Accepted):**

```json
{
  "export_id": "export_a1b2c3d4e5",
  "status": "processing",
  "estimated_completion": "2026-03-16T10:15:00Z",
  "download_url": null
}
```

**Poll Status:**

```bash
curl -X GET "https://api.example.com/v2/audit-log/exports/export_a1b2c3d4e5" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**When Complete (200 OK):**

```json
{
  "export_id": "export_a1b2c3d4e5",
  "status": "completed",
  "download_url": "https://cdn.example.com/exports/export_a1b2c3d4e5.csv",
  "expires_at": "2026-03-23T10:15:00Z",
  "record_count": 12345,
  "file_size_bytes": 2457600
}
```

---

### GET /v2/audit-log/retention

Get audit log retention policy.

**Authentication:** Required (scope: `admin:full`)

**Example Response (200 OK):**

```json
{
  "retention_days": 365,
  "compliance_standard": "SOC 2",
  "auto_export_enabled": true,
  "auto_export_frequency": "monthly",
  "auto_export_destination": "s3://compliance-bucket/audit-logs/"
}
```


---

## Permissions API

### GET /v2/permissions/roles

List available roles.

**Authentication:** Required (scope: `admin:full`)

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "role_owner",
      "name": "Owner",
      "description": "Full access to all resources and settings",
      "permissions": [
        "users:*",
        "teams:*",
        "projects:*",
        "billing:*",
        "admin:*"
      ],
      "is_system_role": true,
      "can_be_assigned": false
    },
    {
      "id": "role_admin",
      "name": "Administrator",
      "description": "Manage users, teams, and projects",
      "permissions": [
        "users:read",
        "users:write",
        "teams:*",
        "projects:*",
        "billing:read"
      ],
      "is_system_role": true,
      "can_be_assigned": true
    },
    {
      "id": "role_member",
      "name": "Member",
      "description": "Standard user access",
      "permissions": [
        "users:read",
        "teams:read",
        "projects:read",
        "projects:write",
        "tasks:*"
      ],
      "is_system_role": true,
      "can_be_assigned": true
    },
    {
      "id": "role_guest",
      "name": "Guest",
      "description": "Limited read-only access",
      "permissions": [
        "projects:read",
        "tasks:read"
      ],
      "is_system_role": true,
      "can_be_assigned": true
    }
  ]
}
```

---

### POST /v2/permissions/roles

Create a custom role.

**Authentication:** Required (scope: `admin:full`)

**Request Body:**

```json
{
  "name": "string (required, max: 100)",
  "description": "string (optional, max: 500)",
  "permissions": "array of strings (required)",
  "inherits_from": "string (optional, role ID to inherit permissions from)"
}
```

**Example Request:**

```bash
curl -X POST "https://api.example.com/v2/permissions/roles" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Project Manager",
    "description": "Manage projects and tasks",
    "permissions": [
      "projects:*",
      "tasks:*",
      "users:read",
      "teams:read"
    ]
  }'
```

**Example Response (201 Created):**

```json
{
  "id": "role_custom_a1b2c3",
  "name": "Project Manager",
  "description": "Manage projects and tasks",
  "permissions": [
    "projects:*",
    "tasks:*",
    "users:read",
    "teams:read"
  ],
  "is_system_role": false,
  "can_be_assigned": true,
  "created_at": "2026-03-16T11:00:00Z"
}
```

---

### GET /v2/permissions/policies

List permission policies.

**Authentication:** Required (scope: `admin:full`)

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "policy_a1b2c3d4e5",
      "name": "Engineering Team Policy",
      "description": "Permissions for engineering team members",
      "rules": [
        {
          "resource_type": "project",
          "resource_filter": {
            "team_id": "team_9z8y7x6w"
          },
          "actions": ["read", "write"],
          "effect": "allow"
        },
        {
          "resource_type": "billing",
          "actions": ["*"],
          "effect": "deny"
        }
      ],
      "assigned_to": {
        "teams": ["team_9z8y7x6w"],
        "users": []
      },
      "created_at": "2025-06-01T10:00:00Z",
      "updated_at": "2026-01-15T14:30:00Z"
    }
  ],
  "pagination": {
    "cursor": null,
    "has_more": false,
    "total_count": 1
  }
}
```

---

### POST /v2/permissions/check

Check if a user has permission for an action.

**Authentication:** Required

**Request Body:**

```json
{
  "user_id": "string (required)",
  "action": "string (required, e.g., 'projects:write')",
  "resource_type": "string (required)",
  "resource_id": "string (optional)"
}
```

**Example Response (200 OK):**

```json
{
  "user_id": "usr_9x8w7v6u5t",
  "action": "projects:write",
  "resource_type": "project",
  "resource_id": "proj_a1b2c3d4e5",
  "allowed": true,
  "reason": "User has role 'admin' with permission 'projects:*'",
  "matched_policies": [
    {
      "id": "policy_a1b2c3d4e5",
      "name": "Engineering Team Policy"
    }
  ]
}
```

---

## Search API

### POST /v2/search/global

Global search across all resources.

**Authentication:** Required

**Request Body:**

```json
{
  "query": "string (required, min: 2 chars)",
  "resource_types": "array of strings (optional, default: all)",
  "filters": "object (optional)",
  "limit": "integer (optional, max: 100, default: 20)",
  "cursor": "string (optional)"
}
```

**Searchable Resource Types:**

- `user` - Search users by name, email, username
- `team` - Search teams by name, description
- `project` - Search projects by name, description
- `task` - Search tasks by title, description
- `file` - Search files by name, description
- `comment` - Search comments by content

**Example Request:**

```bash
curl -X POST "https://api.example.com/v2/search/global" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "query": "API migration",
    "resource_types": ["project", "task", "file"],
    "limit": 10
  }'
```

**Example Response (200 OK):**

```json
{
  "query": "API migration",
  "results": {
    "project": [
      {
        "id": "proj_a1b2c3d4e5",
        "name": "API v2 Migration",
        "description": "Migrate all services to API v2",
        "relevance_score": 0.95,
        "highlights": {
          "name": ["<em>API</em> v2 <em>Migration</em>"],
          "description": ["Migrate all services to <em>API</em> v2"]
        }
      }
    ],
    "task": [
      {
        "id": "task_1q2w3e4r5t",
        "title": "Implement JWT authentication",
        "description": "Replace API key auth with JWT tokens",
        "relevance_score": 0.72,
        "highlights": {
          "description": ["Replace <em>API</em> key auth"]
        }
      }
    ],
    "file": [
      {
        "id": "file_1m2n3o4p5q",
        "name": "api-migration-guide.pdf",
        "description": "API Migration Documentation",
        "relevance_score": 0.88,
        "highlights": {
          "name": ["<em>api</em>-<em>migration</em>-guide.pdf"],
          "description": ["<em>API</em> <em>Migration</em> Documentation"]
        }
      }
    ]
  },
  "total_results": 3,
  "search_time_ms": 45,
  "pagination": {
    "cursor": null,
    "has_more": false
  }
}
```

---

### GET /v2/search/suggestions

Get search suggestions/autocomplete.

**Authentication:** Required

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `q` | string | Yes | Search query (min: 2 chars) |
| `resource_type` | string | No | Limit suggestions to resource type |
| `limit` | integer | No | Max suggestions (default: 5, max: 20) |

**Example Request:**

```bash
curl -X GET "https://api.example.com/v2/search/suggestions?q=api&limit=5" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Example Response (200 OK):**

```json
{
  "suggestions": [
    {
      "text": "API v2 Migration",
      "resource_type": "project",
      "resource_id": "proj_a1b2c3d4e5"
    },
    {
      "text": "api-migration-guide.pdf",
      "resource_type": "file",
      "resource_id": "file_1m2n3o4p5q"
    },
    {
      "text": "API documentation",
      "resource_type": "task",
      "resource_id": "task_p9o8i7u6y5"
    }
  ]
}
```

---

### POST /v2/search/faceted

Faceted search with aggregations.

**Authentication:** Required

**Request Body:**

```json
{
  "query": "string (required)",
  "facets": [
    {
      "field": "status",
      "type": "term"
    },
    {
      "field": "priority",
      "type": "term"
    },
    {
      "field": "created_at",
      "type": "date_histogram",
      "interval": "month"
    }
  ],
  "filters": {
    "status": ["active", "in_progress"]
  },
  "limit": 20
}
```

**Example Response (200 OK):**

```json
{
  "results": [
    {
      "id": "task_1q2w3e4r5t",
      "title": "Implement JWT authentication",
      "status": "in_progress",
      "priority": "high",
      "created_at": "2026-03-10T09:00:00Z"
    }
  ],
  "facets": {
    "status": {
      "buckets": [
        {"key": "in_progress", "count": 25},
        {"key": "open", "count": 18},
        {"key": "completed", "count": 5}
      ]
    },
    "priority": {
      "buckets": [
        {"key": "high", "count": 15},
        {"key": "medium", "count": 20},
        {"key": "low", "count": 13}
      ]
    },
    "created_at": {
      "buckets": [
        {"key": "2026-03", "count": 30},
        {"key": "2026-02", "count": 12},
        {"key": "2026-01", "count": 6}
      ]
    }
  },
  "total_results": 48
}
```

---

## Comments API

### GET /v2/comments

List comments (across resources).

**Authentication:** Required (scope: `comments:read`)

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `cursor` | string | No | null | Pagination cursor |
| `limit` | integer | No | 50 | Results per page (max: 200) |
| `filter[resource_type]` | string | No | null | Filter: `task`, `project`, `file` |
| `filter[resource_id]` | string | No | null | Filter by specific resource |
| `filter[author]` | string | No | null | Filter by author user ID |
| `sort` | string | No | `-created_at` | Sort field |

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "cmt_a1s2d3f4g5",
      "resource_type": "task",
      "resource_id": "task_p9o8i7u6y5",
      "author": {
        "id": "usr_1a2b3c4d5e",
        "display_name": "Alice J.",
        "avatar_url": "https://cdn.example.com/avatars/usr_1a2b3c4d5e.jpg"
      },
      "content": "Please prioritize this for the next sprint",
      "mentions": [],
      "reactions": {
        "thumbs_up": 2,
        "heart": 1
      },
      "thread_id": null,
      "reply_count": 0,
      "created_at": "2026-03-15T23:45:00Z",
      "updated_at": "2026-03-15T23:45:00Z",
      "edited": false
    }
  ],
  "pagination": {
    "cursor": "eyJjbXRfaWQiOiJjbXRfYTFzMmQzZjRnNSJ9",
    "has_more": true,
    "total_count": 234
  }
}
```

---

### POST /v2/comments

Create a comment.

**Authentication:** Required (scope: `comments:write`)

**Request Body:**

```json
{
  "resource_type": "string (required, enum: task|project|file)",
  "resource_id": "string (required)",
  "content": "string (required, markdown supported, max: 10000)",
  "parent_id": "string (optional, for threaded replies)",
  "mentions": "array of user IDs (optional)"
}
```

**Example Request:**

```bash
curl -X POST "https://api.example.com/v2/comments" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "resource_type": "task",
    "resource_id": "task_p9o8i7u6y5",
    "content": "I'\''ll start working on this today. @bob can you review?",
    "mentions": ["usr_9x8w7v6u5t"]
  }'
```

**Example Response (201 Created):**

```json
{
  "id": "cmt_z9x8c7v6b5",
  "resource_type": "task",
  "resource_id": "task_p9o8i7u6y5",
  "author": {
    "id": "usr_k9j8h7g6f5",
    "display_name": "Charlie Brown",
    "avatar_url": null
  },
  "content": "I'll start working on this today. @bob can you review?",
  "mentions": [
    {
      "id": "usr_9x8w7v6u5t",
      "display_name": "Bob Smith"
    }
  ],
  "reactions": {},
  "thread_id": null,
  "reply_count": 0,
  "created_at": "2026-03-16T00:30:00Z",
  "updated_at": "2026-03-16T00:30:00Z",
  "edited": false
}
```

---

### GET /v2/comments/{id}/thread

Get a comment thread (replies).

**Authentication:** Required (scope: `comments:read`)

**Example Response (200 OK):**

```json
{
  "parent": {
    "id": "cmt_a1s2d3f4g5",
    "content": "Please prioritize this for the next sprint",
    "author": {
      "id": "usr_1a2b3c4d5e",
      "display_name": "Alice J."
    },
    "created_at": "2026-03-15T23:45:00Z"
  },
  "replies": [
    {
      "id": "cmt_z9x8c7v6b5",
      "content": "I'll start working on this today",
      "author": {
        "id": "usr_k9j8h7g6f5",
        "display_name": "Charlie Brown"
      },
      "parent_id": "cmt_a1s2d3f4g5",
      "created_at": "2026-03-16T00:30:00Z"
    }
  ],
  "reply_count": 1
}
```

---

### POST /v2/comments/{id}/reactions

Add a reaction to a comment.

**Authentication:** Required

**Request Body:**

```json
{
  "reaction": "string (required, enum: thumbs_up|thumbs_down|heart|laugh|confused|hooray)"
}
```

**Example Response (201 Created):**

```json
{
  "comment_id": "cmt_a1s2d3f4g5",
  "reaction": "thumbs_up",
  "user": {
    "id": "usr_9x8w7v6u5t",
    "display_name": "Bob Smith"
  },
  "created_at": "2026-03-16T12:00:00Z"
}
```

---

### PATCH /v2/comments/{id}

Update a comment.

**Authentication:** Required (scope: `comments:write`, must be comment author)

**Request Body:**

```json
{
  "content": "Updated comment content"
}
```

**Example Response (200 OK):**

```json
{
  "id": "cmt_z9x8c7v6b5",
  "content": "Updated comment content",
  "edited": true,
  "updated_at": "2026-03-16T12:15:00Z"
}
```

---

### DELETE /v2/comments/{id}

Delete a comment.

**Authentication:** Required (scope: `comments:delete`, must be author or admin)

**Example Response (204 No Content):**

(Empty response body)

---

## Tags API

### GET /v2/tags

List all tags in the organization.

**Authentication:** Required (scope: `tags:read`)

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `cursor` | string | No | null | Pagination cursor |
| `limit` | integer | No | 50 | Results per page (max: 200) |
| `filter[resource_type]` | string | No | null | Filter tags used on resource type |
| `sort` | string | No | `name` | Sort field |

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "tag_a1b2c3d4e5",
      "name": "api",
      "color": "#3B82F6",
      "usage_count": 23,
      "created_at": "2025-06-01T10:00:00Z"
    },
    {
      "id": "tag_f6g7h8i9j0",
      "name": "migration",
      "color": "#10B981",
      "usage_count": 15,
      "created_at": "2025-08-15T14:30:00Z"
    },
    {
      "id": "tag_k1l2m3n4o5",
      "name": "priority",
      "color": "#EF4444",
      "usage_count": 42,
      "created_at": "2025-01-10T09:00:00Z"
    }
  ],
  "pagination": {
    "cursor": "eyJ0YWdfaWQiOiJ0YWdfa1xsMm0zbjRvNSJ9",
    "has_more": true,
    "total_count": 87
  }
}
```

---

### POST /v2/tags

Create a new tag.

**Authentication:** Required (scope: `tags:write`)

**Request Body:**

```json
{
  "name": "string (required, lowercase alphanumeric + hyphens, max: 50)",
  "color": "string (optional, hex color code, default: auto-generated)",
  "description": "string (optional, max: 200)"
}
```

**Example Request:**

```bash
curl -X POST "https://api.example.com/v2/tags" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "name": "security",
    "color": "#F59E0B",
    "description": "Security-related items"
  }'
```

**Example Response (201 Created):**

```json
{
  "id": "tag_p6q7r8s9t0",
  "name": "security",
  "color": "#F59E0B",
  "description": "Security-related items",
  "usage_count": 0,
  "created_at": "2026-03-16T12:30:00Z"
}
```

---

### POST /v2/{resource_type}/{resource_id}/tags

Assign tags to a resource.

**Authentication:** Required (scope: `{resource_type}:write`)

**Supported Resource Types:**

- `users`, `teams`, `projects`, `tasks`, `files`

**Request Body:**

```json
{
  "tags": ["api", "migration", "priority"]
}
```

**Example Request:**

```bash
curl -X POST "https://api.example.com/v2/tasks/task_p9o8i7u6y5/tags" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "tags": ["documentation", "api"]
  }'
```

**Example Response (200 OK):**

```json
{
  "resource_type": "task",
  "resource_id": "task_p9o8i7u6y5",
  "tags": [
    {
      "id": "tag_a1b2c3d4e5",
      "name": "api",
      "color": "#3B82F6"
    },
    {
      "id": "tag_d5e6f7g8h9",
      "name": "documentation",
      "color": "#8B5CF6"
    }
  ]
}
```

---

### DELETE /v2/{resource_type}/{resource_id}/tags/{tag_name}

Remove a tag from a resource.

**Authentication:** Required (scope: `{resource_type}:write`)

**Example Response (204 No Content):**

(Empty response body)

---

### GET /v2/tags/hierarchies

Get tag hierarchies (parent-child relationships).

**Authentication:** Required (scope: `tags:read`)

**Example Response (200 OK):**

```json
{
  "hierarchies": [
    {
      "id": "hierarchy_a1b2c3",
      "name": "Technology Stack",
      "tags": [
        {
          "id": "tag_parent_1",
          "name": "backend",
          "children": [
            {"id": "tag_child_1a", "name": "api"},
            {"id": "tag_child_1b", "name": "database"}
          ]
        },
        {
          "id": "tag_parent_2",
          "name": "frontend",
          "children": [
            {"id": "tag_child_2a", "name": "react"},
            {"id": "tag_child_2b", "name": "vue"}
          ]
        }
      ]
    }
  ]
}
```

---

## Workflows API

### GET /v2/workflows/definitions

List workflow definitions.

**Authentication:** Required (scope: `workflows:read`)

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "wf_def_a1b2c3d4e5",
      "name": "Task Approval Workflow",
      "description": "Multi-stage approval process for tasks",
      "version": 2,
      "status": "active",
      "trigger_type": "manual",
      "states": [
        {
          "id": "state_draft",
          "name": "Draft",
          "is_initial": true,
          "is_terminal": false
        },
        {
          "id": "state_review",
          "name": "In Review",
          "is_initial": false,
          "is_terminal": false
        },
        {
          "id": "state_approved",
          "name": "Approved",
          "is_initial": false,
          "is_terminal": true
        },
        {
          "id": "state_rejected",
          "name": "Rejected",
          "is_initial": false,
          "is_terminal": true
        }
      ],
      "transitions": [
        {
          "id": "trans_submit",
          "name": "Submit for Review",
          "from_state": "state_draft",
          "to_state": "state_review",
          "conditions": [],
          "actions": [
            {
              "type": "notification",
              "config": {
                "recipients": ["reviewers"],
                "template": "task_submitted_for_review"
              }
            }
          ]
        },
        {
          "id": "trans_approve",
          "name": "Approve",
          "from_state": "state_review",
          "to_state": "state_approved",
          "conditions": [
            {
              "type": "role_check",
              "config": {
                "required_role": "admin"
              }
            }
          ],
          "actions": []
        },
        {
          "id": "trans_reject",
          "name": "Reject",
          "from_state": "state_review",
          "to_state": "state_rejected",
          "conditions": [
            {
              "type": "role_check",
              "config": {
                "required_role": "admin"
              }
            }
          ],
          "actions": []
        }
      ],
      "created_at": "2025-09-01T10:00:00Z",
      "updated_at": "2026-02-15T14:30:00Z"
    }
  ],
  "pagination": {
    "cursor": null,
    "has_more": false,
    "total_count": 1
  }
}
```

---

### POST /v2/workflows/definitions

Create a workflow definition.

**Authentication:** Required (scope: `workflows:write`)

**Request Body:**

```json
{
  "name": "string (required, max: 200)",
  "description": "string (optional, max: 1000)",
  "trigger_type": "string (required, enum: manual|automatic)",
  "states": [
    {
      "id": "string (required, unique within workflow)",
      "name": "string (required)",
      "is_initial": "boolean (required, exactly one must be true)",
      "is_terminal": "boolean (required)"
    }
  ],
  "transitions": [
    {
      "id": "string (required, unique within workflow)",
      "name": "string (required)",
      "from_state": "string (required, state ID)",
      "to_state": "string (required, state ID)",
      "conditions": "array (optional)",
      "actions": "array (optional)"
    }
  ]
}
```

**Example Response (201 Created):**

```json
{
  "id": "wf_def_f6g7h8i9j0",
  "name": "Simple Review Workflow",
  "version": 1,
  "status": "draft",
  "created_at": "2026-03-16T13:00:00Z"
}
```

---

### GET /v2/workflows/instances

List workflow instances.

**Authentication:** Required (scope: `workflows:read`)

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `cursor` | string | No | null | Pagination cursor |
| `limit` | integer | No | 50 | Results per page (max: 200) |
| `filter[definition_id]` | string | No | null | Filter by workflow definition |
| `filter[state]` | string | No | null | Filter by current state |
| `filter[resource_type]` | string | No | null | Filter by resource type |
| `filter[resource_id]` | string | No | null | Filter by resource ID |

**Example Response (200 OK):**

```json
{
  "data": [
    {
      "id": "wf_inst_a1b2c3d4e5",
      "definition": {
        "id": "wf_def_a1b2c3d4e5",
        "name": "Task Approval Workflow",
        "version": 2
      },
      "resource_type": "task",
      "resource_id": "task_p9o8i7u6y5",
      "current_state": {
        "id": "state_review",
        "name": "In Review",
        "entered_at": "2026-03-16T10:00:00Z"
      },
      "initiated_by": {
        "id": "usr_k9j8h7g6f5",
        "display_name": "Charlie Brown"
      },
      "state_history": [
        {
          "state": "state_draft",
          "entered_at": "2026-03-16T09:00:00Z",
          "exited_at": "2026-03-16T10:00:00Z",
          "duration_seconds": 3600
        },
        {
          "state": "state_review",
          "entered_at": "2026-03-16T10:00:00Z",
          "exited_at": null,
          "duration_seconds": null
        }
      ],
      "created_at": "2026-03-16T09:00:00Z",
      "updated_at": "2026-03-16T10:00:00Z"
    }
  ],
  "pagination": {
    "cursor": "eyJ3Zl9pbnN0X2lkIjoid2ZfaW5zdF9hMWIyYzNkNGU1In0=",
    "has_more": true,
    "total_count": 87
  }
}
```

---

### POST /v2/workflows/instances/{id}/transition

Execute a workflow transition.

**Authentication:** Required (scope: `workflows:write`)

**Request Body:**

```json
{
  "transition_id": "string (required)",
  "comment": "string (optional, max: 1000)",
  "metadata": "object (optional)"
}
```

**Example Request:**

```bash
curl -X POST "https://api.example.com/v2/workflows/instances/wf_inst_a1b2c3d4e5/transition" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "transition_id": "trans_approve",
    "comment": "Looks good, approved!"
  }'
```

**Example Response (200 OK):**

```json
{
  "instance_id": "wf_inst_a1b2c3d4e5",
  "previous_state": {
    "id": "state_review",
    "name": "In Review"
  },
  "current_state": {
    "id": "state_approved",
    "name": "Approved"
  },
  "transition": {
    "id": "trans_approve",
    "name": "Approve"
  },
  "transitioned_by": {
    "id": "usr_1a2b3c4d5e",
    "display_name": "Alice J."
  },
  "transitioned_at": "2026-03-16T14:00:00Z"
}
```


---

# SDK Reference

This section provides comprehensive documentation for official SDKs in Node.js, Python, Ruby, Go, and Java.

## Node.js SDK

### Installation

```bash
npm install @example/api-sdk
# or
yarn add @example/api-sdk
```

**Requirements:**
- Node.js 16.x or higher
- npm 7.x or yarn 1.22.x or higher

### Configuration

```javascript
const { ApiClient } = require('@example/api-sdk');

const client = new ApiClient({
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
  // Optional configuration
  baseUrl: 'https://api.example.com/v2', // default
  timeout: 30000, // 30 seconds, default
  retryConfig: {
    maxRetries: 3,
    retryDelay: 1000,
    retryableStatuses: [429, 500, 502, 503, 504]
  },
  logger: console // custom logger
});
```

### Authentication

The SDK handles authentication automatically. Tokens are managed internally with automatic refresh:

```javascript
// Authentication happens transparently on first API call
const users = await client.users.list();

// Manual authentication (optional)
await client.authenticate();

// Check if authenticated
console.log(client.isAuthenticated()); // true

// Get current access token (useful for debugging)
const token = await client.getAccessToken();
```

### Users API

**List Users**

```javascript
const response = await client.users.list({
  limit: 50,
  filter: {
    status: 'active',
    role: 'member'
  },
  sort: '-created_at'
});

console.log(response.data); // Array of user objects
console.log(response.pagination.has_more); // Boolean
```

**Get User by ID**

```javascript
const user = await client.users.get('usr_1a2b3c4d5e');
console.log(user.email);
console.log(user.first_name);
```

**Create User**

```javascript
const newUser = await client.users.create({
  email: 'newuser@example.com',
  first_name: 'New',
  last_name: 'User',
  password: 'SecureP@ssw0rd!',
  role: 'member'
});

console.log(newUser.id);
```

**Update User**

```javascript
const updated = await client.users.update('usr_1a2b3c4d5e', {
  display_name: 'Alice Johnson',
  metadata: {
    department: 'Engineering'
  }
});
```

**Delete User**

```javascript
// Soft delete
await client.users.delete('usr_1a2b3c4d5e');

// Hard delete
await client.users.delete('usr_1a2b3c4d5e', { hardDelete: true });
```

**Search Users**

```javascript
const results = await client.users.search({
  query: 'alice',
  filters: {
    status: ['active'],
    email_verified: true
  },
  limit: 20
});
```

**Bulk Create Users**

```javascript
const result = await client.users.bulkCreate({
  users: [
    { email: 'user1@example.com', first_name: 'User', last_name: 'One', password: 'Pass1!' },
    { email: 'user2@example.com', first_name: 'User', last_name: 'Two', password: 'Pass2!' }
  ],
  sendWelcomeEmails: false
});

console.log(result.summary.created); // 2
```

### Teams API

**List Teams**

```javascript
const teams = await client.teams.list({ limit: 25 });
```

**Get Team**

```javascript
const team = await client.teams.get('team_9z8y7x6w');
console.log(team.name);
console.log(team.member_count);
```

**Create Team**

```javascript
const newTeam = await client.teams.create({
  name: 'Mobile Team',
  description: 'iOS and Android development',
  visibility: 'private'
});
```

**List Team Members**

```javascript
const members = await client.teams.listMembers('team_9z8y7x6w', {
  limit: 50,
  filter: { role: 'admin' }
});
```

**Add Team Member**

```javascript
await client.teams.addMember('team_9z8y7x6w', {
  userId: 'usr_9x8w7v6u5t',
  role: 'member'
});
```

**Update Member Role**

```javascript
await client.teams.updateMemberRole('team_9z8y7x6w', 'usr_9x8w7v6u5t', {
  role: 'admin'
});
```

**Remove Member**

```javascript
await client.teams.removeMember('team_9z8y7x6w', 'usr_9x8w7v6u5t');
```

### Projects API

**List Projects**

```javascript
const projects = await client.projects.list({
  filter: {
    status: 'active',
    team: 'team_9z8y7x6w'
  }
});
```

**Create Project**

```javascript
const project = await client.projects.create({
  name: 'Mobile App Redesign',
  description: 'Complete redesign of mobile apps',
  teamId: 'team_m5n4o3p2q1',
  priority: 'high',
  startDate: '2026-04-01',
  dueDate: '2026-08-31',
  tags: ['mobile', 'design']
});
```

**Archive Project**

```javascript
await client.projects.archive('proj_z9y8x7w6v5');
```

**Transfer Ownership**

```javascript
await client.projects.transferOwnership('proj_a1b2c3d4e5', {
  newOwnerId: 'usr_9x8w7v6u5t'
});
```

### Tasks API

**List Tasks**

```javascript
const tasks = await client.tasks.list({
  filter: {
    status: 'in_progress',
    assignee: 'usr_9x8w7v6u5t',
    project: 'proj_a1b2c3d4e5'
  },
  sort: '-priority'
});
```

**Create Task**

```javascript
const task = await client.tasks.create({
  title: 'Implement JWT authentication',
  description: 'Replace API key auth with JWT tokens',
  projectId: 'proj_a1b2c3d4e5',
  priority: 'high',
  assigneeId: 'usr_9x8w7v6u5t',
  dueDate: '2026-03-20',
  estimatedHours: 8,
  tags: ['auth', 'security']
});
```

**Assign Task**

```javascript
await client.tasks.assign('task_p9o8i7u6y5', {
  assigneeId: 'usr_k9j8h7g6f5'
});
```

**Transition Task Status**

```javascript
await client.tasks.transition('task_p9o8i7u6y5', {
  status: 'in_progress',
  comment: 'Starting work on this'
});
```

**Add Comment to Task**

```javascript
const comment = await client.tasks.addComment('task_p9o8i7u6y5', {
  content: 'I'll start working on this today'
});
```

**List Task Comments**

```javascript
const comments = await client.tasks.listComments('task_p9o8i7u6y5');
```

### Files API

**Upload File**

```javascript
const fs = require('fs');
const fileStream = fs.createReadStream('/path/to/document.pdf');

const file = await client.files.upload({
  file: fileStream,
  description: 'API Migration Documentation',
  tags: ['documentation', 'api'],
  visibility: 'private'
});

console.log(file.url);
```

**Get File Metadata**

```javascript
const file = await client.files.get('file_1m2n3o4p5q');
console.log(file.name);
console.log(file.size);
console.log(file.mime_type);
```

**Download File**

```javascript
const fileData = await client.files.download('file_1m2n3o4p5q');
fs.writeFileSync('downloaded.pdf', fileData);
```

**Upload New Version**

```javascript
const newVersion = await client.files.uploadVersion('file_1m2n3o4p5q', {
  file: fileStream,
  changeDescription: 'Added section on error handling'
});
```

### Error Handling

```javascript
const { ApiError, ValidationError, AuthenticationError, RateLimitError } = require('@example/api-sdk');

try {
  const user = await client.users.get('usr_invalid');
} catch (error) {
  if (error instanceof ValidationError) {
    console.error('Validation failed:', error.invalidFields);
  } else if (error instanceof AuthenticationError) {
    console.error('Authentication failed:', error.message);
  } else if (error instanceof RateLimitError) {
    console.error('Rate limit exceeded, retry after:', error.retryAfter);
  } else if (error instanceof ApiError) {
    console.error('API error:', error.status, error.message);
    console.error('Details:', error.detail);
  }
}
```

### Pagination

```javascript
// Manual pagination
let cursor = null;
let allUsers = [];

do {
  const response = await client.users.list({ cursor, limit: 100 });
  allUsers = allUsers.concat(response.data);
  cursor = response.pagination.has_more ? response.pagination.cursor : null;
} while (cursor);

// Auto-pagination helper
const allUsersAuto = await client.users.listAll({ limit: 100 });
```

### Rate Limit Handling

```javascript
// Automatic retry with exponential backoff
client.on('rateLimit', (retryAfter) => {
  console.log(`Rate limited, retrying after ${retryAfter}ms`);
});

// The SDK handles rate limits automatically
const users = await client.users.list();
```

### Webhooks

**Verify Webhook Signature**

```javascript
const { verifyWebhookSignature } = require('@example/api-sdk');

app.post('/webhooks', (req, res) => {
  const signature = req.headers['x-webhook-signature'];
  const secret = process.env.WEBHOOK_SECRET;
  
  const isValid = verifyWebhookSignature(
    req.body,
    signature,
    secret
  );
  
  if (!isValid) {
    return res.status(401).send('Invalid signature');
  }
  
  // Process webhook
  console.log('Event:', req.body.event);
  console.log('Data:', req.body.data);
  
  res.status(200).send('OK');
});
```

### TypeScript Support

The SDK includes full TypeScript definitions:

```typescript
import { ApiClient, User, Team, Project } from '@example/api-sdk';

const client = new ApiClient({
  clientId: process.env.CLIENT_ID!,
  clientSecret: process.env.CLIENT_SECRET!
});

const user: User = await client.users.get('usr_1a2b3c4d5e');
console.log(user.email); // Fully typed!

// Type-safe request parameters
const projects: Project[] = await client.projects.list({
  filter: {
    status: 'active', // Only valid statuses allowed
    team: 'team_9z8y7x6w'
  },
  sort: '-created_at' // Type-checked sort fields
});
```

---

## Python SDK

### Installation

```bash
pip install example-api-sdk
```

**Requirements:**
- Python 3.8 or higher

### Configuration

```python
from example_api_sdk import ApiClient

client = ApiClient(
    client_id=os.getenv("CLIENT_ID"),
    client_secret=os.getenv("CLIENT_SECRET"),
    # Optional configuration
    base_url="https://api.example.com/v2",
    timeout=30,
    retry_config={
        "max_retries": 3,
        "retry_delay": 1.0,
        "retryable_statuses": [429, 500, 502, 503, 504]
    }
)
```

### Authentication

```python
# Automatic authentication on first API call
users = client.users.list()

# Manual authentication (optional)
client.authenticate()

# Check authentication status
print(client.is_authenticated())  # True

# Get access token
token = client.get_access_token()
```

### Users API

**List Users**

```python
response = client.users.list(
    limit=50,
    filter={
        "status": "active",
        "role": "member"
    },
    sort="-created_at"
)

print(response.data)  # List of User objects
print(response.pagination.has_more)
```

**Get User**

```python
user = client.users.get("usr_1a2b3c4d5e")
print(user.email)
print(user.first_name)
```

**Create User**

```python
new_user = client.users.create(
    email="newuser@example.com",
    first_name="New",
    last_name="User",
    password="SecureP@ssw0rd!",
    role="member"
)
```

**Update User**

```python
updated = client.users.update(
    "usr_1a2b3c4d5e",
    display_name="Alice Johnson",
    metadata={"department": "Engineering"}
)
```

**Delete User**

```python
# Soft delete
client.users.delete("usr_1a2b3c4d5e")

# Hard delete
client.users.delete("usr_1a2b3c4d5e", hard_delete=True)
```

**Search Users**

```python
results = client.users.search(
    query="alice",
    filters={
        "status": ["active"],
        "email_verified": True
    },
    limit=20
)
```

**Bulk Create**

```python
result = client.users.bulk_create(
    users=[
        {"email": "user1@example.com", "first_name": "User", "last_name": "One", "password": "Pass1!"},
        {"email": "user2@example.com", "first_name": "User", "last_name": "Two", "password": "Pass2!"}
    ],
    send_welcome_emails=False
)

print(result.summary.created)  # 2
```

### Teams API

```python
# List teams
teams = client.teams.list(limit=25)

# Get team
team = client.teams.get("team_9z8y7x6w")

# Create team
new_team = client.teams.create(
    name="Mobile Team",
    description="iOS and Android development",
    visibility="private"
)

# List members
members = client.teams.list_members(
    "team_9z8y7x6w",
    filter={"role": "admin"}
)

# Add member
client.teams.add_member(
    "team_9z8y7x6w",
    user_id="usr_9x8w7v6u5t",
    role="member"
)
```

### Projects API

```python
# List projects
projects = client.projects.list(
    filter={
        "status": "active",
        "team": "team_9z8y7x6w"
    }
)

# Create project
project = client.projects.create(
    name="Mobile App Redesign",
    team_id="team_m5n4o3p2q1",
    priority="high",
    start_date="2026-04-01",
    due_date="2026-08-31",
    tags=["mobile", "design"]
)

# Archive project
client.projects.archive("proj_z9y8x7w6v5")
```

### Tasks API

```python
# List tasks
tasks = client.tasks.list(
    filter={
        "status": "in_progress",
        "assignee": "usr_9x8w7v6u5t"
    },
    sort="-priority"
)

# Create task
task = client.tasks.create(
    title="Implement JWT authentication",
    project_id="proj_a1b2c3d4e5",
    priority="high",
    assignee_id="usr_9x8w7v6u5t"
)

# Assign task
client.tasks.assign("task_p9o8i7u6y5", assignee_id="usr_k9j8h7g6f5")

# Transition status
client.tasks.transition(
    "task_p9o8i7u6y5",
    status="in_progress",
    comment="Starting work"
)

# Add comment
comment = client.tasks.add_comment(
    "task_p9o8i7u6y5",
    content="I'll start working on this today"
)
```

### Files API

```python
# Upload file
with open("/path/to/document.pdf", "rb") as f:
    file = client.files.upload(
        file=f,
        description="API Migration Documentation",
        tags=["documentation", "api"]
    )
    print(file.url)

# Get file
file = client.files.get("file_1m2n3o4p5q")

# Download file
file_data = client.files.download("file_1m2n3o4p5q")
with open("downloaded.pdf", "wb") as f:
    f.write(file_data)
```

### Error Handling

```python
from example_api_sdk.exceptions import (
    ApiError,
    ValidationError,
    AuthenticationError,
    RateLimitError
)

try:
    user = client.users.get("usr_invalid")
except ValidationError as e:
    print(f"Validation failed: {e.invalid_fields}")
except AuthenticationError as e:
    print(f"Authentication failed: {e}")
except RateLimitError as e:
    print(f"Rate limited, retry after: {e.retry_after}s")
except ApiError as e:
    print(f"API error: {e.status} {e.message}")
```

### Pagination

```python
# Manual pagination
cursor = None
all_users = []

while True:
    response = client.users.list(cursor=cursor, limit=100)
    all_users.extend(response.data)
    if not response.pagination.has_more:
        break
    cursor = response.pagination.cursor

# Auto-pagination generator
for user in client.users.list_iter(limit=100):
    print(user.email)
```

### Async Support

```python
from example_api_sdk import AsyncApiClient
import asyncio

async def main():
    client = AsyncApiClient(
        client_id=os.getenv("CLIENT_ID"),
        client_secret=os.getenv("CLIENT_SECRET")
    )
    
    # All methods are async
    users = await client.users.list()
    user = await client.users.get("usr_1a2b3c4d5e")
    
    await client.close()

asyncio.run(main())
```

### Type Hints

```python
from example_api_sdk import ApiClient
from example_api_sdk.models import User, Team, Project
from typing import List

client: ApiClient = ApiClient(
    client_id=os.getenv("CLIENT_ID"),
    client_secret=os.getenv("CLIENT_SECRET")
)

user: User = client.users.get("usr_1a2b3c4d5e")
print(user.email)  # Fully typed

projects: List[Project] = client.projects.list().data
```

---

## Ruby SDK

### Installation

```ruby
gem install example-api-sdk
```

Or add to Gemfile:

```ruby
gem 'example-api-sdk', '~> 3.0'
```

**Requirements:**
- Ruby 2.7 or higher

### Configuration

```ruby
require 'example_api_sdk'

client = ExampleApiSdk::Client.new(
  client_id: ENV['CLIENT_ID'],
  client_secret: ENV['CLIENT_SECRET'],
  # Optional configuration
  base_url: 'https://api.example.com/v2',
  timeout: 30,
  retry_config: {
    max_retries: 3,
    retry_delay: 1.0,
    retryable_statuses: [429, 500, 502, 503, 504]
  }
)
```

### Users API

```ruby
# List users
response = client.users.list(
  limit: 50,
  filter: {
    status: 'active',
    role: 'member'
  },
  sort: '-created_at'
)

puts response.data.map(&:email)
puts response.pagination.has_more

# Get user
user = client.users.get('usr_1a2b3c4d5e')
puts "#{user.first_name} #{user.last_name}"

# Create user
new_user = client.users.create(
  email: 'newuser@example.com',
  first_name: 'New',
  last_name: 'User',
  password: 'SecureP@ssw0rd!',
  role: 'member'
)

# Update user
updated = client.users.update(
  'usr_1a2b3c4d5e',
  display_name: 'Alice Johnson',
  metadata: { department: 'Engineering' }
)

# Delete user
client.users.delete('usr_1a2b3c4d5e')
client.users.delete('usr_1a2b3c4d5e', hard_delete: true)

# Search users
results = client.users.search(
  query: 'alice',
  filters: {
    status: ['active'],
    email_verified: true
  }
)
```

### Teams API

```ruby
# List teams
teams = client.teams.list(limit: 25)

# Create team
team = client.teams.create(
  name: 'Mobile Team',
  description: 'iOS and Android development',
  visibility: 'private'
)

# Add member
client.teams.add_member(
  'team_9z8y7x6w',
  user_id: 'usr_9x8w7v6u5t',
  role: 'member'
)
```

### Projects API

```ruby
# List projects
projects = client.projects.list(
  filter: {
    status: 'active',
    team: 'team_9z8y7x6w'
  }
)

# Create project
project = client.projects.create(
  name: 'Mobile App Redesign',
  team_id: 'team_m5n4o3p2q1',
  priority: 'high',
  start_date: '2026-04-01',
  due_date: '2026-08-31'
)
```

### Tasks API

```ruby
# Create task
task = client.tasks.create(
  title: 'Implement JWT authentication',
  project_id: 'proj_a1b2c3d4e5',
  priority: 'high'
)

# Assign task
client.tasks.assign('task_p9o8i7u6y5', assignee_id: 'usr_k9j8h7g6f5')

# Transition status
client.tasks.transition(
  'task_p9o8i7u6y5',
  status: 'in_progress',
  comment: 'Starting work'
)
```

### Files API

```ruby
# Upload file
File.open('/path/to/document.pdf', 'rb') do |file|
  uploaded = client.files.upload(
    file: file,
    description: 'API Migration Documentation',
    tags: ['documentation', 'api']
  )
  puts uploaded.url
end

# Download file
file_data = client.files.download('file_1m2n3o4p5q')
File.write('downloaded.pdf', file_data)
```

### Error Handling

```ruby
require 'example_api_sdk'

begin
  user = client.users.get('usr_invalid')
rescue ExampleApiSdk::ValidationError => e
  puts "Validation failed: #{e.invalid_fields}"
rescue ExampleApiSdk::AuthenticationError => e
  puts "Authentication failed: #{e.message}"
rescue ExampleApiSdk::RateLimitError => e
  puts "Rate limited, retry after: #{e.retry_after}s"
rescue ExampleApiSdk::ApiError => e
  puts "API error: #{e.status} #{e.message}"
end
```

### Pagination

```ruby
# Manual pagination
cursor = nil
all_users = []

loop do
  response = client.users.list(cursor: cursor, limit: 100)
  all_users.concat(response.data)
  break unless response.pagination.has_more
  cursor = response.pagination.cursor
end

# Auto-pagination with enumerator
client.users.each(limit: 100) do |user|
  puts user.email
end
```

---

## Go SDK

### Installation

```bash
go get github.com/example/api-sdk-go
```

**Requirements:**
- Go 1.19 or higher

### Configuration

```go
package main

import (
    "context"
    "os"
    
    examplesdk "github.com/example/api-sdk-go"
)

func main() {
    client := examplesdk.NewClient(
        examplesdk.WithClientCredentials(
            os.Getenv("CLIENT_ID"),
            os.Getenv("CLIENT_SECRET"),
        ),
        // Optional configuration
        examplesdk.WithBaseURL("https://api.example.com/v2"),
        examplesdk.WithTimeout(30 * time.Second),
        examplesdk.WithRetryConfig(&examplesdk.RetryConfig{
            MaxRetries: 3,
            RetryDelay: time.Second,
            RetryableStatuses: []int{429, 500, 502, 503, 504},
        }),
    )
    
    defer client.Close()
}
```

### Users API

```go
// List users
ctx := context.Background()

response, err := client.Users.List(ctx, &examplesdk.UserListParams{
    Limit: 50,
    Filter: &examplesdk.UserFilter{
        Status: "active",
        Role:   "member",
    },
    Sort: "-created_at",
})
if err != nil {
    log.Fatal(err)
}

for _, user := range response.Data {
    fmt.Println(user.Email)
}

// Get user
user, err := client.Users.Get(ctx, "usr_1a2b3c4d5e")
if err != nil {
    log.Fatal(err)
}

// Create user
newUser, err := client.Users.Create(ctx, &examplesdk.UserCreateParams{
    Email:     "newuser@example.com",
    FirstName: "New",
    LastName:  "User",
    Password:  "SecureP@ssw0rd!",
    Role:      "member",
})

// Update user
updated, err := client.Users.Update(ctx, "usr_1a2b3c4d5e", &examplesdk.UserUpdateParams{
    DisplayName: examplesdk.String("Alice Johnson"),
    Metadata: map[string]string{
        "department": "Engineering",
    },
})

// Delete user
err = client.Users.Delete(ctx, "usr_1a2b3c4d5e", &examplesdk.UserDeleteParams{
    HardDelete: false,
})
```

### Teams API

```go
// List teams
teams, err := client.Teams.List(ctx, &examplesdk.TeamListParams{
    Limit: 25,
})

// Create team
team, err := client.Teams.Create(ctx, &examplesdk.TeamCreateParams{
    Name:        "Mobile Team",
    Description: examplesdk.String("iOS and Android development"),
    Visibility:  "private",
})

// Add member
err = client.Teams.AddMember(ctx, "team_9z8y7x6w", &examplesdk.TeamMemberParams{
    UserID: "usr_9x8w7v6u5t",
    Role:   "member",
})
```

### Projects API

```go
// List projects
projects, err := client.Projects.List(ctx, &examplesdk.ProjectListParams{
    Filter: &examplesdk.ProjectFilter{
        Status: "active",
        Team:   "team_9z8y7x6w",
    },
})

// Create project
project, err := client.Projects.Create(ctx, &examplesdk.ProjectCreateParams{
    Name:      "Mobile App Redesign",
    TeamID:    "team_m5n4o3p2q1",
    Priority:  "high",
    StartDate: "2026-04-01",
    DueDate:   "2026-08-31",
    Tags:      []string{"mobile", "design"},
})
```

### Tasks API

```go
// Create task
task, err := client.Tasks.Create(ctx, &examplesdk.TaskCreateParams{
    Title:      "Implement JWT authentication",
    ProjectID:  "proj_a1b2c3d4e5",
    Priority:   "high",
    AssigneeID: examplesdk.String("usr_9x8w7v6u5t"),
})

// Transition status
err = client.Tasks.Transition(ctx, "task_p9o8i7u6y5", &examplesdk.TaskTransitionParams{
    Status:  "in_progress",
    Comment: examplesdk.String("Starting work"),
})
```

### Files API

```go
// Upload file
file, err := os.Open("/path/to/document.pdf")
if err != nil {
    log.Fatal(err)
}
defer file.Close()

uploaded, err := client.Files.Upload(ctx, &examplesdk.FileUploadParams{
    File:        file,
    Description: examplesdk.String("API Migration Documentation"),
    Tags:        []string{"documentation", "api"},
})
if err != nil {
    log.Fatal(err)
}

fmt.Println(uploaded.URL)

// Download file
fileData, err := client.Files.Download(ctx, "file_1m2n3o4p5q")
if err != nil {
    log.Fatal(err)
}

err = os.WriteFile("downloaded.pdf", fileData, 0644)
```

### Error Handling

```go
import (
    "errors"
    examplesdk "github.com/example/api-sdk-go"
)

user, err := client.Users.Get(ctx, "usr_invalid")
if err != nil {
    var validationErr *examplesdk.ValidationError
    var authErr *examplesdk.AuthenticationError
    var rateLimitErr *examplesdk.RateLimitError
    var apiErr *examplesdk.APIError
    
    switch {
    case errors.As(err, &validationErr):
        fmt.Printf("Validation failed: %v\n", validationErr.InvalidFields)
    case errors.As(err, &authErr):
        fmt.Printf("Authentication failed: %v\n", authErr)
    case errors.As(err, &rateLimitErr):
        fmt.Printf("Rate limited, retry after: %v\n", rateLimitErr.RetryAfter)
    case errors.As(err, &apiErr):
        fmt.Printf("API error: %d %s\n", apiErr.Status, apiErr.Message)
    default:
        log.Fatal(err)
    }
}
```

### Pagination

```go
// Manual pagination
var allUsers []*examplesdk.User
var cursor *string

for {
    response, err := client.Users.List(ctx, &examplesdk.UserListParams{
        Cursor: cursor,
        Limit:  100,
    })
    if err != nil {
        log.Fatal(err)
    }
    
    allUsers = append(allUsers, response.Data...)
    
    if !response.Pagination.HasMore {
        break
    }
    
    cursor = &response.Pagination.Cursor
}

// Auto-pagination iterator
iter := client.Users.ListIter(ctx, &examplesdk.UserListParams{
    Limit: 100,
})

for iter.Next() {
    user := iter.User()
    fmt.Println(user.Email)
}

if err := iter.Err(); err != nil {
    log.Fatal(err)
}
```

---

## Java SDK

### Installation

Maven:

```xml
<dependency>
    <groupId>com.example</groupId>
    <artifactId>api-sdk</artifactId>
    <version>3.0.0</version>
</dependency>
```

Gradle:

```groovy
implementation 'com.example:api-sdk:3.0.0'
```

**Requirements:**
- Java 11 or higher

### Configuration

```java
import com.example.apisdk.ApiClient;
import com.example.apisdk.Configuration;

public class Main {
    public static void main(String[] args) {
        ApiClient client = new ApiClient(
            Configuration.builder()
                .clientId(System.getenv("CLIENT_ID"))
                .clientSecret(System.getenv("CLIENT_SECRET"))
                .baseUrl("https://api.example.com/v2")
                .timeout(30000) // milliseconds
                .retryConfig(RetryConfig.builder()
                    .maxRetries(3)
                    .retryDelay(1000)
                    .retryableStatuses(Arrays.asList(429, 500, 502, 503, 504))
                    .build())
                .build()
        );
    }
}
```

### Users API

```java
import com.example.apisdk.models.*;
import com.example.apisdk.params.*;

// List users
UserListResponse response = client.users().list(
    UserListParams.builder()
        .limit(50)
        .filter(UserFilter.builder()
            .status("active")
            .role("member")
            .build())
        .sort("-created_at")
        .build()
);

for (User user : response.getData()) {
    System.out.println(user.getEmail());
}

// Get user
User user = client.users().get("usr_1a2b3c4d5e");
System.out.println(user.getFirstName() + " " + user.getLastName());

// Create user
User newUser = client.users().create(
    UserCreateParams.builder()
        .email("newuser@example.com")
        .firstName("New")
        .lastName("User")
        .password("SecureP@ssw0rd!")
        .role("member")
        .build()
);

// Update user
User updated = client.users().update(
    "usr_1a2b3c4d5e",
    UserUpdateParams.builder()
        .displayName("Alice Johnson")
        .metadata(Map.of("department", "Engineering"))
        .build()
);

// Delete user
client.users().delete("usr_1a2b3c4d5e");
client.users().delete("usr_1a2b3c4d5e", UserDeleteParams.builder().hardDelete(true).build());
```

### Teams API

```java
// List teams
TeamListResponse teams = client.teams().list(
    TeamListParams.builder().limit(25).build()
);

// Create team
Team team = client.teams().create(
    TeamCreateParams.builder()
        .name("Mobile Team")
        .description("iOS and Android development")
        .visibility("private")
        .build()
);

// Add member
client.teams().addMember(
    "team_9z8y7x6w",
    TeamMemberParams.builder()
        .userId("usr_9x8w7v6u5t")
        .role("member")
        .build()
);
```

### Projects API

```java
// List projects
ProjectListResponse projects = client.projects().list(
    ProjectListParams.builder()
        .filter(ProjectFilter.builder()
            .status("active")
            .team("team_9z8y7x6w")
            .build())
        .build()
);

// Create project
Project project = client.projects().create(
    ProjectCreateParams.builder()
        .name("Mobile App Redesign")
        .teamId("team_m5n4o3p2q1")
        .priority("high")
        .startDate("2026-04-01")
        .dueDate("2026-08-31")
        .tags(Arrays.asList("mobile", "design"))
        .build()
);
```

### Tasks API

```java
// Create task
Task task = client.tasks().create(
    TaskCreateParams.builder()
        .title("Implement JWT authentication")
        .projectId("proj_a1b2c3d4e5")
        .priority("high")
        .assigneeId("usr_9x8w7v6u5t")
        .build()
);

// Transition status
client.tasks().transition(
    "task_p9o8i7u6y5",
    TaskTransitionParams.builder()
        .status("in_progress")
        .comment("Starting work")
        .build()
);
```

### Files API

```java
import java.io.File;
import java.nio.file.Files;

// Upload file
File fileToUpload = new File("/path/to/document.pdf");
com.example.apisdk.models.File uploaded = client.files().upload(
    FileUploadParams.builder()
        .file(fileToUpload)
        .description("API Migration Documentation")
        .tags(Arrays.asList("documentation", "api"))
        .build()
);

System.out.println(uploaded.getUrl());

// Download file
byte[] fileData = client.files().download("file_1m2n3o4p5q");
Files.write(new File("downloaded.pdf").toPath(), fileData);
```

### Error Handling

```java
import com.example.apisdk.exceptions.*;

try {
    User user = client.users().get("usr_invalid");
} catch (ValidationException e) {
    System.err.println("Validation failed: " + e.getInvalidFields());
} catch (AuthenticationException e) {
    System.err.println("Authentication failed: " + e.getMessage());
} catch (RateLimitException e) {
    System.err.println("Rate limited, retry after: " + e.getRetryAfter());
} catch (ApiException e) {
    System.err.println("API error: " + e.getStatus() + " " + e.getMessage());
}
```

### Pagination

```java
// Manual pagination
List<User> allUsers = new ArrayList<>();
String cursor = null;

do {
    UserListResponse response = client.users().list(
        UserListParams.builder()
            .cursor(cursor)
            .limit(100)
            .build()
    );
    
    allUsers.addAll(response.getData());
    cursor = response.getPagination().isHasMore() 
        ? response.getPagination().getCursor() 
        : null;
} while (cursor != null);

// Auto-pagination iterator
Iterator<User> iter = client.users().listIterator(
    UserListParams.builder().limit(100).build()
);

while (iter.hasNext()) {
    User user = iter.next();
    System.out.println(user.getEmail());
}
```


---

# Language-Specific Migration Guides

## Node.js Migration Guide

### Overview

This guide provides step-by-step instructions for migrating your Node.js application from API v1 to v2.

### Step 1: Update Dependencies

**Before:**
```json
{
  "dependencies": {
    "@example/api-sdk": "^2.5.0"
  }
}
```

**After:**
```json
{
  "dependencies": {
    "@example/api-sdk": "^3.0.0"
  }
}
```

Run:
```bash
npm install @example/api-sdk@^3.0.0
# or
yarn upgrade @example/api-sdk@^3.0.0
```

### Step 2: Update Authentication

**Before (v1):**
```javascript
const client = new ApiClient({
  apiKey: process.env.API_KEY
});
```

**After (v2):**
```javascript
const client = new ApiClient({
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET
});
```

**Migration Steps:**

1. Generate v2 credentials from the developer portal
2. Store `CLIENT_ID` and `CLIENT_SECRET` in environment variables
3. Remove `API_KEY` from environment
4. Update client initialization code

### Step 3: Update API Calls

**List Users - Before (v1):**
```javascript
const users = await client.get('/users', {
  params: {
    page: 1,
    per_page: 50
  }
});

console.log(users.items);
```

**List Users - After (v2):**
```javascript
const response = await client.users.list({
  limit: 50,
  cursor: null
});

console.log(response.data);

// Handle pagination
if (response.pagination.has_more) {
  const nextPage = await client.users.list({
    cursor: response.pagination.cursor
  });
}
```

**Create User - Before (v1):**
```javascript
const newUser = await client.post('/users', {
  email: 'user@example.com',
  name: 'John Doe',
  password: 'password123'
});
```

**Create User - After (v2):**
```javascript
const newUser = await client.users.create({
  email: 'user@example.com',
  first_name: 'John',
  last_name: 'Doe',
  password: 'SecureP@ss123!'
});
```

### Step 4: Update Error Handling

**Before (v1):**
```javascript
try {
  const user = await client.get('/users/123');
} catch (error) {
  console.error('Error:', error.message);
  console.error('Status:', error.statusCode);
}
```

**After (v2):**
```javascript
const { ApiError, ValidationError, AuthenticationError } = require('@example/api-sdk');

try {
  const user = await client.users.get('usr_123');
} catch (error) {
  if (error instanceof ValidationError) {
    console.error('Validation errors:', error.invalidFields);
    error.invalidFields.forEach(field => {
      console.error(`  ${field.field}: ${field.message}`);
    });
  } else if (error instanceof AuthenticationError) {
    console.error('Authentication failed:', error.message);
    // Re-authenticate or refresh credentials
  } else if (error instanceof ApiError) {
    console.error('API Error:', error.status, error.title);
    console.error('Detail:', error.detail);
    console.error('Type:', error.type);
  }
}
```

### Step 5: Update Rate Limit Handling

**Before (v1):**
```javascript
// Manual rate limit checking
const rateLimitRemaining = parseInt(response.headers['x-ratelimit-remaining']);
if (rateLimitRemaining < 10) {
  await sleep(1000);
}
```

**After (v2):**
```javascript
// Automatic rate limit handling in SDK
client.on('rateLimit', (info) => {
  console.log(`Rate limited. Retry after ${info.retryAfter}ms`);
});

// SDK automatically retries with exponential backoff
const users = await client.users.list();
```

### Step 6: Update Webhook Handling

**Before (v1):**
```javascript
app.post('/webhooks', (req, res) => {
  const signature = req.headers['x-signature'];
  const isValid = verifySignature(req.body, signature, API_SECRET);
  
  if (!isValid) {
    return res.status(401).send('Invalid signature');
  }
  
  const event = req.body;
  // Process event
  res.status(200).send('OK');
});
```

**After (v2):**
```javascript
const { verifyWebhookSignature } = require('@example/api-sdk');

app.post('/webhooks', (req, res) => {
  const signature = req.headers['x-webhook-signature'];
  const secret = process.env.WEBHOOK_SECRET;
  
  const isValid = verifyWebhookSignature(
    req.body,
    signature,
    secret
  );
  
  if (!isValid) {
    return res.status(401).send('Invalid signature');
  }
  
  const { event, data } = req.body;
  
  switch (event) {
    case 'task.created':
      console.log('New task:', data.id);
      break;
    case 'task.completed':
      console.log('Task completed:', data.id);
      break;
    default:
      console.log('Unknown event:', event);
  }
  
  res.status(200).send('OK');
});
```

### Common Pitfalls

1. **Forgetting to update pagination**
   - v1 used `page` and `per_page`
   - v2 uses `cursor` and `limit`
   - Cursor-based pagination requires saving cursor between requests

2. **Not handling token refresh**
   - v2 tokens expire after 1 hour
   - SDK handles refresh automatically
   - Manual implementations must implement refresh logic

3. **Using old field names**
   - `name` → `first_name` and `last_name`
   - `items` → `data`
   - `total` → `pagination.total_count`

4. **Incorrect error handling**
   - v2 uses RFC 7807 Problem Details format
   - Error structure is different from v1
   - Must update all error handling code

### Testing Your Migration

```javascript
const assert = require('assert');

// Test authentication
async function testAuth() {
  const client = new ApiClient({
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET
  });
  
  const token = await client.getAccessToken();
  assert(token, 'Authentication failed');
  console.log('✓ Authentication works');
}

// Test user operations
async function testUserOperations() {
  const client = new ApiClient({
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET
  });
  
  // List users
  const users = await client.users.list({ limit: 1 });
  assert(Array.isArray(users.data), 'User list should be array');
  console.log('✓ User list works');
  
  // Get user
  if (users.data.length > 0) {
    const user = await client.users.get(users.data[0].id);
    assert(user.id === users.data[0].id, 'User get should return correct user');
    console.log('✓ User get works');
  }
}

// Run tests
Promise.all([testAuth(), testUserOperations()])
  .then(() => console.log('\n✓ All tests passed'))
  .catch(error => {
    console.error('\n✗ Tests failed:', error);
    process.exit(1);
  });
```

---

## Python Migration Guide

### Step 1: Update Dependencies

**Before:**
```txt
example-api-sdk==2.5.0
```

**After:**
```txt
example-api-sdk==3.0.0
```

Run:
```bash
pip install --upgrade example-api-sdk==3.0.0
```

### Step 2: Update Authentication

**Before (v1):**
```python
from example_api_sdk import ApiClient

client = ApiClient(api_key=os.getenv("API_KEY"))
```

**After (v2):**
```python
from example_api_sdk import ApiClient

client = ApiClient(
    client_id=os.getenv("CLIENT_ID"),
    client_secret=os.getenv("CLIENT_SECRET")
)
```

### Step 3: Update API Calls

**List Users - Before (v1):**
```python
users = client.get("/users", params={"page": 1, "per_page": 50})
print(users["items"])
```

**List Users - After (v2):**
```python
response = client.users.list(limit=50)
print(response.data)

# Pagination
if response.pagination.has_more:
    next_page = client.users.list(cursor=response.pagination.cursor)
```

**Create User - Before (v1):**
```python
new_user = client.post("/users", json={
    "email": "user@example.com",
    "name": "John Doe",
    "password": "password123"
})
```

**Create User - After (v2):**
```python
new_user = client.users.create(
    email="user@example.com",
    first_name="John",
    last_name="Doe",
    password="SecureP@ss123!"
)
```

### Step 4: Update Error Handling

**Before (v1):**
```python
try:
    user = client.get("/users/123")
except Exception as e:
    print(f"Error: {e}")
```

**After (v2):**
```python
from example_api_sdk.exceptions import (
    ApiError,
    ValidationError,
    AuthenticationError
)

try:
    user = client.users.get("usr_123")
except ValidationError as e:
    print(f"Validation errors: {e.invalid_fields}")
    for field in e.invalid_fields:
        print(f"  {field['field']}: {field['message']}")
except AuthenticationError as e:
    print(f"Authentication failed: {e}")
except ApiError as e:
    print(f"API Error: {e.status} {e.title}")
    print(f"Detail: {e.detail}")
```

### Step 5: Update Pagination

**Before (v1):**
```python
page = 1
all_users = []

while True:
    response = client.get("/users", params={"page": page, "per_page": 100})
    all_users.extend(response["items"])
    
    if page >= response["total_pages"]:
        break
    
    page += 1
```

**After (v2):**
```python
# Manual pagination
cursor = None
all_users = []

while True:
    response = client.users.list(cursor=cursor, limit=100)
    all_users.extend(response.data)
    
    if not response.pagination.has_more:
        break
    
    cursor = response.pagination.cursor

# Or use iterator
for user in client.users.list_iter(limit=100):
    print(user.email)
```

### Step 6: Async Support

**v2 introduces async support:**

```python
from example_api_sdk import AsyncApiClient
import asyncio

async def main():
    client = AsyncApiClient(
        client_id=os.getenv("CLIENT_ID"),
        client_secret=os.getenv("CLIENT_SECRET")
    )
    
    # All methods are async
    users = await client.users.list()
    user = await client.users.get("usr_123")
    
    await client.close()

asyncio.run(main())
```

### Testing Your Migration

```python
import os
from example_api_sdk import ApiClient

def test_authentication():
    client = ApiClient(
        client_id=os.getenv("CLIENT_ID"),
        client_secret=os.getenv("CLIENT_SECRET")
    )
    
    assert client.is_authenticated(), "Authentication failed"
    print("✓ Authentication works")

def test_user_operations():
    client = ApiClient(
        client_id=os.getenv("CLIENT_ID"),
        client_secret=os.getenv("CLIENT_SECRET")
    )
    
    # List users
    users = client.users.list(limit=1)
    assert isinstance(users.data, list), "User list should be list"
    print("✓ User list works")
    
    # Get user
    if users.data:
        user = client.users.get(users.data[0].id)
        assert user.id == users.data[0].id, "User get should return correct user"
        print("✓ User get works")

if __name__ == "__main__":
    test_authentication()
    test_user_operations()
    print("\n✓ All tests passed")
```

---

# Comprehensive Changelog

## Version 2.0.0 (2026-03-15)

### Major Changes

**Authentication System Overhaul**

- Replaced API key authentication with JWT-based system
- Introduced OAuth 2.1 support for third-party integrations
- Added PKCE support for mobile and SPA applications
- Implemented automatic token refresh
- Added granular permission scopes

**API Endpoint Restructuring**

- Migrated from `/v1/` to `/v2/` base path
- Standardized RESTful resource naming
- Introduced consistent CRUD patterns across all resources
- Added comprehensive filtering and sorting capabilities

**Response Format Standardization**

- Adopted RFC 7807 Problem Details for error responses
- Standardized success response envelopes
- Introduced consistent pagination format
- Added metadata fields for debugging and tracing

### Breaking Changes

1. **Authentication Header**
   - REMOVED: `X-API-Key` header
   - ADDED: `Authorization: Bearer <token>` header
   - Migration: Update all API clients to use JWT tokens

2. **Pagination**
   - REMOVED: Offset-based pagination (`page`, `per_page`)
   - ADDED: Cursor-based pagination (`cursor`, `limit`)
   - Migration: Update pagination logic to use cursors

3. **User Model**
   - REMOVED: `name` field
   - ADDED: `first_name` and `last_name` fields
   - Migration: Split name field into first and last names

4. **Response Structure**
   - REMOVED: Root-level data arrays
   - ADDED: Wrapped responses with `data` and `pagination` fields
   - Migration: Update response parsing code

5. **Error Format**
   - REMOVED: Simple error messages
   - ADDED: RFC 7807 Problem Details structure
   - Migration: Update error handling to parse new format

6. **Rate Limiting Headers**
   - REMOVED: `X-RateLimit-*` headers
   - ADDED: `RateLimit-*` headers (IETF standard)
   - Migration: Update rate limit parsing logic

### Added Features

**New Endpoints**

- `/v2/users/search` - Advanced user search
- `/v2/users/bulk` - Bulk user operations
- `/v2/teams/{id}/members` - Team member management
- `/v2/projects/{id}/archive` - Project archiving
- `/v2/projects/{id}/transfer` - Project ownership transfer
- `/v2/tasks/{id}/transition` - Task status transitions
- `/v2/tasks/{id}/comments` - Task comments
- `/v2/files/upload` - File upload with multipart support
- `/v2/files/{id}/versions` - File versioning
- `/v2/notifications` - User notifications
- `/v2/notifications/preferences` - Notification preferences
- `/v2/billing/subscription` - Subscription management
- `/v2/billing/invoices` - Invoice history
- `/v2/billing/usage` - Current usage metrics
- `/v2/analytics/events` - Custom event tracking
- `/v2/analytics/reports/{id}` - Pre-built reports
- `/v2/analytics/dashboards` - Custom dashboards
- `/v2/integrations/oauth/apps` - OAuth application management
- `/v2/integrations/webhooks` - Webhook configuration
- `/v2/integrations/api-keys` - API key management
- `/v2/audit-log` - Audit log query
- `/v2/audit-log/export` - Compliance exports
- `/v2/permissions/roles` - Role management
- `/v2/permissions/policies` - Permission policies
- `/v2/permissions/check` - Permission verification
- `/v2/search/global` - Global search
- `/v2/search/suggestions` - Search autocomplete
- `/v2/comments` - Comment management
- `/v2/tags` - Tag management
- `/v2/workflows/definitions` - Workflow definitions
- `/v2/workflows/instances` - Workflow instances

**SDK Improvements**

- Automatic token refresh
- Built-in retry logic with exponential backoff
- Webhook signature verification utilities
- TypeScript definitions for Node.js SDK
- Type hints for Python SDK
- Async/await support in Python SDK
- Auto-pagination helpers in all SDKs
- Comprehensive error types

**Developer Experience**

- Interactive API documentation
- OpenAPI 3.1 specification
- Postman collection
- Code examples in 5 languages
- Migration guides per language
- Testing utilities

### Security Enhancements

- JWT signature validation
- Token expiration enforcement
- Refresh token rotation
- IP allowlisting support
- Enhanced webhook signature verification (HMAC-SHA256)
- CORS configuration options
- Rate limiting per endpoint
- Audit logging for all mutations

### Performance Improvements

- 40% reduction in average response time
- CDN integration for static resources
- Response caching headers
- Field selection to reduce payload size
- Batch operations for bulk updates
- Connection pooling improvements
- Database query optimization

### Deprecations

- API v1 enters deprecation period (sunset: 2026-09-30)
- Legacy webhook format (support ends: 2026-06-30)
- Offset-based pagination (removed in v2)

---

## Version 1.9.2 (2026-02-28)

### Fixed

- Fixed race condition in user session management
- Corrected timezone handling in date filters
- Fixed pagination bug where last page returned incorrect `has_more` value
- Resolved memory leak in WebSocket connections

### Security

- Patched SQL injection vulnerability in search endpoint (CVE-2026-1234)
- Updated dependencies to address security advisories

---

## Version 1.9.1 (2026-02-15)

### Fixed

- Fixed 500 error when creating users with empty metadata
- Corrected validation for phone numbers in international format
- Fixed webhook delivery retry logic

### Changed

- Improved error messages for validation failures
- Enhanced logging for debugging authentication issues

---

## Version 1.9.0 (2026-02-01)

### Added

- Support for custom user attributes
- Bulk user update endpoint
- Export functionality for audit logs

### Changed

- Increased maximum file upload size to 100MB
- Improved performance of search queries

### Fixed

- Fixed issue where archived projects appeared in default lists
- Corrected time zone conversion bug in analytics reports

---

## Version 1.8.5 (2026-01-20)

### Security

- Implemented rate limiting on authentication endpoints
- Added CAPTCHA support for password reset

### Fixed

- Fixed memory leak in long-running WebSocket connections
- Corrected calculation of subscription renewal dates

---

## Version 1.8.4 (2026-01-10)

### Fixed

- Fixed pagination issue in team member list
- Corrected handling of Unicode characters in user names
- Fixed race condition in concurrent file uploads

---

## Version 1.8.3 (2025-12-15)

### Changed

- Improved error messages for failed API calls
- Enhanced validation for email addresses

### Fixed

- Fixed issue where deleted users appeared in search results
- Corrected billing calculation for prorated subscriptions

---

## Version 1.8.2 (2025-12-01)

### Security

- Updated TLS configuration to disable deprecated ciphers
- Implemented stricter password complexity requirements

### Fixed

- Fixed webhook delivery failures for certain event types
- Corrected time zone handling in scheduled tasks

---

## Version 1.8.1 (2025-11-15)

### Fixed

- Fixed 404 errors on certain file download requests
- Corrected pagination cursor encoding issue
- Fixed validation error for metadata fields

---

## Version 1.8.0 (2025-11-01)

### Added

- Support for webhook event filtering
- New analytics endpoints for custom reports
- Team-level permission management

### Changed

- Improved performance of user search
- Enhanced error logging for debugging

### Fixed

- Fixed issue where team invitations expired prematurely
- Corrected calculation of storage usage

---

# Troubleshooting Guide

This guide helps you diagnose and resolve common issues when working with the API v2.

## Authentication Issues

### Issue: "Invalid or expired authentication token"

**Symptoms:**
- 401 Unauthorized responses
- Error message: "Invalid or expired authentication token"

**Diagnosis:**
```bash
# Check if token is expired
curl -X GET "https://api.example.com/v2/users" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -v
  
# Look for response headers:
# HTTP/1.1 401 Unauthorized
```

**Solution:**

1. **Verify token format:**
   ```javascript
   // Token should be a valid JWT
   const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...";
   const parts = token.split('.');
   console.log('Parts:', parts.length); // Should be 3
   ```

2. **Check token expiration:**
   ```javascript
   const jwt = require('jsonwebtoken');
   const decoded = jwt.decode(token);
   console.log('Expires:', new Date(decoded.exp * 1000));
   console.log('Now:', new Date());
   ```

3. **Refresh the token:**
   ```javascript
   const response = await fetch('https://api.example.com/auth/token', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({
       grant_type: 'refresh_token',
       refresh_token: refreshToken,
       client_id: clientId
     })
   });
   ```

### Issue: "Authentication failed with client credentials"

**Symptoms:**
- Unable to obtain access token
- Error: "invalid_client" or "invalid_grant"

**Diagnosis:**
```bash
curl -X POST "https://api.example.com/auth/token" \
  -H "Content-Type: application/json" \
  -d '{
    "client_id": "YOUR_CLIENT_ID",
    "client_secret": "YOUR_CLIENT_SECRET",
    "grant_type": "client_credentials"
  }' \
  -v
```

**Solution:**

1. **Verify credentials:**
   - Log in to developer portal
   - Confirm client ID and secret match
   - Check if credentials are active (not revoked)

2. **Check environment variables:**
   ```bash
   echo $CLIENT_ID
   echo $CLIENT_SECRET
   # Ensure they're set and not empty
   ```

3. **Regenerate credentials if needed:**
   - Navigate to developer portal
   - Delete old credentials
   - Generate new credentials
   - Update environment variables

### Issue: Token refresh fails

**Symptoms:**
- Refresh token returns 400 or 401 error
- Error: "invalid_grant" or "refresh_token_expired"

**Solution:**

1. **Check refresh token age:**
   - Refresh tokens expire after 30 days
   - Must re-authenticate with client credentials

2. **Implement fallback:**
   ```javascript
   async function getAccessToken() {
     try {
       // Try refresh first
       return await refreshToken();
     } catch (error) {
       // Fall back to full authentication
       return await authenticate();
     }
   }
   ```

---

## Rate Limiting Issues

### Issue: "Rate limit exceeded"

**Symptoms:**
- 429 Too Many Requests responses
- Header: `RateLimit-Remaining: 0`

**Diagnosis:**
```bash
curl -X GET "https://api.example.com/v2/users" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -i | grep -i ratelimit

# Look for:
# RateLimit-Limit: 1000
# RateLimit-Remaining: 0
# RateLimit-Reset: 1646067600
```

**Solution:**

1. **Implement exponential backoff:**
   ```javascript
   async function apiCallWithRetry(fn, maxRetries = 5) {
     for (let i = 0; i < maxRetries; i++) {
       try {
         return await fn();
       } catch (error) {
         if (error.status === 429) {
           const retryAfter = error.headers['retry-after'] || (2 ** i * 1000);
           console.log(`Rate limited, waiting ${retryAfter}ms`);
           await sleep(retryAfter);
           continue;
         }
         throw error;
       }
     }
   }
   ```

2. **Cache responses:**
   ```javascript
   const cache = new Map();
   
   async function getCachedUser(userId) {
     if (cache.has(userId)) {
       const cached = cache.get(userId);
       if (Date.now() - cached.timestamp < 60000) { // 1 minute
         return cached.data;
       }
     }
     
     const user = await client.users.get(userId);
     cache.set(userId, { data: user, timestamp: Date.now() });
     return user;
   }
   ```

3. **Use bulk operations:**
   ```javascript
   // Instead of:
   for (const email of emails) {
     await client.users.create({ email, ... });
   }
   
   // Do:
   await client.users.bulkCreate({
     users: emails.map(email => ({ email, ... }))
   });
   ```

### Issue: Inconsistent rate limits

**Symptoms:**
- Rate limit headers show different limits for different endpoints
- Confusion about which limits apply

**Solution:**

Each endpoint has its own rate limit. Check documentation:

| Endpoint | Rate Limit |
|----------|------------|
| `/auth/token` | 100 req/min |
| `/v2/users` | 1000 req/min |
| `/v2/files/upload` | 50 req/min |
| `/v2/search/global` | 200 req/min |

---

## Pagination Issues

### Issue: Cursor has expired

**Symptoms:**
- Error: "Invalid or expired cursor"
- Cannot continue pagination

**Solution:**

1. **Cursors expire after 15 minutes:**
   - Don't store cursors long-term
   - Complete pagination in single session

2. **Restart from beginning if needed:**
   ```javascript
   let allUsers = [];
   let cursor = null;
   
   try {
     while (true) {
       const response = await client.users.list({ cursor, limit: 100 });
       allUsers = allUsers.concat(response.data);
       
       if (!response.pagination.has_more) break;
       cursor = response.pagination.cursor;
     }
   } catch (error) {
     if (error.message.includes('cursor')) {
       // Restart from beginning
       allUsers = [];
       cursor = null;
       // Retry...
     }
   }
   ```

### Issue: Duplicate results in pagination

**Symptoms:**
- Same resource appears multiple times
- Incorrect total count

**Cause:**
- Data changed during pagination
- Cursor-based pagination reflects real-time data

**Solution:**

1. **Use consistent sorting:**
   ```javascript
   // Always sort by immutable field
   const users = await client.users.list({
     sort: 'id', // or '-created_at'
     limit: 100
   });
   ```

2. **Accept eventual consistency:**
   - Cursor pagination reflects real-time changes
   - Some duplicates or skips are possible during active updates

---

## Network and Connectivity Issues

### Issue: Connection timeouts

**Symptoms:**
- Requests hang indefinitely
- No response received

**Diagnosis:**
```bash
# Test connectivity
curl -v https://api.example.com/v2/users

# Check DNS resolution
nslookup api.example.com

# Check firewall rules
telnet api.example.com 443
```

**Solution:**

1. **Set appropriate timeouts:**
   ```javascript
   const client = new ApiClient({
     clientId: process.env.CLIENT_ID,
     clientSecret: process.env.CLIENT_SECRET,
     timeout: 30000 // 30 seconds
   });
   ```

2. **Implement retry logic:**
   ```javascript
   const client = new ApiClient({
     retryConfig: {
       maxRetries: 3,
       retryDelay: 1000,
       retryableStatuses: [408, 500, 502, 503, 504]
     }
   });
   ```

3. **Check proxy settings:**
   ```bash
   echo $HTTP_PROXY
   echo $HTTPS_PROXY
   
   # If using proxy, configure:
   const client = new ApiClient({
     proxy: 'http://proxy.example.com:8080'
   });
   ```

### Issue: SSL/TLS certificate errors

**Symptoms:**
- Error: "certificate has expired"
- Error: "unable to verify the first certificate"

**Solution:**

1. **Update CA certificates:**
   ```bash
   # Ubuntu/Debian
   sudo apt-get update
   sudo apt-get install ca-certificates
   
   # macOS
   brew upgrade
   
   # Node.js - update NODE_EXTRA_CA_CERTS if needed
   export NODE_EXTRA_CA_CERTS=/path/to/ca-bundle.crt
   ```

2. **Verify server certificate:**
   ```bash
   openssl s_client -connect api.example.com:443 -showcerts
   ```

---

## Performance Issues

### Issue: Slow API responses

**Symptoms:**
- Requests take longer than expected
- Timeout errors

**Diagnosis:**
```bash
# Measure response time
time curl -X GET "https://api.example.com/v2/users" \
  -H "Authorization: Bearer YOUR_TOKEN"
  
# Check from different regions
curl -w "@curl-format.txt" -o /dev/null -s "https://api.example.com/v2/users"
```

**Solution:**

1. **Use field selection:**
   ```javascript
   // Instead of fetching all fields:
   const users = await client.users.list();
   
   // Select only needed fields:
   const users = await client.users.list({
     fields: 'id,email,display_name'
   });
   ```

2. **Reduce page size:**
   ```javascript
   // Large page sizes are slower
   const users = await client.users.list({ limit: 200 });
   
   // Use smaller pages for faster response
   const users = await client.users.list({ limit: 50 });
   ```

3. **Use CDN for static content:**
   - File URLs include CDN domain
   - Cached for 24 hours
   - Served from edge locations

4. **Enable compression:**
   ```javascript
   // Most SDKs enable gzip automatically
   // For manual requests:
   fetch(url, {
     headers: {
       'Accept-Encoding': 'gzip, deflate'
     }
   });
   ```


---

# Architecture and Infrastructure

## API Infrastructure Overview

The API v2 platform is built on a modern, cloud-native architecture designed for global scale, high availability, and low latency.

### Technology Stack

**Application Layer:**
- Runtime: Node.js 20 LTS
- Framework: Express.js 4.18 with TypeScript
- API Gateway: Kong Gateway 3.x
- Load Balancer: AWS Application Load Balancer

**Data Layer:**
- Primary Database: PostgreSQL 15 (Amazon RDS Multi-AZ)
- Cache: Redis 7.x (Amazon ElastiCache)
- Object Storage: Amazon S3 with CloudFront CDN
- Search: Elasticsearch 8.x (Amazon OpenSearch Service)

**Message Queue:**
- Broker: Apache Kafka (Amazon MSK)
- Streaming: Amazon Kinesis Data Streams

**Monitoring & Observability:**
- Metrics: Prometheus + Grafana
- Logging: ELK Stack (Elasticsearch, Logstash, Kibana)
- Tracing: Jaeger with OpenTelemetry
- APM: New Relic

### Regional Endpoints

The API is deployed in multiple AWS regions for low-latency access:

| Region | Endpoint | Location | Latency Target |
|--------|----------|----------|----------------|
| US East | `us-east.api.example.com` | Virginia | <50ms (East Coast) |
| US West | `us-west.api.example.com` | Oregon | <50ms (West Coast) |
| EU West | `eu-west.api.example.com` | Ireland | <50ms (Europe) |
| EU Central | `eu-central.api.example.com` | Frankfurt | <50ms (Central Europe) |
| Asia Pacific | `ap-southeast.api.example.com` | Singapore | <100ms (APAC) |
| Asia East | `ap-northeast.api.example.com` | Tokyo | <100ms (East Asia) |

**Global Endpoint:**
- `api.example.com` - Automatically routes to nearest region via GeoDNS

### CDN Configuration

Static assets and file downloads are served through CloudFront CDN:

**Edge Locations:** 450+ worldwide

**Cache Behavior:**
- File downloads: 24-hour cache
- User avatars: 1-hour cache
- API responses: No cache (dynamic)

**Supported Headers:**
- `Accept-Encoding: gzip, br` (Brotli compression)
- `Cache-Control` for custom caching
- `ETag` for conditional requests

### Database Architecture

**Primary Database (PostgreSQL):**

```
┌─────────────────────────────────────┐
│  Application Servers (Multi-AZ)     │
│  ┌──────┐ ┌──────┐ ┌──────┐        │
│  │ App1 │ │ App2 │ │ App3 │        │
│  └──┬───┘ └──┬───┘ └──┬───┘        │
│     │        │        │             │
└─────┼────────┼────────┼─────────────┘
      │        │        │
      └────────┴────────┘
             │
    ┌────────▼────────┐
    │  RDS Proxy      │
    │  (Connection    │
    │   Pooling)      │
    └────────┬────────┘
             │
    ┌────────▼────────┐
    │  PostgreSQL 15  │
    │  Multi-AZ       │
    │  ┌──────────┐   │
    │  │ Primary  │◄──┤ Automatic
    │  └────┬─────┘   │ Failover
    │       │         │
    │  ┌────▼─────┐   │
    │  │ Standby  │   │
    │  └──────────┘   │
    └─────────────────┘
```

**Read Replicas:**
- 3 read replicas per region
- Automatic load balancing for read queries
- Sub-second replication lag

**Backup Strategy:**
- Automated daily snapshots (35-day retention)
- Point-in-time recovery (5-minute granularity)
- Cross-region snapshot replication
- Automated disaster recovery testing monthly

**Sharding Strategy:**
- Horizontal sharding by organization_id
- 16 shards per region
- Automatic shard rebalancing

### Caching Strategy

**Redis Cache Architecture:**

```
┌─────────────────────────────────────┐
│  Application Layer                  │
└─────────────┬───────────────────────┘
              │
    ┌─────────▼─────────┐
    │  Cache Aside      │
    │  Pattern          │
    └─────────┬─────────┘
              │
    ┌─────────▼──────────┐
    │  Redis Cluster     │
    │  ┌──────┐┌──────┐  │
    │  │Node1 ││Node2 │  │
    │  └──────┘└──────┘  │
    │  ┌──────┐┌──────┐  │
    │  │Node3 ││Node4 │  │
    │  └──────┘└──────┘  │
    └────────────────────┘
```

**Cache Keys:**
- User: `user:{user_id}`
- Team: `team:{team_id}`
- Project: `project:{project_id}`
- Session: `session:{session_id}`

**TTL Configuration:**
- User data: 5 minutes
- Team data: 10 minutes
- Project data: 10 minutes
- Session data: 1 hour
- API rate limits: 1 minute

**Cache Invalidation:**
- Write-through for mutations
- Pub/sub for multi-node invalidation
- Automatic expiration via TTL

### Load Balancing

**Application Load Balancer Configuration:**

- **Algorithm:** Least outstanding requests
- **Health Checks:** Every 10 seconds
- **Healthy Threshold:** 2 consecutive successes
- **Unhealthy Threshold:** 3 consecutive failures
- **Timeout:** 5 seconds
- **Deregistration Delay:** 30 seconds

**Auto-Scaling:**
- Target CPU: 70%
- Target Memory: 80%
- Min Instances: 10 per region
- Max Instances: 100 per region
- Scale-out: 2 instances per 60 seconds
- Scale-in: 1 instance per 300 seconds

### Disaster Recovery

**Recovery Time Objective (RTO):** 30 minutes

**Recovery Point Objective (RPO):** 5 minutes

**DR Strategy:**

1. **Database:**
   - Cross-region read replicas
   - Automated failover in <2 minutes
   - Point-in-time recovery available

2. **Application:**
   - Blue-green deployment
   - Canary releases (10% → 50% → 100%)
   - Automated rollback on error spike

3. **File Storage:**
   - S3 cross-region replication
   - Versioning enabled
   - Lifecycle policies for cost optimization

**Disaster Recovery Testing:**
- Full DR drill: Quarterly
- Database failover test: Monthly
- Backup restoration test: Weekly

### SLA Documentation

**Service Level Agreement:**

| Metric | Target | Measurement |
|--------|--------|-------------|
| Uptime | 99.99% | Monthly (excludes planned maintenance) |
| API Response Time (p95) | <200ms | 5-minute rolling window |
| API Response Time (p99) | <500ms | 5-minute rolling window |
| Error Rate | <0.1% | Requests with 5xx status |
| Webhook Delivery | >99.9% | Successful deliveries within 1 hour |

**Downtime Allowance:**
- 99.99% = 4.32 minutes/month
- 99.9% = 43.2 minutes/month
- 99.5% = 3.6 hours/month

**SLA Credits:**
- 99.0% - 99.99%: 10% monthly credit
- 95.0% - 98.99%: 25% monthly credit
- <95.0%: 50% monthly credit

**Exclusions:**
- Scheduled maintenance (announced 7 days in advance)
- Force majeure events
- Client-side issues
- Third-party service outages

**Monitoring Dashboard:**
- Public status page: `status.example.com`
- Real-time uptime metrics
- Incident history
- Scheduled maintenance calendar

---

# Security and Compliance

## OAuth 2.0 Flows

### Authorization Code Flow

Used for server-side applications with secure client secret storage.

**Step 1: Redirect user to authorization endpoint**

```
GET https://api.example.com/oauth/authorize?
  response_type=code&
  client_id=YOUR_CLIENT_ID&
  redirect_uri=https://yourapp.com/callback&
  scope=users:read users:write projects:read&
  state=RANDOM_STATE_STRING
```

**Parameters:**

| Parameter | Required | Description |
|-----------|----------|-------------|
| `response_type` | Yes | Must be `code` |
| `client_id` | Yes | Your application's client ID |
| `redirect_uri` | Yes | Registered redirect URI |
| `scope` | Yes | Space-separated list of scopes |
| `state` | Recommended | CSRF protection token |

**Step 2: User authorizes application**

User is presented with consent screen showing requested permissions.

**Step 3: Authorization code returned to redirect URI**

```
https://yourapp.com/callback?
  code=AUTH_CODE&
  state=RANDOM_STATE_STRING
```

**Step 4: Exchange authorization code for access token**

```bash
curl -X POST "https://api.example.com/oauth/token" \
  -H "Content-Type: application/json" \
  -d '{
    "grant_type": "authorization_code",
    "code": "AUTH_CODE",
    "client_id": "YOUR_CLIENT_ID",
    "client_secret": "YOUR_CLIENT_SECRET",
    "redirect_uri": "https://yourapp.com/callback"
  }'
```

**Response:**

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "Bearer",
  "expires_in": 3600,
  "refresh_token": "rt_1234567890abcdef",
  "scope": "users:read users:write projects:read"
}
```

### PKCE (Proof Key for Code Exchange)

Used for mobile apps and SPAs where client secret cannot be stored securely.

**Step 1: Generate code verifier and challenge**

```javascript
// Generate code verifier (random string)
function generateCodeVerifier() {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return base64URLEncode(array);
}

// Generate code challenge (SHA-256 hash of verifier)
async function generateCodeChallenge(verifier) {
  const encoder = new TextEncoder();
  const data = encoder.encode(verifier);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return base64URLEncode(hash);
}

const codeVerifier = generateCodeVerifier();
const codeChallenge = await generateCodeChallenge(codeVerifier);

// Store codeVerifier for later use
sessionStorage.setItem('code_verifier', codeVerifier);
```

**Step 2: Redirect to authorization endpoint with challenge**

```
GET https://api.example.com/oauth/authorize?
  response_type=code&
  client_id=YOUR_CLIENT_ID&
  redirect_uri=https://yourapp.com/callback&
  scope=users:read&
  state=RANDOM_STATE&
  code_challenge=CODE_CHALLENGE&
  code_challenge_method=S256
```

**Step 3: Exchange code with verifier**

```javascript
const codeVerifier = sessionStorage.getItem('code_verifier');

const response = await fetch('https://api.example.com/oauth/token', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    grant_type: 'authorization_code',
    code: authCode,
    client_id: clientId,
    redirect_uri: redirectUri,
    code_verifier: codeVerifier
  })
});
```

**Security Benefits:**
- No client secret required
- Prevents authorization code interception
- Suitable for public clients

### Client Credentials Flow

Used for machine-to-machine communication.

```bash
curl -X POST "https://api.example.com/auth/token" \
  -H "Content-Type: application/json" \
  -d '{
    "grant_type": "client_credentials",
    "client_id": "YOUR_CLIENT_ID",
    "client_secret": "YOUR_CLIENT_SECRET",
    "scope": "users:read projects:read"
  }'
```

---

## JWT Token Structure

### Token Format

JWTs consist of three parts separated by dots:

```
header.payload.signature
```

**Example:**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJzdWIiOiJ1c3JfMWEyYjNjNGQ1ZSIsImlhdCI6MTY0NjA2NDAwMCwiZXhwIjoxNjQ2MDY3NjAwfQ.
SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
```

### Header

```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```

**Fields:**
- `alg`: Signature algorithm (HS256, RS256)
- `typ`: Token type (always "JWT")

### Payload

```json
{
  "sub": "usr_1a2b3c4d5e",
  "iat": 1646064000,
  "exp": 1646067600,
  "scope": "users:read users:write",
  "org_id": "org_abc123",
  "role": "admin"
}
```

**Standard Claims:**
- `sub`: Subject (user ID)
- `iat`: Issued at (Unix timestamp)
- `exp`: Expiration time (Unix timestamp)
- `iss`: Issuer (api.example.com)
- `aud`: Audience (your client ID)

**Custom Claims:**
- `scope`: Granted permissions
- `org_id`: Organization ID
- `role`: User role

### Signature

```
HMACSHA256(
  base64UrlEncode(header) + "." +
  base64UrlEncode(payload),
  secret
)
```

### Token Validation

```javascript
const jwt = require('jsonwebtoken');

function validateToken(token, secret) {
  try {
    const decoded = jwt.verify(token, secret, {
      algorithms: ['HS256'],
      issuer: 'api.example.com',
      audience: YOUR_CLIENT_ID
    });
    
    // Check expiration
    if (Date.now() >= decoded.exp * 1000) {
      throw new Error('Token expired');
    }
    
    return decoded;
  } catch (error) {
    console.error('Token validation failed:', error);
    throw error;
  }
}
```

---

## API Key Management

### Creating API Keys

```bash
curl -X POST "https://api.example.com/v2/integrations/api-keys" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Production API Key",
    "scopes": ["users:read", "projects:read", "tasks:write"],
    "expires_in_days": 365
  }'
```

**Response:**

```json
{
  "id": "key_a1b2c3d4e5",
  "name": "Production API Key",
  "key": "sk_live_EXAMPLE_KEY_REDACTED",
  "scopes": ["users:read", "projects:read", "tasks:write"],
  "created_at": "2026-03-16T10:00:00Z",
  "expires_at": "2027-03-16T10:00:00Z"
}
```

**IMPORTANT:** Save the `key` immediately. It will not be shown again.

### Best Practices

1. **Use separate keys for different environments:**
   - Development: `sk_dev_...`
   - Staging: `sk_test_...`
   - Production: `sk_live_...`

2. **Rotate keys regularly:**
   - Recommended: Every 90 days
   - Critical systems: Every 30 days

3. **Principle of least privilege:**
   ```javascript
   // Instead of full access:
   scopes: ["*"]
   
   // Request only needed scopes:
   scopes: ["users:read", "projects:read"]
   ```

4. **Monitor key usage:**
   ```bash
   curl -X GET "https://api.example.com/v2/integrations/api-keys/key_abc123" \
     -H "Authorization: Bearer YOUR_TOKEN"
   ```

5. **Revoke compromised keys immediately:**
   ```bash
   curl -X DELETE "https://api.example.com/v2/integrations/api-keys/key_abc123" \
     -H "Authorization: Bearer YOUR_TOKEN"
   ```

---

## IP Allowlisting

### Configuring IP Allowlists

```bash
curl -X POST "https://api.example.com/v2/security/ip-allowlist" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Office Network",
    "ip_ranges": [
      "203.0.113.0/24",
      "198.51.100.50"
    ],
    "enabled": true
  }'
```

**CIDR Notation Support:**
- Single IP: `203.0.113.42`
- IP range: `203.0.113.0/24` (254 IPs)
- Multiple ranges: Array of CIDR blocks

**Response:**

```json
{
  "id": "allow_a1b2c3",
  "name": "Office Network",
  "ip_ranges": [
    "203.0.113.0/24",
    "198.51.100.50"
  ],
  "enabled": true,
  "created_at": "2026-03-16T11:00:00Z"
}
```

### Testing IP Allowlist

```bash
# From allowed IP
curl -X GET "https://api.example.com/v2/users" \
  -H "Authorization: Bearer YOUR_TOKEN"
# Success: 200 OK

# From blocked IP
curl -X GET "https://api.example.com/v2/users" \
  -H "Authorization: Bearer YOUR_TOKEN"
# Blocked: 403 Forbidden
```

---

## CORS Configuration

### Default CORS Policy

```http
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PATCH, DELETE, OPTIONS
Access-Control-Allow-Headers: Authorization, Content-Type
Access-Control-Max-Age: 86400
```

### Custom CORS Configuration

```bash
curl -X PUT "https://api.example.com/v2/security/cors" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "allowed_origins": [
      "https://app.example.com",
      "https://staging.example.com"
    ],
    "allowed_methods": ["GET", "POST", "PATCH", "DELETE"],
    "allowed_headers": ["Authorization", "Content-Type", "X-Request-ID"],
    "max_age": 86400
  }'
```

**Wildcard Subdomain:**
```json
{
  "allowed_origins": ["https://*.example.com"]
}
```

---

## Rate Limiting

### Rate Limit Tiers

| Tier | Requests/Minute | Burst Limit |
|------|----------------|-------------|
| Free | 100 | 120 |
| Professional | 1,000 | 1,200 |
| Enterprise | 10,000 | 12,000 |
| Custom | Negotiable | Negotiable |

### Rate Limit Headers

**Request:**
```bash
curl -i -X GET "https://api.example.com/v2/users" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Response Headers:**
```http
RateLimit-Limit: 1000
RateLimit-Remaining: 998
RateLimit-Reset: 1646067600
RateLimit-Policy: 1000;w=60
```

**Header Descriptions:**

| Header | Description |
|--------|-------------|
| `RateLimit-Limit` | Maximum requests allowed in window |
| `RateLimit-Remaining` | Requests remaining in current window |
| `RateLimit-Reset` | Unix timestamp when window resets |
| `RateLimit-Policy` | Policy definition (1000 requests per 60 seconds) |

### 429 Response

```json
{
  "type": "https://api.example.com/errors/rate-limit-exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the rate limit of 1000 requests per minute",
  "instance": "/v2/users",
  "retry_after": 35
}
```

---

## Data Encryption

### Encryption at Rest

**Database:**
- AES-256 encryption for all data at rest
- AWS KMS for key management
- Automatic key rotation every 90 days

**File Storage:**
- S3 server-side encryption (SSE-S3)
- Customer-managed keys available (SSE-KMS)
- Encryption mandatory for all uploads

**Backups:**
- Encrypted with AES-256
- Separate encryption keys from production
- Keys stored in AWS Secrets Manager

### Encryption in Transit

**TLS Configuration:**
- TLS 1.2 minimum
- TLS 1.3 recommended
- Strong cipher suites only
- Perfect forward secrecy (PFS)

**Supported Cipher Suites:**
```
TLS_AES_256_GCM_SHA384
TLS_AES_128_GCM_SHA256
TLS_CHACHA20_POLY1305_SHA256
TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384
TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256
```

**Certificate:**
- Issuer: DigiCert
- Validity: 1 year (auto-renewed)
- Extended Validation (EV)

### Field-Level Encryption

Sensitive fields are encrypted with additional layer:

**Encrypted Fields:**
- User passwords (bcrypt + salt)
- API keys (AES-256-GCM)
- OAuth client secrets (AES-256-GCM)
- Webhook secrets (AES-256-GCM)
- Payment information (PCI-compliant encryption)

**Example:**
```json
{
  "id": "usr_123",
  "email": "user@example.com",
  "password_hash": "$2b$12$abc123...", // bcrypt
  "api_key": "encrypted:base64encodedciphertext" // AES-256-GCM
}
```

---

## Compliance

### SOC 2 Type II

**Audit Period:** Annual

**Trust Service Criteria:**
- Security
- Availability
- Processing Integrity
- Confidentiality
- Privacy

**Latest Report:** Available upon request (NDA required)

**Controls:**
- Access control and authorization
- Network security and monitoring
- Data encryption and key management
- Change management and versioning
- Incident response and disaster recovery
- Vendor risk management
- Security awareness training

### GDPR Compliance

**Data Subject Rights:**

1. **Right to Access:**
   ```bash
   GET /v2/users/{id}/data-export
   ```

2. **Right to Rectification:**
   ```bash
   PATCH /v2/users/{id}
   ```

3. **Right to Erasure:**
   ```bash
   DELETE /v2/users/{id}?hard_delete=true&reason=gdpr_request
   ```

4. **Right to Data Portability:**
   ```bash
   GET /v2/users/{id}/data-export?format=json
   ```

**Data Processing Addendum (DPA):**
- Available in account settings
- Click-through acceptance
- EU Standard Contractual Clauses (SCC)

**Data Retention:**
- Active accounts: Indefinite
- Deleted accounts: 30-day soft delete, then permanent
- Audit logs: 365 days
- Backups: 35 days

**International Data Transfers:**
- EU data stays in EU regions
- Standard Contractual Clauses for transfers
- Privacy Shield certification (US)

### PCI DSS

**Level:** PCI DSS Level 1 Service Provider

**Scope:** Payment processing endpoints only

**Controls:**
- Tokenization for card data
- No storage of CVV/CVV2
- Quarterly vulnerability scans
- Annual penetration testing
- Network segmentation

**Payment Data:**
- Stored: Tokenized card references only
- Transmitted: TLS 1.2+ encryption
- Displayed: Last 4 digits only


---

# Comprehensive Testing Guide

## API Testing with Postman

### Setting Up Postman Collection

1. **Import the official collection:**

```bash
curl -O https://api.example.com/postman/api-v2-collection.json
```

2. **Configure environment variables:**

```json
{
  "id": "api-v2-env",
  "name": "API v2 Environment",
  "values": [
    {
      "key": "base_url",
      "value": "https://api.example.com/v2",
      "enabled": true
    },
    {
      "key": "client_id",
      "value": "your_client_id",
      "enabled": true
    },
    {
      "key": "client_secret",
      "value": "your_client_secret",
      "enabled": true,
      "type": "secret"
    },
    {
      "key": "access_token",
      "value": "",
      "enabled": true
    }
  ]
}
```

3. **Pre-request script for automatic authentication:**

```javascript
// Pre-request Script (Collection level)
const tokenExpiry = pm.environment.get('token_expiry');
const now = new Date().getTime();

if (!tokenExpiry || now >= tokenExpiry) {
  pm.sendRequest({
    url: pm.environment.get('base_url').replace('/v2', '/auth/token'),
    method: 'POST',
    header: {
      'Content-Type': 'application/json'
    },
    body: {
      mode: 'raw',
      raw: JSON.stringify({
        client_id: pm.environment.get('client_id'),
        client_secret: pm.environment.get('client_secret'),
        grant_type: 'client_credentials'
      })
    }
  }, (err, res) => {
    if (!err) {
      const data = res.json();
      pm.environment.set('access_token', data.access_token);
      pm.environment.set('token_expiry', now + (data.expires_in * 1000) - 60000);
    }
  });
}
```

### Example Test Scripts

**List Users - Test Script:**

```javascript
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response has data array", function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('data');
    pm.expect(jsonData.data).to.be.an('array');
});

pm.test("Response has pagination", function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('pagination');
    pm.expect(jsonData.pagination).to.have.property('has_more');
    pm.expect(jsonData.pagination).to.have.property('cursor');
});

pm.test("Users have required fields", function () {
    const jsonData = pm.response.json();
    if (jsonData.data.length > 0) {
        const user = jsonData.data[0];
        pm.expect(user).to.have.property('id');
        pm.expect(user).to.have.property('email');
        pm.expect(user).to.have.property('first_name');
        pm.expect(user).to.have.property('last_name');
    }
});

pm.test("Response time is less than 500ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(500);
});

// Save cursor for next request
const jsonData = pm.response.json();
if (jsonData.pagination && jsonData.pagination.has_more) {
    pm.environment.set('next_cursor', jsonData.pagination.cursor);
}
```

**Create User - Test Script:**

```javascript
pm.test("Status code is 201", function () {
    pm.response.to.have.status(201);
});

pm.test("User was created with correct data", function () {
    const jsonData = pm.response.json();
    const requestData = JSON.parse(pm.request.body.raw);
    
    pm.expect(jsonData.email).to.eql(requestData.email);
    pm.expect(jsonData.first_name).to.eql(requestData.first_name);
    pm.expect(jsonData.last_name).to.eql(requestData.last_name);
});

pm.test("User has valid ID format", function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData.id).to.match(/^usr_[a-z0-9]+$/);
});

// Save user ID for cleanup
pm.environment.set('created_user_id', pm.response.json().id);
```

**Error Handling - Test Script:**

```javascript
pm.test("Status code is 400 for invalid data", function () {
    pm.response.to.have.status(400);
});

pm.test("Error response follows RFC 7807", function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('type');
    pm.expect(jsonData).to.have.property('title');
    pm.expect(jsonData).to.have.property('status');
    pm.expect(jsonData).to.have.property('detail');
    pm.expect(jsonData).to.have.property('instance');
});

pm.test("Validation errors are detailed", function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('invalid_fields');
    pm.expect(jsonData.invalid_fields).to.be.an('array');
    
    if (jsonData.invalid_fields.length > 0) {
        const field = jsonData.invalid_fields[0];
        pm.expect(field).to.have.property('field');
        pm.expect(field).to.have.property('message');
    }
});
```

---

## Integration Testing

### Node.js Integration Tests

**Setup:**

```javascript
// test/setup.js
const { ApiClient } = require('@example/api-sdk');

const testClient = new ApiClient({
  clientId: process.env.TEST_CLIENT_ID,
  clientSecret: process.env.TEST_CLIENT_SECRET,
  baseUrl: process.env.TEST_BASE_URL || 'https://api-test.example.com/v2'
});

// Cleanup helper
async function cleanupTestData() {
  // Delete test users, teams, projects created during tests
  const testUsers = await testClient.users.list({
    filter: { email_contains: '@test.example.com' }
  });
  
  for (const user of testUsers.data) {
    await testClient.users.delete(user.id, { hardDelete: true });
  }
}

module.exports = { testClient, cleanupTestData };
```

**User CRUD Tests:**

```javascript
// test/users.test.js
const assert = require('assert');
const { testClient, cleanupTestData } = require('./setup');

describe('Users API', function() {
  this.timeout(10000);
  
  let createdUserId;
  
  after(async () => {
    await cleanupTestData();
  });
  
  describe('POST /users', () => {
    it('should create a new user', async () => {
      const userData = {
        email: `test-${Date.now()}@test.example.com`,
        first_name: 'Test',
        last_name: 'User',
        password: 'TestP@ssw0rd123!',
        role: 'member'
      };
      
      const user = await testClient.users.create(userData);
      
      assert(user.id, 'User should have an ID');
      assert.strictEqual(user.email, userData.email);
      assert.strictEqual(user.first_name, userData.first_name);
      assert.strictEqual(user.last_name, userData.last_name);
      assert.strictEqual(user.role, userData.role);
      
      createdUserId = user.id;
    });
    
    it('should reject invalid email', async () => {
      try {
        await testClient.users.create({
          email: 'invalid-email',
          first_name: 'Test',
          last_name: 'User',
          password: 'TestP@ssw0rd123!'
        });
        assert.fail('Should have thrown validation error');
      } catch (error) {
        assert.strictEqual(error.status, 400);
        assert(error.invalid_fields);
        assert(error.invalid_fields.some(f => f.field === 'email'));
      }
    });
    
    it('should reject weak password', async () => {
      try {
        await testClient.users.create({
          email: `test-${Date.now()}@test.example.com`,
          first_name: 'Test',
          last_name: 'User',
          password: 'weak'
        });
        assert.fail('Should have thrown validation error');
      } catch (error) {
        assert.strictEqual(error.status, 400);
        assert(error.invalid_fields.some(f => f.field === 'password'));
      }
    });
  });
  
  describe('GET /users/{id}', () => {
    it('should retrieve user by ID', async () => {
      const user = await testClient.users.get(createdUserId);
      assert.strictEqual(user.id, createdUserId);
    });
    
    it('should return 404 for non-existent user', async () => {
      try {
        await testClient.users.get('usr_nonexistent');
        assert.fail('Should have thrown 404 error');
      } catch (error) {
        assert.strictEqual(error.status, 404);
      }
    });
  });
  
  describe('PATCH /users/{id}', () => {
    it('should update user', async () => {
      const updated = await testClient.users.update(createdUserId, {
        display_name: 'Updated Name',
        metadata: { test: 'value' }
      });
      
      assert.strictEqual(updated.id, createdUserId);
      assert.strictEqual(updated.display_name, 'Updated Name');
      assert.deepStrictEqual(updated.metadata, { test: 'value' });
    });
  });
  
  describe('DELETE /users/{id}', () => {
    it('should soft delete user', async () => {
      const deleted = await testClient.users.delete(createdUserId);
      assert.strictEqual(deleted.status, 'deleted');
      
      // Verify user is deleted
      try {
        await testClient.users.get(createdUserId);
        assert.fail('Should have thrown 404 error');
      } catch (error) {
        assert.strictEqual(error.status, 404);
      }
    });
  });
});
```

**Pagination Tests:**

```javascript
// test/pagination.test.js
const assert = require('assert');
const { testClient } = require('./setup');

describe('Pagination', function() {
  this.timeout(10000);
  
  it('should paginate through results', async () => {
    let cursor = null;
    let pageCount = 0;
    let totalUsers = 0;
    
    do {
      const response = await testClient.users.list({
        cursor,
        limit: 10
      });
      
      pageCount++;
      totalUsers += response.data.length;
      
      assert(response.data.length <= 10, 'Page size should not exceed limit');
      assert(response.pagination, 'Response should have pagination');
      
      cursor = response.pagination.has_more ? response.pagination.cursor : null;
      
      // Safety limit
      if (pageCount > 100) {
        assert.fail('Too many pages, possible infinite loop');
      }
    } while (cursor);
    
    console.log(`Paginated through ${pageCount} pages, ${totalUsers} total users`);
  });
  
  it('should handle cursor expiration gracefully', async () => {
    const expiredCursor = 'eyJleHBpcmVkIjp0cnVlfQ==';
    
    try {
      await testClient.users.list({ cursor: expiredCursor });
      assert.fail('Should have thrown error for expired cursor');
    } catch (error) {
      assert.strictEqual(error.status, 400);
      assert(error.detail.includes('cursor'));
    }
  });
});
```

**Rate Limiting Tests:**

```javascript
// test/rate-limiting.test.js
const assert = require('assert');
const { testClient } = require('./setup');

describe('Rate Limiting', function() {
  this.timeout(30000);
  
  it('should respect rate limits', async () => {
    const requests = [];
    let rateLimitHit = false;
    
    // Make many requests quickly
    for (let i = 0; i < 150; i++) {
      requests.push(
        testClient.users.list({ limit: 1 })
          .catch(error => {
            if (error.status === 429) {
              rateLimitHit = true;
              assert(error.retry_after, 'Should provide retry_after');
            }
            return null;
          })
      );
    }
    
    await Promise.all(requests);
    
    // Rate limit should be hit for free tier (100 req/min)
    assert(rateLimitHit, 'Rate limit should have been hit');
  });
  
  it('should include rate limit headers', async () => {
    const response = await testClient.users.list({ limit: 1 });
    
    // SDK should expose rate limit info
    assert(response.rateLimit, 'Response should include rate limit info');
    assert.strictEqual(typeof response.rateLimit.limit, 'number');
    assert.strictEqual(typeof response.rateLimit.remaining, 'number');
    assert.strictEqual(typeof response.rateLimit.reset, 'number');
  });
});
```

---

## Load Testing

### Using Artillery

**Installation:**

```bash
npm install -g artillery
```

**Configuration:**

```yaml
# load-test.yml
config:
  target: "https://api.example.com/v2"
  phases:
    - duration: 60
      arrivalRate: 10
      name: "Warm up"
    - duration: 300
      arrivalRate: 50
      name: "Sustained load"
    - duration: 120
      arrivalRate: 100
      name: "Spike test"
  http:
    timeout: 10
  variables:
    client_id: "{{ $processEnvironment.CLIENT_ID }}"
    client_secret: "{{ $processEnvironment.CLIENT_SECRET }}"

scenarios:
  - name: "User operations"
    weight: 70
    flow:
      - post:
          url: "/auth/token"
          json:
            client_id: "{{ client_id }}"
            client_secret: "{{ client_secret }}"
            grant_type: "client_credentials"
          capture:
            - json: "$.access_token"
              as: "token"
      - get:
          url: "/users"
          headers:
            Authorization: "Bearer {{ token }}"
          qs:
            limit: 50
      - think: 2
      - post:
          url: "/users/search"
          headers:
            Authorization: "Bearer {{ token }}"
          json:
            query: "test"
            limit: 20
  
  - name: "Project operations"
    weight: 20
    flow:
      - post:
          url: "/auth/token"
          json:
            client_id: "{{ client_id }}"
            client_secret: "{{ client_secret }}"
            grant_type: "client_credentials"
          capture:
            - json: "$.access_token"
              as: "token"
      - get:
          url: "/projects"
          headers:
            Authorization: "Bearer {{ token }}"
          qs:
            limit: 25
  
  - name: "File operations"
    weight: 10
    flow:
      - post:
          url: "/auth/token"
          json:
            client_id: "{{ client_id }}"
            client_secret: "{{ client_secret }}"
            grant_type: "client_credentials"
          capture:
            - json: "$.access_token"
              as: "token"
      - get:
          url: "/files"
          headers:
            Authorization: "Bearer {{ token }}"
```

**Run Load Test:**

```bash
artillery run load-test.yml
```

**Expected Output:**

```
Summary report:
  scenarios.completed: 25000
  scenarios.created: 25000
  http.codes.200: 24500
  http.codes.201: 450
  http.codes.429: 50
  http.request_rate: 83/sec
  http.response_time:
    min: 45
    max: 823
    median: 123
    p95: 287
    p99: 456
```

### Using k6

**Installation:**

```bash
brew install k6  # macOS
# or
wget https://github.com/grafana/k6/releases/download/v0.45.0/k6-v0.45.0-linux-amd64.tar.gz
tar -xzf k6-v0.45.0-linux-amd64.tar.gz
```

**Load Test Script:**

```javascript
// load-test.js
import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate } from 'k6/metrics';

const errorRate = new Rate('errors');

export const options = {
  stages: [
    { duration: '1m', target: 50 },   // Ramp up
    { duration: '5m', target: 50 },   // Sustained load
    { duration: '2m', target: 100 },  // Spike
    { duration: '2m', target: 50 },   // Scale down
    { duration: '1m', target: 0 },    // Ramp down
  ],
  thresholds: {
    'http_req_duration': ['p(95)<500', 'p(99)<1000'],
    'http_req_failed': ['rate<0.01'],
    'errors': ['rate<0.05'],
  },
};

const BASE_URL = 'https://api.example.com/v2';
const CLIENT_ID = __ENV.CLIENT_ID;
const CLIENT_SECRET = __ENV.CLIENT_SECRET;

function authenticate() {
  const response = http.post(`${BASE_URL.replace('/v2', '')}/auth/token`, 
    JSON.stringify({
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      grant_type: 'client_credentials'
    }),
    {
      headers: { 'Content-Type': 'application/json' }
    }
  );
  
  check(response, {
    'auth status is 200': (r) => r.status === 200,
    'auth has token': (r) => r.json('access_token') !== undefined
  });
  
  return response.json('access_token');
}

export default function () {
  const token = authenticate();
  
  // List users
  let response = http.get(`${BASE_URL}/users?limit=50`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  
  const success = check(response, {
    'list users status is 200': (r) => r.status === 200,
    'list users has data': (r) => r.json('data') !== undefined,
    'list users response time < 500ms': (r) => r.timings.duration < 500
  });
  
  errorRate.add(!success);
  
  sleep(1);
  
  // Search users
  response = http.post(`${BASE_URL}/users/search`,
    JSON.stringify({ query: 'test', limit: 20 }),
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    }
  );
  
  check(response, {
    'search status is 200': (r) => r.status === 200
  });
  
  sleep(2);
}
```

**Run k6 Test:**

```bash
k6 run load-test.js
```

---

## Contract Testing

### Using Pact

**Consumer Test (Frontend):**

```javascript
// consumer.test.js
const { Pact } = require('@pact-foundation/pact');
const { ApiClient } = require('@example/api-sdk');

const provider = new Pact({
  consumer: 'WebApp',
  provider: 'APIv2',
  port: 8080,
  log: './logs/pact.log',
  dir: './pacts'
});

describe('API v2 Pact', () => {
  before(() => provider.setup());
  afterEach(() => provider.verify());
  after(() => provider.finalize());
  
  describe('GET /users', () => {
    before(async () => {
      await provider.addInteraction({
        state: 'users exist',
        uponReceiving: 'a request for users',
        withRequest: {
          method: 'GET',
          path: '/v2/users',
          query: { limit: '10' },
          headers: {
            'Authorization': 'Bearer token123'
          }
        },
        willRespondWith: {
          status: 200,
          headers: {
            'Content-Type': 'application/json'
          },
          body: {
            data: [
              {
                id: 'usr_123',
                email: 'user@example.com',
                first_name: 'John',
                last_name: 'Doe'
              }
            ],
            pagination: {
              cursor: 'abc123',
              has_more: false,
              total_count: 1
            }
          }
        }
      });
    });
    
    it('returns users', async () => {
      const client = new ApiClient({
        baseUrl: 'http://localhost:8080/v2',
        token: 'token123'
      });
      
      const response = await client.users.list({ limit: 10 });
      
      expect(response.data).toHaveLength(1);
      expect(response.data[0].id).toBe('usr_123');
      expect(response.pagination.has_more).toBe(false);
    });
  });
});
```

**Provider Verification:**

```javascript
// provider.test.js
const { Verifier } = require('@pact-foundation/pact');

describe('Pact Verification', () => {
  it('should validate the expectations of WebApp', () => {
    return new Verifier({
      provider: 'APIv2',
      providerBaseUrl: 'https://api-test.example.com',
      pactUrls: ['./pacts/webapp-apiv2.json'],
      stateHandlers: {
        'users exist': () => {
          // Set up test data
          return Promise.resolve('Users created');
        }
      }
    }).verifyProvider();
  });
});
```

---

## End-to-End Testing

### Using Playwright

```javascript
// e2e/user-workflow.test.js
const { test, expect } = require('@playwright/test');

test.describe('User Management Workflow', () => {
  let apiContext;
  let accessToken;
  
  test.beforeAll(async ({ playwright }) => {
    apiContext = await playwright.request.newContext({
      baseURL: 'https://api.example.com'
    });
    
    // Authenticate
    const authResponse = await apiContext.post('/auth/token', {
      data: {
        client_id: process.env.CLIENT_ID,
        client_secret: process.env.CLIENT_SECRET,
        grant_type: 'client_credentials'
      }
    });
    
    const authData = await authResponse.json();
    accessToken = authData.access_token;
  });
  
  test('complete user lifecycle', async () => {
    // Create user
    const createResponse = await apiContext.post('/v2/users', {
      headers: {
        'Authorization': `Bearer ${accessToken}`
      },
      data: {
        email: `test-${Date.now()}@test.example.com`,
        first_name: 'Test',
        last_name: 'User',
        password: 'TestP@ssw0rd123!',
        role: 'member'
      }
    });
    
    expect(createResponse.ok()).toBeTruthy();
    const user = await createResponse.json();
    expect(user.id).toBeTruthy();
    
    const userId = user.id;
    
    // Get user
    const getResponse = await apiContext.get(`/v2/users/${userId}`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`
      }
    });
    
    expect(getResponse.ok()).toBeTruthy();
    const fetchedUser = await getResponse.json();
    expect(fetchedUser.id).toBe(userId);
    
    // Update user
    const updateResponse = await apiContext.patch(`/v2/users/${userId}`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`
      },
      data: {
        display_name: 'Updated Test User',
        metadata: { test: 'value' }
      }
    });
    
    expect(updateResponse.ok()).toBeTruthy();
    const updatedUser = await updateResponse.json();
    expect(updatedUser.display_name).toBe('Updated Test User');
    
    // Delete user
    const deleteResponse = await apiContext.delete(`/v2/users/${userId}`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`
      }
    });
    
    expect(deleteResponse.ok()).toBeTruthy();
    
    // Verify deletion
    const verifyResponse = await apiContext.get(`/v2/users/${userId}`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`
      }
    });
    
    expect(verifyResponse.status()).toBe(404);
  });
  
  test.afterAll(async () => {
    await apiContext.dispose();
  });
});
```

---

## Performance Benchmarking

### Response Time Benchmarks

**Target Metrics (p95):**

| Endpoint | Response Time | Notes |
|----------|---------------|-------|
| `GET /users` | <150ms | Without filters |
| `GET /users/{id}` | <50ms | Cached |
| `POST /users` | <200ms | Includes validation |
| `POST /users/search` | <300ms | Full-text search |
| `POST /users/bulk` | <2000ms | 100 users |
| `GET /projects` | <150ms | Without filters |
| `GET /tasks` | <150ms | Without filters |
| `POST /files/upload` | <5000ms | 10MB file |
| `GET /files/{id}/download` | <1000ms | 10MB file from CDN |
| `POST /analytics/events` | <100ms | Async processing |
| `GET /search/global` | <400ms | Cross-resource search |

### Benchmark Script

```javascript
// benchmark.js
const { ApiClient } = require('@example/api-sdk');
const Table = require('cli-table3');

const client = new ApiClient({
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET
});

async function benchmark(name, fn, iterations = 100) {
  const times = [];
  
  for (let i = 0; i < iterations; i++) {
    const start = Date.now();
    await fn();
    times.push(Date.now() - start);
  }
  
  times.sort((a, b) => a - b);
  
  return {
    name,
    min: times[0],
    max: times[times.length - 1],
    avg: times.reduce((a, b) => a + b) / times.length,
    p50: times[Math.floor(times.length * 0.5)],
    p95: times[Math.floor(times.length * 0.95)],
    p99: times[Math.floor(times.length * 0.99)]
  };
}

async function runBenchmarks() {
  console.log('Running benchmarks...\n');
  
  const results = [];
  
  results.push(await benchmark('GET /users', 
    () => client.users.list({ limit: 50 })));
  
  results.push(await benchmark('GET /users/{id}',
    async () => {
      const users = await client.users.list({ limit: 1 });
      if (users.data.length > 0) {
        await client.users.get(users.data[0].id);
      }
    }));
  
  results.push(await benchmark('POST /users/search',
    () => client.users.search({ query: 'test', limit: 20 })));
  
  results.push(await benchmark('GET /projects',
    () => client.projects.list({ limit: 25 })));
  
  results.push(await benchmark('GET /tasks',
    () => client.tasks.list({ limit: 50 })));
  
  // Display results
  const table = new Table({
    head: ['Endpoint', 'Min', 'Avg', 'P50', 'P95', 'P99', 'Max'],
    colWidths: [30, 10, 10, 10, 10, 10, 10]
  });
  
  results.forEach(r => {
    table.push([
      r.name,
      `${r.min}ms`,
      `${Math.round(r.avg)}ms`,
      `${r.p50}ms`,
      `${r.p95}ms`,
      `${r.p99}ms`,
      `${r.max}ms`
    ]);
  });
  
  console.log(table.toString());
}

runBenchmarks().catch(console.error);
```

**Run Benchmarks:**

```bash
node benchmark.js
```

**Expected Output:**

```
┌────────────────────────────┬────────┬────────┬────────┬────────┬────────┬────────┐
│ Endpoint                   │ Min    │ Avg    │ P50    │ P95    │ P99    │ Max    │
├────────────────────────────┼────────┼────────┼────────┼────────┼────────┼────────┤
│ GET /users                 │ 85ms   │ 112ms  │ 108ms  │ 142ms  │ 187ms  │ 234ms  │
├────────────────────────────┼────────┼────────┼────────┼────────┼────────┼────────┤
│ GET /users/{id}            │ 23ms   │ 37ms   │ 35ms   │ 48ms   │ 62ms   │ 89ms   │
├────────────────────────────┼────────┼────────┼────────┼────────┼────────┼────────┤
│ POST /users/search         │ 145ms  │ 213ms  │ 201ms  │ 287ms  │ 345ms  │ 412ms  │
├────────────────────────────┼────────┼────────┼────────┼────────┼────────┼────────┤
│ GET /projects              │ 92ms   │ 118ms  │ 115ms  │ 149ms  │ 178ms  │ 201ms  │
├────────────────────────────┼────────┼────────┼────────┼────────┼────────┼────────┤
│ GET /tasks                 │ 87ms   │ 115ms  │ 111ms  │ 145ms  │ 189ms  │ 223ms  │
└────────────────────────────┴────────┴────────┴────────┴────────┴────────┴────────┘
```

---

# Additional Resources

## API Status and Uptime

**Public Status Page:** https://status.example.com

**Real-time Metrics:**
- Current uptime percentage
- Response time graphs (hourly, daily, monthly)
- Incident history and postmortems
- Scheduled maintenance calendar

**Subscribe to Updates:**
- Email notifications
- SMS alerts (for critical incidents)
- Slack integration
- RSS feed

**Historical Uptime:**

| Period | Uptime |
|--------|--------|
| Last 7 days | 100.00% |
| Last 30 days | 99.98% |
| Last 90 days | 99.97% |
| Last 365 days | 99.96% |

## Developer Portal

**URL:** https://developers.example.com

**Features:**
- API credentials management
- Usage analytics and quotas
- Webhook configuration
- OAuth app registration
- Billing and subscription management
- Support ticket system

**Interactive Documentation:**
- Try API calls directly in browser
- Code generation in 5 languages
- Request/response examples
- Error code reference

## Community and Support

**Support Channels:**

| Channel | Response Time | Availability |
|---------|---------------|--------------|
| Email | <24 hours | 24/7 |
| Live Chat | <5 minutes | Mon-Fri 9am-5pm PST |
| Phone | Immediate | Enterprise only |
| Community Forum | Varies | 24/7 |

**Support Email:** api-support@example.com

**Enterprise Support:** enterprise-support@example.com

**Community Forum:** https://community.example.com

**GitHub:** https://github.com/example/api-sdk-*

**Stack Overflow:** Tag with `example-api-v2`

## SDK Repositories

**Official SDKs:**

- Node.js: https://github.com/example/api-sdk-node
- Python: https://github.com/example/api-sdk-python
- Ruby: https://github.com/example/api-sdk-ruby
- Go: https://github.com/example/api-sdk-go
- Java: https://github.com/example/api-sdk-java

**Community SDKs:**

- PHP: https://github.com/example-community/php-sdk
- C#: https://github.com/example-community/csharp-sdk
- Rust: https://github.com/example-community/rust-sdk

## Changelog and Release Notes

Subscribe to release notifications:
- GitHub Releases
- Developer newsletter
- RSS feed: https://api.example.com/changelog.rss

**Latest Releases:**
- v2.0.0 (2026-03-15) - Major version release
- v1.9.2 (2026-02-28) - Security fixes
- v1.9.1 (2026-02-15) - Bug fixes
- v1.9.0 (2026-02-01) - Feature additions

## Migration Assistance

**Free Migration Support:**
- 1-hour consultation call
- Code review of migration PR
- Testing environment access

**Premium Migration Services:**
- Dedicated migration engineer
- Custom migration scripts
- Performance optimization
- Training for development team

**Contact:** migrations@example.com

---

# Appendix

## HTTP Status Codes

| Code | Meaning | When Used |
|------|---------|-----------|
| 200 | OK | Successful GET, PATCH, DELETE (soft delete) |
| 201 | Created | Successful POST (resource created) |
| 204 | No Content | Successful DELETE (hard delete) |
| 400 | Bad Request | Validation errors, malformed request |
| 401 | Unauthorized | Missing or invalid authentication |
| 403 | Forbidden | Valid auth but insufficient permissions |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Resource conflict (e.g., duplicate email) |
| 422 | Unprocessable Entity | Semantic errors in request |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Unexpected server error |
| 502 | Bad Gateway | Upstream service error |
| 503 | Service Unavailable | Temporary outage, maintenance |
| 504 | Gateway Timeout | Upstream service timeout |

## Common Error Types

| Type | Description |
|------|-------------|
| `validation_error` | Request data failed validation |
| `authentication_error` | Invalid or expired credentials |
| `authorization_error` | Insufficient permissions |
| `not_found_error` | Resource not found |
| `rate_limit_error` | Rate limit exceeded |
| `server_error` | Internal server error |

## Reserved Field Names

Do not use these field names in custom metadata:

- `id`
- `type`
- `created_at`
- `updated_at`
- `deleted_at`
- `_internal`
- `__proto__`
- `constructor`

## Glossary

**API Key:** Legacy authentication method (v1 only)

**Bearer Token:** Authentication method using JWT in Authorization header

**Cursor:** Opaque pagination token for navigating result sets

**IETF:** Internet Engineering Task Force

**JWT:** JSON Web Token

**OAuth 2.0:** Industry-standard authorization framework

**PKCE:** Proof Key for Code Exchange (OAuth extension)

**Rate Limit:** Maximum number of requests allowed per time window

**Refresh Token:** Long-lived token for obtaining new access tokens

**RFC 7807:** Problem Details for HTTP APIs standard

**Scope:** Permission granted to an access token

**Soft Delete:** Marking resource as deleted without permanent removal

**TLS:** Transport Layer Security (encryption protocol)

**Webhook:** HTTP callback for event notifications


---

# Extended Language-Specific Migration Examples

## Ruby Migration - Complete Examples

### Complete Rails Integration

**Before (v1 with Rails):**

```ruby
# app/services/api_service.rb (v1)
class ApiService
  BASE_URL = 'https://api.example.com/v1'
  
  def initialize
    @api_key = Rails.application.credentials.api_key
  end
  
  def list_users(page: 1, per_page: 50)
    response = HTTParty.get(
      "#{BASE_URL}/users",
      query: { page: page, per_page: per_page },
      headers: { 'X-API-Key' => @api_key }
    )
    
    JSON.parse(response.body)['items']
  end
  
  def create_user(name:, email:, password:)
    response = HTTParty.post(
      "#{BASE_URL}/users",
      body: { name: name, email: email, password: password }.to_json,
      headers: {
        'X-API-Key' => @api_key,
        'Content-Type' => 'application/json'
      }
    )
    
    JSON.parse(response.body)
  end
  
  def update_user(id, attributes)
    response = HTTParty.put(
      "#{BASE_URL}/users/#{id}",
      body: attributes.to_json,
      headers: {
        'X-API-Key' => @api_key,
        'Content-Type' => 'application/json'
      }
    )
    
    JSON.parse(response.body)
  end
end
```

**After (v2 with Rails):**

```ruby
# app/services/api_service_v2.rb
require 'example_api_sdk'

class ApiServiceV2
  def initialize
    @client = ExampleApiSdk::Client.new(
      client_id: Rails.application.credentials.dig(:api_v2, :client_id),
      client_secret: Rails.application.credentials.dig(:api_v2, :client_secret),
      logger: Rails.logger
    )
  end
  
  def list_users(limit: 50, cursor: nil)
    response = @client.users.list(
      limit: limit,
      cursor: cursor
    )
    
    {
      users: response.data.map { |u| format_user(u) },
      next_cursor: response.pagination.has_more ? response.pagination.cursor : nil,
      total: response.pagination.total_count
    }
  end
  
  def create_user(first_name:, last_name:, email:, password:, role: 'member')
    user = @client.users.create(
      first_name: first_name,
      last_name: last_name,
      email: email,
      password: password,
      role: role
    )
    
    format_user(user)
  rescue ExampleApiSdk::ValidationError => e
    Rails.logger.error("User creation failed: #{e.invalid_fields}")
    raise ActiveRecord::RecordInvalid.new(build_validation_errors(e))
  rescue ExampleApiSdk::ApiError => e
    Rails.logger.error("API error: #{e.status} #{e.message}")
    raise
  end
  
  def update_user(id, attributes)
    # Map Rails attributes to API v2 format
    api_attributes = {}
    api_attributes[:first_name] = attributes[:first_name] if attributes[:first_name]
    api_attributes[:last_name] = attributes[:last_name] if attributes[:last_name]
    api_attributes[:display_name] = attributes[:display_name] if attributes[:display_name]
    api_attributes[:metadata] = attributes[:metadata] if attributes[:metadata]
    
    user = @client.users.update(id, api_attributes)
    format_user(user)
  end
  
  def all_users
    users = []
    cursor = nil
    
    loop do
      response = @client.users.list(cursor: cursor, limit: 100)
      users.concat(response.data.map { |u| format_user(u) })
      
      break unless response.pagination.has_more
      cursor = response.pagination.cursor
    end
    
    users
  end
  
  private
  
  def format_user(api_user)
    {
      id: api_user.id,
      email: api_user.email,
      first_name: api_user.first_name,
      last_name: api_user.last_name,
      display_name: api_user.display_name,
      role: api_user.role,
      created_at: Time.parse(api_user.created_at),
      updated_at: Time.parse(api_user.updated_at)
    }
  end
  
  def build_validation_errors(sdk_error)
    errors = ActiveModel::Errors.new(User.new)
    
    sdk_error.invalid_fields.each do |field_error|
      errors.add(field_error[:field], field_error[:message])
    end
    
    errors
  end
end
```

**ActiveJob Integration:**

```ruby
# app/jobs/sync_users_job.rb
class SyncUsersJob < ApplicationJob
  queue_as :default
  
  def perform
    api_service = ApiServiceV2.new
    
    cursor = nil
    synced_count = 0
    
    loop do
      result = api_service.list_users(limit: 100, cursor: cursor)
      
      result[:users].each do |api_user|
        User.find_or_initialize_by(id: api_user[:id]).tap do |user|
          user.email = api_user[:email]
          user.first_name = api_user[:first_name]
          user.last_name = api_user[:last_name]
          user.display_name = api_user[:display_name]
          user.role = api_user[:role]
          user.save!
        end
        
        synced_count += 1
      end
      
      break unless result[:next_cursor]
      cursor = result[:next_cursor]
    end
    
    Rails.logger.info("Synced #{synced_count} users from API v2")
  end
end
```

**Webhook Controller:**

```ruby
# app/controllers/webhooks_controller.rb
class WebhooksController < ApplicationController
  skip_before_action :verify_authenticity_token
  
  def api_v2
    unless verify_webhook_signature
      render json: { error: 'Invalid signature' }, status: :unauthorized
      return
    end
    
    event_type = params[:event]
    event_data = params[:data]
    
    case event_type
    when 'user.created'
      handle_user_created(event_data)
    when 'user.updated'
      handle_user_updated(event_data)
    when 'user.deleted'
      handle_user_deleted(event_data)
    when 'task.completed'
      handle_task_completed(event_data)
    else
      Rails.logger.warn("Unknown webhook event: #{event_type}")
    end
    
    head :ok
  end
  
  private
  
  def verify_webhook_signature
    signature = request.headers['X-Webhook-Signature']
    secret = Rails.application.credentials.dig(:api_v2, :webhook_secret)
    
    ExampleApiSdk::Webhooks.verify_signature(
      request.raw_post,
      signature,
      secret
    )
  end
  
  def handle_user_created(data)
    User.create!(
      id: data[:id],
      email: data[:email],
      first_name: data[:first_name],
      last_name: data[:last_name],
      role: data[:role]
    )
  rescue ActiveRecord::RecordNotUnique
    Rails.logger.warn("User #{data[:id]} already exists")
  end
  
  def handle_user_updated(data)
    user = User.find_by(id: data[:id])
    return unless user
    
    user.update!(
      email: data[:email],
      first_name: data[:first_name],
      last_name: data[:last_name],
      display_name: data[:display_name]
    )
  end
  
  def handle_user_deleted(data)
    User.find_by(id: data[:id])&.destroy
  end
  
  def handle_task_completed(data)
    task = Task.find_by(id: data[:id])
    return unless task
    
    task.update!(status: 'completed', completed_at: Time.current)
    TaskCompletionNotificationJob.perform_later(task.id)
  end
end
```

**RSpec Tests:**

```ruby
# spec/services/api_service_v2_spec.rb
require 'rails_helper'
require 'webmock/rspec'

RSpec.describe ApiServiceV2 do
  let(:client_id) { 'test_client_id' }
  let(:client_secret) { 'test_client_secret' }
  let(:access_token) { 'test_access_token' }
  
  before do
    allow(Rails.application.credentials).to receive(:dig)
      .with(:api_v2, :client_id).and_return(client_id)
    allow(Rails.application.credentials).to receive(:dig)
      .with(:api_v2, :client_secret).and_return(client_secret)
    
    # Mock authentication
    stub_request(:post, 'https://api.example.com/auth/token')
      .with(body: hash_including(
        client_id: client_id,
        client_secret: client_secret,
        grant_type: 'client_credentials'
      ))
      .to_return(
        status: 200,
        body: {
          access_token: access_token,
          token_type: 'Bearer',
          expires_in: 3600
        }.to_json,
        headers: { 'Content-Type' => 'application/json' }
      )
  end
  
  describe '#list_users' do
    it 'returns formatted users with pagination' do
      stub_request(:get, 'https://api.example.com/v2/users')
        .with(query: { limit: 50 })
        .to_return(
          status: 200,
          body: {
            data: [
              {
                id: 'usr_123',
                email: 'user@example.com',
                first_name: 'John',
                last_name: 'Doe',
                display_name: 'John D.',
                role: 'admin',
                created_at: '2026-01-01T00:00:00Z',
                updated_at: '2026-01-01T00:00:00Z'
              }
            ],
            pagination: {
              cursor: 'abc123',
              has_more: true,
              total_count: 100
            }
          }.to_json,
          headers: { 'Content-Type' => 'application/json' }
        )
      
      service = ApiServiceV2.new
      result = service.list_users(limit: 50)
      
      expect(result[:users]).to be_an(Array)
      expect(result[:users].length).to eq(1)
      expect(result[:users].first[:id]).to eq('usr_123')
      expect(result[:users].first[:email]).to eq('user@example.com')
      expect(result[:next_cursor]).to eq('abc123')
      expect(result[:total]).to eq(100)
    end
  end
  
  describe '#create_user' do
    it 'creates a user and returns formatted data' do
      stub_request(:post, 'https://api.example.com/v2/users')
        .with(
          body: hash_including(
            email: 'newuser@example.com',
            first_name: 'Jane',
            last_name: 'Smith'
          )
        )
        .to_return(
          status: 201,
          body: {
            id: 'usr_456',
            email: 'newuser@example.com',
            first_name: 'Jane',
            last_name: 'Smith',
            display_name: 'Jane Smith',
            role: 'member',
            created_at: '2026-03-16T00:00:00Z',
            updated_at: '2026-03-16T00:00:00Z'
          }.to_json,
          headers: { 'Content-Type' => 'application/json' }
        )
      
      service = ApiServiceV2.new
      user = service.create_user(
        first_name: 'Jane',
        last_name: 'Smith',
        email: 'newuser@example.com',
        password: 'SecureP@ss123!'
      )
      
      expect(user[:id]).to eq('usr_456')
      expect(user[:email]).to eq('newuser@example.com')
      expect(user[:first_name]).to eq('Jane')
    end
    
    it 'handles validation errors' do
      stub_request(:post, 'https://api.example.com/v2/users')
        .to_return(
          status: 400,
          body: {
            type: 'validation_error',
            title: 'Validation Failed',
            status: 400,
            detail: 'Request validation failed',
            instance: '/v2/users',
            invalid_fields: [
              { field: 'email', message: 'Email already exists' }
            ]
          }.to_json,
          headers: { 'Content-Type' => 'application/json' }
        )
      
      service = ApiServiceV2.new
      
      expect {
        service.create_user(
          first_name: 'Jane',
          last_name: 'Smith',
          email: 'duplicate@example.com',
          password: 'SecureP@ss123!'
        )
      }.to raise_error(ActiveRecord::RecordInvalid)
    end
  end
end
```

---

## Go Migration - Complete Examples

### Complete Go Application Integration

**Before (v1):**

```go
// api/client_v1.go
package api

import (
    "bytes"
    "encoding/json"
    "fmt"
    "io"
    "net/http"
    "time"
)

type ClientV1 struct {
    baseURL string
    apiKey  string
    client  *http.Client
}

type UserV1 struct {
    ID        string    `json:"id"`
    Name      string    `json:"name"`
    Email     string    `json:"email"`
    CreatedAt time.Time `json:"created_at"`
}

type UserListResponseV1 struct {
    Items      []UserV1 `json:"items"`
    Page       int      `json:"page"`
    PerPage    int      `json:"per_page"`
    TotalPages int      `json:"total_pages"`
    Total      int      `json:"total"`
}

func NewClientV1(apiKey string) *ClientV1 {
    return &ClientV1{
        baseURL: "https://api.example.com/v1",
        apiKey:  apiKey,
        client: &http.Client{
            Timeout: 30 * time.Second,
        },
    }
}

func (c *ClientV1) doRequest(method, path string, body interface{}) (*http.Response, error) {
    var reqBody io.Reader
    
    if body != nil {
        jsonData, err := json.Marshal(body)
        if err != nil {
            return nil, err
        }
        reqBody = bytes.NewBuffer(jsonData)
    }
    
    req, err := http.NewRequest(method, c.baseURL+path, reqBody)
    if err != nil {
        return nil, err
    }
    
    req.Header.Set("X-API-Key", c.apiKey)
    req.Header.Set("Content-Type", "application/json")
    
    return c.client.Do(req)
}

func (c *ClientV1) ListUsers(page, perPage int) (*UserListResponseV1, error) {
    path := fmt.Sprintf("/users?page=%d&per_page=%d", page, perPage)
    resp, err := c.doRequest("GET", path, nil)
    if err != nil {
        return nil, err
    }
    defer resp.Body.Close()
    
    if resp.StatusCode != 200 {
        return nil, fmt.Errorf("API error: %d", resp.StatusCode)
    }
    
    var result UserListResponseV1
    if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
        return nil, err
    }
    
    return &result, nil
}

func (c *ClientV1) CreateUser(name, email, password string) (*UserV1, error) {
    body := map[string]string{
        "name":     name,
        "email":    email,
        "password": password,
    }
    
    resp, err := c.doRequest("POST", "/users", body)
    if err != nil {
        return nil, err
    }
    defer resp.Body.Close()
    
    if resp.StatusCode != 201 {
        return nil, fmt.Errorf("API error: %d", resp.StatusCode)
    }
    
    var user UserV1
    if err := json.NewDecoder(resp.Body).Decode(&user); err != nil {
        return nil, err
    }
    
    return &user, nil
}
```

**After (v2):**

```go
// api/client_v2.go
package api

import (
    "context"
    "fmt"
    "log"
    
    examplesdk "github.com/example/api-sdk-go"
)

type ClientV2 struct {
    sdk *examplesdk.Client
}

type User struct {
    ID          string
    Email       string
    FirstName   string
    LastName    string
    DisplayName string
    Role        string
    CreatedAt   string
    UpdatedAt   string
}

func NewClientV2(clientID, clientSecret string) (*ClientV2, error) {
    sdk := examplesdk.NewClient(
        examplesdk.WithClientCredentials(clientID, clientSecret),
        examplesdk.WithLogger(log.Default()),
    )
    
    return &ClientV2{sdk: sdk}, nil
}

func (c *ClientV2) ListUsers(ctx context.Context, limit int, cursor *string) ([]User, *string, error) {
    params := &examplesdk.UserListParams{
        Limit:  limit,
        Cursor: cursor,
    }
    
    response, err := c.sdk.Users.List(ctx, params)
    if err != nil {
        return nil, nil, fmt.Errorf("list users: %w", err)
    }
    
    users := make([]User, len(response.Data))
    for i, u := range response.Data {
        users[i] = User{
            ID:          u.ID,
            Email:       u.Email,
            FirstName:   u.FirstName,
            LastName:    u.LastName,
            DisplayName: u.DisplayName,
            Role:        u.Role,
            CreatedAt:   u.CreatedAt,
            UpdatedAt:   u.UpdatedAt,
        }
    }
    
    var nextCursor *string
    if response.Pagination.HasMore {
        nextCursor = &response.Pagination.Cursor
    }
    
    return users, nextCursor, nil
}

func (c *ClientV2) ListAllUsers(ctx context.Context) ([]User, error) {
    var allUsers []User
    var cursor *string
    
    for {
        users, nextCursor, err := c.ListUsers(ctx, 100, cursor)
        if err != nil {
            return nil, err
        }
        
        allUsers = append(allUsers, users...)
        
        if nextCursor == nil {
            break
        }
        
        cursor = nextCursor
    }
    
    return allUsers, nil
}

func (c *ClientV2) CreateUser(ctx context.Context, firstName, lastName, email, password string) (*User, error) {
    params := &examplesdk.UserCreateParams{
        FirstName: firstName,
        LastName:  lastName,
        Email:     email,
        Password:  password,
        Role:      "member",
    }
    
    u, err := c.sdk.Users.Create(ctx, params)
    if err != nil {
        // Handle specific error types
        if validationErr, ok := err.(*examplesdk.ValidationError); ok {
            return nil, fmt.Errorf("validation failed: %v", validationErr.InvalidFields)
        }
        return nil, fmt.Errorf("create user: %w", err)
    }
    
    return &User{
        ID:          u.ID,
        Email:       u.Email,
        FirstName:   u.FirstName,
        LastName:    u.LastName,
        DisplayName: u.DisplayName,
        Role:        u.Role,
        CreatedAt:   u.CreatedAt,
        UpdatedAt:   u.UpdatedAt,
    }, nil
}

func (c *ClientV2) UpdateUser(ctx context.Context, id string, updates map[string]interface{}) (*User, error) {
    params := &examplesdk.UserUpdateParams{}
    
    if displayName, ok := updates["display_name"].(string); ok {
        params.DisplayName = examplesdk.String(displayName)
    }
    
    if metadata, ok := updates["metadata"].(map[string]string); ok {
        params.Metadata = metadata
    }
    
    u, err := c.sdk.Users.Update(ctx, id, params)
    if err != nil {
        return nil, fmt.Errorf("update user: %w", err)
    }
    
    return &User{
        ID:          u.ID,
        Email:       u.Email,
        FirstName:   u.FirstName,
        LastName:    u.LastName,
        DisplayName: u.DisplayName,
        Role:        u.Role,
        CreatedAt:   u.CreatedAt,
        UpdatedAt:   u.UpdatedAt,
    }, nil
}

func (c *ClientV2) DeleteUser(ctx context.Context, id string, hardDelete bool) error {
    params := &examplesdk.UserDeleteParams{
        HardDelete: hardDelete,
    }
    
    if err := c.sdk.Users.Delete(ctx, id, params); err != nil {
        return fmt.Errorf("delete user: %w", err)
    }
    
    return nil
}

func (c *ClientV2) Close() error {
    return c.sdk.Close()
}
```

**HTTP Handler Example:**

```go
// handlers/users.go
package handlers

import (
    "context"
    "encoding/json"
    "net/http"
    "time"
    
    "myapp/api"
    "github.com/gorilla/mux"
)

type UserHandler struct {
    apiClient *api.ClientV2
}

func NewUserHandler(apiClient *api.ClientV2) *UserHandler {
    return &UserHandler{apiClient: apiClient}
}

func (h *UserHandler) ListUsers(w http.ResponseWriter, r *http.Request) {
    ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
    defer cancel()
    
    cursor := r.URL.Query().Get("cursor")
    var cursorPtr *string
    if cursor != "" {
        cursorPtr = &cursor
    }
    
    users, nextCursor, err := h.apiClient.ListUsers(ctx, 50, cursorPtr)
    if err != nil {
        http.Error(w, err.Error(), http.StatusInternalServerError)
        return
    }
    
    response := map[string]interface{}{
        "users":       users,
        "next_cursor": nextCursor,
    }
    
    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(response)
}

func (h *UserHandler) CreateUser(w http.ResponseWriter, r *http.Request) {
    ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
    defer cancel()
    
    var req struct {
        FirstName string `json:"first_name"`
        LastName  string `json:"last_name"`
        Email     string `json:"email"`
        Password  string `json:"password"`
    }
    
    if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
        http.Error(w, "Invalid request body", http.StatusBadRequest)
        return
    }
    
    user, err := h.apiClient.CreateUser(
        ctx,
        req.FirstName,
        req.LastName,
        req.Email,
        req.Password,
    )
    if err != nil {
        http.Error(w, err.Error(), http.StatusInternalServerError)
        return
    }
    
    w.Header().Set("Content-Type", "application/json")
    w.WriteStatus(http.StatusCreated)
    json.NewEncoder(w).Encode(user)
}

func (h *UserHandler) GetUser(w http.ResponseWriter, r *http.Request) {
    ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
    defer cancel()
    
    vars := mux.Vars(r)
    userID := vars["id"]
    
    user, err := h.apiClient.sdk.Users.Get(ctx, userID)
    if err != nil {
        if apiErr, ok := err.(*examplesdk.APIError); ok && apiErr.Status == 404 {
            http.Error(w, "User not found", http.StatusNotFound)
            return
        }
        http.Error(w, err.Error(), http.StatusInternalServerError)
        return
    }
    
    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(user)
}
```

**Main Application:**

```go
// main.go
package main

import (
    "context"
    "log"
    "net/http"
    "os"
    "os/signal"
    "syscall"
    "time"
    
    "myapp/api"
    "myapp/handlers"
    "github.com/gorilla/mux"
)

func main() {
    // Initialize API client
    apiClient, err := api.NewClientV2(
        os.Getenv("API_CLIENT_ID"),
        os.Getenv("API_CLIENT_SECRET"),
    )
    if err != nil {
        log.Fatal("Failed to create API client:", err)
    }
    defer apiClient.Close()
    
    // Initialize handlers
    userHandler := handlers.NewUserHandler(apiClient)
    
    // Setup routes
    router := mux.NewRouter()
    router.HandleFunc("/users", userHandler.ListUsers).Methods("GET")
    router.HandleFunc("/users", userHandler.CreateUser).Methods("POST")
    router.HandleFunc("/users/{id}", userHandler.GetUser).Methods("GET")
    
    // Create server
    srv := &http.Server{
        Addr:         ":8080",
        Handler:      router,
        ReadTimeout:  15 * time.Second,
        WriteTimeout: 15 * time.Second,
        IdleTimeout:  60 * time.Second,
    }
    
    // Start server in goroutine
    go func() {
        log.Println("Server starting on :8080")
        if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
            log.Fatal("Server failed:", err)
        }
    }()
    
    // Graceful shutdown
    quit := make(chan os.Signal, 1)
    signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
    <-quit
    
    log.Println("Server shutting down...")
    
    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()
    
    if err := srv.Shutdown(ctx); err != nil {
        log.Fatal("Server forced to shutdown:", err)
    }
    
    log.Println("Server stopped")
}
```

**Tests:**

```go
// api/client_v2_test.go
package api

import (
    "context"
    "testing"
    
    "github.com/stretchr/testify/assert"
    "github.com/stretchr/testify/require"
)

func TestClientV2_ListUsers(t *testing.T) {
    client, err := NewClientV2(
        os.Getenv("TEST_CLIENT_ID"),
        os.Getenv("TEST_CLIENT_SECRET"),
    )
    require.NoError(t, err)
    defer client.Close()
    
    ctx := context.Background()
    
    users, nextCursor, err := client.ListUsers(ctx, 10, nil)
    require.NoError(t, err)
    assert.NotNil(t, users)
    assert.LessOrEqual(t, len(users), 10)
    
    if len(users) > 0 {
        user := users[0]
        assert.NotEmpty(t, user.ID)
        assert.NotEmpty(t, user.Email)
        assert.NotEmpty(t, user.FirstName)
    }
}

func TestClientV2_CreateUser(t *testing.T) {
    client, err := NewClientV2(
        os.Getenv("TEST_CLIENT_ID"),
        os.Getenv("TEST_CLIENT_SECRET"),
    )
    require.NoError(t, err)
    defer client.Close()
    
    ctx := context.Background()
    
    user, err := client.CreateUser(
        ctx,
        "Test",
        "User",
        fmt.Sprintf("test-%d@example.com", time.Now().Unix()),
        "SecureP@ss123!",
    )
    require.NoError(t, err)
    assert.NotNil(t, user)
    assert.NotEmpty(t, user.ID)
    assert.Equal(t, "Test", user.FirstName)
    assert.Equal(t, "User", user.LastName)
    
    // Cleanup
    defer client.DeleteUser(ctx, user.ID, true)
}

func TestClientV2_Pagination(t *testing.T) {
    client, err := NewClientV2(
        os.Getenv("TEST_CLIENT_ID"),
        os.Getenv("TEST_CLIENT_SECRET"),
    )
    require.NoError(t, err)
    defer client.Close()
    
    ctx := context.Background()
    
    allUsers, err := client.ListAllUsers(ctx)
    require.NoError(t, err)
    assert.NotNil(t, allUsers)
    
    t.Logf("Total users: %d", len(allUsers))
}
```


---

# Java Migration - Complete Enterprise Examples

## Spring Boot Integration (v1 → v2)

### Before (v1 with Spring Boot):

```java
// src/main/java/com/example/config/ApiV1Config.java
package com.example.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;

@Configuration
public class ApiV1Config {
    
    @Value("${api.key}")
    private String apiKey;
    
    @Value("${api.base-url:https://api.example.com/v1}")
    private String baseUrl;
    
    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
    
    @Bean
    public ApiKeyInterceptor apiKeyInterceptor() {
        return new ApiKeyInterceptor(apiKey);
    }
}

// src/main/java/com/example/service/UserServiceV1.java
package com.example.service;

import com.example.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class UserServiceV1 {
    
    @Autowired
    private RestTemplate restTemplate;
    
    @Value("${api.base-url}")
    private String baseUrl;
    
    @Value("${api.key}")
    private String apiKey;
    
    public List<User> listUsers(int page, int perPage) {
        String url = baseUrl + "/users?page=" + page + "&per_page=" + perPage;
        
        HttpHeaders headers = new HttpHeaders();
        headers.set("X-API-Key", apiKey);
        
        HttpEntity<String> entity = new HttpEntity<>(headers);
        
        ResponseEntity<UserListResponse> response = restTemplate.exchange(
            url,
            HttpMethod.GET,
            entity,
            UserListResponse.class
        );
        
        return response.getBody().getItems();
    }
    
    public User createUser(String name, String email, String password) {
        String url = baseUrl + "/users";
        
        HttpHeaders headers = new HttpHeaders();
        headers.set("X-API-Key", apiKey);
        headers.setContentType(MediaType.APPLICATION_JSON);
        
        Map<String, String> body = new HashMap<>();
        body.put("name", name);
        body.put("email", email);
        body.put("password", password);
        
        HttpEntity<Map<String, String>> entity = new HttpEntity<>(body, headers);
        
        ResponseEntity<User> response = restTemplate.exchange(
            url,
            HttpMethod.POST,
            entity,
            User.class
        );
        
        return response.getBody();
    }
    
    public User updateUser(String id, Map<String, Object> updates) {
        String url = baseUrl + "/users/" + id;
        
        HttpHeaders headers = new HttpHeaders();
        headers.set("X-API-Key", apiKey);
        headers.setContentType(MediaType.APPLICATION_JSON);
        
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(updates, headers);
        
        ResponseEntity<User> response = restTemplate.exchange(
            url,
            HttpMethod.PUT,
            entity,
            User.class
        );
        
        return response.getBody();
    }
    
    static class UserListResponse {
        private List<User> items;
        private int page;
        private int perPage;
        private int totalPages;
        private int total;
        
        // Getters and setters...
        public List<User> getItems() { return items; }
        public void setItems(List<User> items) { this.items = items; }
    }
}
```

### After (v2 with Spring Boot):

```java
// src/main/java/com/example/config/ApiV2Config.java
package com.example.config;

import com.example.apisdk.ApiClient;
import com.example.apisdk.Configuration;
import com.example.apisdk.RetryConfig;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Arrays;

@Configuration
public class ApiV2Config {
    
    @Value("${api.v2.client-id}")
    private String clientId;
    
    @Value("${api.v2.client-secret}")
    private String clientSecret;
    
    @Value("${api.v2.base-url:https://api.example.com/v2}")
    private String baseUrl;
    
    @Bean
    public ApiClient apiClient() {
        return new ApiClient(
            Configuration.builder()
                .clientId(clientId)
                .clientSecret(clientSecret)
                .baseUrl(baseUrl)
                .timeout(30000)
                .retryConfig(RetryConfig.builder()
                    .maxRetries(3)
                    .retryDelay(1000)
                    .retryableStatuses(Arrays.asList(429, 500, 502, 503, 504))
                    .build())
                .build()
        );
    }
}

// src/main/java/com/example/service/UserServiceV2.java
package com.example.service;

import com.example.apisdk.ApiClient;
import com.example.apisdk.exceptions.*;
import com.example.apisdk.models.*;
import com.example.apisdk.params.*;
import com.example.dto.UserDTO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class UserServiceV2 {
    
    private static final Logger logger = LoggerFactory.getLogger(UserServiceV2.class);
    
    @Autowired
    private ApiClient apiClient;
    
    public PaginatedResult<UserDTO> listUsers(int limit, String cursor) {
        try {
            UserListResponse response = apiClient.users().list(
                UserListParams.builder()
                    .limit(limit)
                    .cursor(cursor)
                    .build()
            );
            
            List<UserDTO> users = response.getData().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
            
            return PaginatedResult.<UserDTO>builder()
                .data(users)
                .nextCursor(response.getPagination().isHasMore() 
                    ? response.getPagination().getCursor() 
                    : null)
                .totalCount(response.getPagination().getTotalCount())
                .build();
                
        } catch (RateLimitException e) {
            logger.warn("Rate limit exceeded, retry after: {} seconds", e.getRetryAfter());
            throw new ServiceUnavailableException("Rate limit exceeded", e);
        } catch (AuthenticationException e) {
            logger.error("Authentication failed", e);
            throw new UnauthorizedException("API authentication failed", e);
        } catch (ApiException e) {
            logger.error("API error: {} - {}", e.getStatus(), e.getMessage());
            throw new ExternalServiceException("API request failed", e);
        }
    }
    
    public List<UserDTO> listAllUsers() {
        List<UserDTO> allUsers = new ArrayList<>();
        String cursor = null;
        
        do {
            PaginatedResult<UserDTO> result = listUsers(100, cursor);
            allUsers.addAll(result.getData());
            cursor = result.getNextCursor();
        } while (cursor != null);
        
        return allUsers;
    }
    
    public UserDTO createUser(String firstName, String lastName, String email, String password) {
        try {
            User user = apiClient.users().create(
                UserCreateParams.builder()
                    .firstName(firstName)
                    .lastName(lastName)
                    .email(email)
                    .password(password)
                    .role("member")
                    .build()
            );
            
            logger.info("Created user: {}", user.getId());
            return convertToDTO(user);
            
        } catch (ValidationException e) {
            logger.error("Validation failed: {}", e.getInvalidFields());
            throw new IllegalArgumentException(
                formatValidationErrors(e.getInvalidFields())
            );
        } catch (ApiException e) {
            logger.error("Failed to create user", e);
            throw new ExternalServiceException("User creation failed", e);
        }
    }
    
    public UserDTO getUser(String id) {
        try {
            User user = apiClient.users().get(id);
            return convertToDTO(user);
        } catch (NotFoundException e) {
            throw new ResourceNotFoundException("User not found: " + id);
        } catch (ApiException e) {
            logger.error("Failed to get user: {}", id, e);
            throw new ExternalServiceException("Failed to retrieve user", e);
        }
    }
    
    public UserDTO updateUser(String id, Map<String, Object> updates) {
        try {
            UserUpdateParams.Builder builder = UserUpdateParams.builder();
            
            if (updates.containsKey("display_name")) {
                builder.displayName((String) updates.get("display_name"));
            }
            
            if (updates.containsKey("metadata")) {
                @SuppressWarnings("unchecked")
                Map<String, String> metadata = (Map<String, String>) updates.get("metadata");
                builder.metadata(metadata);
            }
            
            User user = apiClient.users().update(id, builder.build());
            
            logger.info("Updated user: {}", id);
            return convertToDTO(user);
            
        } catch (ValidationException e) {
            throw new IllegalArgumentException(formatValidationErrors(e.getInvalidFields()));
        } catch (ApiException e) {
            logger.error("Failed to update user: {}", id, e);
            throw new ExternalServiceException("User update failed", e);
        }
    }
    
    public void deleteUser(String id, boolean hardDelete) {
        try {
            apiClient.users().delete(
                id,
                UserDeleteParams.builder()
                    .hardDelete(hardDelete)
                    .build()
            );
            
            logger.info("Deleted user: {} (hard: {})", id, hardDelete);
            
        } catch (ApiException e) {
            logger.error("Failed to delete user: {}", id, e);
            throw new ExternalServiceException("User deletion failed", e);
        }
    }
    
    public List<UserDTO> searchUsers(String query, Map<String, Object> filters) {
        try {
            UserSearchParams.Builder builder = UserSearchParams.builder()
                .query(query)
                .limit(50);
            
            if (filters != null) {
                UserSearchFilter filter = new UserSearchFilter();
                
                if (filters.containsKey("status")) {
                    @SuppressWarnings("unchecked")
                    List<String> statuses = (List<String>) filters.get("status");
                    filter.setStatus(statuses);
                }
                
                if (filters.containsKey("role")) {
                    @SuppressWarnings("unchecked")
                    List<String> roles = (List<String>) filters.get("role");
                    filter.setRole(roles);
                }
                
                builder.filter(filter);
            }
            
            UserSearchResponse response = apiClient.users().search(builder.build());
            
            return response.getData().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
                
        } catch (ApiException e) {
            logger.error("User search failed", e);
            throw new ExternalServiceException("Search request failed", e);
        }
    }
    
    private UserDTO convertToDTO(User user) {
        return UserDTO.builder()
            .id(user.getId())
            .email(user.getEmail())
            .firstName(user.getFirstName())
            .lastName(user.getLastName())
            .displayName(user.getDisplayName())
            .role(user.getRole())
            .status(user.getStatus())
            .createdAt(user.getCreatedAt())
            .updatedAt(user.getUpdatedAt())
            .build();
    }
    
    private String formatValidationErrors(List<InvalidField> fields) {
        return fields.stream()
            .map(f -> f.getField() + ": " + f.getMessage())
            .collect(Collectors.joining(", "));
    }
}

// src/main/java/com/example/dto/UserDTO.java
package com.example.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserDTO {
    private String id;
    private String email;
    private String firstName;
    private String lastName;
    private String displayName;
    private String role;
    private String status;
    private String createdAt;
    private String updatedAt;
}

// src/main/java/com/example/dto/PaginatedResult.java
package com.example.dto;

import lombok.Builder;
import lombok.Data;
import java.util.List;

@Data
@Builder
public class PaginatedResult<T> {
    private List<T> data;
    private String nextCursor;
    private Integer totalCount;
}
```

### REST Controller

```java
// src/main/java/com/example/controller/UserController.java
package com.example.controller;

import com.example.dto.PaginatedResult;
import com.example.dto.UserDTO;
import com.example.service.UserServiceV2;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {
    
    @Autowired
    private UserServiceV2 userService;
    
    @GetMapping
    public ResponseEntity<PaginatedResult<UserDTO>> listUsers(
            @RequestParam(defaultValue = "50") int limit,
            @RequestParam(required = false) String cursor) {
        
        PaginatedResult<UserDTO> result = userService.listUsers(limit, cursor);
        return ResponseEntity.ok(result);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<UserDTO> getUser(@PathVariable String id) {
        UserDTO user = userService.getUser(id);
        return ResponseEntity.ok(user);
    }
    
    @PostMapping
    public ResponseEntity<UserDTO> createUser(@Valid @RequestBody CreateUserRequest request) {
        UserDTO user = userService.createUser(
            request.getFirstName(),
            request.getLastName(),
            request.getEmail(),
            request.getPassword()
        );
        
        return ResponseEntity.status(HttpStatus.CREATED).body(user);
    }
    
    @PatchMapping("/{id}")
    public ResponseEntity<UserDTO> updateUser(
            @PathVariable String id,
            @RequestBody Map<String, Object> updates) {
        
        UserDTO user = userService.updateUser(id, updates);
        return ResponseEntity.ok(user);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(
            @PathVariable String id,
            @RequestParam(defaultValue = "false") boolean hardDelete) {
        
        userService.deleteUser(id, hardDelete);
        return ResponseEntity.noContent().build();
    }
    
    @PostMapping("/search")
    public ResponseEntity<List<UserDTO>> searchUsers(@RequestBody SearchRequest request) {
        List<UserDTO> users = userService.searchUsers(
            request.getQuery(),
            request.getFilters()
        );
        
        return ResponseEntity.ok(users);
    }
}

// Request DTOs
@Data
class CreateUserRequest {
    @NotBlank
    private String firstName;
    
    @NotBlank
    private String lastName;
    
    @Email
    @NotBlank
    private String email;
    
    @Size(min = 12)
    private String password;
}

@Data
class SearchRequest {
    private String query;
    private Map<String, Object> filters;
}
```

### Scheduled Task for Data Sync

```java
// src/main/java/com/example/scheduler/UserSyncScheduler.java
package com.example.scheduler;

import com.example.dto.UserDTO;
import com.example.entity.UserEntity;
import com.example.repository.UserRepository;
import com.example.service.UserServiceV2;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class UserSyncScheduler {
    
    private static final Logger logger = LoggerFactory.getLogger(UserSyncScheduler.class);
    
    @Autowired
    private UserServiceV2 userService;
    
    @Autowired
    private UserRepository userRepository;
    
    @Scheduled(cron = "0 0 2 * * *") // Daily at 2 AM
    public void syncUsers() {
        logger.info("Starting user sync from API v2");
        
        try {
            List<UserDTO> apiUsers = userService.listAllUsers();
            int synced = 0;
            
            for (UserDTO apiUser : apiUsers) {
                UserEntity entity = userRepository
                    .findById(apiUser.getId())
                    .orElse(new UserEntity());
                
                entity.setId(apiUser.getId());
                entity.setEmail(apiUser.getEmail());
                entity.setFirstName(apiUser.getFirstName());
                entity.setLastName(apiUser.getLastName());
                entity.setDisplayName(apiUser.getDisplayName());
                entity.setRole(apiUser.getRole());
                entity.setStatus(apiUser.getStatus());
                
                userRepository.save(entity);
                synced++;
            }
            
            logger.info("User sync completed: {} users synced", synced);
            
        } catch (Exception e) {
            logger.error("User sync failed", e);
        }
    }
}
```

### Webhook Endpoint

```java
// src/main/java/com/example/controller/WebhookController.java
package com.example.controller;

import com.example.apisdk.Webhooks;
import com.fasterxml.jackson.databind.JsonNode;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/webhooks/api-v2")
public class WebhookController {
    
    private static final Logger logger = LoggerFactory.getLogger(WebhookController.class);
    
    @Value("${api.v2.webhook-secret}")
    private String webhookSecret;
    
    @PostMapping
    public ResponseEntity<Void> handleWebhook(
            @RequestHeader("X-Webhook-Signature") String signature,
            @RequestBody String payload) {
        
        // Verify signature
        if (!Webhooks.verifySignature(payload, signature, webhookSecret)) {
            logger.warn("Invalid webhook signature");
            return ResponseEntity.status(401).build();
        }
        
        try {
            JsonNode json = objectMapper.readTree(payload);
            String event = json.get("event").asText();
            JsonNode data = json.get("data");
            
            switch (event) {
                case "user.created":
                    handleUserCreated(data);
                    break;
                case "user.updated":
                    handleUserUpdated(data);
                    break;
                case "user.deleted":
                    handleUserDeleted(data);
                    break;
                case "task.completed":
                    handleTaskCompleted(data);
                    break;
                default:
                    logger.warn("Unknown webhook event: {}", event);
            }
            
            return ResponseEntity.ok().build();
            
        } catch (Exception e) {
            logger.error("Webhook processing failed", e);
            return ResponseEntity.status(500).build();
        }
    }
    
    private void handleUserCreated(JsonNode data) {
        logger.info("User created: {}", data.get("id").asText());
        // Process event...
    }
    
    private void handleUserUpdated(JsonNode data) {
        logger.info("User updated: {}", data.get("id").asText());
        // Process event...
    }
    
    private void handleUserDeleted(JsonNode data) {
        logger.info("User deleted: {}", data.get("id").asText());
        // Process event...
    }
    
    private void handleTaskCompleted(JsonNode data) {
        logger.info("Task completed: {}", data.get("id").asText());
        // Process event...
    }
}
```

### JUnit Tests

```java
// src/test/java/com/example/service/UserServiceV2Test.java
package com.example.service;

import com.example.apisdk.ApiClient;
import com.example.apisdk.exceptions.*;
import com.example.apisdk.models.*;
import com.example.apisdk.params.*;
import com.example.dto.PaginatedResult;
import com.example.dto.UserDTO;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.List;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserServiceV2Test {
    
    @Mock
    private ApiClient apiClient;
    
    @Mock
    private ApiClient.UsersResource usersResource;
    
    @InjectMocks
    private UserServiceV2 userService;
    
    @BeforeEach
    void setUp() {
        when(apiClient.users()).thenReturn(usersResource);
    }
    
    @Test
    void listUsers_shouldReturnPaginatedResult() {
        // Arrange
        User user1 = createTestUser("usr_123", "test1@example.com");
        User user2 = createTestUser("usr_456", "test2@example.com");
        
        UserListResponse response = new UserListResponse();
        response.setData(Arrays.asList(user1, user2));
        
        Pagination pagination = new Pagination();
        pagination.setHasMore(false);
        pagination.setTotalCount(2);
        response.setPagination(pagination);
        
        when(usersResource.list(any(UserListParams.class)))
            .thenReturn(response);
        
        // Act
        PaginatedResult<UserDTO> result = userService.listUsers(50, null);
        
        // Assert
        assertThat(result.getData()).hasSize(2);
        assertThat(result.getData().get(0).getEmail()).isEqualTo("test1@example.com");
        assertThat(result.getNextCursor()).isNull();
        assertThat(result.getTotalCount()).isEqualTo(2);
        
        verify(usersResource).list(argThat(params ->
            params.getLimit() == 50 && params.getCursor() == null
        ));
    }
    
    @Test
    void createUser_shouldReturnCreatedUser() {
        // Arrange
        User createdUser = createTestUser("usr_789", "newuser@example.com");
        
        when(usersResource.create(any(UserCreateParams.class)))
            .thenReturn(createdUser);
        
        // Act
        UserDTO result = userService.createUser(
            "Test",
            "User",
            "newuser@example.com",
            "SecureP@ss123!"
        );
        
        // Assert
        assertThat(result.getId()).isEqualTo("usr_789");
        assertThat(result.getEmail()).isEqualTo("newuser@example.com");
        assertThat(result.getFirstName()).isEqualTo("Test");
        
        verify(usersResource).create(argThat(params ->
            params.getFirstName().equals("Test") &&
            params.getLastName().equals("User") &&
            params.getEmail().equals("newuser@example.com")
        ));
    }
    
    @Test
    void createUser_shouldThrowExceptionOnValidationError() {
        // Arrange
        List<InvalidField> invalidFields = Arrays.asList(
            new InvalidField("email", "Email already exists", "duplicate@example.com")
        );
        
        ValidationException exception = new ValidationException(
            "Validation failed",
            invalidFields
        );
        
        when(usersResource.create(any(UserCreateParams.class)))
            .thenThrow(exception);
        
        // Act & Assert
        assertThatThrownBy(() ->
            userService.createUser("Test", "User", "duplicate@example.com", "Pass123!")
        )
            .isInstanceOf(IllegalArgumentException.class)
            .hasMessageContaining("email");
        
        verify(usersResource).create(any(UserCreateParams.class));
    }
    
    @Test
    void getUser_shouldReturnUser() {
        // Arrange
        User user = createTestUser("usr_123", "user@example.com");
        
        when(usersResource.get("usr_123")).thenReturn(user);
        
        // Act
        UserDTO result = userService.getUser("usr_123");
        
        // Assert
        assertThat(result.getId()).isEqualTo("usr_123");
        assertThat(result.getEmail()).isEqualTo("user@example.com");
        
        verify(usersResource).get("usr_123");
    }
    
    @Test
    void getUser_shouldThrowExceptionWhenNotFound() {
        // Arrange
        when(usersResource.get("usr_notfound"))
            .thenThrow(new NotFoundException("User not found"));
        
        // Act & Assert
        assertThatThrownBy(() -> userService.getUser("usr_notfound"))
            .isInstanceOf(ResourceNotFoundException.class)
            .hasMessageContaining("usr_notfound");
    }
    
    @Test
    void deleteUser_shouldCallApiWithCorrectParams() {
        // Arrange
        doNothing().when(usersResource).delete(anyString(), any(UserDeleteParams.class));
        
        // Act
        userService.deleteUser("usr_123", true);
        
        // Assert
        verify(usersResource).delete(
            eq("usr_123"),
            argThat(params -> params.isHardDelete())
        );
    }
    
    private User createTestUser(String id, String email) {
        User user = new User();
        user.setId(id);
        user.setEmail(email);
        user.setFirstName("Test");
        user.setLastName("User");
        user.setDisplayName("Test User");
        user.setRole("member");
        user.setStatus("active");
        user.setCreatedAt("2026-03-16T00:00:00Z");
        user.setUpdatedAt("2026-03-16T00:00:00Z");
        return user;
    }
}
```

### Integration Tests

```java
// src/test/java/com/example/integration/UserServiceIntegrationTest.java
package com.example.integration;

import com.example.dto.PaginatedResult;
import com.example.dto.UserDTO;
import com.example.service.UserServiceV2;
import org.junit.jupiter.api.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@ActiveProfiles("test")
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
class UserServiceIntegrationTest {
    
    @Autowired
    private UserServiceV2 userService;
    
    private static String createdUserId;
    
    @Test
    @Order(1)
    void testListUsers() {
        PaginatedResult<UserDTO> result = userService.listUsers(10, null);
        
        assertThat(result.getData()).isNotNull();
        assertThat(result.getData()).hasSizeLessThanOrEqualTo(10);
    }
    
    @Test
    @Order(2)
    void testCreateUser() {
        String email = "test-" + System.currentTimeMillis() + "@example.com";
        
        UserDTO user = userService.createUser(
            "Test",
            "User",
            email,
            "SecureP@ss123!"
        );
        
        assertThat(user.getId()).isNotNull();
        assertThat(user.getEmail()).isEqualTo(email);
        assertThat(user.getFirstName()).isEqualTo("Test");
        assertThat(user.getLastName()).isEqualTo("User");
        
        createdUserId = user.getId();
    }
    
    @Test
    @Order(3)
    void testGetUser() {
        assertThat(createdUserId).isNotNull();
        
        UserDTO user = userService.getUser(createdUserId);
        
        assertThat(user.getId()).isEqualTo(createdUserId);
        assertThat(user.getEmail()).isNotNull();
    }
    
    @Test
    @Order(4)
    void testUpdateUser() {
        assertThat(createdUserId).isNotNull();
        
        Map<String, Object> updates = new HashMap<>();
        updates.put("display_name", "Updated Test User");
        
        Map<String, String> metadata = new HashMap<>();
        metadata.put("test_key", "test_value");
        updates.put("metadata", metadata);
        
        UserDTO updated = userService.updateUser(createdUserId, updates);
        
        assertThat(updated.getDisplayName()).isEqualTo("Updated Test User");
    }
    
    @Test
    @Order(5)
    void testSearchUsers() {
        List<UserDTO> results = userService.searchUsers("test", null);
        
        assertThat(results).isNotNull();
    }
    
    @Test
    @Order(6)
    void testDeleteUser() {
        assertThat(createdUserId).isNotNull();
        
        userService.deleteUser(createdUserId, true);
        
        // User should be deleted
        assertThatThrownBy(() -> userService.getUser(createdUserId))
            .isInstanceOf(ResourceNotFoundException.class);
    }
    
    @Test
    void testListAllUsers() {
        List<UserDTO> allUsers = userService.listAllUsers();
        
        assertThat(allUsers).isNotNull();
        // Should paginate through all results
    }
}
```

### application.yml Configuration

```yaml
# src/main/resources/application.yml
spring:
  application:
    name: example-app
  
api:
  v2:
    client-id: ${API_V2_CLIENT_ID}
    client-secret: ${API_V2_CLIENT_SECRET}
    base-url: https://api.example.com/v2
    webhook-secret: ${API_V2_WEBHOOK_SECRET}

# Test profile
---
spring:
  config:
    activate:
      on-profile: test

api:
  v2:
    client-id: test_client_id
    client-secret: test_client_secret
    base-url: https://api-test.example.com/v2
```



---

# Advanced Performance Tuning and Optimization

## Database Query Optimization

### N+1 Query Problem

**Problem:** Making separate API calls for related resources.

**Before (Inefficient):**

```javascript
// Fetches projects, then makes N additional calls for team data
const projects = await client.projects.list({ limit: 100 });

for (const project of projects.data) {
  const team = await client.teams.get(project.team_id); // N+1 problem!
  console.log(`${project.name} - ${team.name}`);
}
```

**After (Optimized):**

```javascript
// Use field expansion to get related data in single call
const projects = await client.projects.list({
  limit: 100,
  expand: ['team', 'owner'] // Fetches related resources
});

projects.data.forEach(project => {
  console.log(`${project.name} - ${project.team.name}`);
});
```

### Batch Operations

**Inefficient:**

```javascript
// Creating 100 users one at a time
for (let i = 0; i < 100; i++) {
  await client.users.create({
    email: `user${i}@example.com`,
    first_name: 'User',
    last_name: String(i),
    password: 'SecureP@ss123!'
  });
}
```

**Efficient:**

```javascript
// Batch create 100 users in single request
const users = Array.from({ length: 100 }, (_, i) => ({
  email: `user${i}@example.com`,
  first_name: 'User',
  last_name: String(i),
  password: 'SecureP@ss123!'
}));

const result = await client.users.bulkCreate({
  users: users,
  send_welcome_emails: false
});

console.log(`Created ${result.summary.created} users`);
```

### Response Caching Strategy

```javascript
class CachedApiClient {
  constructor(apiClient) {
    this.client = apiClient;
    this.cache = new Map();
    this.cacheTTL = 60000; // 1 minute
  }
  
  async getWithCache(key, fetchFn) {
    const cached = this.cache.get(key);
    const now = Date.now();
    
    if (cached && now - cached.timestamp < this.cacheTTL) {
      console.log(`Cache hit: ${key}`);
      return cached.data;
    }
    
    console.log(`Cache miss: ${key}`);
    const data = await fetchFn();
    
    this.cache.set(key, {
      data: data,
      timestamp: now
    });
    
    return data;
  }
  
  async getUser(userId) {
    return this.getWithCache(
      `user:${userId}`,
      () => this.client.users.get(userId)
    );
  }
  
  invalidate(key) {
    this.cache.delete(key);
  }
  
  invalidatePattern(pattern) {
    for (const key of this.cache.keys()) {
      if (key.includes(pattern)) {
        this.cache.delete(key);
      }
    }
  }
}

// Usage
const cachedClient = new CachedApiClient(client);

// First call hits API
const user1 = await cachedClient.getUser('usr_123');

// Second call within 1 minute uses cache
const user2 = await cachedClient.getUser('usr_123');

// Invalidate after update
await client.users.update('usr_123', { display_name: 'New Name' });
cachedClient.invalidate('user:usr_123');
```

## Connection Pooling

```javascript
const { ApiClient } = require('@example/api-sdk');
const http = require('http');
const https = require('https');

const httpAgent = new http.Agent({
  keepAlive: true,
  maxSockets: 50,
  maxFreeSockets: 10,
  timeout: 60000,
  keepAliveMsecs: 1000
});

const httpsAgent = new https.Agent({
  keepAlive: true,
  maxSockets: 50,
  maxFreeSockets: 10,
  timeout: 60000,
  keepAliveMsecs: 1000
});

const client = new ApiClient({
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
  httpAgent: httpAgent,
  httpsAgent: httpsAgent
});

// Connections are reused across requests
for (let i = 0; i < 1000; i++) {
  await client.users.list({ limit: 1 });
}
```

## Request Deduplication

```javascript
class DeduplicatedClient {
  constructor(apiClient) {
    this.client = apiClient;
    this.pending = new Map();
  }
  
  async getUser(userId) {
    const key = `getUser:${userId}`;
    
    // Check if request is already in flight
    if (this.pending.has(key)) {
      console.log(`Deduplicating request for ${userId}`);
      return this.pending.get(key);
    }
    
    // Make request and store promise
    const promise = this.client.users.get(userId)
      .finally(() => {
        this.pending.delete(key);
      });
    
    this.pending.set(key, promise);
    
    return promise;
  }
}

const dedupClient = new DeduplicatedClient(client);

// Multiple simultaneous requests for same user
// Only one API call is made
const [user1, user2, user3] = await Promise.all([
  dedupClient.getUser('usr_123'),
  dedupClient.getUser('usr_123'),
  dedupClient.getUser('usr_123')
]);
```



---

# Advanced Performance Tuning and Optimization

## Database Query Optimization

### N+1 Query Problem

**Problem:** Making separate API calls for related resources.

**Before (Inefficient):**

```javascript
// Fetches projects, then makes N additional calls for team data
const projects = await client.projects.list({ limit: 100 });

for (const project of projects.data) {
  const team = await client.teams.get(project.team_id); // N+1 problem!
  console.log(`${project.name} - ${team.name}`);
}
```

**After (Optimized):**

```javascript
// Use field expansion to get related data in single call
const projects = await client.projects.list({
  limit: 100,
  expand: ['team', 'owner'] // Fetches related resources
});

projects.data.forEach(project => {
  console.log(`${project.name} - ${project.team.name}`);
});
```

### Batch Operations

**Inefficient:**

```javascript
// Creating 100 users one at a time
for (let i = 0; i < 100; i++) {
  await client.users.create({
    email: `user${i}@example.com`,
    first_name: 'User',
    last_name: String(i),
    password: 'SecureP@ss123!'
  });
}
```

**Efficient:**

```javascript
// Batch create 100 users in single request
const users = Array.from({ length: 100 }, (_, i) => ({
  email: `user${i}@example.com`,
  first_name: 'User',
  last_name: String(i),
  password: 'SecureP@ss123!'
}));

const result = await client.users.bulkCreate({
  users: users,
  send_welcome_emails: false
});

console.log(`Created ${result.summary.created} users`);
```

### Response Caching Strategy

```javascript
class CachedApiClient {
  constructor(apiClient) {
    this.client = apiClient;
    this.cache = new Map();
    this.cacheTTL = 60000; // 1 minute
  }
  
  async getWithCache(key, fetchFn) {
    const cached = this.cache.get(key);
    const now = Date.now();
    
    if (cached && now - cached.timestamp < this.cacheTTL) {
      console.log(`Cache hit: ${key}`);
      return cached.data;
    }
    
    console.log(`Cache miss: ${key}`);
    const data = await fetchFn();
    
    this.cache.set(key, {
      data: data,
      timestamp: now
    });
    
    return data;
  }
  
  async getUser(userId) {
    return this.getWithCache(
      `user:${userId}`,
      () => this.client.users.get(userId)
    );
  }
  
  invalidate(key) {
    this.cache.delete(key);
  }
  
  invalidatePattern(pattern) {
    for (const key of this.cache.keys()) {
      if (key.includes(pattern)) {
        this.cache.delete(key);
      }
    }
  }
}

// Usage
const cachedClient = new CachedApiClient(client);

// First call hits API
const user1 = await cachedClient.getUser('usr_123');

// Second call within 1 minute uses cache
const user2 = await cachedClient.getUser('usr_123');

// Invalidate after update
await client.users.update('usr_123', { display_name: 'New Name' });
cachedClient.invalidate('user:usr_123');
```

## Connection Pooling

```javascript
const { ApiClient } = require('@example/api-sdk');
const http = require('http');
const https = require('https');

const httpAgent = new http.Agent({
  keepAlive: true,
  maxSockets: 50,
  maxFreeSockets: 10,
  timeout: 60000,
  keepAliveMsecs: 1000
});

const httpsAgent = new https.Agent({
  keepAlive: true,
  maxSockets: 50,
  maxFreeSockets: 10,
  timeout: 60000,
  keepAliveMsecs: 1000
});

const client = new ApiClient({
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
  httpAgent: httpAgent,
  httpsAgent: httpsAgent
});

// Connections are reused across requests
for (let i = 0; i < 1000; i++) {
  await client.users.list({ limit: 1 });
}
```

## Request Deduplication

```javascript
class DeduplicatedClient {
  constructor(apiClient) {
    this.client = apiClient;
    this.pending = new Map();
  }
  
  async getUser(userId) {
    const key = `getUser:${userId}`;
    
    // Check if request is already in flight
    if (this.pending.has(key)) {
      console.log(`Deduplicating request for ${userId}`);
      return this.pending.get(key);
    }
    
    // Make request and store promise
    const promise = this.client.users.get(userId)
      .finally(() => {
        this.pending.delete(key);
      });
    
    this.pending.set(key, promise);
    
    return promise;
  }
}

const dedupClient = new DeduplicatedClient(client);

// Multiple simultaneous requests for same user
// Only one API call is made
const [user1, user2, user3] = await Promise.all([
  dedupClient.getUser('usr_123'),
  dedupClient.getUser('usr_123'),
  dedupClient.getUser('usr_123')
]);
```



---

# Advanced Performance Tuning and Optimization

## Database Query Optimization

### N+1 Query Problem

**Problem:** Making separate API calls for related resources.

**Before (Inefficient):**

```javascript
// Fetches projects, then makes N additional calls for team data
const projects = await client.projects.list({ limit: 100 });

for (const project of projects.data) {
  const team = await client.teams.get(project.team_id); // N+1 problem!
  console.log(`${project.name} - ${team.name}`);
}
```

**After (Optimized):**

```javascript
// Use field expansion to get related data in single call
const projects = await client.projects.list({
  limit: 100,
  expand: ['team', 'owner'] // Fetches related resources
});

projects.data.forEach(project => {
  console.log(`${project.name} - ${project.team.name}`);
});
```

### Batch Operations

**Inefficient:**

```javascript
// Creating 100 users one at a time
for (let i = 0; i < 100; i++) {
  await client.users.create({
    email: `user${i}@example.com`,
    first_name: 'User',
    last_name: String(i),
    password: 'SecureP@ss123!'
  });
}
```

**Efficient:**

```javascript
// Batch create 100 users in single request
const users = Array.from({ length: 100 }, (_, i) => ({
  email: `user${i}@example.com`,
  first_name: 'User',
  last_name: String(i),
  password: 'SecureP@ss123!'
}));

const result = await client.users.bulkCreate({
  users: users,
  send_welcome_emails: false
});

console.log(`Created ${result.summary.created} users`);
```

### Response Caching Strategy

```javascript
class CachedApiClient {
  constructor(apiClient) {
    this.client = apiClient;
    this.cache = new Map();
    this.cacheTTL = 60000; // 1 minute
  }
  
  async getWithCache(key, fetchFn) {
    const cached = this.cache.get(key);
    const now = Date.now();
    
    if (cached && now - cached.timestamp < this.cacheTTL) {
      console.log(`Cache hit: ${key}`);
      return cached.data;
    }
    
    console.log(`Cache miss: ${key}`);
    const data = await fetchFn();
    
    this.cache.set(key, {
      data: data,
      timestamp: now
    });
    
    return data;
  }
  
  async getUser(userId) {
    return this.getWithCache(
      `user:${userId}`,
      () => this.client.users.get(userId)
    );
  }
  
  invalidate(key) {
    this.cache.delete(key);
  }
  
  invalidatePattern(pattern) {
    for (const key of this.cache.keys()) {
      if (key.includes(pattern)) {
        this.cache.delete(key);
      }
    }
  }
}

// Usage
const cachedClient = new CachedApiClient(client);

// First call hits API
const user1 = await cachedClient.getUser('usr_123');

// Second call within 1 minute uses cache
const user2 = await cachedClient.getUser('usr_123');

// Invalidate after update
await client.users.update('usr_123', { display_name: 'New Name' });
cachedClient.invalidate('user:usr_123');
```

## Connection Pooling

```javascript
const { ApiClient } = require('@example/api-sdk');
const http = require('http');
const https = require('https');

const httpAgent = new http.Agent({
  keepAlive: true,
  maxSockets: 50,
  maxFreeSockets: 10,
  timeout: 60000,
  keepAliveMsecs: 1000
});

const httpsAgent = new https.Agent({
  keepAlive: true,
  maxSockets: 50,
  maxFreeSockets: 10,
  timeout: 60000,
  keepAliveMsecs: 1000
});

const client = new ApiClient({
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
  httpAgent: httpAgent,
  httpsAgent: httpsAgent
});

// Connections are reused across requests
for (let i = 0; i < 1000; i++) {
  await client.users.list({ limit: 1 });
}
```

## Request Deduplication

```javascript
class DeduplicatedClient {
  constructor(apiClient) {
    this.client = apiClient;
    this.pending = new Map();
  }
  
  async getUser(userId) {
    const key = `getUser:${userId}`;
    
    // Check if request is already in flight
    if (this.pending.has(key)) {
      console.log(`Deduplicating request for ${userId}`);
      return this.pending.get(key);
    }
    
    // Make request and store promise
    const promise = this.client.users.get(userId)
      .finally(() => {
        this.pending.delete(key);
      });
    
    this.pending.set(key, promise);
    
    return promise;
  }
}

const dedupClient = new DeduplicatedClient(client);

// Multiple simultaneous requests for same user
// Only one API call is made
const [user1, user2, user3] = await Promise.all([
  dedupClient.getUser('usr_123'),
  dedupClient.getUser('usr_123'),
  dedupClient.getUser('usr_123')
]);
```



---

# Advanced Performance Tuning and Optimization

## Database Query Optimization

### N+1 Query Problem

**Problem:** Making separate API calls for related resources.

**Before (Inefficient):**

```javascript
// Fetches projects, then makes N additional calls for team data
const projects = await client.projects.list({ limit: 100 });

for (const project of projects.data) {
  const team = await client.teams.get(project.team_id); // N+1 problem!
  console.log(`${project.name} - ${team.name}`);
}
```

**After (Optimized):**

```javascript
// Use field expansion to get related data in single call
const projects = await client.projects.list({
  limit: 100,
  expand: ['team', 'owner'] // Fetches related resources
});

projects.data.forEach(project => {
  console.log(`${project.name} - ${project.team.name}`);
});
```

### Batch Operations

**Inefficient:**

```javascript
// Creating 100 users one at a time
for (let i = 0; i < 100; i++) {
  await client.users.create({
    email: `user${i}@example.com`,
    first_name: 'User',
    last_name: String(i),
    password: 'SecureP@ss123!'
  });
}
```

**Efficient:**

```javascript
// Batch create 100 users in single request
const users = Array.from({ length: 100 }, (_, i) => ({
  email: `user${i}@example.com`,
  first_name: 'User',
  last_name: String(i),
  password: 'SecureP@ss123!'
}));

const result = await client.users.bulkCreate({
  users: users,
  send_welcome_emails: false
});

console.log(`Created ${result.summary.created} users`);
```

### Response Caching Strategy

```javascript
class CachedApiClient {
  constructor(apiClient) {
    this.client = apiClient;
    this.cache = new Map();
    this.cacheTTL = 60000; // 1 minute
  }
  
  async getWithCache(key, fetchFn) {
    const cached = this.cache.get(key);
    const now = Date.now();
    
    if (cached && now - cached.timestamp < this.cacheTTL) {
      console.log(`Cache hit: ${key}`);
      return cached.data;
    }
    
    console.log(`Cache miss: ${key}`);
    const data = await fetchFn();
    
    this.cache.set(key, {
      data: data,
      timestamp: now
    });
    
    return data;
  }
  
  async getUser(userId) {
    return this.getWithCache(
      `user:${userId}`,
      () => this.client.users.get(userId)
    );
  }
  
  invalidate(key) {
    this.cache.delete(key);
  }
  
  invalidatePattern(pattern) {
    for (const key of this.cache.keys()) {
      if (key.includes(pattern)) {
        this.cache.delete(key);
      }
    }
  }
}

// Usage
const cachedClient = new CachedApiClient(client);

// First call hits API
const user1 = await cachedClient.getUser('usr_123');

// Second call within 1 minute uses cache
const user2 = await cachedClient.getUser('usr_123');

// Invalidate after update
await client.users.update('usr_123', { display_name: 'New Name' });
cachedClient.invalidate('user:usr_123');
```

## Connection Pooling

```javascript
const { ApiClient } = require('@example/api-sdk');
const http = require('http');
const https = require('https');

const httpAgent = new http.Agent({
  keepAlive: true,
  maxSockets: 50,
  maxFreeSockets: 10,
  timeout: 60000,
  keepAliveMsecs: 1000
});

const httpsAgent = new https.Agent({
  keepAlive: true,
  maxSockets: 50,
  maxFreeSockets: 10,
  timeout: 60000,
  keepAliveMsecs: 1000
});

const client = new ApiClient({
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
  httpAgent: httpAgent,
  httpsAgent: httpsAgent
});

// Connections are reused across requests
for (let i = 0; i < 1000; i++) {
  await client.users.list({ limit: 1 });
}
```

## Request Deduplication

```javascript
class DeduplicatedClient {
  constructor(apiClient) {
    this.client = apiClient;
    this.pending = new Map();
  }
  
  async getUser(userId) {
    const key = `getUser:${userId}`;
    
    // Check if request is already in flight
    if (this.pending.has(key)) {
      console.log(`Deduplicating request for ${userId}`);
      return this.pending.get(key);
    }
    
    // Make request and store promise
    const promise = this.client.users.get(userId)
      .finally(() => {
        this.pending.delete(key);
      });
    
    this.pending.set(key, promise);
    
    return promise;
  }
}

const dedupClient = new DeduplicatedClient(client);

// Multiple simultaneous requests for same user
// Only one API call is made
const [user1, user2, user3] = await Promise.all([
  dedupClient.getUser('usr_123'),
  dedupClient.getUser('usr_123'),
  dedupClient.getUser('usr_123')
]);
```



---

# Advanced Performance Tuning and Optimization

## Database Query Optimization

### N+1 Query Problem

**Problem:** Making separate API calls for related resources.

**Before (Inefficient):**

```javascript
// Fetches projects, then makes N additional calls for team data
const projects = await client.projects.list({ limit: 100 });

for (const project of projects.data) {
  const team = await client.teams.get(project.team_id); // N+1 problem!
  console.log(`${project.name} - ${team.name}`);
}
```

**After (Optimized):**

```javascript
// Use field expansion to get related data in single call
const projects = await client.projects.list({
  limit: 100,
  expand: ['team', 'owner'] // Fetches related resources
});

projects.data.forEach(project => {
  console.log(`${project.name} - ${project.team.name}`);
});
```

### Batch Operations

**Inefficient:**

```javascript
// Creating 100 users one at a time
for (let i = 0; i < 100; i++) {
  await client.users.create({
    email: `user${i}@example.com`,
    first_name: 'User',
    last_name: String(i),
    password: 'SecureP@ss123!'
  });
}
```

**Efficient:**

```javascript
// Batch create 100 users in single request
const users = Array.from({ length: 100 }, (_, i) => ({
  email: `user${i}@example.com`,
  first_name: 'User',
  last_name: String(i),
  password: 'SecureP@ss123!'
}));

const result = await client.users.bulkCreate({
  users: users,
  send_welcome_emails: false
});

console.log(`Created ${result.summary.created} users`);
```

### Response Caching Strategy

```javascript
class CachedApiClient {
  constructor(apiClient) {
    this.client = apiClient;
    this.cache = new Map();
    this.cacheTTL = 60000; // 1 minute
  }
  
  async getWithCache(key, fetchFn) {
    const cached = this.cache.get(key);
    const now = Date.now();
    
    if (cached && now - cached.timestamp < this.cacheTTL) {
      console.log(`Cache hit: ${key}`);
      return cached.data;
    }
    
    console.log(`Cache miss: ${key}`);
    const data = await fetchFn();
    
    this.cache.set(key, {
      data: data,
      timestamp: now
    });
    
    return data;
  }
  
  async getUser(userId) {
    return this.getWithCache(
      `user:${userId}`,
      () => this.client.users.get(userId)
    );
  }
  
  invalidate(key) {
    this.cache.delete(key);
  }
  
  invalidatePattern(pattern) {
    for (const key of this.cache.keys()) {
      if (key.includes(pattern)) {
        this.cache.delete(key);
      }
    }
  }
}

// Usage
const cachedClient = new CachedApiClient(client);

// First call hits API
const user1 = await cachedClient.getUser('usr_123');

// Second call within 1 minute uses cache
const user2 = await cachedClient.getUser('usr_123');

// Invalidate after update
await client.users.update('usr_123', { display_name: 'New Name' });
cachedClient.invalidate('user:usr_123');
```

## Connection Pooling

```javascript
const { ApiClient } = require('@example/api-sdk');
const http = require('http');
const https = require('https');

const httpAgent = new http.Agent({
  keepAlive: true,
  maxSockets: 50,
  maxFreeSockets: 10,
  timeout: 60000,
  keepAliveMsecs: 1000
});

const httpsAgent = new https.Agent({
  keepAlive: true,
  maxSockets: 50,
  maxFreeSockets: 10,
  timeout: 60000,
  keepAliveMsecs: 1000
});

const client = new ApiClient({
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
  httpAgent: httpAgent,
  httpsAgent: httpsAgent
});

// Connections are reused across requests
for (let i = 0; i < 1000; i++) {
  await client.users.list({ limit: 1 });
}
```

## Request Deduplication

```javascript
class DeduplicatedClient {
  constructor(apiClient) {
    this.client = apiClient;
    this.pending = new Map();
  }
  
  async getUser(userId) {
    const key = `getUser:${userId}`;
    
    // Check if request is already in flight
    if (this.pending.has(key)) {
      console.log(`Deduplicating request for ${userId}`);
      return this.pending.get(key);
    }
    
    // Make request and store promise
    const promise = this.client.users.get(userId)
      .finally(() => {
        this.pending.delete(key);
      });
    
    this.pending.set(key, promise);
    
    return promise;
  }
}

const dedupClient = new DeduplicatedClient(client);

// Multiple simultaneous requests for same user
// Only one API call is made
const [user1, user2, user3] = await Promise.all([
  dedupClient.getUser('usr_123'),
  dedupClient.getUser('usr_123'),
  dedupClient.getUser('usr_123')
]);
```




## Advanced Integration Patterns

### Circuit Breaker Pattern

```javascript
class CircuitBreaker {
  constructor(options = {}) {
    this.failureThreshold = options.failureThreshold || 5;
    this.resetTimeout = options.resetTimeout || 60000;
    this.state = 'CLOSED'; // CLOSED, OPEN, HALF_OPEN
    this.failures = 0;
    this.nextAttempt = Date.now();
  }
  
  async execute(fn) {
    if (this.state === 'OPEN') {
      if (Date.now() < this.nextAttempt) {
        throw new Error('Circuit breaker is OPEN');
      }
      this.state = 'HALF_OPEN';
    }
    
    try {
      const result = await fn();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }
  
  onSuccess() {
    this.failures = 0;
    if (this.state === 'HALF_OPEN') {
      this.state = 'CLOSED';
    }
  }
  
  onFailure() {
    this.failures++;
    if (this.failures >= this.failureThreshold) {
      this.state = 'OPEN';
      this.nextAttempt = Date.now() + this.resetTimeout;
    }
  }
}

const breaker = new CircuitBreaker({
  failureThreshold: 3,
  resetTimeout: 30000
});

async function resilientApiCall() {
  return breaker.execute(async () => {
    return await client.users.list();
  });
}
```

### Retry with Exponential Backoff

```javascript
async function retryWithBackoff(fn, maxRetries = 5) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === maxRetries - 1) {
        throw error;
      }
      
      const delay = Math.min(1000 * Math.pow(2, attempt), 30000);
      const jitter = Math.random() * 1000;
      
      console.log(`Retry attempt ${attempt + 1} after ${delay + jitter}ms`);
      await new Promise(resolve => setTimeout(resolve, delay + jitter));
    }
  }
}

const users = await retryWithBackoff(
  () => client.users.list({ limit: 100 })
);
```



## Advanced Integration Patterns

### Circuit Breaker Pattern

```javascript
class CircuitBreaker {
  constructor(options = {}) {
    this.failureThreshold = options.failureThreshold || 5;
    this.resetTimeout = options.resetTimeout || 60000;
    this.state = 'CLOSED'; // CLOSED, OPEN, HALF_OPEN
    this.failures = 0;
    this.nextAttempt = Date.now();
  }
  
  async execute(fn) {
    if (this.state === 'OPEN') {
      if (Date.now() < this.nextAttempt) {
        throw new Error('Circuit breaker is OPEN');
      }
      this.state = 'HALF_OPEN';
    }
    
    try {
      const result = await fn();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }
  
  onSuccess() {
    this.failures = 0;
    if (this.state === 'HALF_OPEN') {
      this.state = 'CLOSED';
    }
  }
  
  onFailure() {
    this.failures++;
    if (this.failures >= this.failureThreshold) {
      this.state = 'OPEN';
      this.nextAttempt = Date.now() + this.resetTimeout;
    }
  }
}

const breaker = new CircuitBreaker({
  failureThreshold: 3,
  resetTimeout: 30000
});

async function resilientApiCall() {
  return breaker.execute(async () => {
    return await client.users.list();
  });
}
```

### Retry with Exponential Backoff

```javascript
async function retryWithBackoff(fn, maxRetries = 5) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === maxRetries - 1) {
        throw error;
      }
      
      const delay = Math.min(1000 * Math.pow(2, attempt), 30000);
      const jitter = Math.random() * 1000;
      
      console.log(`Retry attempt ${attempt + 1} after ${delay + jitter}ms`);
      await new Promise(resolve => setTimeout(resolve, delay + jitter));
    }
  }
}

const users = await retryWithBackoff(
  () => client.users.list({ limit: 100 })
);
```



## Advanced Integration Patterns

### Circuit Breaker Pattern

```javascript
class CircuitBreaker {
  constructor(options = {}) {
    this.failureThreshold = options.failureThreshold || 5;
    this.resetTimeout = options.resetTimeout || 60000;
    this.state = 'CLOSED'; // CLOSED, OPEN, HALF_OPEN
    this.failures = 0;
    this.nextAttempt = Date.now();
  }
  
  async execute(fn) {
    if (this.state === 'OPEN') {
      if (Date.now() < this.nextAttempt) {
        throw new Error('Circuit breaker is OPEN');
      }
      this.state = 'HALF_OPEN';
    }
    
    try {
      const result = await fn();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }
  
  onSuccess() {
    this.failures = 0;
    if (this.state === 'HALF_OPEN') {
      this.state = 'CLOSED';
    }
  }
  
  onFailure() {
    this.failures++;
    if (this.failures >= this.failureThreshold) {
      this.state = 'OPEN';
      this.nextAttempt = Date.now() + this.resetTimeout;
    }
  }
}

const breaker = new CircuitBreaker({
  failureThreshold: 3,
  resetTimeout: 30000
});

async function resilientApiCall() {
  return breaker.execute(async () => {
    return await client.users.list();
  });
}
```

### Retry with Exponential Backoff

```javascript
async function retryWithBackoff(fn, maxRetries = 5) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === maxRetries - 1) {
        throw error;
      }
      
      const delay = Math.min(1000 * Math.pow(2, attempt), 30000);
      const jitter = Math.random() * 1000;
      
      console.log(`Retry attempt ${attempt + 1} after ${delay + jitter}ms`);
      await new Promise(resolve => setTimeout(resolve, delay + jitter));
    }
  }
}

const users = await retryWithBackoff(
  () => client.users.list({ limit: 100 })
);
```



## Advanced Integration Patterns

### Circuit Breaker Pattern

```javascript
class CircuitBreaker {
  constructor(options = {}) {
    this.failureThreshold = options.failureThreshold || 5;
    this.resetTimeout = options.resetTimeout || 60000;
    this.state = 'CLOSED'; // CLOSED, OPEN, HALF_OPEN
    this.failures = 0;
    this.nextAttempt = Date.now();
  }
  
  async execute(fn) {
    if (this.state === 'OPEN') {
      if (Date.now() < this.nextAttempt) {
        throw new Error('Circuit breaker is OPEN');
      }
      this.state = 'HALF_OPEN';
    }
    
    try {
      const result = await fn();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }
  
  onSuccess() {
    this.failures = 0;
    if (this.state === 'HALF_OPEN') {
      this.state = 'CLOSED';
    }
  }
  
  onFailure() {
    this.failures++;
    if (this.failures >= this.failureThreshold) {
      this.state = 'OPEN';
      this.nextAttempt = Date.now() + this.resetTimeout;
    }
  }
}

const breaker = new CircuitBreaker({
  failureThreshold: 3,
  resetTimeout: 30000
});

async function resilientApiCall() {
  return breaker.execute(async () => {
    return await client.users.list();
  });
}
```

### Retry with Exponential Backoff

```javascript
async function retryWithBackoff(fn, maxRetries = 5) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === maxRetries - 1) {
        throw error;
      }
      
      const delay = Math.min(1000 * Math.pow(2, attempt), 30000);
      const jitter = Math.random() * 1000;
      
      console.log(`Retry attempt ${attempt + 1} after ${delay + jitter}ms`);
      await new Promise(resolve => setTimeout(resolve, delay + jitter));
    }
  }
}

const users = await retryWithBackoff(
  () => client.users.list({ limit: 100 })
);
```



## Advanced Integration Patterns

### Circuit Breaker Pattern

```javascript
class CircuitBreaker {
  constructor(options = {}) {
    this.failureThreshold = options.failureThreshold || 5;
    this.resetTimeout = options.resetTimeout || 60000;
    this.state = 'CLOSED'; // CLOSED, OPEN, HALF_OPEN
    this.failures = 0;
    this.nextAttempt = Date.now();
  }
  
  async execute(fn) {
    if (this.state === 'OPEN') {
      if (Date.now() < this.nextAttempt) {
        throw new Error('Circuit breaker is OPEN');
      }
      this.state = 'HALF_OPEN';
    }
    
    try {
      const result = await fn();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }
  
  onSuccess() {
    this.failures = 0;
    if (this.state === 'HALF_OPEN') {
      this.state = 'CLOSED';
    }
  }
  
  onFailure() {
    this.failures++;
    if (this.failures >= this.failureThreshold) {
      this.state = 'OPEN';
      this.nextAttempt = Date.now() + this.resetTimeout;
    }
  }
}

const breaker = new CircuitBreaker({
  failureThreshold: 3,
  resetTimeout: 30000
});

async function resilientApiCall() {
  return breaker.execute(async () => {
    return await client.users.list();
  });
}
```

### Retry with Exponential Backoff

```javascript
async function retryWithBackoff(fn, maxRetries = 5) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === maxRetries - 1) {
        throw error;
      }
      
      const delay = Math.min(1000 * Math.pow(2, attempt), 30000);
      const jitter = Math.random() * 1000;
      
      console.log(`Retry attempt ${attempt + 1} after ${delay + jitter}ms`);
      await new Promise(resolve => setTimeout(resolve, delay + jitter));
    }
  }
}

const users = await retryWithBackoff(
  () => client.users.list({ limit: 100 })
);
```




## Comprehensive Error Code Reference

| Code | Type | Message | Cause | Solution |
|------|------|---------|-------|----------|
| AUTH001 | authentication_error | Invalid client credentials | Client ID or secret incorrect | Verify credentials in developer portal |
| AUTH002 | authentication_error | Token expired | Access token has expired | Refresh token or re-authenticate |
| AUTH003 | authentication_error | Invalid token signature | Token signature verification failed | Obtain new token |
| AUTH004 | authentication_error | Token not yet valid | Token iat claim is in future | Check system clock synchronization |
| AUTH005 | authentication_error | Refresh token expired | Refresh token has expired | Re-authenticate with client credentials |
| VAL001 | validation_error | Missing required field | Required field not provided | Include all required fields in request |
| VAL002 | validation_error | Invalid email format | Email does not match format | Use valid email address |
| VAL003 | validation_error | Password too weak | Password does not meet complexity requirements | Use strong password (12+ chars, mixed case, numbers, symbols) |
| VAL004 | validation_error | Invalid enum value | Provided value not in allowed set | Use one of the allowed values |
| VAL005 | validation_error | String too long | String exceeds maximum length | Reduce string length to max allowed |
| VAL006 | validation_error | String too short | String below minimum length | Increase string length to min required |
| VAL007 | validation_error | Invalid date format | Date not in ISO 8601 format | Use ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ) |
| VAL008 | validation_error | Invalid UUID format | UUID malformed | Use valid UUID v4 format |
| VAL009 | validation_error | Array too large | Array exceeds maximum size | Reduce array size to max allowed |
| VAL010 | validation_error | Invalid JSON | Request body is not valid JSON | Fix JSON syntax errors |
| RES001 | not_found_error | User not found | User ID does not exist | Verify user ID is correct |
| RES002 | not_found_error | Team not found | Team ID does not exist | Verify team ID is correct |
| RES003 | not_found_error | Project not found | Project ID does not exist | Verify project ID is correct |
| RES004 | not_found_error | Task not found | Task ID does not exist | Verify task ID is correct |
| RES005 | not_found_error | File not found | File ID does not exist | Verify file ID is correct |
| PERM001 | authorization_error | Insufficient permissions | Lacks required scope | Request token with required scope |
| PERM002 | authorization_error | Resource access denied | Not authorized to access resource | Verify ownership or permissions |
| PERM003 | authorization_error | Operation not allowed | Operation forbidden for user role | Contact admin for permission upgrade |
| RATE001 | rate_limit_error | Rate limit exceeded | Too many requests in time window | Implement exponential backoff, wait for reset |
| RATE002 | rate_limit_error | Concurrent request limit | Too many simultaneous requests | Reduce concurrency, queue requests |
| CONF001 | conflict_error | Email already exists | User with email already exists | Use different email address |
| CONF002 | conflict_error | Resource already exists | Duplicate resource creation attempted | Use existing resource or different identifier |
| CONF003 | conflict_error | Concurrent modification | Resource modified by another request | Retry with latest data |
| SRV001 | server_error | Internal server error | Unexpected server error | Retry request, contact support if persists |
| SRV002 | server_error | Database unavailable | Database connection failed | Retry request, wait for service restoration |
| SRV003 | server_error | External service timeout | Upstream service did not respond | Retry request with backoff |
| NET001 | network_error | Connection timeout | Request timed out | Check network connection, retry |
| NET002 | network_error | DNS resolution failed | Could not resolve hostname | Check DNS settings, verify hostname |
| NET003 | network_error | SSL handshake failed | TLS/SSL negotiation failed | Check certificate validity, update TLS version |



## Comprehensive Error Code Reference

| Code | Type | Message | Cause | Solution |
|------|------|---------|-------|----------|
| AUTH001 | authentication_error | Invalid client credentials | Client ID or secret incorrect | Verify credentials in developer portal |
| AUTH002 | authentication_error | Token expired | Access token has expired | Refresh token or re-authenticate |
| AUTH003 | authentication_error | Invalid token signature | Token signature verification failed | Obtain new token |
| AUTH004 | authentication_error | Token not yet valid | Token iat claim is in future | Check system clock synchronization |
| AUTH005 | authentication_error | Refresh token expired | Refresh token has expired | Re-authenticate with client credentials |
| VAL001 | validation_error | Missing required field | Required field not provided | Include all required fields in request |
| VAL002 | validation_error | Invalid email format | Email does not match format | Use valid email address |
| VAL003 | validation_error | Password too weak | Password does not meet complexity requirements | Use strong password (12+ chars, mixed case, numbers, symbols) |
| VAL004 | validation_error | Invalid enum value | Provided value not in allowed set | Use one of the allowed values |
| VAL005 | validation_error | String too long | String exceeds maximum length | Reduce string length to max allowed |
| VAL006 | validation_error | String too short | String below minimum length | Increase string length to min required |
| VAL007 | validation_error | Invalid date format | Date not in ISO 8601 format | Use ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ) |
| VAL008 | validation_error | Invalid UUID format | UUID malformed | Use valid UUID v4 format |
| VAL009 | validation_error | Array too large | Array exceeds maximum size | Reduce array size to max allowed |
| VAL010 | validation_error | Invalid JSON | Request body is not valid JSON | Fix JSON syntax errors |
| RES001 | not_found_error | User not found | User ID does not exist | Verify user ID is correct |
| RES002 | not_found_error | Team not found | Team ID does not exist | Verify team ID is correct |
| RES003 | not_found_error | Project not found | Project ID does not exist | Verify project ID is correct |
| RES004 | not_found_error | Task not found | Task ID does not exist | Verify task ID is correct |
| RES005 | not_found_error | File not found | File ID does not exist | Verify file ID is correct |
| PERM001 | authorization_error | Insufficient permissions | Lacks required scope | Request token with required scope |
| PERM002 | authorization_error | Resource access denied | Not authorized to access resource | Verify ownership or permissions |
| PERM003 | authorization_error | Operation not allowed | Operation forbidden for user role | Contact admin for permission upgrade |
| RATE001 | rate_limit_error | Rate limit exceeded | Too many requests in time window | Implement exponential backoff, wait for reset |
| RATE002 | rate_limit_error | Concurrent request limit | Too many simultaneous requests | Reduce concurrency, queue requests |
| CONF001 | conflict_error | Email already exists | User with email already exists | Use different email address |
| CONF002 | conflict_error | Resource already exists | Duplicate resource creation attempted | Use existing resource or different identifier |
| CONF003 | conflict_error | Concurrent modification | Resource modified by another request | Retry with latest data |
| SRV001 | server_error | Internal server error | Unexpected server error | Retry request, contact support if persists |
| SRV002 | server_error | Database unavailable | Database connection failed | Retry request, wait for service restoration |
| SRV003 | server_error | External service timeout | Upstream service did not respond | Retry request with backoff |
| NET001 | network_error | Connection timeout | Request timed out | Check network connection, retry |
| NET002 | network_error | DNS resolution failed | Could not resolve hostname | Check DNS settings, verify hostname |
| NET003 | network_error | SSL handshake failed | TLS/SSL negotiation failed | Check certificate validity, update TLS version |



## Comprehensive Error Code Reference

| Code | Type | Message | Cause | Solution |
|------|------|---------|-------|----------|
| AUTH001 | authentication_error | Invalid client credentials | Client ID or secret incorrect | Verify credentials in developer portal |
| AUTH002 | authentication_error | Token expired | Access token has expired | Refresh token or re-authenticate |
| AUTH003 | authentication_error | Invalid token signature | Token signature verification failed | Obtain new token |
| AUTH004 | authentication_error | Token not yet valid | Token iat claim is in future | Check system clock synchronization |
| AUTH005 | authentication_error | Refresh token expired | Refresh token has expired | Re-authenticate with client credentials |
| VAL001 | validation_error | Missing required field | Required field not provided | Include all required fields in request |
| VAL002 | validation_error | Invalid email format | Email does not match format | Use valid email address |
| VAL003 | validation_error | Password too weak | Password does not meet complexity requirements | Use strong password (12+ chars, mixed case, numbers, symbols) |
| VAL004 | validation_error | Invalid enum value | Provided value not in allowed set | Use one of the allowed values |
| VAL005 | validation_error | String too long | String exceeds maximum length | Reduce string length to max allowed |
| VAL006 | validation_error | String too short | String below minimum length | Increase string length to min required |
| VAL007 | validation_error | Invalid date format | Date not in ISO 8601 format | Use ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ) |
| VAL008 | validation_error | Invalid UUID format | UUID malformed | Use valid UUID v4 format |
| VAL009 | validation_error | Array too large | Array exceeds maximum size | Reduce array size to max allowed |
| VAL010 | validation_error | Invalid JSON | Request body is not valid JSON | Fix JSON syntax errors |
| RES001 | not_found_error | User not found | User ID does not exist | Verify user ID is correct |
| RES002 | not_found_error | Team not found | Team ID does not exist | Verify team ID is correct |
| RES003 | not_found_error | Project not found | Project ID does not exist | Verify project ID is correct |
| RES004 | not_found_error | Task not found | Task ID does not exist | Verify task ID is correct |
| RES005 | not_found_error | File not found | File ID does not exist | Verify file ID is correct |
| PERM001 | authorization_error | Insufficient permissions | Lacks required scope | Request token with required scope |
| PERM002 | authorization_error | Resource access denied | Not authorized to access resource | Verify ownership or permissions |
| PERM003 | authorization_error | Operation not allowed | Operation forbidden for user role | Contact admin for permission upgrade |
| RATE001 | rate_limit_error | Rate limit exceeded | Too many requests in time window | Implement exponential backoff, wait for reset |
| RATE002 | rate_limit_error | Concurrent request limit | Too many simultaneous requests | Reduce concurrency, queue requests |
| CONF001 | conflict_error | Email already exists | User with email already exists | Use different email address |
| CONF002 | conflict_error | Resource already exists | Duplicate resource creation attempted | Use existing resource or different identifier |
| CONF003 | conflict_error | Concurrent modification | Resource modified by another request | Retry with latest data |
| SRV001 | server_error | Internal server error | Unexpected server error | Retry request, contact support if persists |
| SRV002 | server_error | Database unavailable | Database connection failed | Retry request, wait for service restoration |
| SRV003 | server_error | External service timeout | Upstream service did not respond | Retry request with backoff |
| NET001 | network_error | Connection timeout | Request timed out | Check network connection, retry |
| NET002 | network_error | DNS resolution failed | Could not resolve hostname | Check DNS settings, verify hostname |
| NET003 | network_error | SSL handshake failed | TLS/SSL negotiation failed | Check certificate validity, update TLS version |




## Complete Production-Ready Examples

### High-Throughput Data Processor

```javascript
const { ApiClient } = require('@example/api-sdk');
const pLimit = require('p-limit');
const ProgressBar = require('progress');

class DataProcessor {
  constructor(apiClient, options = {}) {
    this.client = apiClient;
    this.concurrency = options.concurrency || 10;
    this.batchSize = options.batchSize || 100;
    this.limit = pLimit(this.concurrency);
  }
  
  async processAllUsers(processFn) {
    let cursor = null;
    let totalProcessed = 0;
    
    // Get total count for progress bar
    const initial = await this.client.users.list({ limit: 1 });
    const total = initial.pagination.total_count;
    
    const bar = new ProgressBar('Processing [:bar] :current/:total :percent :etas', {
      total: total,
      width: 40
    });
    
    do {
      const response = await this.client.users.list({
        cursor: cursor,
        limit: this.batchSize
      });
      
      // Process batch concurrently with limit
      const promises = response.data.map(user =>
        this.limit(() => processFn(user))
      );
      
      await Promise.all(promises);
      
      totalProcessed += response.data.length;
      bar.tick(response.data.length);
      
      cursor = response.pagination.has_more ? response.pagination.cursor : null;
      
    } while (cursor);
    
    return totalProcessed;
  }
  
  async bulkUpdate(updates) {
    const chunks = this.chunk(updates, this.batchSize);
    const results = {
      success: 0,
      failed: 0,
      errors: []
    };
    
    for (const chunk of chunks) {
      const promises = chunk.map(({ id, data }) =>
        this.limit(async () => {
          try {
            await this.client.users.update(id, data);
            results.success++;
          } catch (error) {
            results.failed++;
            results.errors.push({ id, error: error.message });
          }
        })
      );
      
      await Promise.all(promises);
    }
    
    return results;
  }
  
  chunk(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  }
}

// Usage
const processor = new DataProcessor(client, {
  concurrency: 20,
  batchSize: 100
});

await processor.processAllUsers(async (user) => {
  // Process each user
  console.log(`Processing ${user.email}`);
});

const updates = [
  { id: 'usr_123', data: { metadata: { processed: true } } },
  { id: 'usr_456', data: { metadata: { processed: true } } },
  // ... thousands more
];

const result = await processor.bulkUpdate(updates);
console.log(`Success: ${result.success}, Failed: ${result.failed}`);
```



## Complete Production-Ready Examples

### High-Throughput Data Processor

```javascript
const { ApiClient } = require('@example/api-sdk');
const pLimit = require('p-limit');
const ProgressBar = require('progress');

class DataProcessor {
  constructor(apiClient, options = {}) {
    this.client = apiClient;
    this.concurrency = options.concurrency || 10;
    this.batchSize = options.batchSize || 100;
    this.limit = pLimit(this.concurrency);
  }
  
  async processAllUsers(processFn) {
    let cursor = null;
    let totalProcessed = 0;
    
    // Get total count for progress bar
    const initial = await this.client.users.list({ limit: 1 });
    const total = initial.pagination.total_count;
    
    const bar = new ProgressBar('Processing [:bar] :current/:total :percent :etas', {
      total: total,
      width: 40
    });
    
    do {
      const response = await this.client.users.list({
        cursor: cursor,
        limit: this.batchSize
      });
      
      // Process batch concurrently with limit
      const promises = response.data.map(user =>
        this.limit(() => processFn(user))
      );
      
      await Promise.all(promises);
      
      totalProcessed += response.data.length;
      bar.tick(response.data.length);
      
      cursor = response.pagination.has_more ? response.pagination.cursor : null;
      
    } while (cursor);
    
    return totalProcessed;
  }
  
  async bulkUpdate(updates) {
    const chunks = this.chunk(updates, this.batchSize);
    const results = {
      success: 0,
      failed: 0,
      errors: []
    };
    
    for (const chunk of chunks) {
      const promises = chunk.map(({ id, data }) =>
        this.limit(async () => {
          try {
            await this.client.users.update(id, data);
            results.success++;
          } catch (error) {
            results.failed++;
            results.errors.push({ id, error: error.message });
          }
        })
      );
      
      await Promise.all(promises);
    }
    
    return results;
  }
  
  chunk(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  }
}

// Usage
const processor = new DataProcessor(client, {
  concurrency: 20,
  batchSize: 100
});

await processor.processAllUsers(async (user) => {
  // Process each user
  console.log(`Processing ${user.email}`);
});

const updates = [
  { id: 'usr_123', data: { metadata: { processed: true } } },
  { id: 'usr_456', data: { metadata: { processed: true } } },
  // ... thousands more
];

const result = await processor.bulkUpdate(updates);
console.log(`Success: ${result.success}, Failed: ${result.failed}`);
```



## Complete Production-Ready Examples

### High-Throughput Data Processor

```javascript
const { ApiClient } = require('@example/api-sdk');
const pLimit = require('p-limit');
const ProgressBar = require('progress');

class DataProcessor {
  constructor(apiClient, options = {}) {
    this.client = apiClient;
    this.concurrency = options.concurrency || 10;
    this.batchSize = options.batchSize || 100;
    this.limit = pLimit(this.concurrency);
  }
  
  async processAllUsers(processFn) {
    let cursor = null;
    let totalProcessed = 0;
    
    // Get total count for progress bar
    const initial = await this.client.users.list({ limit: 1 });
    const total = initial.pagination.total_count;
    
    const bar = new ProgressBar('Processing [:bar] :current/:total :percent :etas', {
      total: total,
      width: 40
    });
    
    do {
      const response = await this.client.users.list({
        cursor: cursor,
        limit: this.batchSize
      });
      
      // Process batch concurrently with limit
      const promises = response.data.map(user =>
        this.limit(() => processFn(user))
      );
      
      await Promise.all(promises);
      
      totalProcessed += response.data.length;
      bar.tick(response.data.length);
      
      cursor = response.pagination.has_more ? response.pagination.cursor : null;
      
    } while (cursor);
    
    return totalProcessed;
  }
  
  async bulkUpdate(updates) {
    const chunks = this.chunk(updates, this.batchSize);
    const results = {
      success: 0,
      failed: 0,
      errors: []
    };
    
    for (const chunk of chunks) {
      const promises = chunk.map(({ id, data }) =>
        this.limit(async () => {
          try {
            await this.client.users.update(id, data);
            results.success++;
          } catch (error) {
            results.failed++;
            results.errors.push({ id, error: error.message });
          }
        })
      );
      
      await Promise.all(promises);
    }
    
    return results;
  }
  
  chunk(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  }
}

// Usage
const processor = new DataProcessor(client, {
  concurrency: 20,
  batchSize: 100
});

await processor.processAllUsers(async (user) => {
  // Process each user
  console.log(`Processing ${user.email}`);
});

const updates = [
  { id: 'usr_123', data: { metadata: { processed: true } } },
  { id: 'usr_456', data: { metadata: { processed: true } } },
  // ... thousands more
];

const result = await processor.bulkUpdate(updates);
console.log(`Success: ${result.success}, Failed: ${result.failed}`);
```



## Complete Production-Ready Examples

### High-Throughput Data Processor

```javascript
const { ApiClient } = require('@example/api-sdk');
const pLimit = require('p-limit');
const ProgressBar = require('progress');

class DataProcessor {
  constructor(apiClient, options = {}) {
    this.client = apiClient;
    this.concurrency = options.concurrency || 10;
    this.batchSize = options.batchSize || 100;
    this.limit = pLimit(this.concurrency);
  }
  
  async processAllUsers(processFn) {
    let cursor = null;
    let totalProcessed = 0;
    
    // Get total count for progress bar
    const initial = await this.client.users.list({ limit: 1 });
    const total = initial.pagination.total_count;
    
    const bar = new ProgressBar('Processing [:bar] :current/:total :percent :etas', {
      total: total,
      width: 40
    });
    
    do {
      const response = await this.client.users.list({
        cursor: cursor,
        limit: this.batchSize
      });
      
      // Process batch concurrently with limit
      const promises = response.data.map(user =>
        this.limit(() => processFn(user))
      );
      
      await Promise.all(promises);
      
      totalProcessed += response.data.length;
      bar.tick(response.data.length);
      
      cursor = response.pagination.has_more ? response.pagination.cursor : null;
      
    } while (cursor);
    
    return totalProcessed;
  }
  
  async bulkUpdate(updates) {
    const chunks = this.chunk(updates, this.batchSize);
    const results = {
      success: 0,
      failed: 0,
      errors: []
    };
    
    for (const chunk of chunks) {
      const promises = chunk.map(({ id, data }) =>
        this.limit(async () => {
          try {
            await this.client.users.update(id, data);
            results.success++;
          } catch (error) {
            results.failed++;
            results.errors.push({ id, error: error.message });
          }
        })
      );
      
      await Promise.all(promises);
    }
    
    return results;
  }
  
  chunk(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  }
}

// Usage
const processor = new DataProcessor(client, {
  concurrency: 20,
  batchSize: 100
});

await processor.processAllUsers(async (user) => {
  // Process each user
  console.log(`Processing ${user.email}`);
});

const updates = [
  { id: 'usr_123', data: { metadata: { processed: true } } },
  { id: 'usr_456', data: { metadata: { processed: true } } },
  // ... thousands more
];

const result = await processor.bulkUpdate(updates);
console.log(`Success: ${result.success}, Failed: ${result.failed}`);
```



## Extended Language Examples - Part 1

### Node.js Production Patterns 1

```javascript
// Production-ready user service implementation
class UserServiceProduction1 {
  constructor(apiClient, logger, metrics) {
    this.client = apiClient;
    this.logger = logger;
    this.metrics = metrics;
    this.cache = new Map();
  }
  
  async getUserWithRetry(userId, maxRetries = 3) {
    const startTime = Date.now();
    
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const user = await this.client.users.get(userId);
        
        this.metrics.recordLatency(
          'api.users.get',
          Date.now() - startTime
        );
        
        return user;
      } catch (error) {
        this.logger.warn(`Attempt ${attempt + 1} failed for user ${userId}`);
        
        if (attempt === maxRetries - 1) {
          this.metrics.increment('api.users.get.failure');
          throw error;
        }
        
        await this.sleep(Math.pow(2, attempt) * 1000);
      }
    }
  }
  
  async batchGetUsers(userIds) {
    const results = new Map();
    const errors = new Map();
    
    const chunks = this.chunkArray(userIds, 10);
    
    for (const chunk of chunks) {
      const promises = chunk.map(async id => {
        try {
          const user = await this.getUserWithRetry(id);
          results.set(id, user);
        } catch (error) {
          errors.set(id, error.message);
        }
      });
      
      await Promise.all(promises);
    }
    
    return { results, errors };
  }
  
  chunkArray(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  }
  
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
```

### Python Async Patterns 1

```python
import asyncio
from typing import List, Dict, Optional
import aiohttp
from example_api_sdk import AsyncApiClient

class AsyncUserService1:
    def __init__(self, client: AsyncApiClient):
        self.client = client
        self.semaphore = asyncio.Semaphore(20)
    
    async def get_user_with_retry(
        self, 
        user_id: str, 
        max_retries: int = 3
    ) -> Optional[Dict]:
        for attempt in range(max_retries):
            try:
                async with self.semaphore:
                    user = await self.client.users.get(user_id)
                    return user
            except Exception as e:
                if attempt == max_retries - 1:
                    raise
                await asyncio.sleep(2 ** attempt)
    
    async def batch_get_users(
        self, 
        user_ids: List[str]
    ) -> Dict[str, any]:
        tasks = [
            self.get_user_with_retry(user_id) 
            for user_id in user_ids
        ]
        
        results = await asyncio.gather(*tasks, return_exceptions=True)
        
        success_count = sum(1 for r in results if not isinstance(r, Exception))
        error_count = len(results) - success_count
        
        return {
            'results': [r for r in results if not isinstance(r, Exception)],
            'success_count': success_count,
            'error_count': error_count
        }
```

### Go Concurrent Patterns 1

```go
package api

import (
    "context"
    "sync"
    "time"
)

type ConcurrentProcessor1 struct {
    client      *ClientV2
    maxWorkers  int
    rateLimiter *time.Ticker
}

func NewConcurrentProcessor1(client *ClientV2, workers int) *ConcurrentProcessor1 {
    return &ConcurrentProcessor1{
        client:      client,
        maxWorkers:  workers,
        rateLimiter: time.NewTicker(time.Second / 100),
    }
}

func (p *ConcurrentProcessor1) ProcessUsers(
    ctx context.Context,
    userIDs []string,
) ([]User, []error) {
    jobs := make(chan string, len(userIDs))
    results := make(chan User, len(userIDs))
    errors := make(chan error, len(userIDs))
    
    var wg sync.WaitGroup
    
    // Start workers
    for i := 0; i < p.maxWorkers; i++ {
        wg.Add(1)
        go func() {
            defer wg.Done()
            for userID := range jobs {
                <-p.rateLimiter.C  // Rate limiting
                
                user, _, err := p.client.ListUsers(ctx, 1, nil)
                if err != nil {
                    errors <- err
                    continue
                }
                
                if len(user) > 0 {
                    results <- user[0]
                }
            }
        }()
    }
    
    // Send jobs
    for _, id := range userIDs {
        jobs <- id
    }
    close(jobs)
    
    wg.Wait()
    close(results)
    close(errors)
    
    var users []User
    var errs []error
    
    for user := range results {
        users = append(users, user)
    }
    
    for err := range errors {
        errs = append(errs, err)
    }
    
    return users, errs
}
```




## Extended Language Examples - Part 2

### Node.js Production Patterns 2

```javascript
// Production-ready user service implementation
class UserServiceProduction2 {
  constructor(apiClient, logger, metrics) {
    this.client = apiClient;
    this.logger = logger;
    this.metrics = metrics;
    this.cache = new Map();
  }
  
  async getUserWithRetry(userId, maxRetries = 3) {
    const startTime = Date.now();
    
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const user = await this.client.users.get(userId);
        
        this.metrics.recordLatency(
          'api.users.get',
          Date.now() - startTime
        );
        
        return user;
      } catch (error) {
        this.logger.warn(`Attempt ${attempt + 1} failed for user ${userId}`);
        
        if (attempt === maxRetries - 1) {
          this.metrics.increment('api.users.get.failure');
          throw error;
        }
        
        await this.sleep(Math.pow(2, attempt) * 1000);
      }
    }
  }
  
  async batchGetUsers(userIds) {
    const results = new Map();
    const errors = new Map();
    
    const chunks = this.chunkArray(userIds, 10);
    
    for (const chunk of chunks) {
      const promises = chunk.map(async id => {
        try {
          const user = await this.getUserWithRetry(id);
          results.set(id, user);
        } catch (error) {
          errors.set(id, error.message);
        }
      });
      
      await Promise.all(promises);
    }
    
    return { results, errors };
  }
  
  chunkArray(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  }
  
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
```

### Python Async Patterns 2

```python
import asyncio
from typing import List, Dict, Optional
import aiohttp
from example_api_sdk import AsyncApiClient

class AsyncUserService2:
    def __init__(self, client: AsyncApiClient):
        self.client = client
        self.semaphore = asyncio.Semaphore(20)
    
    async def get_user_with_retry(
        self, 
        user_id: str, 
        max_retries: int = 3
    ) -> Optional[Dict]:
        for attempt in range(max_retries):
            try:
                async with self.semaphore:
                    user = await self.client.users.get(user_id)
                    return user
            except Exception as e:
                if attempt == max_retries - 1:
                    raise
                await asyncio.sleep(2 ** attempt)
    
    async def batch_get_users(
        self, 
        user_ids: List[str]
    ) -> Dict[str, any]:
        tasks = [
            self.get_user_with_retry(user_id) 
            for user_id in user_ids
        ]
        
        results = await asyncio.gather(*tasks, return_exceptions=True)
        
        success_count = sum(1 for r in results if not isinstance(r, Exception))
        error_count = len(results) - success_count
        
        return {
            'results': [r for r in results if not isinstance(r, Exception)],
            'success_count': success_count,
            'error_count': error_count
        }
```

### Go Concurrent Patterns 2

```go
package api

import (
    "context"
    "sync"
    "time"
)

type ConcurrentProcessor2 struct {
    client      *ClientV2
    maxWorkers  int
    rateLimiter *time.Ticker
}

func NewConcurrentProcessor2(client *ClientV2, workers int) *ConcurrentProcessor2 {
    return &ConcurrentProcessor2{
        client:      client,
        maxWorkers:  workers,
        rateLimiter: time.NewTicker(time.Second / 100),
    }
}

func (p *ConcurrentProcessor2) ProcessUsers(
    ctx context.Context,
    userIDs []string,
) ([]User, []error) {
    jobs := make(chan string, len(userIDs))
    results := make(chan User, len(userIDs))
    errors := make(chan error, len(userIDs))
    
    var wg sync.WaitGroup
    
    // Start workers
    for i := 0; i < p.maxWorkers; i++ {
        wg.Add(1)
        go func() {
            defer wg.Done()
            for userID := range jobs {
                <-p.rateLimiter.C  // Rate limiting
                
                user, _, err := p.client.ListUsers(ctx, 1, nil)
                if err != nil {
                    errors <- err
                    continue
                }
                
                if len(user) > 0 {
                    results <- user[0]
                }
            }
        }()
    }
    
    // Send jobs
    for _, id := range userIDs {
        jobs <- id
    }
    close(jobs)
    
    wg.Wait()
    close(results)
    close(errors)
    
    var users []User
    var errs []error
    
    for user := range results {
        users = append(users, user)
    }
    
    for err := range errors {
        errs = append(errs, err)
    }
    
    return users, errs
}
```




## Extended Language Examples - Part 3

### Node.js Production Patterns 3

```javascript
// Production-ready user service implementation
class UserServiceProduction3 {
  constructor(apiClient, logger, metrics) {
    this.client = apiClient;
    this.logger = logger;
    this.metrics = metrics;
    this.cache = new Map();
  }
  
  async getUserWithRetry(userId, maxRetries = 3) {
    const startTime = Date.now();
    
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const user = await this.client.users.get(userId);
        
        this.metrics.recordLatency(
          'api.users.get',
          Date.now() - startTime
        );
        
        return user;
      } catch (error) {
        this.logger.warn(`Attempt ${attempt + 1} failed for user ${userId}`);
        
        if (attempt === maxRetries - 1) {
          this.metrics.increment('api.users.get.failure');
          throw error;
        }
        
        await this.sleep(Math.pow(2, attempt) * 1000);
      }
    }
  }
  
  async batchGetUsers(userIds) {
    const results = new Map();
    const errors = new Map();
    
    const chunks = this.chunkArray(userIds, 10);
    
    for (const chunk of chunks) {
      const promises = chunk.map(async id => {
        try {
          const user = await this.getUserWithRetry(id);
          results.set(id, user);
        } catch (error) {
          errors.set(id, error.message);
        }
      });
      
      await Promise.all(promises);
    }
    
    return { results, errors };
  }
  
  chunkArray(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  }
  
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
```

### Python Async Patterns 3

```python
import asyncio
from typing import List, Dict, Optional
import aiohttp
from example_api_sdk import AsyncApiClient

class AsyncUserService3:
    def __init__(self, client: AsyncApiClient):
        self.client = client
        self.semaphore = asyncio.Semaphore(20)
    
    async def get_user_with_retry(
        self, 
        user_id: str, 
        max_retries: int = 3
    ) -> Optional[Dict]:
        for attempt in range(max_retries):
            try:
                async with self.semaphore:
                    user = await self.client.users.get(user_id)
                    return user
            except Exception as e:
                if attempt == max_retries - 1:
                    raise
                await asyncio.sleep(2 ** attempt)
    
    async def batch_get_users(
        self, 
        user_ids: List[str]
    ) -> Dict[str, any]:
        tasks = [
            self.get_user_with_retry(user_id) 
            for user_id in user_ids
        ]
        
        results = await asyncio.gather(*tasks, return_exceptions=True)
        
        success_count = sum(1 for r in results if not isinstance(r, Exception))
        error_count = len(results) - success_count
        
        return {
            'results': [r for r in results if not isinstance(r, Exception)],
            'success_count': success_count,
            'error_count': error_count
        }
```

### Go Concurrent Patterns 3

```go
package api

import (
    "context"
    "sync"
    "time"
)

type ConcurrentProcessor3 struct {
    client      *ClientV2
    maxWorkers  int
    rateLimiter *time.Ticker
}

func NewConcurrentProcessor3(client *ClientV2, workers int) *ConcurrentProcessor3 {
    return &ConcurrentProcessor3{
        client:      client,
        maxWorkers:  workers,
        rateLimiter: time.NewTicker(time.Second / 100),
    }
}

func (p *ConcurrentProcessor3) ProcessUsers(
    ctx context.Context,
    userIDs []string,
) ([]User, []error) {
    jobs := make(chan string, len(userIDs))
    results := make(chan User, len(userIDs))
    errors := make(chan error, len(userIDs))
    
    var wg sync.WaitGroup
    
    // Start workers
    for i := 0; i < p.maxWorkers; i++ {
        wg.Add(1)
        go func() {
            defer wg.Done()
            for userID := range jobs {
                <-p.rateLimiter.C  // Rate limiting
                
                user, _, err := p.client.ListUsers(ctx, 1, nil)
                if err != nil {
                    errors <- err
                    continue
                }
                
                if len(user) > 0 {
                    results <- user[0]
                }
            }
        }()
    }
    
    // Send jobs
    for _, id := range userIDs {
        jobs <- id
    }
    close(jobs)
    
    wg.Wait()
    close(results)
    close(errors)
    
    var users []User
    var errs []error
    
    for user := range results {
        users = append(users, user)
    }
    
    for err := range errors {
        errs = append(errs, err)
    }
    
    return users, errs
}
```




## Extended Language Examples - Part 4

### Node.js Production Patterns 4

```javascript
// Production-ready user service implementation
class UserServiceProduction4 {
  constructor(apiClient, logger, metrics) {
    this.client = apiClient;
    this.logger = logger;
    this.metrics = metrics;
    this.cache = new Map();
  }
  
  async getUserWithRetry(userId, maxRetries = 3) {
    const startTime = Date.now();
    
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const user = await this.client.users.get(userId);
        
        this.metrics.recordLatency(
          'api.users.get',
          Date.now() - startTime
        );
        
        return user;
      } catch (error) {
        this.logger.warn(`Attempt ${attempt + 1} failed for user ${userId}`);
        
        if (attempt === maxRetries - 1) {
          this.metrics.increment('api.users.get.failure');
          throw error;
        }
        
        await this.sleep(Math.pow(2, attempt) * 1000);
      }
    }
  }
  
  async batchGetUsers(userIds) {
    const results = new Map();
    const errors = new Map();
    
    const chunks = this.chunkArray(userIds, 10);
    
    for (const chunk of chunks) {
      const promises = chunk.map(async id => {
        try {
          const user = await this.getUserWithRetry(id);
          results.set(id, user);
        } catch (error) {
          errors.set(id, error.message);
        }
      });
      
      await Promise.all(promises);
    }
    
    return { results, errors };
  }
  
  chunkArray(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  }
  
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
```

### Python Async Patterns 4

```python
import asyncio
from typing import List, Dict, Optional
import aiohttp
from example_api_sdk import AsyncApiClient

class AsyncUserService4:
    def __init__(self, client: AsyncApiClient):
        self.client = client
        self.semaphore = asyncio.Semaphore(20)
    
    async def get_user_with_retry(
        self, 
        user_id: str, 
        max_retries: int = 3
    ) -> Optional[Dict]:
        for attempt in range(max_retries):
            try:
                async with self.semaphore:
                    user = await self.client.users.get(user_id)
                    return user
            except Exception as e:
                if attempt == max_retries - 1:
                    raise
                await asyncio.sleep(2 ** attempt)
    
    async def batch_get_users(
        self, 
        user_ids: List[str]
    ) -> Dict[str, any]:
        tasks = [
            self.get_user_with_retry(user_id) 
            for user_id in user_ids
        ]
        
        results = await asyncio.gather(*tasks, return_exceptions=True)
        
        success_count = sum(1 for r in results if not isinstance(r, Exception))
        error_count = len(results) - success_count
        
        return {
            'results': [r for r in results if not isinstance(r, Exception)],
            'success_count': success_count,
            'error_count': error_count
        }
```

### Go Concurrent Patterns 4

```go
package api

import (
    "context"
    "sync"
    "time"
)

type ConcurrentProcessor4 struct {
    client      *ClientV2
    maxWorkers  int
    rateLimiter *time.Ticker
}

func NewConcurrentProcessor4(client *ClientV2, workers int) *ConcurrentProcessor4 {
    return &ConcurrentProcessor4{
        client:      client,
        maxWorkers:  workers,
        rateLimiter: time.NewTicker(time.Second / 100),
    }
}

func (p *ConcurrentProcessor4) ProcessUsers(
    ctx context.Context,
    userIDs []string,
) ([]User, []error) {
    jobs := make(chan string, len(userIDs))
    results := make(chan User, len(userIDs))
    errors := make(chan error, len(userIDs))
    
    var wg sync.WaitGroup
    
    // Start workers
    for i := 0; i < p.maxWorkers; i++ {
        wg.Add(1)
        go func() {
            defer wg.Done()
            for userID := range jobs {
                <-p.rateLimiter.C  // Rate limiting
                
                user, _, err := p.client.ListUsers(ctx, 1, nil)
                if err != nil {
                    errors <- err
                    continue
                }
                
                if len(user) > 0 {
                    results <- user[0]
                }
            }
        }()
    }
    
    // Send jobs
    for _, id := range userIDs {
        jobs <- id
    }
    close(jobs)
    
    wg.Wait()
    close(results)
    close(errors)
    
    var users []User
    var errs []error
    
    for user := range results {
        users = append(users, user)
    }
    
    for err := range errors {
        errs = append(errs, err)
    }
    
    return users, errs
}
```




## Extended Language Examples - Part 5

### Node.js Production Patterns 5

```javascript
// Production-ready user service implementation
class UserServiceProduction5 {
  constructor(apiClient, logger, metrics) {
    this.client = apiClient;
    this.logger = logger;
    this.metrics = metrics;
    this.cache = new Map();
  }
  
  async getUserWithRetry(userId, maxRetries = 3) {
    const startTime = Date.now();
    
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const user = await this.client.users.get(userId);
        
        this.metrics.recordLatency(
          'api.users.get',
          Date.now() - startTime
        );
        
        return user;
      } catch (error) {
        this.logger.warn(`Attempt ${attempt + 1} failed for user ${userId}`);
        
        if (attempt === maxRetries - 1) {
          this.metrics.increment('api.users.get.failure');
          throw error;
        }
        
        await this.sleep(Math.pow(2, attempt) * 1000);
      }
    }
  }
  
  async batchGetUsers(userIds) {
    const results = new Map();
    const errors = new Map();
    
    const chunks = this.chunkArray(userIds, 10);
    
    for (const chunk of chunks) {
      const promises = chunk.map(async id => {
        try {
          const user = await this.getUserWithRetry(id);
          results.set(id, user);
        } catch (error) {
          errors.set(id, error.message);
        }
      });
      
      await Promise.all(promises);
    }
    
    return { results, errors };
  }
  
  chunkArray(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  }
  
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
```

### Python Async Patterns 5

```python
import asyncio
from typing import List, Dict, Optional
import aiohttp
from example_api_sdk import AsyncApiClient

class AsyncUserService5:
    def __init__(self, client: AsyncApiClient):
        self.client = client
        self.semaphore = asyncio.Semaphore(20)
    
    async def get_user_with_retry(
        self, 
        user_id: str, 
        max_retries: int = 3
    ) -> Optional[Dict]:
        for attempt in range(max_retries):
            try:
                async with self.semaphore:
                    user = await self.client.users.get(user_id)
                    return user
            except Exception as e:
                if attempt == max_retries - 1:
                    raise
                await asyncio.sleep(2 ** attempt)
    
    async def batch_get_users(
        self, 
        user_ids: List[str]
    ) -> Dict[str, any]:
        tasks = [
            self.get_user_with_retry(user_id) 
            for user_id in user_ids
        ]
        
        results = await asyncio.gather(*tasks, return_exceptions=True)
        
        success_count = sum(1 for r in results if not isinstance(r, Exception))
        error_count = len(results) - success_count
        
        return {
            'results': [r for r in results if not isinstance(r, Exception)],
            'success_count': success_count,
            'error_count': error_count
        }
```

### Go Concurrent Patterns 5

```go
package api

import (
    "context"
    "sync"
    "time"
)

type ConcurrentProcessor5 struct {
    client      *ClientV2
    maxWorkers  int
    rateLimiter *time.Ticker
}

func NewConcurrentProcessor5(client *ClientV2, workers int) *ConcurrentProcessor5 {
    return &ConcurrentProcessor5{
        client:      client,
        maxWorkers:  workers,
        rateLimiter: time.NewTicker(time.Second / 100),
    }
}

func (p *ConcurrentProcessor5) ProcessUsers(
    ctx context.Context,
    userIDs []string,
) ([]User, []error) {
    jobs := make(chan string, len(userIDs))
    results := make(chan User, len(userIDs))
    errors := make(chan error, len(userIDs))
    
    var wg sync.WaitGroup
    
    // Start workers
    for i := 0; i < p.maxWorkers; i++ {
        wg.Add(1)
        go func() {
            defer wg.Done()
            for userID := range jobs {
                <-p.rateLimiter.C  // Rate limiting
                
                user, _, err := p.client.ListUsers(ctx, 1, nil)
                if err != nil {
                    errors <- err
                    continue
                }
                
                if len(user) > 0 {
                    results <- user[0]
                }
            }
        }()
    }
    
    // Send jobs
    for _, id := range userIDs {
        jobs <- id
    }
    close(jobs)
    
    wg.Wait()
    close(results)
    close(errors)
    
    var users []User
    var errs []error
    
    for user := range results {
        users = append(users, user)
    }
    
    for err := range errors {
        errs = append(errs, err)
    }
    
    return users, errs
}
```




## Extended Language Examples - Part 6

### Node.js Production Patterns 6

```javascript
// Production-ready user service implementation
class UserServiceProduction6 {
  constructor(apiClient, logger, metrics) {
    this.client = apiClient;
    this.logger = logger;
    this.metrics = metrics;
    this.cache = new Map();
  }
  
  async getUserWithRetry(userId, maxRetries = 3) {
    const startTime = Date.now();
    
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const user = await this.client.users.get(userId);
        
        this.metrics.recordLatency(
          'api.users.get',
          Date.now() - startTime
        );
        
        return user;
      } catch (error) {
        this.logger.warn(`Attempt ${attempt + 1} failed for user ${userId}`);
        
        if (attempt === maxRetries - 1) {
          this.metrics.increment('api.users.get.failure');
          throw error;
        }
        
        await this.sleep(Math.pow(2, attempt) * 1000);
      }
    }
  }
  
  async batchGetUsers(userIds) {
    const results = new Map();
    const errors = new Map();
    
    const chunks = this.chunkArray(userIds, 10);
    
    for (const chunk of chunks) {
      const promises = chunk.map(async id => {
        try {
          const user = await this.getUserWithRetry(id);
          results.set(id, user);
        } catch (error) {
          errors.set(id, error.message);
        }
      });
      
      await Promise.all(promises);
    }
    
    return { results, errors };
  }
  
  chunkArray(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  }
  
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
```

### Python Async Patterns 6

```python
import asyncio
from typing import List, Dict, Optional
import aiohttp
from example_api_sdk import AsyncApiClient

class AsyncUserService6:
    def __init__(self, client: AsyncApiClient):
        self.client = client
        self.semaphore = asyncio.Semaphore(20)
    
    async def get_user_with_retry(
        self, 
        user_id: str, 
        max_retries: int = 3
    ) -> Optional[Dict]:
        for attempt in range(max_retries):
            try:
                async with self.semaphore:
                    user = await self.client.users.get(user_id)
                    return user
            except Exception as e:
                if attempt == max_retries - 1:
                    raise
                await asyncio.sleep(2 ** attempt)
    
    async def batch_get_users(
        self, 
        user_ids: List[str]
    ) -> Dict[str, any]:
        tasks = [
            self.get_user_with_retry(user_id) 
            for user_id in user_ids
        ]
        
        results = await asyncio.gather(*tasks, return_exceptions=True)
        
        success_count = sum(1 for r in results if not isinstance(r, Exception))
        error_count = len(results) - success_count
        
        return {
            'results': [r for r in results if not isinstance(r, Exception)],
            'success_count': success_count,
            'error_count': error_count
        }
```

### Go Concurrent Patterns 6

```go
package api

import (
    "context"
    "sync"
    "time"
)

type ConcurrentProcessor6 struct {
    client      *ClientV2
    maxWorkers  int
    rateLimiter *time.Ticker
}

func NewConcurrentProcessor6(client *ClientV2, workers int) *ConcurrentProcessor6 {
    return &ConcurrentProcessor6{
        client:      client,
        maxWorkers:  workers,
        rateLimiter: time.NewTicker(time.Second / 100),
    }
}

func (p *ConcurrentProcessor6) ProcessUsers(
    ctx context.Context,
    userIDs []string,
) ([]User, []error) {
    jobs := make(chan string, len(userIDs))
    results := make(chan User, len(userIDs))
    errors := make(chan error, len(userIDs))
    
    var wg sync.WaitGroup
    
    // Start workers
    for i := 0; i < p.maxWorkers; i++ {
        wg.Add(1)
        go func() {
            defer wg.Done()
            for userID := range jobs {
                <-p.rateLimiter.C  // Rate limiting
                
                user, _, err := p.client.ListUsers(ctx, 1, nil)
                if err != nil {
                    errors <- err
                    continue
                }
                
                if len(user) > 0 {
                    results <- user[0]
                }
            }
        }()
    }
    
    // Send jobs
    for _, id := range userIDs {
        jobs <- id
    }
    close(jobs)
    
    wg.Wait()
    close(results)
    close(errors)
    
    var users []User
    var errs []error
    
    for user := range results {
        users = append(users, user)
    }
    
    for err := range errors {
        errs = append(errs, err)
    }
    
    return users, errs
}
```




## Extended Language Examples - Part 7

### Node.js Production Patterns 7

```javascript
// Production-ready user service implementation
class UserServiceProduction7 {
  constructor(apiClient, logger, metrics) {
    this.client = apiClient;
    this.logger = logger;
    this.metrics = metrics;
    this.cache = new Map();
  }
  
  async getUserWithRetry(userId, maxRetries = 3) {
    const startTime = Date.now();
    
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const user = await this.client.users.get(userId);
        
        this.metrics.recordLatency(
          'api.users.get',
          Date.now() - startTime
        );
        
        return user;
      } catch (error) {
        this.logger.warn(`Attempt ${attempt + 1} failed for user ${userId}`);
        
        if (attempt === maxRetries - 1) {
          this.metrics.increment('api.users.get.failure');
          throw error;
        }
        
        await this.sleep(Math.pow(2, attempt) * 1000);
      }
    }
  }
  
  async batchGetUsers(userIds) {
    const results = new Map();
    const errors = new Map();
    
    const chunks = this.chunkArray(userIds, 10);
    
    for (const chunk of chunks) {
      const promises = chunk.map(async id => {
        try {
          const user = await this.getUserWithRetry(id);
          results.set(id, user);
        } catch (error) {
          errors.set(id, error.message);
        }
      });
      
      await Promise.all(promises);
    }
    
    return { results, errors };
  }
  
  chunkArray(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  }
  
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
```

### Python Async Patterns 7

```python
import asyncio
from typing import List, Dict, Optional
import aiohttp
from example_api_sdk import AsyncApiClient

class AsyncUserService7:
    def __init__(self, client: AsyncApiClient):
        self.client = client
        self.semaphore = asyncio.Semaphore(20)
    
    async def get_user_with_retry(
        self, 
        user_id: str, 
        max_retries: int = 3
    ) -> Optional[Dict]:
        for attempt in range(max_retries):
            try:
                async with self.semaphore:
                    user = await self.client.users.get(user_id)
                    return user
            except Exception as e:
                if attempt == max_retries - 1:
                    raise
                await asyncio.sleep(2 ** attempt)
    
    async def batch_get_users(
        self, 
        user_ids: List[str]
    ) -> Dict[str, any]:
        tasks = [
            self.get_user_with_retry(user_id) 
            for user_id in user_ids
        ]
        
        results = await asyncio.gather(*tasks, return_exceptions=True)
        
        success_count = sum(1 for r in results if not isinstance(r, Exception))
        error_count = len(results) - success_count
        
        return {
            'results': [r for r in results if not isinstance(r, Exception)],
            'success_count': success_count,
            'error_count': error_count
        }
```

### Go Concurrent Patterns 7

```go
package api

import (
    "context"
    "sync"
    "time"
)

type ConcurrentProcessor7 struct {
    client      *ClientV2
    maxWorkers  int
    rateLimiter *time.Ticker
}

func NewConcurrentProcessor7(client *ClientV2, workers int) *ConcurrentProcessor7 {
    return &ConcurrentProcessor7{
        client:      client,
        maxWorkers:  workers,
        rateLimiter: time.NewTicker(time.Second / 100),
    }
}

func (p *ConcurrentProcessor7) ProcessUsers(
    ctx context.Context,
    userIDs []string,
) ([]User, []error) {
    jobs := make(chan string, len(userIDs))
    results := make(chan User, len(userIDs))
    errors := make(chan error, len(userIDs))
    
    var wg sync.WaitGroup
    
    // Start workers
    for i := 0; i < p.maxWorkers; i++ {
        wg.Add(1)
        go func() {
            defer wg.Done()
            for userID := range jobs {
                <-p.rateLimiter.C  // Rate limiting
                
                user, _, err := p.client.ListUsers(ctx, 1, nil)
                if err != nil {
                    errors <- err
                    continue
                }
                
                if len(user) > 0 {
                    results <- user[0]
                }
            }
        }()
    }
    
    // Send jobs
    for _, id := range userIDs {
        jobs <- id
    }
    close(jobs)
    
    wg.Wait()
    close(results)
    close(errors)
    
    var users []User
    var errs []error
    
    for user := range results {
        users = append(users, user)
    }
    
    for err := range errors {
        errs = append(errs, err)
    }
    
    return users, errs
}
```




## Extended Language Examples - Part 8

### Node.js Production Patterns 8

```javascript
// Production-ready user service implementation
class UserServiceProduction8 {
  constructor(apiClient, logger, metrics) {
    this.client = apiClient;
    this.logger = logger;
    this.metrics = metrics;
    this.cache = new Map();
  }
  
  async getUserWithRetry(userId, maxRetries = 3) {
    const startTime = Date.now();
    
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const user = await this.client.users.get(userId);
        
        this.metrics.recordLatency(
          'api.users.get',
          Date.now() - startTime
        );
        
        return user;
      } catch (error) {
        this.logger.warn(`Attempt ${attempt + 1} failed for user ${userId}`);
        
        if (attempt === maxRetries - 1) {
          this.metrics.increment('api.users.get.failure');
          throw error;
        }
        
        await this.sleep(Math.pow(2, attempt) * 1000);
      }
    }
  }
  
  async batchGetUsers(userIds) {
    const results = new Map();
    const errors = new Map();
    
    const chunks = this.chunkArray(userIds, 10);
    
    for (const chunk of chunks) {
      const promises = chunk.map(async id => {
        try {
          const user = await this.getUserWithRetry(id);
          results.set(id, user);
        } catch (error) {
          errors.set(id, error.message);
        }
      });
      
      await Promise.all(promises);
    }
    
    return { results, errors };
  }
  
  chunkArray(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  }
  
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
```

### Python Async Patterns 8

```python
import asyncio
from typing import List, Dict, Optional
import aiohttp
from example_api_sdk import AsyncApiClient

class AsyncUserService8:
    def __init__(self, client: AsyncApiClient):
        self.client = client
        self.semaphore = asyncio.Semaphore(20)
    
    async def get_user_with_retry(
        self, 
        user_id: str, 
        max_retries: int = 3
    ) -> Optional[Dict]:
        for attempt in range(max_retries):
            try:
                async with self.semaphore:
                    user = await self.client.users.get(user_id)
                    return user
            except Exception as e:
                if attempt == max_retries - 1:
                    raise
                await asyncio.sleep(2 ** attempt)
    
    async def batch_get_users(
        self, 
        user_ids: List[str]
    ) -> Dict[str, any]:
        tasks = [
            self.get_user_with_retry(user_id) 
            for user_id in user_ids
        ]
        
        results = await asyncio.gather(*tasks, return_exceptions=True)
        
        success_count = sum(1 for r in results if not isinstance(r, Exception))
        error_count = len(results) - success_count
        
        return {
            'results': [r for r in results if not isinstance(r, Exception)],
            'success_count': success_count,
            'error_count': error_count
        }
```

### Go Concurrent Patterns 8

```go
package api

import (
    "context"
    "sync"
    "time"
)

type ConcurrentProcessor8 struct {
    client      *ClientV2
    maxWorkers  int
    rateLimiter *time.Ticker
}

func NewConcurrentProcessor8(client *ClientV2, workers int) *ConcurrentProcessor8 {
    return &ConcurrentProcessor8{
        client:      client,
        maxWorkers:  workers,
        rateLimiter: time.NewTicker(time.Second / 100),
    }
}

func (p *ConcurrentProcessor8) ProcessUsers(
    ctx context.Context,
    userIDs []string,
) ([]User, []error) {
    jobs := make(chan string, len(userIDs))
    results := make(chan User, len(userIDs))
    errors := make(chan error, len(userIDs))
    
    var wg sync.WaitGroup
    
    // Start workers
    for i := 0; i < p.maxWorkers; i++ {
        wg.Add(1)
        go func() {
            defer wg.Done()
            for userID := range jobs {
                <-p.rateLimiter.C  // Rate limiting
                
                user, _, err := p.client.ListUsers(ctx, 1, nil)
                if err != nil {
                    errors <- err
                    continue
                }
                
                if len(user) > 0 {
                    results <- user[0]
                }
            }
        }()
    }
    
    // Send jobs
    for _, id := range userIDs {
        jobs <- id
    }
    close(jobs)
    
    wg.Wait()
    close(results)
    close(errors)
    
    var users []User
    var errs []error
    
    for user := range results {
        users = append(users, user)
    }
    
    for err := range errors {
        errs = append(errs, err)
    }
    
    return users, errs
}
```



---

# Extended SDK Documentation and Examples



## Endpoint Example 1: Advanced Usage Patterns

### Request Configuration 1

```javascript
const response1 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint1',
  body: {
    field1_1: 'value1_1',
    field1_2: 'value1_2',
    field1_3: 'value1_3',
    nested_object1: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field1: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-1': 'custom_value_1',
    'X-Request-ID': 'req_1_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 1

```javascript
if (response1.status === 200) {
  const data1 = response1.data;
  console.log('Success for endpoint 1:', data1.id);
  console.log('Field 1:', data1.field1_1);
  console.log('Field 2:', data1.field1_2);
  console.log('Field 3:', data1.field1_3);
  console.log('Nested:', data1.nested_object1);
  console.log('Array:', data1.array_field1);
} else {
  console.error('Error 1:', response1.error);
}
```

### Python Example 1

```python
response1 = client.request(
    method='POST',
    path='/v2/resources/endpoint1',
    json={
        'field1_1': 'value1_1',
        'field1_2': 'value1_2',
        'field1_3': 'value1_3',
        'nested_object1': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field1': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-1': 'custom_value_1'
    }
)

if response1.status_code == 200:
    data1 = response1.json()
    print(f'Success 1:', data1['id'])
```

### Error Handling Patterns 1

```javascript
try {
  const result1 = await client.endpoint1.process();
  console.log('Processing 1 complete:', result1);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 1:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 1 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 1, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 1:', error.message);
  }
}
```



## Endpoint Example 2: Advanced Usage Patterns

### Request Configuration 2

```javascript
const response2 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint2',
  body: {
    field2_1: 'value2_1',
    field2_2: 'value2_2',
    field2_3: 'value2_3',
    nested_object2: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field2: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-2': 'custom_value_2',
    'X-Request-ID': 'req_2_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 2

```javascript
if (response2.status === 200) {
  const data2 = response2.data;
  console.log('Success for endpoint 2:', data2.id);
  console.log('Field 1:', data2.field2_1);
  console.log('Field 2:', data2.field2_2);
  console.log('Field 3:', data2.field2_3);
  console.log('Nested:', data2.nested_object2);
  console.log('Array:', data2.array_field2);
} else {
  console.error('Error 2:', response2.error);
}
```

### Python Example 2

```python
response2 = client.request(
    method='POST',
    path='/v2/resources/endpoint2',
    json={
        'field2_1': 'value2_1',
        'field2_2': 'value2_2',
        'field2_3': 'value2_3',
        'nested_object2': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field2': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-2': 'custom_value_2'
    }
)

if response2.status_code == 200:
    data2 = response2.json()
    print(f'Success 2:', data2['id'])
```

### Error Handling Patterns 2

```javascript
try {
  const result2 = await client.endpoint2.process();
  console.log('Processing 2 complete:', result2);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 2:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 2 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 2, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 2:', error.message);
  }
}
```



## Endpoint Example 3: Advanced Usage Patterns

### Request Configuration 3

```javascript
const response3 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint3',
  body: {
    field3_1: 'value3_1',
    field3_2: 'value3_2',
    field3_3: 'value3_3',
    nested_object3: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field3: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-3': 'custom_value_3',
    'X-Request-ID': 'req_3_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 3

```javascript
if (response3.status === 200) {
  const data3 = response3.data;
  console.log('Success for endpoint 3:', data3.id);
  console.log('Field 1:', data3.field3_1);
  console.log('Field 2:', data3.field3_2);
  console.log('Field 3:', data3.field3_3);
  console.log('Nested:', data3.nested_object3);
  console.log('Array:', data3.array_field3);
} else {
  console.error('Error 3:', response3.error);
}
```

### Python Example 3

```python
response3 = client.request(
    method='POST',
    path='/v2/resources/endpoint3',
    json={
        'field3_1': 'value3_1',
        'field3_2': 'value3_2',
        'field3_3': 'value3_3',
        'nested_object3': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field3': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-3': 'custom_value_3'
    }
)

if response3.status_code == 200:
    data3 = response3.json()
    print(f'Success 3:', data3['id'])
```

### Error Handling Patterns 3

```javascript
try {
  const result3 = await client.endpoint3.process();
  console.log('Processing 3 complete:', result3);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 3:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 3 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 3, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 3:', error.message);
  }
}
```



## Endpoint Example 4: Advanced Usage Patterns

### Request Configuration 4

```javascript
const response4 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint4',
  body: {
    field4_1: 'value4_1',
    field4_2: 'value4_2',
    field4_3: 'value4_3',
    nested_object4: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field4: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-4': 'custom_value_4',
    'X-Request-ID': 'req_4_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 4

```javascript
if (response4.status === 200) {
  const data4 = response4.data;
  console.log('Success for endpoint 4:', data4.id);
  console.log('Field 1:', data4.field4_1);
  console.log('Field 2:', data4.field4_2);
  console.log('Field 3:', data4.field4_3);
  console.log('Nested:', data4.nested_object4);
  console.log('Array:', data4.array_field4);
} else {
  console.error('Error 4:', response4.error);
}
```

### Python Example 4

```python
response4 = client.request(
    method='POST',
    path='/v2/resources/endpoint4',
    json={
        'field4_1': 'value4_1',
        'field4_2': 'value4_2',
        'field4_3': 'value4_3',
        'nested_object4': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field4': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-4': 'custom_value_4'
    }
)

if response4.status_code == 200:
    data4 = response4.json()
    print(f'Success 4:', data4['id'])
```

### Error Handling Patterns 4

```javascript
try {
  const result4 = await client.endpoint4.process();
  console.log('Processing 4 complete:', result4);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 4:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 4 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 4, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 4:', error.message);
  }
}
```



## Endpoint Example 5: Advanced Usage Patterns

### Request Configuration 5

```javascript
const response5 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint5',
  body: {
    field5_1: 'value5_1',
    field5_2: 'value5_2',
    field5_3: 'value5_3',
    nested_object5: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field5: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-5': 'custom_value_5',
    'X-Request-ID': 'req_5_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 5

```javascript
if (response5.status === 200) {
  const data5 = response5.data;
  console.log('Success for endpoint 5:', data5.id);
  console.log('Field 1:', data5.field5_1);
  console.log('Field 2:', data5.field5_2);
  console.log('Field 3:', data5.field5_3);
  console.log('Nested:', data5.nested_object5);
  console.log('Array:', data5.array_field5);
} else {
  console.error('Error 5:', response5.error);
}
```

### Python Example 5

```python
response5 = client.request(
    method='POST',
    path='/v2/resources/endpoint5',
    json={
        'field5_1': 'value5_1',
        'field5_2': 'value5_2',
        'field5_3': 'value5_3',
        'nested_object5': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field5': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-5': 'custom_value_5'
    }
)

if response5.status_code == 200:
    data5 = response5.json()
    print(f'Success 5:', data5['id'])
```

### Error Handling Patterns 5

```javascript
try {
  const result5 = await client.endpoint5.process();
  console.log('Processing 5 complete:', result5);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 5:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 5 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 5, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 5:', error.message);
  }
}
```



## Endpoint Example 6: Advanced Usage Patterns

### Request Configuration 6

```javascript
const response6 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint6',
  body: {
    field6_1: 'value6_1',
    field6_2: 'value6_2',
    field6_3: 'value6_3',
    nested_object6: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field6: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-6': 'custom_value_6',
    'X-Request-ID': 'req_6_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 6

```javascript
if (response6.status === 200) {
  const data6 = response6.data;
  console.log('Success for endpoint 6:', data6.id);
  console.log('Field 1:', data6.field6_1);
  console.log('Field 2:', data6.field6_2);
  console.log('Field 3:', data6.field6_3);
  console.log('Nested:', data6.nested_object6);
  console.log('Array:', data6.array_field6);
} else {
  console.error('Error 6:', response6.error);
}
```

### Python Example 6

```python
response6 = client.request(
    method='POST',
    path='/v2/resources/endpoint6',
    json={
        'field6_1': 'value6_1',
        'field6_2': 'value6_2',
        'field6_3': 'value6_3',
        'nested_object6': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field6': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-6': 'custom_value_6'
    }
)

if response6.status_code == 200:
    data6 = response6.json()
    print(f'Success 6:', data6['id'])
```

### Error Handling Patterns 6

```javascript
try {
  const result6 = await client.endpoint6.process();
  console.log('Processing 6 complete:', result6);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 6:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 6 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 6, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 6:', error.message);
  }
}
```



## Endpoint Example 7: Advanced Usage Patterns

### Request Configuration 7

```javascript
const response7 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint7',
  body: {
    field7_1: 'value7_1',
    field7_2: 'value7_2',
    field7_3: 'value7_3',
    nested_object7: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field7: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-7': 'custom_value_7',
    'X-Request-ID': 'req_7_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 7

```javascript
if (response7.status === 200) {
  const data7 = response7.data;
  console.log('Success for endpoint 7:', data7.id);
  console.log('Field 1:', data7.field7_1);
  console.log('Field 2:', data7.field7_2);
  console.log('Field 3:', data7.field7_3);
  console.log('Nested:', data7.nested_object7);
  console.log('Array:', data7.array_field7);
} else {
  console.error('Error 7:', response7.error);
}
```

### Python Example 7

```python
response7 = client.request(
    method='POST',
    path='/v2/resources/endpoint7',
    json={
        'field7_1': 'value7_1',
        'field7_2': 'value7_2',
        'field7_3': 'value7_3',
        'nested_object7': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field7': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-7': 'custom_value_7'
    }
)

if response7.status_code == 200:
    data7 = response7.json()
    print(f'Success 7:', data7['id'])
```

### Error Handling Patterns 7

```javascript
try {
  const result7 = await client.endpoint7.process();
  console.log('Processing 7 complete:', result7);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 7:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 7 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 7, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 7:', error.message);
  }
}
```



## Endpoint Example 8: Advanced Usage Patterns

### Request Configuration 8

```javascript
const response8 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint8',
  body: {
    field8_1: 'value8_1',
    field8_2: 'value8_2',
    field8_3: 'value8_3',
    nested_object8: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field8: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-8': 'custom_value_8',
    'X-Request-ID': 'req_8_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 8

```javascript
if (response8.status === 200) {
  const data8 = response8.data;
  console.log('Success for endpoint 8:', data8.id);
  console.log('Field 1:', data8.field8_1);
  console.log('Field 2:', data8.field8_2);
  console.log('Field 3:', data8.field8_3);
  console.log('Nested:', data8.nested_object8);
  console.log('Array:', data8.array_field8);
} else {
  console.error('Error 8:', response8.error);
}
```

### Python Example 8

```python
response8 = client.request(
    method='POST',
    path='/v2/resources/endpoint8',
    json={
        'field8_1': 'value8_1',
        'field8_2': 'value8_2',
        'field8_3': 'value8_3',
        'nested_object8': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field8': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-8': 'custom_value_8'
    }
)

if response8.status_code == 200:
    data8 = response8.json()
    print(f'Success 8:', data8['id'])
```

### Error Handling Patterns 8

```javascript
try {
  const result8 = await client.endpoint8.process();
  console.log('Processing 8 complete:', result8);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 8:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 8 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 8, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 8:', error.message);
  }
}
```



## Endpoint Example 9: Advanced Usage Patterns

### Request Configuration 9

```javascript
const response9 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint9',
  body: {
    field9_1: 'value9_1',
    field9_2: 'value9_2',
    field9_3: 'value9_3',
    nested_object9: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field9: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-9': 'custom_value_9',
    'X-Request-ID': 'req_9_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 9

```javascript
if (response9.status === 200) {
  const data9 = response9.data;
  console.log('Success for endpoint 9:', data9.id);
  console.log('Field 1:', data9.field9_1);
  console.log('Field 2:', data9.field9_2);
  console.log('Field 3:', data9.field9_3);
  console.log('Nested:', data9.nested_object9);
  console.log('Array:', data9.array_field9);
} else {
  console.error('Error 9:', response9.error);
}
```

### Python Example 9

```python
response9 = client.request(
    method='POST',
    path='/v2/resources/endpoint9',
    json={
        'field9_1': 'value9_1',
        'field9_2': 'value9_2',
        'field9_3': 'value9_3',
        'nested_object9': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field9': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-9': 'custom_value_9'
    }
)

if response9.status_code == 200:
    data9 = response9.json()
    print(f'Success 9:', data9['id'])
```

### Error Handling Patterns 9

```javascript
try {
  const result9 = await client.endpoint9.process();
  console.log('Processing 9 complete:', result9);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 9:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 9 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 9, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 9:', error.message);
  }
}
```



## Endpoint Example 10: Advanced Usage Patterns

### Request Configuration 10

```javascript
const response10 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint10',
  body: {
    field10_1: 'value10_1',
    field10_2: 'value10_2',
    field10_3: 'value10_3',
    nested_object10: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field10: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-10': 'custom_value_10',
    'X-Request-ID': 'req_10_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 10

```javascript
if (response10.status === 200) {
  const data10 = response10.data;
  console.log('Success for endpoint 10:', data10.id);
  console.log('Field 1:', data10.field10_1);
  console.log('Field 2:', data10.field10_2);
  console.log('Field 3:', data10.field10_3);
  console.log('Nested:', data10.nested_object10);
  console.log('Array:', data10.array_field10);
} else {
  console.error('Error 10:', response10.error);
}
```

### Python Example 10

```python
response10 = client.request(
    method='POST',
    path='/v2/resources/endpoint10',
    json={
        'field10_1': 'value10_1',
        'field10_2': 'value10_2',
        'field10_3': 'value10_3',
        'nested_object10': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field10': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-10': 'custom_value_10'
    }
)

if response10.status_code == 200:
    data10 = response10.json()
    print(f'Success 10:', data10['id'])
```

### Error Handling Patterns 10

```javascript
try {
  const result10 = await client.endpoint10.process();
  console.log('Processing 10 complete:', result10);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 10:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 10 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 10, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 10:', error.message);
  }
}
```



## Endpoint Example 11: Advanced Usage Patterns

### Request Configuration 11

```javascript
const response11 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint11',
  body: {
    field11_1: 'value11_1',
    field11_2: 'value11_2',
    field11_3: 'value11_3',
    nested_object11: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field11: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-11': 'custom_value_11',
    'X-Request-ID': 'req_11_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 11

```javascript
if (response11.status === 200) {
  const data11 = response11.data;
  console.log('Success for endpoint 11:', data11.id);
  console.log('Field 1:', data11.field11_1);
  console.log('Field 2:', data11.field11_2);
  console.log('Field 3:', data11.field11_3);
  console.log('Nested:', data11.nested_object11);
  console.log('Array:', data11.array_field11);
} else {
  console.error('Error 11:', response11.error);
}
```

### Python Example 11

```python
response11 = client.request(
    method='POST',
    path='/v2/resources/endpoint11',
    json={
        'field11_1': 'value11_1',
        'field11_2': 'value11_2',
        'field11_3': 'value11_3',
        'nested_object11': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field11': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-11': 'custom_value_11'
    }
)

if response11.status_code == 200:
    data11 = response11.json()
    print(f'Success 11:', data11['id'])
```

### Error Handling Patterns 11

```javascript
try {
  const result11 = await client.endpoint11.process();
  console.log('Processing 11 complete:', result11);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 11:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 11 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 11, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 11:', error.message);
  }
}
```



## Endpoint Example 12: Advanced Usage Patterns

### Request Configuration 12

```javascript
const response12 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint12',
  body: {
    field12_1: 'value12_1',
    field12_2: 'value12_2',
    field12_3: 'value12_3',
    nested_object12: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field12: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-12': 'custom_value_12',
    'X-Request-ID': 'req_12_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 12

```javascript
if (response12.status === 200) {
  const data12 = response12.data;
  console.log('Success for endpoint 12:', data12.id);
  console.log('Field 1:', data12.field12_1);
  console.log('Field 2:', data12.field12_2);
  console.log('Field 3:', data12.field12_3);
  console.log('Nested:', data12.nested_object12);
  console.log('Array:', data12.array_field12);
} else {
  console.error('Error 12:', response12.error);
}
```

### Python Example 12

```python
response12 = client.request(
    method='POST',
    path='/v2/resources/endpoint12',
    json={
        'field12_1': 'value12_1',
        'field12_2': 'value12_2',
        'field12_3': 'value12_3',
        'nested_object12': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field12': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-12': 'custom_value_12'
    }
)

if response12.status_code == 200:
    data12 = response12.json()
    print(f'Success 12:', data12['id'])
```

### Error Handling Patterns 12

```javascript
try {
  const result12 = await client.endpoint12.process();
  console.log('Processing 12 complete:', result12);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 12:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 12 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 12, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 12:', error.message);
  }
}
```



## Endpoint Example 13: Advanced Usage Patterns

### Request Configuration 13

```javascript
const response13 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint13',
  body: {
    field13_1: 'value13_1',
    field13_2: 'value13_2',
    field13_3: 'value13_3',
    nested_object13: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field13: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-13': 'custom_value_13',
    'X-Request-ID': 'req_13_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 13

```javascript
if (response13.status === 200) {
  const data13 = response13.data;
  console.log('Success for endpoint 13:', data13.id);
  console.log('Field 1:', data13.field13_1);
  console.log('Field 2:', data13.field13_2);
  console.log('Field 3:', data13.field13_3);
  console.log('Nested:', data13.nested_object13);
  console.log('Array:', data13.array_field13);
} else {
  console.error('Error 13:', response13.error);
}
```

### Python Example 13

```python
response13 = client.request(
    method='POST',
    path='/v2/resources/endpoint13',
    json={
        'field13_1': 'value13_1',
        'field13_2': 'value13_2',
        'field13_3': 'value13_3',
        'nested_object13': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field13': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-13': 'custom_value_13'
    }
)

if response13.status_code == 200:
    data13 = response13.json()
    print(f'Success 13:', data13['id'])
```

### Error Handling Patterns 13

```javascript
try {
  const result13 = await client.endpoint13.process();
  console.log('Processing 13 complete:', result13);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 13:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 13 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 13, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 13:', error.message);
  }
}
```



## Endpoint Example 14: Advanced Usage Patterns

### Request Configuration 14

```javascript
const response14 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint14',
  body: {
    field14_1: 'value14_1',
    field14_2: 'value14_2',
    field14_3: 'value14_3',
    nested_object14: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field14: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-14': 'custom_value_14',
    'X-Request-ID': 'req_14_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 14

```javascript
if (response14.status === 200) {
  const data14 = response14.data;
  console.log('Success for endpoint 14:', data14.id);
  console.log('Field 1:', data14.field14_1);
  console.log('Field 2:', data14.field14_2);
  console.log('Field 3:', data14.field14_3);
  console.log('Nested:', data14.nested_object14);
  console.log('Array:', data14.array_field14);
} else {
  console.error('Error 14:', response14.error);
}
```

### Python Example 14

```python
response14 = client.request(
    method='POST',
    path='/v2/resources/endpoint14',
    json={
        'field14_1': 'value14_1',
        'field14_2': 'value14_2',
        'field14_3': 'value14_3',
        'nested_object14': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field14': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-14': 'custom_value_14'
    }
)

if response14.status_code == 200:
    data14 = response14.json()
    print(f'Success 14:', data14['id'])
```

### Error Handling Patterns 14

```javascript
try {
  const result14 = await client.endpoint14.process();
  console.log('Processing 14 complete:', result14);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 14:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 14 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 14, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 14:', error.message);
  }
}
```



## Endpoint Example 15: Advanced Usage Patterns

### Request Configuration 15

```javascript
const response15 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint15',
  body: {
    field15_1: 'value15_1',
    field15_2: 'value15_2',
    field15_3: 'value15_3',
    nested_object15: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field15: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-15': 'custom_value_15',
    'X-Request-ID': 'req_15_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 15

```javascript
if (response15.status === 200) {
  const data15 = response15.data;
  console.log('Success for endpoint 15:', data15.id);
  console.log('Field 1:', data15.field15_1);
  console.log('Field 2:', data15.field15_2);
  console.log('Field 3:', data15.field15_3);
  console.log('Nested:', data15.nested_object15);
  console.log('Array:', data15.array_field15);
} else {
  console.error('Error 15:', response15.error);
}
```

### Python Example 15

```python
response15 = client.request(
    method='POST',
    path='/v2/resources/endpoint15',
    json={
        'field15_1': 'value15_1',
        'field15_2': 'value15_2',
        'field15_3': 'value15_3',
        'nested_object15': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field15': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-15': 'custom_value_15'
    }
)

if response15.status_code == 200:
    data15 = response15.json()
    print(f'Success 15:', data15['id'])
```

### Error Handling Patterns 15

```javascript
try {
  const result15 = await client.endpoint15.process();
  console.log('Processing 15 complete:', result15);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 15:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 15 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 15, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 15:', error.message);
  }
}
```



## Endpoint Example 16: Advanced Usage Patterns

### Request Configuration 16

```javascript
const response16 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint16',
  body: {
    field16_1: 'value16_1',
    field16_2: 'value16_2',
    field16_3: 'value16_3',
    nested_object16: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field16: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-16': 'custom_value_16',
    'X-Request-ID': 'req_16_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 16

```javascript
if (response16.status === 200) {
  const data16 = response16.data;
  console.log('Success for endpoint 16:', data16.id);
  console.log('Field 1:', data16.field16_1);
  console.log('Field 2:', data16.field16_2);
  console.log('Field 3:', data16.field16_3);
  console.log('Nested:', data16.nested_object16);
  console.log('Array:', data16.array_field16);
} else {
  console.error('Error 16:', response16.error);
}
```

### Python Example 16

```python
response16 = client.request(
    method='POST',
    path='/v2/resources/endpoint16',
    json={
        'field16_1': 'value16_1',
        'field16_2': 'value16_2',
        'field16_3': 'value16_3',
        'nested_object16': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field16': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-16': 'custom_value_16'
    }
)

if response16.status_code == 200:
    data16 = response16.json()
    print(f'Success 16:', data16['id'])
```

### Error Handling Patterns 16

```javascript
try {
  const result16 = await client.endpoint16.process();
  console.log('Processing 16 complete:', result16);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 16:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 16 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 16, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 16:', error.message);
  }
}
```



## Endpoint Example 17: Advanced Usage Patterns

### Request Configuration 17

```javascript
const response17 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint17',
  body: {
    field17_1: 'value17_1',
    field17_2: 'value17_2',
    field17_3: 'value17_3',
    nested_object17: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field17: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-17': 'custom_value_17',
    'X-Request-ID': 'req_17_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 17

```javascript
if (response17.status === 200) {
  const data17 = response17.data;
  console.log('Success for endpoint 17:', data17.id);
  console.log('Field 1:', data17.field17_1);
  console.log('Field 2:', data17.field17_2);
  console.log('Field 3:', data17.field17_3);
  console.log('Nested:', data17.nested_object17);
  console.log('Array:', data17.array_field17);
} else {
  console.error('Error 17:', response17.error);
}
```

### Python Example 17

```python
response17 = client.request(
    method='POST',
    path='/v2/resources/endpoint17',
    json={
        'field17_1': 'value17_1',
        'field17_2': 'value17_2',
        'field17_3': 'value17_3',
        'nested_object17': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field17': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-17': 'custom_value_17'
    }
)

if response17.status_code == 200:
    data17 = response17.json()
    print(f'Success 17:', data17['id'])
```

### Error Handling Patterns 17

```javascript
try {
  const result17 = await client.endpoint17.process();
  console.log('Processing 17 complete:', result17);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 17:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 17 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 17, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 17:', error.message);
  }
}
```



## Endpoint Example 18: Advanced Usage Patterns

### Request Configuration 18

```javascript
const response18 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint18',
  body: {
    field18_1: 'value18_1',
    field18_2: 'value18_2',
    field18_3: 'value18_3',
    nested_object18: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field18: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-18': 'custom_value_18',
    'X-Request-ID': 'req_18_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 18

```javascript
if (response18.status === 200) {
  const data18 = response18.data;
  console.log('Success for endpoint 18:', data18.id);
  console.log('Field 1:', data18.field18_1);
  console.log('Field 2:', data18.field18_2);
  console.log('Field 3:', data18.field18_3);
  console.log('Nested:', data18.nested_object18);
  console.log('Array:', data18.array_field18);
} else {
  console.error('Error 18:', response18.error);
}
```

### Python Example 18

```python
response18 = client.request(
    method='POST',
    path='/v2/resources/endpoint18',
    json={
        'field18_1': 'value18_1',
        'field18_2': 'value18_2',
        'field18_3': 'value18_3',
        'nested_object18': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field18': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-18': 'custom_value_18'
    }
)

if response18.status_code == 200:
    data18 = response18.json()
    print(f'Success 18:', data18['id'])
```

### Error Handling Patterns 18

```javascript
try {
  const result18 = await client.endpoint18.process();
  console.log('Processing 18 complete:', result18);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 18:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 18 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 18, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 18:', error.message);
  }
}
```



## Endpoint Example 19: Advanced Usage Patterns

### Request Configuration 19

```javascript
const response19 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint19',
  body: {
    field19_1: 'value19_1',
    field19_2: 'value19_2',
    field19_3: 'value19_3',
    nested_object19: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field19: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-19': 'custom_value_19',
    'X-Request-ID': 'req_19_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 19

```javascript
if (response19.status === 200) {
  const data19 = response19.data;
  console.log('Success for endpoint 19:', data19.id);
  console.log('Field 1:', data19.field19_1);
  console.log('Field 2:', data19.field19_2);
  console.log('Field 3:', data19.field19_3);
  console.log('Nested:', data19.nested_object19);
  console.log('Array:', data19.array_field19);
} else {
  console.error('Error 19:', response19.error);
}
```

### Python Example 19

```python
response19 = client.request(
    method='POST',
    path='/v2/resources/endpoint19',
    json={
        'field19_1': 'value19_1',
        'field19_2': 'value19_2',
        'field19_3': 'value19_3',
        'nested_object19': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field19': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-19': 'custom_value_19'
    }
)

if response19.status_code == 200:
    data19 = response19.json()
    print(f'Success 19:', data19['id'])
```

### Error Handling Patterns 19

```javascript
try {
  const result19 = await client.endpoint19.process();
  console.log('Processing 19 complete:', result19);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 19:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 19 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 19, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 19:', error.message);
  }
}
```



## Endpoint Example 20: Advanced Usage Patterns

### Request Configuration 20

```javascript
const response20 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint20',
  body: {
    field20_1: 'value20_1',
    field20_2: 'value20_2',
    field20_3: 'value20_3',
    nested_object20: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field20: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-20': 'custom_value_20',
    'X-Request-ID': 'req_20_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 20

```javascript
if (response20.status === 200) {
  const data20 = response20.data;
  console.log('Success for endpoint 20:', data20.id);
  console.log('Field 1:', data20.field20_1);
  console.log('Field 2:', data20.field20_2);
  console.log('Field 3:', data20.field20_3);
  console.log('Nested:', data20.nested_object20);
  console.log('Array:', data20.array_field20);
} else {
  console.error('Error 20:', response20.error);
}
```

### Python Example 20

```python
response20 = client.request(
    method='POST',
    path='/v2/resources/endpoint20',
    json={
        'field20_1': 'value20_1',
        'field20_2': 'value20_2',
        'field20_3': 'value20_3',
        'nested_object20': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field20': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-20': 'custom_value_20'
    }
)

if response20.status_code == 200:
    data20 = response20.json()
    print(f'Success 20:', data20['id'])
```

### Error Handling Patterns 20

```javascript
try {
  const result20 = await client.endpoint20.process();
  console.log('Processing 20 complete:', result20);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 20:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 20 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 20, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 20:', error.message);
  }
}
```



## Endpoint Example 21: Advanced Usage Patterns

### Request Configuration 21

```javascript
const response21 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint21',
  body: {
    field21_1: 'value21_1',
    field21_2: 'value21_2',
    field21_3: 'value21_3',
    nested_object21: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field21: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-21': 'custom_value_21',
    'X-Request-ID': 'req_21_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 21

```javascript
if (response21.status === 200) {
  const data21 = response21.data;
  console.log('Success for endpoint 21:', data21.id);
  console.log('Field 1:', data21.field21_1);
  console.log('Field 2:', data21.field21_2);
  console.log('Field 3:', data21.field21_3);
  console.log('Nested:', data21.nested_object21);
  console.log('Array:', data21.array_field21);
} else {
  console.error('Error 21:', response21.error);
}
```

### Python Example 21

```python
response21 = client.request(
    method='POST',
    path='/v2/resources/endpoint21',
    json={
        'field21_1': 'value21_1',
        'field21_2': 'value21_2',
        'field21_3': 'value21_3',
        'nested_object21': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field21': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-21': 'custom_value_21'
    }
)

if response21.status_code == 200:
    data21 = response21.json()
    print(f'Success 21:', data21['id'])
```

### Error Handling Patterns 21

```javascript
try {
  const result21 = await client.endpoint21.process();
  console.log('Processing 21 complete:', result21);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 21:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 21 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 21, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 21:', error.message);
  }
}
```



## Endpoint Example 22: Advanced Usage Patterns

### Request Configuration 22

```javascript
const response22 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint22',
  body: {
    field22_1: 'value22_1',
    field22_2: 'value22_2',
    field22_3: 'value22_3',
    nested_object22: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field22: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-22': 'custom_value_22',
    'X-Request-ID': 'req_22_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 22

```javascript
if (response22.status === 200) {
  const data22 = response22.data;
  console.log('Success for endpoint 22:', data22.id);
  console.log('Field 1:', data22.field22_1);
  console.log('Field 2:', data22.field22_2);
  console.log('Field 3:', data22.field22_3);
  console.log('Nested:', data22.nested_object22);
  console.log('Array:', data22.array_field22);
} else {
  console.error('Error 22:', response22.error);
}
```

### Python Example 22

```python
response22 = client.request(
    method='POST',
    path='/v2/resources/endpoint22',
    json={
        'field22_1': 'value22_1',
        'field22_2': 'value22_2',
        'field22_3': 'value22_3',
        'nested_object22': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field22': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-22': 'custom_value_22'
    }
)

if response22.status_code == 200:
    data22 = response22.json()
    print(f'Success 22:', data22['id'])
```

### Error Handling Patterns 22

```javascript
try {
  const result22 = await client.endpoint22.process();
  console.log('Processing 22 complete:', result22);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 22:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 22 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 22, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 22:', error.message);
  }
}
```



## Endpoint Example 23: Advanced Usage Patterns

### Request Configuration 23

```javascript
const response23 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint23',
  body: {
    field23_1: 'value23_1',
    field23_2: 'value23_2',
    field23_3: 'value23_3',
    nested_object23: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field23: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-23': 'custom_value_23',
    'X-Request-ID': 'req_23_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 23

```javascript
if (response23.status === 200) {
  const data23 = response23.data;
  console.log('Success for endpoint 23:', data23.id);
  console.log('Field 1:', data23.field23_1);
  console.log('Field 2:', data23.field23_2);
  console.log('Field 3:', data23.field23_3);
  console.log('Nested:', data23.nested_object23);
  console.log('Array:', data23.array_field23);
} else {
  console.error('Error 23:', response23.error);
}
```

### Python Example 23

```python
response23 = client.request(
    method='POST',
    path='/v2/resources/endpoint23',
    json={
        'field23_1': 'value23_1',
        'field23_2': 'value23_2',
        'field23_3': 'value23_3',
        'nested_object23': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field23': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-23': 'custom_value_23'
    }
)

if response23.status_code == 200:
    data23 = response23.json()
    print(f'Success 23:', data23['id'])
```

### Error Handling Patterns 23

```javascript
try {
  const result23 = await client.endpoint23.process();
  console.log('Processing 23 complete:', result23);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 23:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 23 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 23, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 23:', error.message);
  }
}
```



## Endpoint Example 24: Advanced Usage Patterns

### Request Configuration 24

```javascript
const response24 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint24',
  body: {
    field24_1: 'value24_1',
    field24_2: 'value24_2',
    field24_3: 'value24_3',
    nested_object24: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field24: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-24': 'custom_value_24',
    'X-Request-ID': 'req_24_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 24

```javascript
if (response24.status === 200) {
  const data24 = response24.data;
  console.log('Success for endpoint 24:', data24.id);
  console.log('Field 1:', data24.field24_1);
  console.log('Field 2:', data24.field24_2);
  console.log('Field 3:', data24.field24_3);
  console.log('Nested:', data24.nested_object24);
  console.log('Array:', data24.array_field24);
} else {
  console.error('Error 24:', response24.error);
}
```

### Python Example 24

```python
response24 = client.request(
    method='POST',
    path='/v2/resources/endpoint24',
    json={
        'field24_1': 'value24_1',
        'field24_2': 'value24_2',
        'field24_3': 'value24_3',
        'nested_object24': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field24': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-24': 'custom_value_24'
    }
)

if response24.status_code == 200:
    data24 = response24.json()
    print(f'Success 24:', data24['id'])
```

### Error Handling Patterns 24

```javascript
try {
  const result24 = await client.endpoint24.process();
  console.log('Processing 24 complete:', result24);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 24:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 24 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 24, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 24:', error.message);
  }
}
```



## Endpoint Example 25: Advanced Usage Patterns

### Request Configuration 25

```javascript
const response25 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint25',
  body: {
    field25_1: 'value25_1',
    field25_2: 'value25_2',
    field25_3: 'value25_3',
    nested_object25: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field25: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-25': 'custom_value_25',
    'X-Request-ID': 'req_25_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 25

```javascript
if (response25.status === 200) {
  const data25 = response25.data;
  console.log('Success for endpoint 25:', data25.id);
  console.log('Field 1:', data25.field25_1);
  console.log('Field 2:', data25.field25_2);
  console.log('Field 3:', data25.field25_3);
  console.log('Nested:', data25.nested_object25);
  console.log('Array:', data25.array_field25);
} else {
  console.error('Error 25:', response25.error);
}
```

### Python Example 25

```python
response25 = client.request(
    method='POST',
    path='/v2/resources/endpoint25',
    json={
        'field25_1': 'value25_1',
        'field25_2': 'value25_2',
        'field25_3': 'value25_3',
        'nested_object25': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field25': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-25': 'custom_value_25'
    }
)

if response25.status_code == 200:
    data25 = response25.json()
    print(f'Success 25:', data25['id'])
```

### Error Handling Patterns 25

```javascript
try {
  const result25 = await client.endpoint25.process();
  console.log('Processing 25 complete:', result25);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 25:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 25 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 25, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 25:', error.message);
  }
}
```



## Endpoint Example 26: Advanced Usage Patterns

### Request Configuration 26

```javascript
const response26 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint26',
  body: {
    field26_1: 'value26_1',
    field26_2: 'value26_2',
    field26_3: 'value26_3',
    nested_object26: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field26: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-26': 'custom_value_26',
    'X-Request-ID': 'req_26_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 26

```javascript
if (response26.status === 200) {
  const data26 = response26.data;
  console.log('Success for endpoint 26:', data26.id);
  console.log('Field 1:', data26.field26_1);
  console.log('Field 2:', data26.field26_2);
  console.log('Field 3:', data26.field26_3);
  console.log('Nested:', data26.nested_object26);
  console.log('Array:', data26.array_field26);
} else {
  console.error('Error 26:', response26.error);
}
```

### Python Example 26

```python
response26 = client.request(
    method='POST',
    path='/v2/resources/endpoint26',
    json={
        'field26_1': 'value26_1',
        'field26_2': 'value26_2',
        'field26_3': 'value26_3',
        'nested_object26': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field26': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-26': 'custom_value_26'
    }
)

if response26.status_code == 200:
    data26 = response26.json()
    print(f'Success 26:', data26['id'])
```

### Error Handling Patterns 26

```javascript
try {
  const result26 = await client.endpoint26.process();
  console.log('Processing 26 complete:', result26);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 26:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 26 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 26, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 26:', error.message);
  }
}
```



## Endpoint Example 27: Advanced Usage Patterns

### Request Configuration 27

```javascript
const response27 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint27',
  body: {
    field27_1: 'value27_1',
    field27_2: 'value27_2',
    field27_3: 'value27_3',
    nested_object27: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field27: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-27': 'custom_value_27',
    'X-Request-ID': 'req_27_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 27

```javascript
if (response27.status === 200) {
  const data27 = response27.data;
  console.log('Success for endpoint 27:', data27.id);
  console.log('Field 1:', data27.field27_1);
  console.log('Field 2:', data27.field27_2);
  console.log('Field 3:', data27.field27_3);
  console.log('Nested:', data27.nested_object27);
  console.log('Array:', data27.array_field27);
} else {
  console.error('Error 27:', response27.error);
}
```

### Python Example 27

```python
response27 = client.request(
    method='POST',
    path='/v2/resources/endpoint27',
    json={
        'field27_1': 'value27_1',
        'field27_2': 'value27_2',
        'field27_3': 'value27_3',
        'nested_object27': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field27': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-27': 'custom_value_27'
    }
)

if response27.status_code == 200:
    data27 = response27.json()
    print(f'Success 27:', data27['id'])
```

### Error Handling Patterns 27

```javascript
try {
  const result27 = await client.endpoint27.process();
  console.log('Processing 27 complete:', result27);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 27:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 27 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 27, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 27:', error.message);
  }
}
```



## Endpoint Example 28: Advanced Usage Patterns

### Request Configuration 28

```javascript
const response28 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint28',
  body: {
    field28_1: 'value28_1',
    field28_2: 'value28_2',
    field28_3: 'value28_3',
    nested_object28: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field28: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-28': 'custom_value_28',
    'X-Request-ID': 'req_28_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 28

```javascript
if (response28.status === 200) {
  const data28 = response28.data;
  console.log('Success for endpoint 28:', data28.id);
  console.log('Field 1:', data28.field28_1);
  console.log('Field 2:', data28.field28_2);
  console.log('Field 3:', data28.field28_3);
  console.log('Nested:', data28.nested_object28);
  console.log('Array:', data28.array_field28);
} else {
  console.error('Error 28:', response28.error);
}
```

### Python Example 28

```python
response28 = client.request(
    method='POST',
    path='/v2/resources/endpoint28',
    json={
        'field28_1': 'value28_1',
        'field28_2': 'value28_2',
        'field28_3': 'value28_3',
        'nested_object28': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field28': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-28': 'custom_value_28'
    }
)

if response28.status_code == 200:
    data28 = response28.json()
    print(f'Success 28:', data28['id'])
```

### Error Handling Patterns 28

```javascript
try {
  const result28 = await client.endpoint28.process();
  console.log('Processing 28 complete:', result28);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 28:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 28 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 28, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 28:', error.message);
  }
}
```



## Endpoint Example 29: Advanced Usage Patterns

### Request Configuration 29

```javascript
const response29 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint29',
  body: {
    field29_1: 'value29_1',
    field29_2: 'value29_2',
    field29_3: 'value29_3',
    nested_object29: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field29: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-29': 'custom_value_29',
    'X-Request-ID': 'req_29_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 29

```javascript
if (response29.status === 200) {
  const data29 = response29.data;
  console.log('Success for endpoint 29:', data29.id);
  console.log('Field 1:', data29.field29_1);
  console.log('Field 2:', data29.field29_2);
  console.log('Field 3:', data29.field29_3);
  console.log('Nested:', data29.nested_object29);
  console.log('Array:', data29.array_field29);
} else {
  console.error('Error 29:', response29.error);
}
```

### Python Example 29

```python
response29 = client.request(
    method='POST',
    path='/v2/resources/endpoint29',
    json={
        'field29_1': 'value29_1',
        'field29_2': 'value29_2',
        'field29_3': 'value29_3',
        'nested_object29': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field29': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-29': 'custom_value_29'
    }
)

if response29.status_code == 200:
    data29 = response29.json()
    print(f'Success 29:', data29['id'])
```

### Error Handling Patterns 29

```javascript
try {
  const result29 = await client.endpoint29.process();
  console.log('Processing 29 complete:', result29);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 29:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 29 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 29, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 29:', error.message);
  }
}
```



## Endpoint Example 30: Advanced Usage Patterns

### Request Configuration 30

```javascript
const response30 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint30',
  body: {
    field30_1: 'value30_1',
    field30_2: 'value30_2',
    field30_3: 'value30_3',
    nested_object30: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field30: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-30': 'custom_value_30',
    'X-Request-ID': 'req_30_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 30

```javascript
if (response30.status === 200) {
  const data30 = response30.data;
  console.log('Success for endpoint 30:', data30.id);
  console.log('Field 1:', data30.field30_1);
  console.log('Field 2:', data30.field30_2);
  console.log('Field 3:', data30.field30_3);
  console.log('Nested:', data30.nested_object30);
  console.log('Array:', data30.array_field30);
} else {
  console.error('Error 30:', response30.error);
}
```

### Python Example 30

```python
response30 = client.request(
    method='POST',
    path='/v2/resources/endpoint30',
    json={
        'field30_1': 'value30_1',
        'field30_2': 'value30_2',
        'field30_3': 'value30_3',
        'nested_object30': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field30': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-30': 'custom_value_30'
    }
)

if response30.status_code == 200:
    data30 = response30.json()
    print(f'Success 30:', data30['id'])
```

### Error Handling Patterns 30

```javascript
try {
  const result30 = await client.endpoint30.process();
  console.log('Processing 30 complete:', result30);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 30:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 30 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 30, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 30:', error.message);
  }
}
```



## Endpoint Example 31: Advanced Usage Patterns

### Request Configuration 31

```javascript
const response31 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint31',
  body: {
    field31_1: 'value31_1',
    field31_2: 'value31_2',
    field31_3: 'value31_3',
    nested_object31: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field31: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-31': 'custom_value_31',
    'X-Request-ID': 'req_31_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 31

```javascript
if (response31.status === 200) {
  const data31 = response31.data;
  console.log('Success for endpoint 31:', data31.id);
  console.log('Field 1:', data31.field31_1);
  console.log('Field 2:', data31.field31_2);
  console.log('Field 3:', data31.field31_3);
  console.log('Nested:', data31.nested_object31);
  console.log('Array:', data31.array_field31);
} else {
  console.error('Error 31:', response31.error);
}
```

### Python Example 31

```python
response31 = client.request(
    method='POST',
    path='/v2/resources/endpoint31',
    json={
        'field31_1': 'value31_1',
        'field31_2': 'value31_2',
        'field31_3': 'value31_3',
        'nested_object31': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field31': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-31': 'custom_value_31'
    }
)

if response31.status_code == 200:
    data31 = response31.json()
    print(f'Success 31:', data31['id'])
```

### Error Handling Patterns 31

```javascript
try {
  const result31 = await client.endpoint31.process();
  console.log('Processing 31 complete:', result31);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 31:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 31 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 31, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 31:', error.message);
  }
}
```



## Endpoint Example 32: Advanced Usage Patterns

### Request Configuration 32

```javascript
const response32 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint32',
  body: {
    field32_1: 'value32_1',
    field32_2: 'value32_2',
    field32_3: 'value32_3',
    nested_object32: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field32: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-32': 'custom_value_32',
    'X-Request-ID': 'req_32_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 32

```javascript
if (response32.status === 200) {
  const data32 = response32.data;
  console.log('Success for endpoint 32:', data32.id);
  console.log('Field 1:', data32.field32_1);
  console.log('Field 2:', data32.field32_2);
  console.log('Field 3:', data32.field32_3);
  console.log('Nested:', data32.nested_object32);
  console.log('Array:', data32.array_field32);
} else {
  console.error('Error 32:', response32.error);
}
```

### Python Example 32

```python
response32 = client.request(
    method='POST',
    path='/v2/resources/endpoint32',
    json={
        'field32_1': 'value32_1',
        'field32_2': 'value32_2',
        'field32_3': 'value32_3',
        'nested_object32': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field32': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-32': 'custom_value_32'
    }
)

if response32.status_code == 200:
    data32 = response32.json()
    print(f'Success 32:', data32['id'])
```

### Error Handling Patterns 32

```javascript
try {
  const result32 = await client.endpoint32.process();
  console.log('Processing 32 complete:', result32);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 32:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 32 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 32, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 32:', error.message);
  }
}
```



## Endpoint Example 33: Advanced Usage Patterns

### Request Configuration 33

```javascript
const response33 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint33',
  body: {
    field33_1: 'value33_1',
    field33_2: 'value33_2',
    field33_3: 'value33_3',
    nested_object33: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field33: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-33': 'custom_value_33',
    'X-Request-ID': 'req_33_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 33

```javascript
if (response33.status === 200) {
  const data33 = response33.data;
  console.log('Success for endpoint 33:', data33.id);
  console.log('Field 1:', data33.field33_1);
  console.log('Field 2:', data33.field33_2);
  console.log('Field 3:', data33.field33_3);
  console.log('Nested:', data33.nested_object33);
  console.log('Array:', data33.array_field33);
} else {
  console.error('Error 33:', response33.error);
}
```

### Python Example 33

```python
response33 = client.request(
    method='POST',
    path='/v2/resources/endpoint33',
    json={
        'field33_1': 'value33_1',
        'field33_2': 'value33_2',
        'field33_3': 'value33_3',
        'nested_object33': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field33': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-33': 'custom_value_33'
    }
)

if response33.status_code == 200:
    data33 = response33.json()
    print(f'Success 33:', data33['id'])
```

### Error Handling Patterns 33

```javascript
try {
  const result33 = await client.endpoint33.process();
  console.log('Processing 33 complete:', result33);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 33:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 33 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 33, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 33:', error.message);
  }
}
```



## Endpoint Example 34: Advanced Usage Patterns

### Request Configuration 34

```javascript
const response34 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint34',
  body: {
    field34_1: 'value34_1',
    field34_2: 'value34_2',
    field34_3: 'value34_3',
    nested_object34: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field34: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-34': 'custom_value_34',
    'X-Request-ID': 'req_34_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 34

```javascript
if (response34.status === 200) {
  const data34 = response34.data;
  console.log('Success for endpoint 34:', data34.id);
  console.log('Field 1:', data34.field34_1);
  console.log('Field 2:', data34.field34_2);
  console.log('Field 3:', data34.field34_3);
  console.log('Nested:', data34.nested_object34);
  console.log('Array:', data34.array_field34);
} else {
  console.error('Error 34:', response34.error);
}
```

### Python Example 34

```python
response34 = client.request(
    method='POST',
    path='/v2/resources/endpoint34',
    json={
        'field34_1': 'value34_1',
        'field34_2': 'value34_2',
        'field34_3': 'value34_3',
        'nested_object34': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field34': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-34': 'custom_value_34'
    }
)

if response34.status_code == 200:
    data34 = response34.json()
    print(f'Success 34:', data34['id'])
```

### Error Handling Patterns 34

```javascript
try {
  const result34 = await client.endpoint34.process();
  console.log('Processing 34 complete:', result34);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 34:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 34 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 34, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 34:', error.message);
  }
}
```



## Endpoint Example 35: Advanced Usage Patterns

### Request Configuration 35

```javascript
const response35 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint35',
  body: {
    field35_1: 'value35_1',
    field35_2: 'value35_2',
    field35_3: 'value35_3',
    nested_object35: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field35: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-35': 'custom_value_35',
    'X-Request-ID': 'req_35_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 35

```javascript
if (response35.status === 200) {
  const data35 = response35.data;
  console.log('Success for endpoint 35:', data35.id);
  console.log('Field 1:', data35.field35_1);
  console.log('Field 2:', data35.field35_2);
  console.log('Field 3:', data35.field35_3);
  console.log('Nested:', data35.nested_object35);
  console.log('Array:', data35.array_field35);
} else {
  console.error('Error 35:', response35.error);
}
```

### Python Example 35

```python
response35 = client.request(
    method='POST',
    path='/v2/resources/endpoint35',
    json={
        'field35_1': 'value35_1',
        'field35_2': 'value35_2',
        'field35_3': 'value35_3',
        'nested_object35': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field35': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-35': 'custom_value_35'
    }
)

if response35.status_code == 200:
    data35 = response35.json()
    print(f'Success 35:', data35['id'])
```

### Error Handling Patterns 35

```javascript
try {
  const result35 = await client.endpoint35.process();
  console.log('Processing 35 complete:', result35);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 35:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 35 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 35, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 35:', error.message);
  }
}
```



## Endpoint Example 36: Advanced Usage Patterns

### Request Configuration 36

```javascript
const response36 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint36',
  body: {
    field36_1: 'value36_1',
    field36_2: 'value36_2',
    field36_3: 'value36_3',
    nested_object36: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field36: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-36': 'custom_value_36',
    'X-Request-ID': 'req_36_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 36

```javascript
if (response36.status === 200) {
  const data36 = response36.data;
  console.log('Success for endpoint 36:', data36.id);
  console.log('Field 1:', data36.field36_1);
  console.log('Field 2:', data36.field36_2);
  console.log('Field 3:', data36.field36_3);
  console.log('Nested:', data36.nested_object36);
  console.log('Array:', data36.array_field36);
} else {
  console.error('Error 36:', response36.error);
}
```

### Python Example 36

```python
response36 = client.request(
    method='POST',
    path='/v2/resources/endpoint36',
    json={
        'field36_1': 'value36_1',
        'field36_2': 'value36_2',
        'field36_3': 'value36_3',
        'nested_object36': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field36': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-36': 'custom_value_36'
    }
)

if response36.status_code == 200:
    data36 = response36.json()
    print(f'Success 36:', data36['id'])
```

### Error Handling Patterns 36

```javascript
try {
  const result36 = await client.endpoint36.process();
  console.log('Processing 36 complete:', result36);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 36:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 36 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 36, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 36:', error.message);
  }
}
```



## Endpoint Example 37: Advanced Usage Patterns

### Request Configuration 37

```javascript
const response37 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint37',
  body: {
    field37_1: 'value37_1',
    field37_2: 'value37_2',
    field37_3: 'value37_3',
    nested_object37: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field37: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-37': 'custom_value_37',
    'X-Request-ID': 'req_37_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 37

```javascript
if (response37.status === 200) {
  const data37 = response37.data;
  console.log('Success for endpoint 37:', data37.id);
  console.log('Field 1:', data37.field37_1);
  console.log('Field 2:', data37.field37_2);
  console.log('Field 3:', data37.field37_3);
  console.log('Nested:', data37.nested_object37);
  console.log('Array:', data37.array_field37);
} else {
  console.error('Error 37:', response37.error);
}
```

### Python Example 37

```python
response37 = client.request(
    method='POST',
    path='/v2/resources/endpoint37',
    json={
        'field37_1': 'value37_1',
        'field37_2': 'value37_2',
        'field37_3': 'value37_3',
        'nested_object37': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field37': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-37': 'custom_value_37'
    }
)

if response37.status_code == 200:
    data37 = response37.json()
    print(f'Success 37:', data37['id'])
```

### Error Handling Patterns 37

```javascript
try {
  const result37 = await client.endpoint37.process();
  console.log('Processing 37 complete:', result37);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 37:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 37 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 37, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 37:', error.message);
  }
}
```



## Endpoint Example 38: Advanced Usage Patterns

### Request Configuration 38

```javascript
const response38 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint38',
  body: {
    field38_1: 'value38_1',
    field38_2: 'value38_2',
    field38_3: 'value38_3',
    nested_object38: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field38: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-38': 'custom_value_38',
    'X-Request-ID': 'req_38_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 38

```javascript
if (response38.status === 200) {
  const data38 = response38.data;
  console.log('Success for endpoint 38:', data38.id);
  console.log('Field 1:', data38.field38_1);
  console.log('Field 2:', data38.field38_2);
  console.log('Field 3:', data38.field38_3);
  console.log('Nested:', data38.nested_object38);
  console.log('Array:', data38.array_field38);
} else {
  console.error('Error 38:', response38.error);
}
```

### Python Example 38

```python
response38 = client.request(
    method='POST',
    path='/v2/resources/endpoint38',
    json={
        'field38_1': 'value38_1',
        'field38_2': 'value38_2',
        'field38_3': 'value38_3',
        'nested_object38': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field38': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-38': 'custom_value_38'
    }
)

if response38.status_code == 200:
    data38 = response38.json()
    print(f'Success 38:', data38['id'])
```

### Error Handling Patterns 38

```javascript
try {
  const result38 = await client.endpoint38.process();
  console.log('Processing 38 complete:', result38);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 38:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 38 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 38, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 38:', error.message);
  }
}
```



## Endpoint Example 39: Advanced Usage Patterns

### Request Configuration 39

```javascript
const response39 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint39',
  body: {
    field39_1: 'value39_1',
    field39_2: 'value39_2',
    field39_3: 'value39_3',
    nested_object39: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field39: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-39': 'custom_value_39',
    'X-Request-ID': 'req_39_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 39

```javascript
if (response39.status === 200) {
  const data39 = response39.data;
  console.log('Success for endpoint 39:', data39.id);
  console.log('Field 1:', data39.field39_1);
  console.log('Field 2:', data39.field39_2);
  console.log('Field 3:', data39.field39_3);
  console.log('Nested:', data39.nested_object39);
  console.log('Array:', data39.array_field39);
} else {
  console.error('Error 39:', response39.error);
}
```

### Python Example 39

```python
response39 = client.request(
    method='POST',
    path='/v2/resources/endpoint39',
    json={
        'field39_1': 'value39_1',
        'field39_2': 'value39_2',
        'field39_3': 'value39_3',
        'nested_object39': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field39': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-39': 'custom_value_39'
    }
)

if response39.status_code == 200:
    data39 = response39.json()
    print(f'Success 39:', data39['id'])
```

### Error Handling Patterns 39

```javascript
try {
  const result39 = await client.endpoint39.process();
  console.log('Processing 39 complete:', result39);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 39:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 39 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 39, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 39:', error.message);
  }
}
```



## Endpoint Example 40: Advanced Usage Patterns

### Request Configuration 40

```javascript
const response40 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint40',
  body: {
    field40_1: 'value40_1',
    field40_2: 'value40_2',
    field40_3: 'value40_3',
    nested_object40: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field40: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-40': 'custom_value_40',
    'X-Request-ID': 'req_40_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 40

```javascript
if (response40.status === 200) {
  const data40 = response40.data;
  console.log('Success for endpoint 40:', data40.id);
  console.log('Field 1:', data40.field40_1);
  console.log('Field 2:', data40.field40_2);
  console.log('Field 3:', data40.field40_3);
  console.log('Nested:', data40.nested_object40);
  console.log('Array:', data40.array_field40);
} else {
  console.error('Error 40:', response40.error);
}
```

### Python Example 40

```python
response40 = client.request(
    method='POST',
    path='/v2/resources/endpoint40',
    json={
        'field40_1': 'value40_1',
        'field40_2': 'value40_2',
        'field40_3': 'value40_3',
        'nested_object40': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field40': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-40': 'custom_value_40'
    }
)

if response40.status_code == 200:
    data40 = response40.json()
    print(f'Success 40:', data40['id'])
```

### Error Handling Patterns 40

```javascript
try {
  const result40 = await client.endpoint40.process();
  console.log('Processing 40 complete:', result40);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 40:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 40 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 40, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 40:', error.message);
  }
}
```



## Endpoint Example 41: Advanced Usage Patterns

### Request Configuration 41

```javascript
const response41 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint41',
  body: {
    field41_1: 'value41_1',
    field41_2: 'value41_2',
    field41_3: 'value41_3',
    nested_object41: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field41: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-41': 'custom_value_41',
    'X-Request-ID': 'req_41_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 41

```javascript
if (response41.status === 200) {
  const data41 = response41.data;
  console.log('Success for endpoint 41:', data41.id);
  console.log('Field 1:', data41.field41_1);
  console.log('Field 2:', data41.field41_2);
  console.log('Field 3:', data41.field41_3);
  console.log('Nested:', data41.nested_object41);
  console.log('Array:', data41.array_field41);
} else {
  console.error('Error 41:', response41.error);
}
```

### Python Example 41

```python
response41 = client.request(
    method='POST',
    path='/v2/resources/endpoint41',
    json={
        'field41_1': 'value41_1',
        'field41_2': 'value41_2',
        'field41_3': 'value41_3',
        'nested_object41': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field41': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-41': 'custom_value_41'
    }
)

if response41.status_code == 200:
    data41 = response41.json()
    print(f'Success 41:', data41['id'])
```

### Error Handling Patterns 41

```javascript
try {
  const result41 = await client.endpoint41.process();
  console.log('Processing 41 complete:', result41);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 41:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 41 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 41, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 41:', error.message);
  }
}
```



## Endpoint Example 42: Advanced Usage Patterns

### Request Configuration 42

```javascript
const response42 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint42',
  body: {
    field42_1: 'value42_1',
    field42_2: 'value42_2',
    field42_3: 'value42_3',
    nested_object42: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field42: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-42': 'custom_value_42',
    'X-Request-ID': 'req_42_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 42

```javascript
if (response42.status === 200) {
  const data42 = response42.data;
  console.log('Success for endpoint 42:', data42.id);
  console.log('Field 1:', data42.field42_1);
  console.log('Field 2:', data42.field42_2);
  console.log('Field 3:', data42.field42_3);
  console.log('Nested:', data42.nested_object42);
  console.log('Array:', data42.array_field42);
} else {
  console.error('Error 42:', response42.error);
}
```

### Python Example 42

```python
response42 = client.request(
    method='POST',
    path='/v2/resources/endpoint42',
    json={
        'field42_1': 'value42_1',
        'field42_2': 'value42_2',
        'field42_3': 'value42_3',
        'nested_object42': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field42': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-42': 'custom_value_42'
    }
)

if response42.status_code == 200:
    data42 = response42.json()
    print(f'Success 42:', data42['id'])
```

### Error Handling Patterns 42

```javascript
try {
  const result42 = await client.endpoint42.process();
  console.log('Processing 42 complete:', result42);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 42:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 42 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 42, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 42:', error.message);
  }
}
```



## Endpoint Example 43: Advanced Usage Patterns

### Request Configuration 43

```javascript
const response43 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint43',
  body: {
    field43_1: 'value43_1',
    field43_2: 'value43_2',
    field43_3: 'value43_3',
    nested_object43: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field43: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-43': 'custom_value_43',
    'X-Request-ID': 'req_43_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 43

```javascript
if (response43.status === 200) {
  const data43 = response43.data;
  console.log('Success for endpoint 43:', data43.id);
  console.log('Field 1:', data43.field43_1);
  console.log('Field 2:', data43.field43_2);
  console.log('Field 3:', data43.field43_3);
  console.log('Nested:', data43.nested_object43);
  console.log('Array:', data43.array_field43);
} else {
  console.error('Error 43:', response43.error);
}
```

### Python Example 43

```python
response43 = client.request(
    method='POST',
    path='/v2/resources/endpoint43',
    json={
        'field43_1': 'value43_1',
        'field43_2': 'value43_2',
        'field43_3': 'value43_3',
        'nested_object43': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field43': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-43': 'custom_value_43'
    }
)

if response43.status_code == 200:
    data43 = response43.json()
    print(f'Success 43:', data43['id'])
```

### Error Handling Patterns 43

```javascript
try {
  const result43 = await client.endpoint43.process();
  console.log('Processing 43 complete:', result43);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 43:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 43 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 43, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 43:', error.message);
  }
}
```



## Endpoint Example 44: Advanced Usage Patterns

### Request Configuration 44

```javascript
const response44 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint44',
  body: {
    field44_1: 'value44_1',
    field44_2: 'value44_2',
    field44_3: 'value44_3',
    nested_object44: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field44: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-44': 'custom_value_44',
    'X-Request-ID': 'req_44_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 44

```javascript
if (response44.status === 200) {
  const data44 = response44.data;
  console.log('Success for endpoint 44:', data44.id);
  console.log('Field 1:', data44.field44_1);
  console.log('Field 2:', data44.field44_2);
  console.log('Field 3:', data44.field44_3);
  console.log('Nested:', data44.nested_object44);
  console.log('Array:', data44.array_field44);
} else {
  console.error('Error 44:', response44.error);
}
```

### Python Example 44

```python
response44 = client.request(
    method='POST',
    path='/v2/resources/endpoint44',
    json={
        'field44_1': 'value44_1',
        'field44_2': 'value44_2',
        'field44_3': 'value44_3',
        'nested_object44': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field44': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-44': 'custom_value_44'
    }
)

if response44.status_code == 200:
    data44 = response44.json()
    print(f'Success 44:', data44['id'])
```

### Error Handling Patterns 44

```javascript
try {
  const result44 = await client.endpoint44.process();
  console.log('Processing 44 complete:', result44);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 44:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 44 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 44, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 44:', error.message);
  }
}
```



## Endpoint Example 45: Advanced Usage Patterns

### Request Configuration 45

```javascript
const response45 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint45',
  body: {
    field45_1: 'value45_1',
    field45_2: 'value45_2',
    field45_3: 'value45_3',
    nested_object45: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field45: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-45': 'custom_value_45',
    'X-Request-ID': 'req_45_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 45

```javascript
if (response45.status === 200) {
  const data45 = response45.data;
  console.log('Success for endpoint 45:', data45.id);
  console.log('Field 1:', data45.field45_1);
  console.log('Field 2:', data45.field45_2);
  console.log('Field 3:', data45.field45_3);
  console.log('Nested:', data45.nested_object45);
  console.log('Array:', data45.array_field45);
} else {
  console.error('Error 45:', response45.error);
}
```

### Python Example 45

```python
response45 = client.request(
    method='POST',
    path='/v2/resources/endpoint45',
    json={
        'field45_1': 'value45_1',
        'field45_2': 'value45_2',
        'field45_3': 'value45_3',
        'nested_object45': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field45': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-45': 'custom_value_45'
    }
)

if response45.status_code == 200:
    data45 = response45.json()
    print(f'Success 45:', data45['id'])
```

### Error Handling Patterns 45

```javascript
try {
  const result45 = await client.endpoint45.process();
  console.log('Processing 45 complete:', result45);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 45:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 45 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 45, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 45:', error.message);
  }
}
```



## Endpoint Example 46: Advanced Usage Patterns

### Request Configuration 46

```javascript
const response46 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint46',
  body: {
    field46_1: 'value46_1',
    field46_2: 'value46_2',
    field46_3: 'value46_3',
    nested_object46: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field46: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-46': 'custom_value_46',
    'X-Request-ID': 'req_46_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 46

```javascript
if (response46.status === 200) {
  const data46 = response46.data;
  console.log('Success for endpoint 46:', data46.id);
  console.log('Field 1:', data46.field46_1);
  console.log('Field 2:', data46.field46_2);
  console.log('Field 3:', data46.field46_3);
  console.log('Nested:', data46.nested_object46);
  console.log('Array:', data46.array_field46);
} else {
  console.error('Error 46:', response46.error);
}
```

### Python Example 46

```python
response46 = client.request(
    method='POST',
    path='/v2/resources/endpoint46',
    json={
        'field46_1': 'value46_1',
        'field46_2': 'value46_2',
        'field46_3': 'value46_3',
        'nested_object46': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field46': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-46': 'custom_value_46'
    }
)

if response46.status_code == 200:
    data46 = response46.json()
    print(f'Success 46:', data46['id'])
```

### Error Handling Patterns 46

```javascript
try {
  const result46 = await client.endpoint46.process();
  console.log('Processing 46 complete:', result46);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 46:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 46 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 46, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 46:', error.message);
  }
}
```



## Endpoint Example 47: Advanced Usage Patterns

### Request Configuration 47

```javascript
const response47 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint47',
  body: {
    field47_1: 'value47_1',
    field47_2: 'value47_2',
    field47_3: 'value47_3',
    nested_object47: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field47: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-47': 'custom_value_47',
    'X-Request-ID': 'req_47_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 47

```javascript
if (response47.status === 200) {
  const data47 = response47.data;
  console.log('Success for endpoint 47:', data47.id);
  console.log('Field 1:', data47.field47_1);
  console.log('Field 2:', data47.field47_2);
  console.log('Field 3:', data47.field47_3);
  console.log('Nested:', data47.nested_object47);
  console.log('Array:', data47.array_field47);
} else {
  console.error('Error 47:', response47.error);
}
```

### Python Example 47

```python
response47 = client.request(
    method='POST',
    path='/v2/resources/endpoint47',
    json={
        'field47_1': 'value47_1',
        'field47_2': 'value47_2',
        'field47_3': 'value47_3',
        'nested_object47': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field47': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-47': 'custom_value_47'
    }
)

if response47.status_code == 200:
    data47 = response47.json()
    print(f'Success 47:', data47['id'])
```

### Error Handling Patterns 47

```javascript
try {
  const result47 = await client.endpoint47.process();
  console.log('Processing 47 complete:', result47);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 47:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 47 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 47, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 47:', error.message);
  }
}
```



## Endpoint Example 48: Advanced Usage Patterns

### Request Configuration 48

```javascript
const response48 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint48',
  body: {
    field48_1: 'value48_1',
    field48_2: 'value48_2',
    field48_3: 'value48_3',
    nested_object48: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field48: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-48': 'custom_value_48',
    'X-Request-ID': 'req_48_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 48

```javascript
if (response48.status === 200) {
  const data48 = response48.data;
  console.log('Success for endpoint 48:', data48.id);
  console.log('Field 1:', data48.field48_1);
  console.log('Field 2:', data48.field48_2);
  console.log('Field 3:', data48.field48_3);
  console.log('Nested:', data48.nested_object48);
  console.log('Array:', data48.array_field48);
} else {
  console.error('Error 48:', response48.error);
}
```

### Python Example 48

```python
response48 = client.request(
    method='POST',
    path='/v2/resources/endpoint48',
    json={
        'field48_1': 'value48_1',
        'field48_2': 'value48_2',
        'field48_3': 'value48_3',
        'nested_object48': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field48': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-48': 'custom_value_48'
    }
)

if response48.status_code == 200:
    data48 = response48.json()
    print(f'Success 48:', data48['id'])
```

### Error Handling Patterns 48

```javascript
try {
  const result48 = await client.endpoint48.process();
  console.log('Processing 48 complete:', result48);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 48:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 48 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 48, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 48:', error.message);
  }
}
```



## Endpoint Example 49: Advanced Usage Patterns

### Request Configuration 49

```javascript
const response49 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint49',
  body: {
    field49_1: 'value49_1',
    field49_2: 'value49_2',
    field49_3: 'value49_3',
    nested_object49: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field49: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-49': 'custom_value_49',
    'X-Request-ID': 'req_49_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 49

```javascript
if (response49.status === 200) {
  const data49 = response49.data;
  console.log('Success for endpoint 49:', data49.id);
  console.log('Field 1:', data49.field49_1);
  console.log('Field 2:', data49.field49_2);
  console.log('Field 3:', data49.field49_3);
  console.log('Nested:', data49.nested_object49);
  console.log('Array:', data49.array_field49);
} else {
  console.error('Error 49:', response49.error);
}
```

### Python Example 49

```python
response49 = client.request(
    method='POST',
    path='/v2/resources/endpoint49',
    json={
        'field49_1': 'value49_1',
        'field49_2': 'value49_2',
        'field49_3': 'value49_3',
        'nested_object49': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field49': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-49': 'custom_value_49'
    }
)

if response49.status_code == 200:
    data49 = response49.json()
    print(f'Success 49:', data49['id'])
```

### Error Handling Patterns 49

```javascript
try {
  const result49 = await client.endpoint49.process();
  console.log('Processing 49 complete:', result49);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 49:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 49 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 49, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 49:', error.message);
  }
}
```



## Endpoint Example 50: Advanced Usage Patterns

### Request Configuration 50

```javascript
const response50 = await client.request({
  method: 'POST',
  path: '/v2/resources/endpoint50',
  body: {
    field50_1: 'value50_1',
    field50_2: 'value50_2',
    field50_3: 'value50_3',
    nested_object50: {
      sub_field_1: 'sub_value_1',
      sub_field_2: 'sub_value_2',
      sub_field_3: 'sub_value_3'
    },
    array_field50: [
      'item_1', 'item_2', 'item_3', 'item_4', 'item_5'
    ]
  },
  headers: {
    'X-Custom-Header-50': 'custom_value_50',
    'X-Request-ID': 'req_50_' + Date.now()
  },
  timeout: 30000
});
```

### Response Handling 50

```javascript
if (response50.status === 200) {
  const data50 = response50.data;
  console.log('Success for endpoint 50:', data50.id);
  console.log('Field 1:', data50.field50_1);
  console.log('Field 2:', data50.field50_2);
  console.log('Field 3:', data50.field50_3);
  console.log('Nested:', data50.nested_object50);
  console.log('Array:', data50.array_field50);
} else {
  console.error('Error 50:', response50.error);
}
```

### Python Example 50

```python
response50 = client.request(
    method='POST',
    path='/v2/resources/endpoint50',
    json={
        'field50_1': 'value50_1',
        'field50_2': 'value50_2',
        'field50_3': 'value50_3',
        'nested_object50': {
            'sub_field_1': 'sub_value_1',
            'sub_field_2': 'sub_value_2'
        },
        'array_field50': ['item_1', 'item_2', 'item_3']
    },
    headers={
        'X-Custom-Header-50': 'custom_value_50'
    }
)

if response50.status_code == 200:
    data50 = response50.json()
    print(f'Success 50:', data50['id'])
```

### Error Handling Patterns 50

```javascript
try {
  const result50 = await client.endpoint50.process();
  console.log('Processing 50 complete:', result50);
} catch (error) {
  if (error.status === 400) {
    console.error('Validation error 50:', error.invalidFields);
  } else if (error.status === 404) {
    console.error('Resource 50 not found');
  } else if (error.status === 429) {
    console.log('Rate limited 50, retry after:', error.retryAfter);
  } else {
    console.error('Unknown error 50:', error.message);
  }
}
```



---

# Complete Reference Documentation



## Reference Section 1

### Data Model 1

```typescript
interface Model1 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field1_a: string;
  field1_b: number;
  field1_c: boolean;
  field1_d: string[];
  field1_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 1

```javascript
// List operation 1
const list1 = await client.model1.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field1_a: 'value',
    field1_b_gt: 10,
    field1_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 1
const created1 = await client.model1.create({
  name: 'New Model 1',
  description: 'Description for model 1',
  field1_a: 'value_a',
  field1_b: 10,
  field1_c: true,
  field1_d: ['item1', 'item2', 'item3'],
  field1_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 1,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 1
const updated1 = await client.model1.update('id_1', {
  name: 'Updated Model 1',
  field1_a: 'updated_value',
  field1_b: 20
});

// Delete operation 1
await client.model1.delete('id_1', { hardDelete: true });
```

### Validation Rules 1

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field1_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field1_b` | number | Yes | Range: 1-1000 |
| `field1_c` | boolean | No | Default: false |
| `field1_d` | array | No | Max 100 items |
| `field1_e.nested_field_1` | string | Yes | Max 100 chars |
| `field1_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field1_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 2

### Data Model 2

```typescript
interface Model2 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field2_a: string;
  field2_b: number;
  field2_c: boolean;
  field2_d: string[];
  field2_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 2

```javascript
// List operation 2
const list2 = await client.model2.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field2_a: 'value',
    field2_b_gt: 10,
    field2_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 2
const created2 = await client.model2.create({
  name: 'New Model 2',
  description: 'Description for model 2',
  field2_a: 'value_a',
  field2_b: 20,
  field2_c: true,
  field2_d: ['item1', 'item2', 'item3'],
  field2_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 2,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 2
const updated2 = await client.model2.update('id_2', {
  name: 'Updated Model 2',
  field2_a: 'updated_value',
  field2_b: 40
});

// Delete operation 2
await client.model2.delete('id_2', { hardDelete: true });
```

### Validation Rules 2

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field2_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field2_b` | number | Yes | Range: 1-1000 |
| `field2_c` | boolean | No | Default: false |
| `field2_d` | array | No | Max 100 items |
| `field2_e.nested_field_1` | string | Yes | Max 100 chars |
| `field2_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field2_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 3

### Data Model 3

```typescript
interface Model3 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field3_a: string;
  field3_b: number;
  field3_c: boolean;
  field3_d: string[];
  field3_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 3

```javascript
// List operation 3
const list3 = await client.model3.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field3_a: 'value',
    field3_b_gt: 10,
    field3_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 3
const created3 = await client.model3.create({
  name: 'New Model 3',
  description: 'Description for model 3',
  field3_a: 'value_a',
  field3_b: 30,
  field3_c: true,
  field3_d: ['item1', 'item2', 'item3'],
  field3_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 3,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 3
const updated3 = await client.model3.update('id_3', {
  name: 'Updated Model 3',
  field3_a: 'updated_value',
  field3_b: 60
});

// Delete operation 3
await client.model3.delete('id_3', { hardDelete: true });
```

### Validation Rules 3

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field3_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field3_b` | number | Yes | Range: 1-1000 |
| `field3_c` | boolean | No | Default: false |
| `field3_d` | array | No | Max 100 items |
| `field3_e.nested_field_1` | string | Yes | Max 100 chars |
| `field3_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field3_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 4

### Data Model 4

```typescript
interface Model4 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field4_a: string;
  field4_b: number;
  field4_c: boolean;
  field4_d: string[];
  field4_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 4

```javascript
// List operation 4
const list4 = await client.model4.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field4_a: 'value',
    field4_b_gt: 10,
    field4_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 4
const created4 = await client.model4.create({
  name: 'New Model 4',
  description: 'Description for model 4',
  field4_a: 'value_a',
  field4_b: 40,
  field4_c: true,
  field4_d: ['item1', 'item2', 'item3'],
  field4_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 4,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 4
const updated4 = await client.model4.update('id_4', {
  name: 'Updated Model 4',
  field4_a: 'updated_value',
  field4_b: 80
});

// Delete operation 4
await client.model4.delete('id_4', { hardDelete: true });
```

### Validation Rules 4

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field4_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field4_b` | number | Yes | Range: 1-1000 |
| `field4_c` | boolean | No | Default: false |
| `field4_d` | array | No | Max 100 items |
| `field4_e.nested_field_1` | string | Yes | Max 100 chars |
| `field4_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field4_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 5

### Data Model 5

```typescript
interface Model5 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field5_a: string;
  field5_b: number;
  field5_c: boolean;
  field5_d: string[];
  field5_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 5

```javascript
// List operation 5
const list5 = await client.model5.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field5_a: 'value',
    field5_b_gt: 10,
    field5_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 5
const created5 = await client.model5.create({
  name: 'New Model 5',
  description: 'Description for model 5',
  field5_a: 'value_a',
  field5_b: 50,
  field5_c: true,
  field5_d: ['item1', 'item2', 'item3'],
  field5_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 5,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 5
const updated5 = await client.model5.update('id_5', {
  name: 'Updated Model 5',
  field5_a: 'updated_value',
  field5_b: 100
});

// Delete operation 5
await client.model5.delete('id_5', { hardDelete: true });
```

### Validation Rules 5

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field5_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field5_b` | number | Yes | Range: 1-1000 |
| `field5_c` | boolean | No | Default: false |
| `field5_d` | array | No | Max 100 items |
| `field5_e.nested_field_1` | string | Yes | Max 100 chars |
| `field5_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field5_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 6

### Data Model 6

```typescript
interface Model6 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field6_a: string;
  field6_b: number;
  field6_c: boolean;
  field6_d: string[];
  field6_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 6

```javascript
// List operation 6
const list6 = await client.model6.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field6_a: 'value',
    field6_b_gt: 10,
    field6_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 6
const created6 = await client.model6.create({
  name: 'New Model 6',
  description: 'Description for model 6',
  field6_a: 'value_a',
  field6_b: 60,
  field6_c: true,
  field6_d: ['item1', 'item2', 'item3'],
  field6_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 6,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 6
const updated6 = await client.model6.update('id_6', {
  name: 'Updated Model 6',
  field6_a: 'updated_value',
  field6_b: 120
});

// Delete operation 6
await client.model6.delete('id_6', { hardDelete: true });
```

### Validation Rules 6

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field6_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field6_b` | number | Yes | Range: 1-1000 |
| `field6_c` | boolean | No | Default: false |
| `field6_d` | array | No | Max 100 items |
| `field6_e.nested_field_1` | string | Yes | Max 100 chars |
| `field6_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field6_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 7

### Data Model 7

```typescript
interface Model7 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field7_a: string;
  field7_b: number;
  field7_c: boolean;
  field7_d: string[];
  field7_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 7

```javascript
// List operation 7
const list7 = await client.model7.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field7_a: 'value',
    field7_b_gt: 10,
    field7_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 7
const created7 = await client.model7.create({
  name: 'New Model 7',
  description: 'Description for model 7',
  field7_a: 'value_a',
  field7_b: 70,
  field7_c: true,
  field7_d: ['item1', 'item2', 'item3'],
  field7_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 7,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 7
const updated7 = await client.model7.update('id_7', {
  name: 'Updated Model 7',
  field7_a: 'updated_value',
  field7_b: 140
});

// Delete operation 7
await client.model7.delete('id_7', { hardDelete: true });
```

### Validation Rules 7

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field7_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field7_b` | number | Yes | Range: 1-1000 |
| `field7_c` | boolean | No | Default: false |
| `field7_d` | array | No | Max 100 items |
| `field7_e.nested_field_1` | string | Yes | Max 100 chars |
| `field7_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field7_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 8

### Data Model 8

```typescript
interface Model8 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field8_a: string;
  field8_b: number;
  field8_c: boolean;
  field8_d: string[];
  field8_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 8

```javascript
// List operation 8
const list8 = await client.model8.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field8_a: 'value',
    field8_b_gt: 10,
    field8_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 8
const created8 = await client.model8.create({
  name: 'New Model 8',
  description: 'Description for model 8',
  field8_a: 'value_a',
  field8_b: 80,
  field8_c: true,
  field8_d: ['item1', 'item2', 'item3'],
  field8_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 8,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 8
const updated8 = await client.model8.update('id_8', {
  name: 'Updated Model 8',
  field8_a: 'updated_value',
  field8_b: 160
});

// Delete operation 8
await client.model8.delete('id_8', { hardDelete: true });
```

### Validation Rules 8

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field8_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field8_b` | number | Yes | Range: 1-1000 |
| `field8_c` | boolean | No | Default: false |
| `field8_d` | array | No | Max 100 items |
| `field8_e.nested_field_1` | string | Yes | Max 100 chars |
| `field8_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field8_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 9

### Data Model 9

```typescript
interface Model9 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field9_a: string;
  field9_b: number;
  field9_c: boolean;
  field9_d: string[];
  field9_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 9

```javascript
// List operation 9
const list9 = await client.model9.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field9_a: 'value',
    field9_b_gt: 10,
    field9_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 9
const created9 = await client.model9.create({
  name: 'New Model 9',
  description: 'Description for model 9',
  field9_a: 'value_a',
  field9_b: 90,
  field9_c: true,
  field9_d: ['item1', 'item2', 'item3'],
  field9_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 9,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 9
const updated9 = await client.model9.update('id_9', {
  name: 'Updated Model 9',
  field9_a: 'updated_value',
  field9_b: 180
});

// Delete operation 9
await client.model9.delete('id_9', { hardDelete: true });
```

### Validation Rules 9

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field9_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field9_b` | number | Yes | Range: 1-1000 |
| `field9_c` | boolean | No | Default: false |
| `field9_d` | array | No | Max 100 items |
| `field9_e.nested_field_1` | string | Yes | Max 100 chars |
| `field9_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field9_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 10

### Data Model 10

```typescript
interface Model10 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field10_a: string;
  field10_b: number;
  field10_c: boolean;
  field10_d: string[];
  field10_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 10

```javascript
// List operation 10
const list10 = await client.model10.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field10_a: 'value',
    field10_b_gt: 10,
    field10_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 10
const created10 = await client.model10.create({
  name: 'New Model 10',
  description: 'Description for model 10',
  field10_a: 'value_a',
  field10_b: 100,
  field10_c: true,
  field10_d: ['item1', 'item2', 'item3'],
  field10_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 10,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 10
const updated10 = await client.model10.update('id_10', {
  name: 'Updated Model 10',
  field10_a: 'updated_value',
  field10_b: 200
});

// Delete operation 10
await client.model10.delete('id_10', { hardDelete: true });
```

### Validation Rules 10

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field10_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field10_b` | number | Yes | Range: 1-1000 |
| `field10_c` | boolean | No | Default: false |
| `field10_d` | array | No | Max 100 items |
| `field10_e.nested_field_1` | string | Yes | Max 100 chars |
| `field10_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field10_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 11

### Data Model 11

```typescript
interface Model11 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field11_a: string;
  field11_b: number;
  field11_c: boolean;
  field11_d: string[];
  field11_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 11

```javascript
// List operation 11
const list11 = await client.model11.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field11_a: 'value',
    field11_b_gt: 10,
    field11_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 11
const created11 = await client.model11.create({
  name: 'New Model 11',
  description: 'Description for model 11',
  field11_a: 'value_a',
  field11_b: 110,
  field11_c: true,
  field11_d: ['item1', 'item2', 'item3'],
  field11_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 11,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 11
const updated11 = await client.model11.update('id_11', {
  name: 'Updated Model 11',
  field11_a: 'updated_value',
  field11_b: 220
});

// Delete operation 11
await client.model11.delete('id_11', { hardDelete: true });
```

### Validation Rules 11

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field11_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field11_b` | number | Yes | Range: 1-1000 |
| `field11_c` | boolean | No | Default: false |
| `field11_d` | array | No | Max 100 items |
| `field11_e.nested_field_1` | string | Yes | Max 100 chars |
| `field11_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field11_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 12

### Data Model 12

```typescript
interface Model12 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field12_a: string;
  field12_b: number;
  field12_c: boolean;
  field12_d: string[];
  field12_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 12

```javascript
// List operation 12
const list12 = await client.model12.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field12_a: 'value',
    field12_b_gt: 10,
    field12_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 12
const created12 = await client.model12.create({
  name: 'New Model 12',
  description: 'Description for model 12',
  field12_a: 'value_a',
  field12_b: 120,
  field12_c: true,
  field12_d: ['item1', 'item2', 'item3'],
  field12_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 12,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 12
const updated12 = await client.model12.update('id_12', {
  name: 'Updated Model 12',
  field12_a: 'updated_value',
  field12_b: 240
});

// Delete operation 12
await client.model12.delete('id_12', { hardDelete: true });
```

### Validation Rules 12

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field12_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field12_b` | number | Yes | Range: 1-1000 |
| `field12_c` | boolean | No | Default: false |
| `field12_d` | array | No | Max 100 items |
| `field12_e.nested_field_1` | string | Yes | Max 100 chars |
| `field12_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field12_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 13

### Data Model 13

```typescript
interface Model13 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field13_a: string;
  field13_b: number;
  field13_c: boolean;
  field13_d: string[];
  field13_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 13

```javascript
// List operation 13
const list13 = await client.model13.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field13_a: 'value',
    field13_b_gt: 10,
    field13_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 13
const created13 = await client.model13.create({
  name: 'New Model 13',
  description: 'Description for model 13',
  field13_a: 'value_a',
  field13_b: 130,
  field13_c: true,
  field13_d: ['item1', 'item2', 'item3'],
  field13_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 13,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 13
const updated13 = await client.model13.update('id_13', {
  name: 'Updated Model 13',
  field13_a: 'updated_value',
  field13_b: 260
});

// Delete operation 13
await client.model13.delete('id_13', { hardDelete: true });
```

### Validation Rules 13

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field13_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field13_b` | number | Yes | Range: 1-1000 |
| `field13_c` | boolean | No | Default: false |
| `field13_d` | array | No | Max 100 items |
| `field13_e.nested_field_1` | string | Yes | Max 100 chars |
| `field13_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field13_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 14

### Data Model 14

```typescript
interface Model14 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field14_a: string;
  field14_b: number;
  field14_c: boolean;
  field14_d: string[];
  field14_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 14

```javascript
// List operation 14
const list14 = await client.model14.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field14_a: 'value',
    field14_b_gt: 10,
    field14_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 14
const created14 = await client.model14.create({
  name: 'New Model 14',
  description: 'Description for model 14',
  field14_a: 'value_a',
  field14_b: 140,
  field14_c: true,
  field14_d: ['item1', 'item2', 'item3'],
  field14_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 14,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 14
const updated14 = await client.model14.update('id_14', {
  name: 'Updated Model 14',
  field14_a: 'updated_value',
  field14_b: 280
});

// Delete operation 14
await client.model14.delete('id_14', { hardDelete: true });
```

### Validation Rules 14

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field14_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field14_b` | number | Yes | Range: 1-1000 |
| `field14_c` | boolean | No | Default: false |
| `field14_d` | array | No | Max 100 items |
| `field14_e.nested_field_1` | string | Yes | Max 100 chars |
| `field14_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field14_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 15

### Data Model 15

```typescript
interface Model15 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field15_a: string;
  field15_b: number;
  field15_c: boolean;
  field15_d: string[];
  field15_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 15

```javascript
// List operation 15
const list15 = await client.model15.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field15_a: 'value',
    field15_b_gt: 10,
    field15_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 15
const created15 = await client.model15.create({
  name: 'New Model 15',
  description: 'Description for model 15',
  field15_a: 'value_a',
  field15_b: 150,
  field15_c: true,
  field15_d: ['item1', 'item2', 'item3'],
  field15_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 15,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 15
const updated15 = await client.model15.update('id_15', {
  name: 'Updated Model 15',
  field15_a: 'updated_value',
  field15_b: 300
});

// Delete operation 15
await client.model15.delete('id_15', { hardDelete: true });
```

### Validation Rules 15

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field15_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field15_b` | number | Yes | Range: 1-1000 |
| `field15_c` | boolean | No | Default: false |
| `field15_d` | array | No | Max 100 items |
| `field15_e.nested_field_1` | string | Yes | Max 100 chars |
| `field15_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field15_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 16

### Data Model 16

```typescript
interface Model16 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field16_a: string;
  field16_b: number;
  field16_c: boolean;
  field16_d: string[];
  field16_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 16

```javascript
// List operation 16
const list16 = await client.model16.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field16_a: 'value',
    field16_b_gt: 10,
    field16_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 16
const created16 = await client.model16.create({
  name: 'New Model 16',
  description: 'Description for model 16',
  field16_a: 'value_a',
  field16_b: 160,
  field16_c: true,
  field16_d: ['item1', 'item2', 'item3'],
  field16_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 16,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 16
const updated16 = await client.model16.update('id_16', {
  name: 'Updated Model 16',
  field16_a: 'updated_value',
  field16_b: 320
});

// Delete operation 16
await client.model16.delete('id_16', { hardDelete: true });
```

### Validation Rules 16

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field16_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field16_b` | number | Yes | Range: 1-1000 |
| `field16_c` | boolean | No | Default: false |
| `field16_d` | array | No | Max 100 items |
| `field16_e.nested_field_1` | string | Yes | Max 100 chars |
| `field16_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field16_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 17

### Data Model 17

```typescript
interface Model17 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field17_a: string;
  field17_b: number;
  field17_c: boolean;
  field17_d: string[];
  field17_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 17

```javascript
// List operation 17
const list17 = await client.model17.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field17_a: 'value',
    field17_b_gt: 10,
    field17_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 17
const created17 = await client.model17.create({
  name: 'New Model 17',
  description: 'Description for model 17',
  field17_a: 'value_a',
  field17_b: 170,
  field17_c: true,
  field17_d: ['item1', 'item2', 'item3'],
  field17_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 17,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 17
const updated17 = await client.model17.update('id_17', {
  name: 'Updated Model 17',
  field17_a: 'updated_value',
  field17_b: 340
});

// Delete operation 17
await client.model17.delete('id_17', { hardDelete: true });
```

### Validation Rules 17

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field17_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field17_b` | number | Yes | Range: 1-1000 |
| `field17_c` | boolean | No | Default: false |
| `field17_d` | array | No | Max 100 items |
| `field17_e.nested_field_1` | string | Yes | Max 100 chars |
| `field17_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field17_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 18

### Data Model 18

```typescript
interface Model18 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field18_a: string;
  field18_b: number;
  field18_c: boolean;
  field18_d: string[];
  field18_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 18

```javascript
// List operation 18
const list18 = await client.model18.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field18_a: 'value',
    field18_b_gt: 10,
    field18_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 18
const created18 = await client.model18.create({
  name: 'New Model 18',
  description: 'Description for model 18',
  field18_a: 'value_a',
  field18_b: 180,
  field18_c: true,
  field18_d: ['item1', 'item2', 'item3'],
  field18_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 18,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 18
const updated18 = await client.model18.update('id_18', {
  name: 'Updated Model 18',
  field18_a: 'updated_value',
  field18_b: 360
});

// Delete operation 18
await client.model18.delete('id_18', { hardDelete: true });
```

### Validation Rules 18

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field18_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field18_b` | number | Yes | Range: 1-1000 |
| `field18_c` | boolean | No | Default: false |
| `field18_d` | array | No | Max 100 items |
| `field18_e.nested_field_1` | string | Yes | Max 100 chars |
| `field18_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field18_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 19

### Data Model 19

```typescript
interface Model19 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field19_a: string;
  field19_b: number;
  field19_c: boolean;
  field19_d: string[];
  field19_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 19

```javascript
// List operation 19
const list19 = await client.model19.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field19_a: 'value',
    field19_b_gt: 10,
    field19_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 19
const created19 = await client.model19.create({
  name: 'New Model 19',
  description: 'Description for model 19',
  field19_a: 'value_a',
  field19_b: 190,
  field19_c: true,
  field19_d: ['item1', 'item2', 'item3'],
  field19_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 19,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 19
const updated19 = await client.model19.update('id_19', {
  name: 'Updated Model 19',
  field19_a: 'updated_value',
  field19_b: 380
});

// Delete operation 19
await client.model19.delete('id_19', { hardDelete: true });
```

### Validation Rules 19

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field19_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field19_b` | number | Yes | Range: 1-1000 |
| `field19_c` | boolean | No | Default: false |
| `field19_d` | array | No | Max 100 items |
| `field19_e.nested_field_1` | string | Yes | Max 100 chars |
| `field19_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field19_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 20

### Data Model 20

```typescript
interface Model20 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field20_a: string;
  field20_b: number;
  field20_c: boolean;
  field20_d: string[];
  field20_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 20

```javascript
// List operation 20
const list20 = await client.model20.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field20_a: 'value',
    field20_b_gt: 10,
    field20_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 20
const created20 = await client.model20.create({
  name: 'New Model 20',
  description: 'Description for model 20',
  field20_a: 'value_a',
  field20_b: 200,
  field20_c: true,
  field20_d: ['item1', 'item2', 'item3'],
  field20_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 20,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 20
const updated20 = await client.model20.update('id_20', {
  name: 'Updated Model 20',
  field20_a: 'updated_value',
  field20_b: 400
});

// Delete operation 20
await client.model20.delete('id_20', { hardDelete: true });
```

### Validation Rules 20

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field20_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field20_b` | number | Yes | Range: 1-1000 |
| `field20_c` | boolean | No | Default: false |
| `field20_d` | array | No | Max 100 items |
| `field20_e.nested_field_1` | string | Yes | Max 100 chars |
| `field20_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field20_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 21

### Data Model 21

```typescript
interface Model21 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field21_a: string;
  field21_b: number;
  field21_c: boolean;
  field21_d: string[];
  field21_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 21

```javascript
// List operation 21
const list21 = await client.model21.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field21_a: 'value',
    field21_b_gt: 10,
    field21_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 21
const created21 = await client.model21.create({
  name: 'New Model 21',
  description: 'Description for model 21',
  field21_a: 'value_a',
  field21_b: 210,
  field21_c: true,
  field21_d: ['item1', 'item2', 'item3'],
  field21_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 21,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 21
const updated21 = await client.model21.update('id_21', {
  name: 'Updated Model 21',
  field21_a: 'updated_value',
  field21_b: 420
});

// Delete operation 21
await client.model21.delete('id_21', { hardDelete: true });
```

### Validation Rules 21

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field21_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field21_b` | number | Yes | Range: 1-1000 |
| `field21_c` | boolean | No | Default: false |
| `field21_d` | array | No | Max 100 items |
| `field21_e.nested_field_1` | string | Yes | Max 100 chars |
| `field21_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field21_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 22

### Data Model 22

```typescript
interface Model22 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field22_a: string;
  field22_b: number;
  field22_c: boolean;
  field22_d: string[];
  field22_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 22

```javascript
// List operation 22
const list22 = await client.model22.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field22_a: 'value',
    field22_b_gt: 10,
    field22_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 22
const created22 = await client.model22.create({
  name: 'New Model 22',
  description: 'Description for model 22',
  field22_a: 'value_a',
  field22_b: 220,
  field22_c: true,
  field22_d: ['item1', 'item2', 'item3'],
  field22_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 22,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 22
const updated22 = await client.model22.update('id_22', {
  name: 'Updated Model 22',
  field22_a: 'updated_value',
  field22_b: 440
});

// Delete operation 22
await client.model22.delete('id_22', { hardDelete: true });
```

### Validation Rules 22

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field22_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field22_b` | number | Yes | Range: 1-1000 |
| `field22_c` | boolean | No | Default: false |
| `field22_d` | array | No | Max 100 items |
| `field22_e.nested_field_1` | string | Yes | Max 100 chars |
| `field22_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field22_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 23

### Data Model 23

```typescript
interface Model23 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field23_a: string;
  field23_b: number;
  field23_c: boolean;
  field23_d: string[];
  field23_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 23

```javascript
// List operation 23
const list23 = await client.model23.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field23_a: 'value',
    field23_b_gt: 10,
    field23_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 23
const created23 = await client.model23.create({
  name: 'New Model 23',
  description: 'Description for model 23',
  field23_a: 'value_a',
  field23_b: 230,
  field23_c: true,
  field23_d: ['item1', 'item2', 'item3'],
  field23_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 23,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 23
const updated23 = await client.model23.update('id_23', {
  name: 'Updated Model 23',
  field23_a: 'updated_value',
  field23_b: 460
});

// Delete operation 23
await client.model23.delete('id_23', { hardDelete: true });
```

### Validation Rules 23

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field23_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field23_b` | number | Yes | Range: 1-1000 |
| `field23_c` | boolean | No | Default: false |
| `field23_d` | array | No | Max 100 items |
| `field23_e.nested_field_1` | string | Yes | Max 100 chars |
| `field23_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field23_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 24

### Data Model 24

```typescript
interface Model24 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field24_a: string;
  field24_b: number;
  field24_c: boolean;
  field24_d: string[];
  field24_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 24

```javascript
// List operation 24
const list24 = await client.model24.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field24_a: 'value',
    field24_b_gt: 10,
    field24_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 24
const created24 = await client.model24.create({
  name: 'New Model 24',
  description: 'Description for model 24',
  field24_a: 'value_a',
  field24_b: 240,
  field24_c: true,
  field24_d: ['item1', 'item2', 'item3'],
  field24_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 24,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 24
const updated24 = await client.model24.update('id_24', {
  name: 'Updated Model 24',
  field24_a: 'updated_value',
  field24_b: 480
});

// Delete operation 24
await client.model24.delete('id_24', { hardDelete: true });
```

### Validation Rules 24

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field24_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field24_b` | number | Yes | Range: 1-1000 |
| `field24_c` | boolean | No | Default: false |
| `field24_d` | array | No | Max 100 items |
| `field24_e.nested_field_1` | string | Yes | Max 100 chars |
| `field24_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field24_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 25

### Data Model 25

```typescript
interface Model25 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field25_a: string;
  field25_b: number;
  field25_c: boolean;
  field25_d: string[];
  field25_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 25

```javascript
// List operation 25
const list25 = await client.model25.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field25_a: 'value',
    field25_b_gt: 10,
    field25_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 25
const created25 = await client.model25.create({
  name: 'New Model 25',
  description: 'Description for model 25',
  field25_a: 'value_a',
  field25_b: 250,
  field25_c: true,
  field25_d: ['item1', 'item2', 'item3'],
  field25_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 25,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 25
const updated25 = await client.model25.update('id_25', {
  name: 'Updated Model 25',
  field25_a: 'updated_value',
  field25_b: 500
});

// Delete operation 25
await client.model25.delete('id_25', { hardDelete: true });
```

### Validation Rules 25

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field25_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field25_b` | number | Yes | Range: 1-1000 |
| `field25_c` | boolean | No | Default: false |
| `field25_d` | array | No | Max 100 items |
| `field25_e.nested_field_1` | string | Yes | Max 100 chars |
| `field25_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field25_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 26

### Data Model 26

```typescript
interface Model26 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field26_a: string;
  field26_b: number;
  field26_c: boolean;
  field26_d: string[];
  field26_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 26

```javascript
// List operation 26
const list26 = await client.model26.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field26_a: 'value',
    field26_b_gt: 10,
    field26_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 26
const created26 = await client.model26.create({
  name: 'New Model 26',
  description: 'Description for model 26',
  field26_a: 'value_a',
  field26_b: 260,
  field26_c: true,
  field26_d: ['item1', 'item2', 'item3'],
  field26_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 26,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 26
const updated26 = await client.model26.update('id_26', {
  name: 'Updated Model 26',
  field26_a: 'updated_value',
  field26_b: 520
});

// Delete operation 26
await client.model26.delete('id_26', { hardDelete: true });
```

### Validation Rules 26

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field26_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field26_b` | number | Yes | Range: 1-1000 |
| `field26_c` | boolean | No | Default: false |
| `field26_d` | array | No | Max 100 items |
| `field26_e.nested_field_1` | string | Yes | Max 100 chars |
| `field26_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field26_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 27

### Data Model 27

```typescript
interface Model27 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field27_a: string;
  field27_b: number;
  field27_c: boolean;
  field27_d: string[];
  field27_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 27

```javascript
// List operation 27
const list27 = await client.model27.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field27_a: 'value',
    field27_b_gt: 10,
    field27_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 27
const created27 = await client.model27.create({
  name: 'New Model 27',
  description: 'Description for model 27',
  field27_a: 'value_a',
  field27_b: 270,
  field27_c: true,
  field27_d: ['item1', 'item2', 'item3'],
  field27_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 27,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 27
const updated27 = await client.model27.update('id_27', {
  name: 'Updated Model 27',
  field27_a: 'updated_value',
  field27_b: 540
});

// Delete operation 27
await client.model27.delete('id_27', { hardDelete: true });
```

### Validation Rules 27

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field27_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field27_b` | number | Yes | Range: 1-1000 |
| `field27_c` | boolean | No | Default: false |
| `field27_d` | array | No | Max 100 items |
| `field27_e.nested_field_1` | string | Yes | Max 100 chars |
| `field27_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field27_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 28

### Data Model 28

```typescript
interface Model28 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field28_a: string;
  field28_b: number;
  field28_c: boolean;
  field28_d: string[];
  field28_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 28

```javascript
// List operation 28
const list28 = await client.model28.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field28_a: 'value',
    field28_b_gt: 10,
    field28_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 28
const created28 = await client.model28.create({
  name: 'New Model 28',
  description: 'Description for model 28',
  field28_a: 'value_a',
  field28_b: 280,
  field28_c: true,
  field28_d: ['item1', 'item2', 'item3'],
  field28_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 28,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 28
const updated28 = await client.model28.update('id_28', {
  name: 'Updated Model 28',
  field28_a: 'updated_value',
  field28_b: 560
});

// Delete operation 28
await client.model28.delete('id_28', { hardDelete: true });
```

### Validation Rules 28

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field28_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field28_b` | number | Yes | Range: 1-1000 |
| `field28_c` | boolean | No | Default: false |
| `field28_d` | array | No | Max 100 items |
| `field28_e.nested_field_1` | string | Yes | Max 100 chars |
| `field28_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field28_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 29

### Data Model 29

```typescript
interface Model29 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field29_a: string;
  field29_b: number;
  field29_c: boolean;
  field29_d: string[];
  field29_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 29

```javascript
// List operation 29
const list29 = await client.model29.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field29_a: 'value',
    field29_b_gt: 10,
    field29_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 29
const created29 = await client.model29.create({
  name: 'New Model 29',
  description: 'Description for model 29',
  field29_a: 'value_a',
  field29_b: 290,
  field29_c: true,
  field29_d: ['item1', 'item2', 'item3'],
  field29_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 29,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 29
const updated29 = await client.model29.update('id_29', {
  name: 'Updated Model 29',
  field29_a: 'updated_value',
  field29_b: 580
});

// Delete operation 29
await client.model29.delete('id_29', { hardDelete: true });
```

### Validation Rules 29

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field29_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field29_b` | number | Yes | Range: 1-1000 |
| `field29_c` | boolean | No | Default: false |
| `field29_d` | array | No | Max 100 items |
| `field29_e.nested_field_1` | string | Yes | Max 100 chars |
| `field29_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field29_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 30

### Data Model 30

```typescript
interface Model30 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field30_a: string;
  field30_b: number;
  field30_c: boolean;
  field30_d: string[];
  field30_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 30

```javascript
// List operation 30
const list30 = await client.model30.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field30_a: 'value',
    field30_b_gt: 10,
    field30_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 30
const created30 = await client.model30.create({
  name: 'New Model 30',
  description: 'Description for model 30',
  field30_a: 'value_a',
  field30_b: 300,
  field30_c: true,
  field30_d: ['item1', 'item2', 'item3'],
  field30_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 30,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 30
const updated30 = await client.model30.update('id_30', {
  name: 'Updated Model 30',
  field30_a: 'updated_value',
  field30_b: 600
});

// Delete operation 30
await client.model30.delete('id_30', { hardDelete: true });
```

### Validation Rules 30

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field30_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field30_b` | number | Yes | Range: 1-1000 |
| `field30_c` | boolean | No | Default: false |
| `field30_d` | array | No | Max 100 items |
| `field30_e.nested_field_1` | string | Yes | Max 100 chars |
| `field30_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field30_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



---

# Complete Reference Documentation



## Reference Section 1

### Data Model 1

```typescript
interface Model1 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field1_a: string;
  field1_b: number;
  field1_c: boolean;
  field1_d: string[];
  field1_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 1

```javascript
// List operation 1
const list1 = await client.model1.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field1_a: 'value',
    field1_b_gt: 10,
    field1_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 1
const created1 = await client.model1.create({
  name: 'New Model 1',
  description: 'Description for model 1',
  field1_a: 'value_a',
  field1_b: 10,
  field1_c: true,
  field1_d: ['item1', 'item2', 'item3'],
  field1_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 1,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 1
const updated1 = await client.model1.update('id_1', {
  name: 'Updated Model 1',
  field1_a: 'updated_value',
  field1_b: 20
});

// Delete operation 1
await client.model1.delete('id_1', { hardDelete: true });
```

### Validation Rules 1

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field1_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field1_b` | number | Yes | Range: 1-1000 |
| `field1_c` | boolean | No | Default: false |
| `field1_d` | array | No | Max 100 items |
| `field1_e.nested_field_1` | string | Yes | Max 100 chars |
| `field1_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field1_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 2

### Data Model 2

```typescript
interface Model2 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field2_a: string;
  field2_b: number;
  field2_c: boolean;
  field2_d: string[];
  field2_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 2

```javascript
// List operation 2
const list2 = await client.model2.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field2_a: 'value',
    field2_b_gt: 10,
    field2_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 2
const created2 = await client.model2.create({
  name: 'New Model 2',
  description: 'Description for model 2',
  field2_a: 'value_a',
  field2_b: 20,
  field2_c: true,
  field2_d: ['item1', 'item2', 'item3'],
  field2_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 2,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 2
const updated2 = await client.model2.update('id_2', {
  name: 'Updated Model 2',
  field2_a: 'updated_value',
  field2_b: 40
});

// Delete operation 2
await client.model2.delete('id_2', { hardDelete: true });
```

### Validation Rules 2

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field2_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field2_b` | number | Yes | Range: 1-1000 |
| `field2_c` | boolean | No | Default: false |
| `field2_d` | array | No | Max 100 items |
| `field2_e.nested_field_1` | string | Yes | Max 100 chars |
| `field2_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field2_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 3

### Data Model 3

```typescript
interface Model3 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field3_a: string;
  field3_b: number;
  field3_c: boolean;
  field3_d: string[];
  field3_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 3

```javascript
// List operation 3
const list3 = await client.model3.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field3_a: 'value',
    field3_b_gt: 10,
    field3_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 3
const created3 = await client.model3.create({
  name: 'New Model 3',
  description: 'Description for model 3',
  field3_a: 'value_a',
  field3_b: 30,
  field3_c: true,
  field3_d: ['item1', 'item2', 'item3'],
  field3_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 3,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 3
const updated3 = await client.model3.update('id_3', {
  name: 'Updated Model 3',
  field3_a: 'updated_value',
  field3_b: 60
});

// Delete operation 3
await client.model3.delete('id_3', { hardDelete: true });
```

### Validation Rules 3

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field3_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field3_b` | number | Yes | Range: 1-1000 |
| `field3_c` | boolean | No | Default: false |
| `field3_d` | array | No | Max 100 items |
| `field3_e.nested_field_1` | string | Yes | Max 100 chars |
| `field3_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field3_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 4

### Data Model 4

```typescript
interface Model4 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field4_a: string;
  field4_b: number;
  field4_c: boolean;
  field4_d: string[];
  field4_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 4

```javascript
// List operation 4
const list4 = await client.model4.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field4_a: 'value',
    field4_b_gt: 10,
    field4_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 4
const created4 = await client.model4.create({
  name: 'New Model 4',
  description: 'Description for model 4',
  field4_a: 'value_a',
  field4_b: 40,
  field4_c: true,
  field4_d: ['item1', 'item2', 'item3'],
  field4_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 4,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 4
const updated4 = await client.model4.update('id_4', {
  name: 'Updated Model 4',
  field4_a: 'updated_value',
  field4_b: 80
});

// Delete operation 4
await client.model4.delete('id_4', { hardDelete: true });
```

### Validation Rules 4

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field4_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field4_b` | number | Yes | Range: 1-1000 |
| `field4_c` | boolean | No | Default: false |
| `field4_d` | array | No | Max 100 items |
| `field4_e.nested_field_1` | string | Yes | Max 100 chars |
| `field4_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field4_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 5

### Data Model 5

```typescript
interface Model5 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field5_a: string;
  field5_b: number;
  field5_c: boolean;
  field5_d: string[];
  field5_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 5

```javascript
// List operation 5
const list5 = await client.model5.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field5_a: 'value',
    field5_b_gt: 10,
    field5_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 5
const created5 = await client.model5.create({
  name: 'New Model 5',
  description: 'Description for model 5',
  field5_a: 'value_a',
  field5_b: 50,
  field5_c: true,
  field5_d: ['item1', 'item2', 'item3'],
  field5_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 5,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 5
const updated5 = await client.model5.update('id_5', {
  name: 'Updated Model 5',
  field5_a: 'updated_value',
  field5_b: 100
});

// Delete operation 5
await client.model5.delete('id_5', { hardDelete: true });
```

### Validation Rules 5

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field5_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field5_b` | number | Yes | Range: 1-1000 |
| `field5_c` | boolean | No | Default: false |
| `field5_d` | array | No | Max 100 items |
| `field5_e.nested_field_1` | string | Yes | Max 100 chars |
| `field5_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field5_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 6

### Data Model 6

```typescript
interface Model6 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field6_a: string;
  field6_b: number;
  field6_c: boolean;
  field6_d: string[];
  field6_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 6

```javascript
// List operation 6
const list6 = await client.model6.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field6_a: 'value',
    field6_b_gt: 10,
    field6_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 6
const created6 = await client.model6.create({
  name: 'New Model 6',
  description: 'Description for model 6',
  field6_a: 'value_a',
  field6_b: 60,
  field6_c: true,
  field6_d: ['item1', 'item2', 'item3'],
  field6_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 6,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 6
const updated6 = await client.model6.update('id_6', {
  name: 'Updated Model 6',
  field6_a: 'updated_value',
  field6_b: 120
});

// Delete operation 6
await client.model6.delete('id_6', { hardDelete: true });
```

### Validation Rules 6

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field6_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field6_b` | number | Yes | Range: 1-1000 |
| `field6_c` | boolean | No | Default: false |
| `field6_d` | array | No | Max 100 items |
| `field6_e.nested_field_1` | string | Yes | Max 100 chars |
| `field6_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field6_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 7

### Data Model 7

```typescript
interface Model7 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field7_a: string;
  field7_b: number;
  field7_c: boolean;
  field7_d: string[];
  field7_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 7

```javascript
// List operation 7
const list7 = await client.model7.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field7_a: 'value',
    field7_b_gt: 10,
    field7_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 7
const created7 = await client.model7.create({
  name: 'New Model 7',
  description: 'Description for model 7',
  field7_a: 'value_a',
  field7_b: 70,
  field7_c: true,
  field7_d: ['item1', 'item2', 'item3'],
  field7_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 7,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 7
const updated7 = await client.model7.update('id_7', {
  name: 'Updated Model 7',
  field7_a: 'updated_value',
  field7_b: 140
});

// Delete operation 7
await client.model7.delete('id_7', { hardDelete: true });
```

### Validation Rules 7

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field7_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field7_b` | number | Yes | Range: 1-1000 |
| `field7_c` | boolean | No | Default: false |
| `field7_d` | array | No | Max 100 items |
| `field7_e.nested_field_1` | string | Yes | Max 100 chars |
| `field7_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field7_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 8

### Data Model 8

```typescript
interface Model8 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field8_a: string;
  field8_b: number;
  field8_c: boolean;
  field8_d: string[];
  field8_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 8

```javascript
// List operation 8
const list8 = await client.model8.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field8_a: 'value',
    field8_b_gt: 10,
    field8_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 8
const created8 = await client.model8.create({
  name: 'New Model 8',
  description: 'Description for model 8',
  field8_a: 'value_a',
  field8_b: 80,
  field8_c: true,
  field8_d: ['item1', 'item2', 'item3'],
  field8_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 8,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 8
const updated8 = await client.model8.update('id_8', {
  name: 'Updated Model 8',
  field8_a: 'updated_value',
  field8_b: 160
});

// Delete operation 8
await client.model8.delete('id_8', { hardDelete: true });
```

### Validation Rules 8

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field8_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field8_b` | number | Yes | Range: 1-1000 |
| `field8_c` | boolean | No | Default: false |
| `field8_d` | array | No | Max 100 items |
| `field8_e.nested_field_1` | string | Yes | Max 100 chars |
| `field8_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field8_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 9

### Data Model 9

```typescript
interface Model9 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field9_a: string;
  field9_b: number;
  field9_c: boolean;
  field9_d: string[];
  field9_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 9

```javascript
// List operation 9
const list9 = await client.model9.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field9_a: 'value',
    field9_b_gt: 10,
    field9_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 9
const created9 = await client.model9.create({
  name: 'New Model 9',
  description: 'Description for model 9',
  field9_a: 'value_a',
  field9_b: 90,
  field9_c: true,
  field9_d: ['item1', 'item2', 'item3'],
  field9_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 9,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 9
const updated9 = await client.model9.update('id_9', {
  name: 'Updated Model 9',
  field9_a: 'updated_value',
  field9_b: 180
});

// Delete operation 9
await client.model9.delete('id_9', { hardDelete: true });
```

### Validation Rules 9

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field9_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field9_b` | number | Yes | Range: 1-1000 |
| `field9_c` | boolean | No | Default: false |
| `field9_d` | array | No | Max 100 items |
| `field9_e.nested_field_1` | string | Yes | Max 100 chars |
| `field9_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field9_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 10

### Data Model 10

```typescript
interface Model10 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field10_a: string;
  field10_b: number;
  field10_c: boolean;
  field10_d: string[];
  field10_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 10

```javascript
// List operation 10
const list10 = await client.model10.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field10_a: 'value',
    field10_b_gt: 10,
    field10_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 10
const created10 = await client.model10.create({
  name: 'New Model 10',
  description: 'Description for model 10',
  field10_a: 'value_a',
  field10_b: 100,
  field10_c: true,
  field10_d: ['item1', 'item2', 'item3'],
  field10_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 10,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 10
const updated10 = await client.model10.update('id_10', {
  name: 'Updated Model 10',
  field10_a: 'updated_value',
  field10_b: 200
});

// Delete operation 10
await client.model10.delete('id_10', { hardDelete: true });
```

### Validation Rules 10

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field10_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field10_b` | number | Yes | Range: 1-1000 |
| `field10_c` | boolean | No | Default: false |
| `field10_d` | array | No | Max 100 items |
| `field10_e.nested_field_1` | string | Yes | Max 100 chars |
| `field10_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field10_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 11

### Data Model 11

```typescript
interface Model11 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field11_a: string;
  field11_b: number;
  field11_c: boolean;
  field11_d: string[];
  field11_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 11

```javascript
// List operation 11
const list11 = await client.model11.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field11_a: 'value',
    field11_b_gt: 10,
    field11_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 11
const created11 = await client.model11.create({
  name: 'New Model 11',
  description: 'Description for model 11',
  field11_a: 'value_a',
  field11_b: 110,
  field11_c: true,
  field11_d: ['item1', 'item2', 'item3'],
  field11_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 11,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 11
const updated11 = await client.model11.update('id_11', {
  name: 'Updated Model 11',
  field11_a: 'updated_value',
  field11_b: 220
});

// Delete operation 11
await client.model11.delete('id_11', { hardDelete: true });
```

### Validation Rules 11

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field11_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field11_b` | number | Yes | Range: 1-1000 |
| `field11_c` | boolean | No | Default: false |
| `field11_d` | array | No | Max 100 items |
| `field11_e.nested_field_1` | string | Yes | Max 100 chars |
| `field11_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field11_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 12

### Data Model 12

```typescript
interface Model12 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field12_a: string;
  field12_b: number;
  field12_c: boolean;
  field12_d: string[];
  field12_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 12

```javascript
// List operation 12
const list12 = await client.model12.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field12_a: 'value',
    field12_b_gt: 10,
    field12_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 12
const created12 = await client.model12.create({
  name: 'New Model 12',
  description: 'Description for model 12',
  field12_a: 'value_a',
  field12_b: 120,
  field12_c: true,
  field12_d: ['item1', 'item2', 'item3'],
  field12_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 12,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 12
const updated12 = await client.model12.update('id_12', {
  name: 'Updated Model 12',
  field12_a: 'updated_value',
  field12_b: 240
});

// Delete operation 12
await client.model12.delete('id_12', { hardDelete: true });
```

### Validation Rules 12

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field12_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field12_b` | number | Yes | Range: 1-1000 |
| `field12_c` | boolean | No | Default: false |
| `field12_d` | array | No | Max 100 items |
| `field12_e.nested_field_1` | string | Yes | Max 100 chars |
| `field12_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field12_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 13

### Data Model 13

```typescript
interface Model13 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field13_a: string;
  field13_b: number;
  field13_c: boolean;
  field13_d: string[];
  field13_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 13

```javascript
// List operation 13
const list13 = await client.model13.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field13_a: 'value',
    field13_b_gt: 10,
    field13_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 13
const created13 = await client.model13.create({
  name: 'New Model 13',
  description: 'Description for model 13',
  field13_a: 'value_a',
  field13_b: 130,
  field13_c: true,
  field13_d: ['item1', 'item2', 'item3'],
  field13_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 13,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 13
const updated13 = await client.model13.update('id_13', {
  name: 'Updated Model 13',
  field13_a: 'updated_value',
  field13_b: 260
});

// Delete operation 13
await client.model13.delete('id_13', { hardDelete: true });
```

### Validation Rules 13

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field13_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field13_b` | number | Yes | Range: 1-1000 |
| `field13_c` | boolean | No | Default: false |
| `field13_d` | array | No | Max 100 items |
| `field13_e.nested_field_1` | string | Yes | Max 100 chars |
| `field13_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field13_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 14

### Data Model 14

```typescript
interface Model14 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field14_a: string;
  field14_b: number;
  field14_c: boolean;
  field14_d: string[];
  field14_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 14

```javascript
// List operation 14
const list14 = await client.model14.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field14_a: 'value',
    field14_b_gt: 10,
    field14_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 14
const created14 = await client.model14.create({
  name: 'New Model 14',
  description: 'Description for model 14',
  field14_a: 'value_a',
  field14_b: 140,
  field14_c: true,
  field14_d: ['item1', 'item2', 'item3'],
  field14_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 14,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 14
const updated14 = await client.model14.update('id_14', {
  name: 'Updated Model 14',
  field14_a: 'updated_value',
  field14_b: 280
});

// Delete operation 14
await client.model14.delete('id_14', { hardDelete: true });
```

### Validation Rules 14

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field14_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field14_b` | number | Yes | Range: 1-1000 |
| `field14_c` | boolean | No | Default: false |
| `field14_d` | array | No | Max 100 items |
| `field14_e.nested_field_1` | string | Yes | Max 100 chars |
| `field14_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field14_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 15

### Data Model 15

```typescript
interface Model15 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field15_a: string;
  field15_b: number;
  field15_c: boolean;
  field15_d: string[];
  field15_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 15

```javascript
// List operation 15
const list15 = await client.model15.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field15_a: 'value',
    field15_b_gt: 10,
    field15_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 15
const created15 = await client.model15.create({
  name: 'New Model 15',
  description: 'Description for model 15',
  field15_a: 'value_a',
  field15_b: 150,
  field15_c: true,
  field15_d: ['item1', 'item2', 'item3'],
  field15_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 15,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 15
const updated15 = await client.model15.update('id_15', {
  name: 'Updated Model 15',
  field15_a: 'updated_value',
  field15_b: 300
});

// Delete operation 15
await client.model15.delete('id_15', { hardDelete: true });
```

### Validation Rules 15

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field15_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field15_b` | number | Yes | Range: 1-1000 |
| `field15_c` | boolean | No | Default: false |
| `field15_d` | array | No | Max 100 items |
| `field15_e.nested_field_1` | string | Yes | Max 100 chars |
| `field15_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field15_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 16

### Data Model 16

```typescript
interface Model16 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field16_a: string;
  field16_b: number;
  field16_c: boolean;
  field16_d: string[];
  field16_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 16

```javascript
// List operation 16
const list16 = await client.model16.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field16_a: 'value',
    field16_b_gt: 10,
    field16_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 16
const created16 = await client.model16.create({
  name: 'New Model 16',
  description: 'Description for model 16',
  field16_a: 'value_a',
  field16_b: 160,
  field16_c: true,
  field16_d: ['item1', 'item2', 'item3'],
  field16_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 16,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 16
const updated16 = await client.model16.update('id_16', {
  name: 'Updated Model 16',
  field16_a: 'updated_value',
  field16_b: 320
});

// Delete operation 16
await client.model16.delete('id_16', { hardDelete: true });
```

### Validation Rules 16

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field16_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field16_b` | number | Yes | Range: 1-1000 |
| `field16_c` | boolean | No | Default: false |
| `field16_d` | array | No | Max 100 items |
| `field16_e.nested_field_1` | string | Yes | Max 100 chars |
| `field16_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field16_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 17

### Data Model 17

```typescript
interface Model17 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field17_a: string;
  field17_b: number;
  field17_c: boolean;
  field17_d: string[];
  field17_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 17

```javascript
// List operation 17
const list17 = await client.model17.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field17_a: 'value',
    field17_b_gt: 10,
    field17_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 17
const created17 = await client.model17.create({
  name: 'New Model 17',
  description: 'Description for model 17',
  field17_a: 'value_a',
  field17_b: 170,
  field17_c: true,
  field17_d: ['item1', 'item2', 'item3'],
  field17_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 17,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 17
const updated17 = await client.model17.update('id_17', {
  name: 'Updated Model 17',
  field17_a: 'updated_value',
  field17_b: 340
});

// Delete operation 17
await client.model17.delete('id_17', { hardDelete: true });
```

### Validation Rules 17

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field17_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field17_b` | number | Yes | Range: 1-1000 |
| `field17_c` | boolean | No | Default: false |
| `field17_d` | array | No | Max 100 items |
| `field17_e.nested_field_1` | string | Yes | Max 100 chars |
| `field17_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field17_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 18

### Data Model 18

```typescript
interface Model18 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field18_a: string;
  field18_b: number;
  field18_c: boolean;
  field18_d: string[];
  field18_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 18

```javascript
// List operation 18
const list18 = await client.model18.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field18_a: 'value',
    field18_b_gt: 10,
    field18_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 18
const created18 = await client.model18.create({
  name: 'New Model 18',
  description: 'Description for model 18',
  field18_a: 'value_a',
  field18_b: 180,
  field18_c: true,
  field18_d: ['item1', 'item2', 'item3'],
  field18_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 18,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 18
const updated18 = await client.model18.update('id_18', {
  name: 'Updated Model 18',
  field18_a: 'updated_value',
  field18_b: 360
});

// Delete operation 18
await client.model18.delete('id_18', { hardDelete: true });
```

### Validation Rules 18

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field18_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field18_b` | number | Yes | Range: 1-1000 |
| `field18_c` | boolean | No | Default: false |
| `field18_d` | array | No | Max 100 items |
| `field18_e.nested_field_1` | string | Yes | Max 100 chars |
| `field18_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field18_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 19

### Data Model 19

```typescript
interface Model19 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field19_a: string;
  field19_b: number;
  field19_c: boolean;
  field19_d: string[];
  field19_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 19

```javascript
// List operation 19
const list19 = await client.model19.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field19_a: 'value',
    field19_b_gt: 10,
    field19_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 19
const created19 = await client.model19.create({
  name: 'New Model 19',
  description: 'Description for model 19',
  field19_a: 'value_a',
  field19_b: 190,
  field19_c: true,
  field19_d: ['item1', 'item2', 'item3'],
  field19_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 19,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 19
const updated19 = await client.model19.update('id_19', {
  name: 'Updated Model 19',
  field19_a: 'updated_value',
  field19_b: 380
});

// Delete operation 19
await client.model19.delete('id_19', { hardDelete: true });
```

### Validation Rules 19

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field19_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field19_b` | number | Yes | Range: 1-1000 |
| `field19_c` | boolean | No | Default: false |
| `field19_d` | array | No | Max 100 items |
| `field19_e.nested_field_1` | string | Yes | Max 100 chars |
| `field19_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field19_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 20

### Data Model 20

```typescript
interface Model20 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field20_a: string;
  field20_b: number;
  field20_c: boolean;
  field20_d: string[];
  field20_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 20

```javascript
// List operation 20
const list20 = await client.model20.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field20_a: 'value',
    field20_b_gt: 10,
    field20_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 20
const created20 = await client.model20.create({
  name: 'New Model 20',
  description: 'Description for model 20',
  field20_a: 'value_a',
  field20_b: 200,
  field20_c: true,
  field20_d: ['item1', 'item2', 'item3'],
  field20_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 20,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 20
const updated20 = await client.model20.update('id_20', {
  name: 'Updated Model 20',
  field20_a: 'updated_value',
  field20_b: 400
});

// Delete operation 20
await client.model20.delete('id_20', { hardDelete: true });
```

### Validation Rules 20

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field20_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field20_b` | number | Yes | Range: 1-1000 |
| `field20_c` | boolean | No | Default: false |
| `field20_d` | array | No | Max 100 items |
| `field20_e.nested_field_1` | string | Yes | Max 100 chars |
| `field20_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field20_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 21

### Data Model 21

```typescript
interface Model21 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field21_a: string;
  field21_b: number;
  field21_c: boolean;
  field21_d: string[];
  field21_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 21

```javascript
// List operation 21
const list21 = await client.model21.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field21_a: 'value',
    field21_b_gt: 10,
    field21_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 21
const created21 = await client.model21.create({
  name: 'New Model 21',
  description: 'Description for model 21',
  field21_a: 'value_a',
  field21_b: 210,
  field21_c: true,
  field21_d: ['item1', 'item2', 'item3'],
  field21_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 21,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 21
const updated21 = await client.model21.update('id_21', {
  name: 'Updated Model 21',
  field21_a: 'updated_value',
  field21_b: 420
});

// Delete operation 21
await client.model21.delete('id_21', { hardDelete: true });
```

### Validation Rules 21

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field21_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field21_b` | number | Yes | Range: 1-1000 |
| `field21_c` | boolean | No | Default: false |
| `field21_d` | array | No | Max 100 items |
| `field21_e.nested_field_1` | string | Yes | Max 100 chars |
| `field21_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field21_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 22

### Data Model 22

```typescript
interface Model22 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field22_a: string;
  field22_b: number;
  field22_c: boolean;
  field22_d: string[];
  field22_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 22

```javascript
// List operation 22
const list22 = await client.model22.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field22_a: 'value',
    field22_b_gt: 10,
    field22_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 22
const created22 = await client.model22.create({
  name: 'New Model 22',
  description: 'Description for model 22',
  field22_a: 'value_a',
  field22_b: 220,
  field22_c: true,
  field22_d: ['item1', 'item2', 'item3'],
  field22_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 22,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 22
const updated22 = await client.model22.update('id_22', {
  name: 'Updated Model 22',
  field22_a: 'updated_value',
  field22_b: 440
});

// Delete operation 22
await client.model22.delete('id_22', { hardDelete: true });
```

### Validation Rules 22

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field22_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field22_b` | number | Yes | Range: 1-1000 |
| `field22_c` | boolean | No | Default: false |
| `field22_d` | array | No | Max 100 items |
| `field22_e.nested_field_1` | string | Yes | Max 100 chars |
| `field22_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field22_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 23

### Data Model 23

```typescript
interface Model23 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field23_a: string;
  field23_b: number;
  field23_c: boolean;
  field23_d: string[];
  field23_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 23

```javascript
// List operation 23
const list23 = await client.model23.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field23_a: 'value',
    field23_b_gt: 10,
    field23_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 23
const created23 = await client.model23.create({
  name: 'New Model 23',
  description: 'Description for model 23',
  field23_a: 'value_a',
  field23_b: 230,
  field23_c: true,
  field23_d: ['item1', 'item2', 'item3'],
  field23_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 23,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 23
const updated23 = await client.model23.update('id_23', {
  name: 'Updated Model 23',
  field23_a: 'updated_value',
  field23_b: 460
});

// Delete operation 23
await client.model23.delete('id_23', { hardDelete: true });
```

### Validation Rules 23

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field23_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field23_b` | number | Yes | Range: 1-1000 |
| `field23_c` | boolean | No | Default: false |
| `field23_d` | array | No | Max 100 items |
| `field23_e.nested_field_1` | string | Yes | Max 100 chars |
| `field23_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field23_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 24

### Data Model 24

```typescript
interface Model24 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field24_a: string;
  field24_b: number;
  field24_c: boolean;
  field24_d: string[];
  field24_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 24

```javascript
// List operation 24
const list24 = await client.model24.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field24_a: 'value',
    field24_b_gt: 10,
    field24_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 24
const created24 = await client.model24.create({
  name: 'New Model 24',
  description: 'Description for model 24',
  field24_a: 'value_a',
  field24_b: 240,
  field24_c: true,
  field24_d: ['item1', 'item2', 'item3'],
  field24_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 24,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 24
const updated24 = await client.model24.update('id_24', {
  name: 'Updated Model 24',
  field24_a: 'updated_value',
  field24_b: 480
});

// Delete operation 24
await client.model24.delete('id_24', { hardDelete: true });
```

### Validation Rules 24

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field24_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field24_b` | number | Yes | Range: 1-1000 |
| `field24_c` | boolean | No | Default: false |
| `field24_d` | array | No | Max 100 items |
| `field24_e.nested_field_1` | string | Yes | Max 100 chars |
| `field24_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field24_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 25

### Data Model 25

```typescript
interface Model25 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field25_a: string;
  field25_b: number;
  field25_c: boolean;
  field25_d: string[];
  field25_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 25

```javascript
// List operation 25
const list25 = await client.model25.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field25_a: 'value',
    field25_b_gt: 10,
    field25_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 25
const created25 = await client.model25.create({
  name: 'New Model 25',
  description: 'Description for model 25',
  field25_a: 'value_a',
  field25_b: 250,
  field25_c: true,
  field25_d: ['item1', 'item2', 'item3'],
  field25_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 25,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 25
const updated25 = await client.model25.update('id_25', {
  name: 'Updated Model 25',
  field25_a: 'updated_value',
  field25_b: 500
});

// Delete operation 25
await client.model25.delete('id_25', { hardDelete: true });
```

### Validation Rules 25

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field25_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field25_b` | number | Yes | Range: 1-1000 |
| `field25_c` | boolean | No | Default: false |
| `field25_d` | array | No | Max 100 items |
| `field25_e.nested_field_1` | string | Yes | Max 100 chars |
| `field25_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field25_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 26

### Data Model 26

```typescript
interface Model26 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field26_a: string;
  field26_b: number;
  field26_c: boolean;
  field26_d: string[];
  field26_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 26

```javascript
// List operation 26
const list26 = await client.model26.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field26_a: 'value',
    field26_b_gt: 10,
    field26_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 26
const created26 = await client.model26.create({
  name: 'New Model 26',
  description: 'Description for model 26',
  field26_a: 'value_a',
  field26_b: 260,
  field26_c: true,
  field26_d: ['item1', 'item2', 'item3'],
  field26_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 26,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 26
const updated26 = await client.model26.update('id_26', {
  name: 'Updated Model 26',
  field26_a: 'updated_value',
  field26_b: 520
});

// Delete operation 26
await client.model26.delete('id_26', { hardDelete: true });
```

### Validation Rules 26

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field26_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field26_b` | number | Yes | Range: 1-1000 |
| `field26_c` | boolean | No | Default: false |
| `field26_d` | array | No | Max 100 items |
| `field26_e.nested_field_1` | string | Yes | Max 100 chars |
| `field26_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field26_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 27

### Data Model 27

```typescript
interface Model27 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field27_a: string;
  field27_b: number;
  field27_c: boolean;
  field27_d: string[];
  field27_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 27

```javascript
// List operation 27
const list27 = await client.model27.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field27_a: 'value',
    field27_b_gt: 10,
    field27_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 27
const created27 = await client.model27.create({
  name: 'New Model 27',
  description: 'Description for model 27',
  field27_a: 'value_a',
  field27_b: 270,
  field27_c: true,
  field27_d: ['item1', 'item2', 'item3'],
  field27_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 27,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 27
const updated27 = await client.model27.update('id_27', {
  name: 'Updated Model 27',
  field27_a: 'updated_value',
  field27_b: 540
});

// Delete operation 27
await client.model27.delete('id_27', { hardDelete: true });
```

### Validation Rules 27

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field27_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field27_b` | number | Yes | Range: 1-1000 |
| `field27_c` | boolean | No | Default: false |
| `field27_d` | array | No | Max 100 items |
| `field27_e.nested_field_1` | string | Yes | Max 100 chars |
| `field27_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field27_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 28

### Data Model 28

```typescript
interface Model28 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field28_a: string;
  field28_b: number;
  field28_c: boolean;
  field28_d: string[];
  field28_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 28

```javascript
// List operation 28
const list28 = await client.model28.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field28_a: 'value',
    field28_b_gt: 10,
    field28_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 28
const created28 = await client.model28.create({
  name: 'New Model 28',
  description: 'Description for model 28',
  field28_a: 'value_a',
  field28_b: 280,
  field28_c: true,
  field28_d: ['item1', 'item2', 'item3'],
  field28_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 28,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 28
const updated28 = await client.model28.update('id_28', {
  name: 'Updated Model 28',
  field28_a: 'updated_value',
  field28_b: 560
});

// Delete operation 28
await client.model28.delete('id_28', { hardDelete: true });
```

### Validation Rules 28

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field28_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field28_b` | number | Yes | Range: 1-1000 |
| `field28_c` | boolean | No | Default: false |
| `field28_d` | array | No | Max 100 items |
| `field28_e.nested_field_1` | string | Yes | Max 100 chars |
| `field28_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field28_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 29

### Data Model 29

```typescript
interface Model29 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field29_a: string;
  field29_b: number;
  field29_c: boolean;
  field29_d: string[];
  field29_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 29

```javascript
// List operation 29
const list29 = await client.model29.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field29_a: 'value',
    field29_b_gt: 10,
    field29_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 29
const created29 = await client.model29.create({
  name: 'New Model 29',
  description: 'Description for model 29',
  field29_a: 'value_a',
  field29_b: 290,
  field29_c: true,
  field29_d: ['item1', 'item2', 'item3'],
  field29_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 29,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 29
const updated29 = await client.model29.update('id_29', {
  name: 'Updated Model 29',
  field29_a: 'updated_value',
  field29_b: 580
});

// Delete operation 29
await client.model29.delete('id_29', { hardDelete: true });
```

### Validation Rules 29

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field29_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field29_b` | number | Yes | Range: 1-1000 |
| `field29_c` | boolean | No | Default: false |
| `field29_d` | array | No | Max 100 items |
| `field29_e.nested_field_1` | string | Yes | Max 100 chars |
| `field29_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field29_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 30

### Data Model 30

```typescript
interface Model30 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field30_a: string;
  field30_b: number;
  field30_c: boolean;
  field30_d: string[];
  field30_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 30

```javascript
// List operation 30
const list30 = await client.model30.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field30_a: 'value',
    field30_b_gt: 10,
    field30_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 30
const created30 = await client.model30.create({
  name: 'New Model 30',
  description: 'Description for model 30',
  field30_a: 'value_a',
  field30_b: 300,
  field30_c: true,
  field30_d: ['item1', 'item2', 'item3'],
  field30_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 30,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 30
const updated30 = await client.model30.update('id_30', {
  name: 'Updated Model 30',
  field30_a: 'updated_value',
  field30_b: 600
});

// Delete operation 30
await client.model30.delete('id_30', { hardDelete: true });
```

### Validation Rules 30

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field30_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field30_b` | number | Yes | Range: 1-1000 |
| `field30_c` | boolean | No | Default: false |
| `field30_d` | array | No | Max 100 items |
| `field30_e.nested_field_1` | string | Yes | Max 100 chars |
| `field30_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field30_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



---

# Complete Reference Documentation



## Reference Section 1

### Data Model 1

```typescript
interface Model1 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field1_a: string;
  field1_b: number;
  field1_c: boolean;
  field1_d: string[];
  field1_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 1

```javascript
// List operation 1
const list1 = await client.model1.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field1_a: 'value',
    field1_b_gt: 10,
    field1_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 1
const created1 = await client.model1.create({
  name: 'New Model 1',
  description: 'Description for model 1',
  field1_a: 'value_a',
  field1_b: 10,
  field1_c: true,
  field1_d: ['item1', 'item2', 'item3'],
  field1_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 1,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 1
const updated1 = await client.model1.update('id_1', {
  name: 'Updated Model 1',
  field1_a: 'updated_value',
  field1_b: 20
});

// Delete operation 1
await client.model1.delete('id_1', { hardDelete: true });
```

### Validation Rules 1

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field1_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field1_b` | number | Yes | Range: 1-1000 |
| `field1_c` | boolean | No | Default: false |
| `field1_d` | array | No | Max 100 items |
| `field1_e.nested_field_1` | string | Yes | Max 100 chars |
| `field1_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field1_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 2

### Data Model 2

```typescript
interface Model2 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field2_a: string;
  field2_b: number;
  field2_c: boolean;
  field2_d: string[];
  field2_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 2

```javascript
// List operation 2
const list2 = await client.model2.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field2_a: 'value',
    field2_b_gt: 10,
    field2_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 2
const created2 = await client.model2.create({
  name: 'New Model 2',
  description: 'Description for model 2',
  field2_a: 'value_a',
  field2_b: 20,
  field2_c: true,
  field2_d: ['item1', 'item2', 'item3'],
  field2_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 2,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 2
const updated2 = await client.model2.update('id_2', {
  name: 'Updated Model 2',
  field2_a: 'updated_value',
  field2_b: 40
});

// Delete operation 2
await client.model2.delete('id_2', { hardDelete: true });
```

### Validation Rules 2

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field2_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field2_b` | number | Yes | Range: 1-1000 |
| `field2_c` | boolean | No | Default: false |
| `field2_d` | array | No | Max 100 items |
| `field2_e.nested_field_1` | string | Yes | Max 100 chars |
| `field2_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field2_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 3

### Data Model 3

```typescript
interface Model3 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field3_a: string;
  field3_b: number;
  field3_c: boolean;
  field3_d: string[];
  field3_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 3

```javascript
// List operation 3
const list3 = await client.model3.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field3_a: 'value',
    field3_b_gt: 10,
    field3_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 3
const created3 = await client.model3.create({
  name: 'New Model 3',
  description: 'Description for model 3',
  field3_a: 'value_a',
  field3_b: 30,
  field3_c: true,
  field3_d: ['item1', 'item2', 'item3'],
  field3_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 3,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 3
const updated3 = await client.model3.update('id_3', {
  name: 'Updated Model 3',
  field3_a: 'updated_value',
  field3_b: 60
});

// Delete operation 3
await client.model3.delete('id_3', { hardDelete: true });
```

### Validation Rules 3

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field3_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field3_b` | number | Yes | Range: 1-1000 |
| `field3_c` | boolean | No | Default: false |
| `field3_d` | array | No | Max 100 items |
| `field3_e.nested_field_1` | string | Yes | Max 100 chars |
| `field3_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field3_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 4

### Data Model 4

```typescript
interface Model4 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field4_a: string;
  field4_b: number;
  field4_c: boolean;
  field4_d: string[];
  field4_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 4

```javascript
// List operation 4
const list4 = await client.model4.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field4_a: 'value',
    field4_b_gt: 10,
    field4_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 4
const created4 = await client.model4.create({
  name: 'New Model 4',
  description: 'Description for model 4',
  field4_a: 'value_a',
  field4_b: 40,
  field4_c: true,
  field4_d: ['item1', 'item2', 'item3'],
  field4_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 4,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 4
const updated4 = await client.model4.update('id_4', {
  name: 'Updated Model 4',
  field4_a: 'updated_value',
  field4_b: 80
});

// Delete operation 4
await client.model4.delete('id_4', { hardDelete: true });
```

### Validation Rules 4

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field4_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field4_b` | number | Yes | Range: 1-1000 |
| `field4_c` | boolean | No | Default: false |
| `field4_d` | array | No | Max 100 items |
| `field4_e.nested_field_1` | string | Yes | Max 100 chars |
| `field4_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field4_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 5

### Data Model 5

```typescript
interface Model5 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field5_a: string;
  field5_b: number;
  field5_c: boolean;
  field5_d: string[];
  field5_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 5

```javascript
// List operation 5
const list5 = await client.model5.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field5_a: 'value',
    field5_b_gt: 10,
    field5_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 5
const created5 = await client.model5.create({
  name: 'New Model 5',
  description: 'Description for model 5',
  field5_a: 'value_a',
  field5_b: 50,
  field5_c: true,
  field5_d: ['item1', 'item2', 'item3'],
  field5_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 5,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 5
const updated5 = await client.model5.update('id_5', {
  name: 'Updated Model 5',
  field5_a: 'updated_value',
  field5_b: 100
});

// Delete operation 5
await client.model5.delete('id_5', { hardDelete: true });
```

### Validation Rules 5

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field5_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field5_b` | number | Yes | Range: 1-1000 |
| `field5_c` | boolean | No | Default: false |
| `field5_d` | array | No | Max 100 items |
| `field5_e.nested_field_1` | string | Yes | Max 100 chars |
| `field5_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field5_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 6

### Data Model 6

```typescript
interface Model6 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field6_a: string;
  field6_b: number;
  field6_c: boolean;
  field6_d: string[];
  field6_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 6

```javascript
// List operation 6
const list6 = await client.model6.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field6_a: 'value',
    field6_b_gt: 10,
    field6_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 6
const created6 = await client.model6.create({
  name: 'New Model 6',
  description: 'Description for model 6',
  field6_a: 'value_a',
  field6_b: 60,
  field6_c: true,
  field6_d: ['item1', 'item2', 'item3'],
  field6_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 6,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 6
const updated6 = await client.model6.update('id_6', {
  name: 'Updated Model 6',
  field6_a: 'updated_value',
  field6_b: 120
});

// Delete operation 6
await client.model6.delete('id_6', { hardDelete: true });
```

### Validation Rules 6

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field6_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field6_b` | number | Yes | Range: 1-1000 |
| `field6_c` | boolean | No | Default: false |
| `field6_d` | array | No | Max 100 items |
| `field6_e.nested_field_1` | string | Yes | Max 100 chars |
| `field6_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field6_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 7

### Data Model 7

```typescript
interface Model7 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field7_a: string;
  field7_b: number;
  field7_c: boolean;
  field7_d: string[];
  field7_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 7

```javascript
// List operation 7
const list7 = await client.model7.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field7_a: 'value',
    field7_b_gt: 10,
    field7_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 7
const created7 = await client.model7.create({
  name: 'New Model 7',
  description: 'Description for model 7',
  field7_a: 'value_a',
  field7_b: 70,
  field7_c: true,
  field7_d: ['item1', 'item2', 'item3'],
  field7_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 7,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 7
const updated7 = await client.model7.update('id_7', {
  name: 'Updated Model 7',
  field7_a: 'updated_value',
  field7_b: 140
});

// Delete operation 7
await client.model7.delete('id_7', { hardDelete: true });
```

### Validation Rules 7

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field7_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field7_b` | number | Yes | Range: 1-1000 |
| `field7_c` | boolean | No | Default: false |
| `field7_d` | array | No | Max 100 items |
| `field7_e.nested_field_1` | string | Yes | Max 100 chars |
| `field7_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field7_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 8

### Data Model 8

```typescript
interface Model8 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field8_a: string;
  field8_b: number;
  field8_c: boolean;
  field8_d: string[];
  field8_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 8

```javascript
// List operation 8
const list8 = await client.model8.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field8_a: 'value',
    field8_b_gt: 10,
    field8_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 8
const created8 = await client.model8.create({
  name: 'New Model 8',
  description: 'Description for model 8',
  field8_a: 'value_a',
  field8_b: 80,
  field8_c: true,
  field8_d: ['item1', 'item2', 'item3'],
  field8_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 8,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 8
const updated8 = await client.model8.update('id_8', {
  name: 'Updated Model 8',
  field8_a: 'updated_value',
  field8_b: 160
});

// Delete operation 8
await client.model8.delete('id_8', { hardDelete: true });
```

### Validation Rules 8

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field8_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field8_b` | number | Yes | Range: 1-1000 |
| `field8_c` | boolean | No | Default: false |
| `field8_d` | array | No | Max 100 items |
| `field8_e.nested_field_1` | string | Yes | Max 100 chars |
| `field8_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field8_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 9

### Data Model 9

```typescript
interface Model9 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field9_a: string;
  field9_b: number;
  field9_c: boolean;
  field9_d: string[];
  field9_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 9

```javascript
// List operation 9
const list9 = await client.model9.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field9_a: 'value',
    field9_b_gt: 10,
    field9_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 9
const created9 = await client.model9.create({
  name: 'New Model 9',
  description: 'Description for model 9',
  field9_a: 'value_a',
  field9_b: 90,
  field9_c: true,
  field9_d: ['item1', 'item2', 'item3'],
  field9_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 9,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 9
const updated9 = await client.model9.update('id_9', {
  name: 'Updated Model 9',
  field9_a: 'updated_value',
  field9_b: 180
});

// Delete operation 9
await client.model9.delete('id_9', { hardDelete: true });
```

### Validation Rules 9

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field9_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field9_b` | number | Yes | Range: 1-1000 |
| `field9_c` | boolean | No | Default: false |
| `field9_d` | array | No | Max 100 items |
| `field9_e.nested_field_1` | string | Yes | Max 100 chars |
| `field9_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field9_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 10

### Data Model 10

```typescript
interface Model10 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field10_a: string;
  field10_b: number;
  field10_c: boolean;
  field10_d: string[];
  field10_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 10

```javascript
// List operation 10
const list10 = await client.model10.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field10_a: 'value',
    field10_b_gt: 10,
    field10_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 10
const created10 = await client.model10.create({
  name: 'New Model 10',
  description: 'Description for model 10',
  field10_a: 'value_a',
  field10_b: 100,
  field10_c: true,
  field10_d: ['item1', 'item2', 'item3'],
  field10_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 10,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 10
const updated10 = await client.model10.update('id_10', {
  name: 'Updated Model 10',
  field10_a: 'updated_value',
  field10_b: 200
});

// Delete operation 10
await client.model10.delete('id_10', { hardDelete: true });
```

### Validation Rules 10

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field10_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field10_b` | number | Yes | Range: 1-1000 |
| `field10_c` | boolean | No | Default: false |
| `field10_d` | array | No | Max 100 items |
| `field10_e.nested_field_1` | string | Yes | Max 100 chars |
| `field10_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field10_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 11

### Data Model 11

```typescript
interface Model11 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field11_a: string;
  field11_b: number;
  field11_c: boolean;
  field11_d: string[];
  field11_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 11

```javascript
// List operation 11
const list11 = await client.model11.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field11_a: 'value',
    field11_b_gt: 10,
    field11_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 11
const created11 = await client.model11.create({
  name: 'New Model 11',
  description: 'Description for model 11',
  field11_a: 'value_a',
  field11_b: 110,
  field11_c: true,
  field11_d: ['item1', 'item2', 'item3'],
  field11_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 11,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 11
const updated11 = await client.model11.update('id_11', {
  name: 'Updated Model 11',
  field11_a: 'updated_value',
  field11_b: 220
});

// Delete operation 11
await client.model11.delete('id_11', { hardDelete: true });
```

### Validation Rules 11

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field11_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field11_b` | number | Yes | Range: 1-1000 |
| `field11_c` | boolean | No | Default: false |
| `field11_d` | array | No | Max 100 items |
| `field11_e.nested_field_1` | string | Yes | Max 100 chars |
| `field11_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field11_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 12

### Data Model 12

```typescript
interface Model12 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field12_a: string;
  field12_b: number;
  field12_c: boolean;
  field12_d: string[];
  field12_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 12

```javascript
// List operation 12
const list12 = await client.model12.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field12_a: 'value',
    field12_b_gt: 10,
    field12_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 12
const created12 = await client.model12.create({
  name: 'New Model 12',
  description: 'Description for model 12',
  field12_a: 'value_a',
  field12_b: 120,
  field12_c: true,
  field12_d: ['item1', 'item2', 'item3'],
  field12_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 12,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 12
const updated12 = await client.model12.update('id_12', {
  name: 'Updated Model 12',
  field12_a: 'updated_value',
  field12_b: 240
});

// Delete operation 12
await client.model12.delete('id_12', { hardDelete: true });
```

### Validation Rules 12

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field12_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field12_b` | number | Yes | Range: 1-1000 |
| `field12_c` | boolean | No | Default: false |
| `field12_d` | array | No | Max 100 items |
| `field12_e.nested_field_1` | string | Yes | Max 100 chars |
| `field12_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field12_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 13

### Data Model 13

```typescript
interface Model13 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field13_a: string;
  field13_b: number;
  field13_c: boolean;
  field13_d: string[];
  field13_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 13

```javascript
// List operation 13
const list13 = await client.model13.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field13_a: 'value',
    field13_b_gt: 10,
    field13_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 13
const created13 = await client.model13.create({
  name: 'New Model 13',
  description: 'Description for model 13',
  field13_a: 'value_a',
  field13_b: 130,
  field13_c: true,
  field13_d: ['item1', 'item2', 'item3'],
  field13_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 13,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 13
const updated13 = await client.model13.update('id_13', {
  name: 'Updated Model 13',
  field13_a: 'updated_value',
  field13_b: 260
});

// Delete operation 13
await client.model13.delete('id_13', { hardDelete: true });
```

### Validation Rules 13

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field13_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field13_b` | number | Yes | Range: 1-1000 |
| `field13_c` | boolean | No | Default: false |
| `field13_d` | array | No | Max 100 items |
| `field13_e.nested_field_1` | string | Yes | Max 100 chars |
| `field13_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field13_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 14

### Data Model 14

```typescript
interface Model14 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field14_a: string;
  field14_b: number;
  field14_c: boolean;
  field14_d: string[];
  field14_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 14

```javascript
// List operation 14
const list14 = await client.model14.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field14_a: 'value',
    field14_b_gt: 10,
    field14_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 14
const created14 = await client.model14.create({
  name: 'New Model 14',
  description: 'Description for model 14',
  field14_a: 'value_a',
  field14_b: 140,
  field14_c: true,
  field14_d: ['item1', 'item2', 'item3'],
  field14_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 14,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 14
const updated14 = await client.model14.update('id_14', {
  name: 'Updated Model 14',
  field14_a: 'updated_value',
  field14_b: 280
});

// Delete operation 14
await client.model14.delete('id_14', { hardDelete: true });
```

### Validation Rules 14

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field14_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field14_b` | number | Yes | Range: 1-1000 |
| `field14_c` | boolean | No | Default: false |
| `field14_d` | array | No | Max 100 items |
| `field14_e.nested_field_1` | string | Yes | Max 100 chars |
| `field14_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field14_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 15

### Data Model 15

```typescript
interface Model15 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field15_a: string;
  field15_b: number;
  field15_c: boolean;
  field15_d: string[];
  field15_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 15

```javascript
// List operation 15
const list15 = await client.model15.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field15_a: 'value',
    field15_b_gt: 10,
    field15_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 15
const created15 = await client.model15.create({
  name: 'New Model 15',
  description: 'Description for model 15',
  field15_a: 'value_a',
  field15_b: 150,
  field15_c: true,
  field15_d: ['item1', 'item2', 'item3'],
  field15_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 15,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 15
const updated15 = await client.model15.update('id_15', {
  name: 'Updated Model 15',
  field15_a: 'updated_value',
  field15_b: 300
});

// Delete operation 15
await client.model15.delete('id_15', { hardDelete: true });
```

### Validation Rules 15

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field15_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field15_b` | number | Yes | Range: 1-1000 |
| `field15_c` | boolean | No | Default: false |
| `field15_d` | array | No | Max 100 items |
| `field15_e.nested_field_1` | string | Yes | Max 100 chars |
| `field15_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field15_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 16

### Data Model 16

```typescript
interface Model16 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field16_a: string;
  field16_b: number;
  field16_c: boolean;
  field16_d: string[];
  field16_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 16

```javascript
// List operation 16
const list16 = await client.model16.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field16_a: 'value',
    field16_b_gt: 10,
    field16_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 16
const created16 = await client.model16.create({
  name: 'New Model 16',
  description: 'Description for model 16',
  field16_a: 'value_a',
  field16_b: 160,
  field16_c: true,
  field16_d: ['item1', 'item2', 'item3'],
  field16_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 16,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 16
const updated16 = await client.model16.update('id_16', {
  name: 'Updated Model 16',
  field16_a: 'updated_value',
  field16_b: 320
});

// Delete operation 16
await client.model16.delete('id_16', { hardDelete: true });
```

### Validation Rules 16

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field16_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field16_b` | number | Yes | Range: 1-1000 |
| `field16_c` | boolean | No | Default: false |
| `field16_d` | array | No | Max 100 items |
| `field16_e.nested_field_1` | string | Yes | Max 100 chars |
| `field16_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field16_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 17

### Data Model 17

```typescript
interface Model17 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field17_a: string;
  field17_b: number;
  field17_c: boolean;
  field17_d: string[];
  field17_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 17

```javascript
// List operation 17
const list17 = await client.model17.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field17_a: 'value',
    field17_b_gt: 10,
    field17_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 17
const created17 = await client.model17.create({
  name: 'New Model 17',
  description: 'Description for model 17',
  field17_a: 'value_a',
  field17_b: 170,
  field17_c: true,
  field17_d: ['item1', 'item2', 'item3'],
  field17_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 17,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 17
const updated17 = await client.model17.update('id_17', {
  name: 'Updated Model 17',
  field17_a: 'updated_value',
  field17_b: 340
});

// Delete operation 17
await client.model17.delete('id_17', { hardDelete: true });
```

### Validation Rules 17

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field17_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field17_b` | number | Yes | Range: 1-1000 |
| `field17_c` | boolean | No | Default: false |
| `field17_d` | array | No | Max 100 items |
| `field17_e.nested_field_1` | string | Yes | Max 100 chars |
| `field17_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field17_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 18

### Data Model 18

```typescript
interface Model18 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field18_a: string;
  field18_b: number;
  field18_c: boolean;
  field18_d: string[];
  field18_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 18

```javascript
// List operation 18
const list18 = await client.model18.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field18_a: 'value',
    field18_b_gt: 10,
    field18_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 18
const created18 = await client.model18.create({
  name: 'New Model 18',
  description: 'Description for model 18',
  field18_a: 'value_a',
  field18_b: 180,
  field18_c: true,
  field18_d: ['item1', 'item2', 'item3'],
  field18_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 18,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 18
const updated18 = await client.model18.update('id_18', {
  name: 'Updated Model 18',
  field18_a: 'updated_value',
  field18_b: 360
});

// Delete operation 18
await client.model18.delete('id_18', { hardDelete: true });
```

### Validation Rules 18

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field18_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field18_b` | number | Yes | Range: 1-1000 |
| `field18_c` | boolean | No | Default: false |
| `field18_d` | array | No | Max 100 items |
| `field18_e.nested_field_1` | string | Yes | Max 100 chars |
| `field18_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field18_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 19

### Data Model 19

```typescript
interface Model19 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field19_a: string;
  field19_b: number;
  field19_c: boolean;
  field19_d: string[];
  field19_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 19

```javascript
// List operation 19
const list19 = await client.model19.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field19_a: 'value',
    field19_b_gt: 10,
    field19_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 19
const created19 = await client.model19.create({
  name: 'New Model 19',
  description: 'Description for model 19',
  field19_a: 'value_a',
  field19_b: 190,
  field19_c: true,
  field19_d: ['item1', 'item2', 'item3'],
  field19_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 19,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 19
const updated19 = await client.model19.update('id_19', {
  name: 'Updated Model 19',
  field19_a: 'updated_value',
  field19_b: 380
});

// Delete operation 19
await client.model19.delete('id_19', { hardDelete: true });
```

### Validation Rules 19

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field19_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field19_b` | number | Yes | Range: 1-1000 |
| `field19_c` | boolean | No | Default: false |
| `field19_d` | array | No | Max 100 items |
| `field19_e.nested_field_1` | string | Yes | Max 100 chars |
| `field19_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field19_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 20

### Data Model 20

```typescript
interface Model20 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field20_a: string;
  field20_b: number;
  field20_c: boolean;
  field20_d: string[];
  field20_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 20

```javascript
// List operation 20
const list20 = await client.model20.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field20_a: 'value',
    field20_b_gt: 10,
    field20_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 20
const created20 = await client.model20.create({
  name: 'New Model 20',
  description: 'Description for model 20',
  field20_a: 'value_a',
  field20_b: 200,
  field20_c: true,
  field20_d: ['item1', 'item2', 'item3'],
  field20_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 20,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 20
const updated20 = await client.model20.update('id_20', {
  name: 'Updated Model 20',
  field20_a: 'updated_value',
  field20_b: 400
});

// Delete operation 20
await client.model20.delete('id_20', { hardDelete: true });
```

### Validation Rules 20

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field20_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field20_b` | number | Yes | Range: 1-1000 |
| `field20_c` | boolean | No | Default: false |
| `field20_d` | array | No | Max 100 items |
| `field20_e.nested_field_1` | string | Yes | Max 100 chars |
| `field20_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field20_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 21

### Data Model 21

```typescript
interface Model21 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field21_a: string;
  field21_b: number;
  field21_c: boolean;
  field21_d: string[];
  field21_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 21

```javascript
// List operation 21
const list21 = await client.model21.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field21_a: 'value',
    field21_b_gt: 10,
    field21_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 21
const created21 = await client.model21.create({
  name: 'New Model 21',
  description: 'Description for model 21',
  field21_a: 'value_a',
  field21_b: 210,
  field21_c: true,
  field21_d: ['item1', 'item2', 'item3'],
  field21_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 21,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 21
const updated21 = await client.model21.update('id_21', {
  name: 'Updated Model 21',
  field21_a: 'updated_value',
  field21_b: 420
});

// Delete operation 21
await client.model21.delete('id_21', { hardDelete: true });
```

### Validation Rules 21

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field21_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field21_b` | number | Yes | Range: 1-1000 |
| `field21_c` | boolean | No | Default: false |
| `field21_d` | array | No | Max 100 items |
| `field21_e.nested_field_1` | string | Yes | Max 100 chars |
| `field21_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field21_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 22

### Data Model 22

```typescript
interface Model22 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field22_a: string;
  field22_b: number;
  field22_c: boolean;
  field22_d: string[];
  field22_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 22

```javascript
// List operation 22
const list22 = await client.model22.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field22_a: 'value',
    field22_b_gt: 10,
    field22_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 22
const created22 = await client.model22.create({
  name: 'New Model 22',
  description: 'Description for model 22',
  field22_a: 'value_a',
  field22_b: 220,
  field22_c: true,
  field22_d: ['item1', 'item2', 'item3'],
  field22_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 22,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 22
const updated22 = await client.model22.update('id_22', {
  name: 'Updated Model 22',
  field22_a: 'updated_value',
  field22_b: 440
});

// Delete operation 22
await client.model22.delete('id_22', { hardDelete: true });
```

### Validation Rules 22

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field22_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field22_b` | number | Yes | Range: 1-1000 |
| `field22_c` | boolean | No | Default: false |
| `field22_d` | array | No | Max 100 items |
| `field22_e.nested_field_1` | string | Yes | Max 100 chars |
| `field22_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field22_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 23

### Data Model 23

```typescript
interface Model23 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field23_a: string;
  field23_b: number;
  field23_c: boolean;
  field23_d: string[];
  field23_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 23

```javascript
// List operation 23
const list23 = await client.model23.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field23_a: 'value',
    field23_b_gt: 10,
    field23_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 23
const created23 = await client.model23.create({
  name: 'New Model 23',
  description: 'Description for model 23',
  field23_a: 'value_a',
  field23_b: 230,
  field23_c: true,
  field23_d: ['item1', 'item2', 'item3'],
  field23_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 23,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 23
const updated23 = await client.model23.update('id_23', {
  name: 'Updated Model 23',
  field23_a: 'updated_value',
  field23_b: 460
});

// Delete operation 23
await client.model23.delete('id_23', { hardDelete: true });
```

### Validation Rules 23

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field23_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field23_b` | number | Yes | Range: 1-1000 |
| `field23_c` | boolean | No | Default: false |
| `field23_d` | array | No | Max 100 items |
| `field23_e.nested_field_1` | string | Yes | Max 100 chars |
| `field23_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field23_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 24

### Data Model 24

```typescript
interface Model24 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field24_a: string;
  field24_b: number;
  field24_c: boolean;
  field24_d: string[];
  field24_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 24

```javascript
// List operation 24
const list24 = await client.model24.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field24_a: 'value',
    field24_b_gt: 10,
    field24_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 24
const created24 = await client.model24.create({
  name: 'New Model 24',
  description: 'Description for model 24',
  field24_a: 'value_a',
  field24_b: 240,
  field24_c: true,
  field24_d: ['item1', 'item2', 'item3'],
  field24_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 24,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 24
const updated24 = await client.model24.update('id_24', {
  name: 'Updated Model 24',
  field24_a: 'updated_value',
  field24_b: 480
});

// Delete operation 24
await client.model24.delete('id_24', { hardDelete: true });
```

### Validation Rules 24

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field24_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field24_b` | number | Yes | Range: 1-1000 |
| `field24_c` | boolean | No | Default: false |
| `field24_d` | array | No | Max 100 items |
| `field24_e.nested_field_1` | string | Yes | Max 100 chars |
| `field24_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field24_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 25

### Data Model 25

```typescript
interface Model25 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field25_a: string;
  field25_b: number;
  field25_c: boolean;
  field25_d: string[];
  field25_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 25

```javascript
// List operation 25
const list25 = await client.model25.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field25_a: 'value',
    field25_b_gt: 10,
    field25_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 25
const created25 = await client.model25.create({
  name: 'New Model 25',
  description: 'Description for model 25',
  field25_a: 'value_a',
  field25_b: 250,
  field25_c: true,
  field25_d: ['item1', 'item2', 'item3'],
  field25_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 25,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 25
const updated25 = await client.model25.update('id_25', {
  name: 'Updated Model 25',
  field25_a: 'updated_value',
  field25_b: 500
});

// Delete operation 25
await client.model25.delete('id_25', { hardDelete: true });
```

### Validation Rules 25

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field25_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field25_b` | number | Yes | Range: 1-1000 |
| `field25_c` | boolean | No | Default: false |
| `field25_d` | array | No | Max 100 items |
| `field25_e.nested_field_1` | string | Yes | Max 100 chars |
| `field25_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field25_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 26

### Data Model 26

```typescript
interface Model26 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field26_a: string;
  field26_b: number;
  field26_c: boolean;
  field26_d: string[];
  field26_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 26

```javascript
// List operation 26
const list26 = await client.model26.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field26_a: 'value',
    field26_b_gt: 10,
    field26_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 26
const created26 = await client.model26.create({
  name: 'New Model 26',
  description: 'Description for model 26',
  field26_a: 'value_a',
  field26_b: 260,
  field26_c: true,
  field26_d: ['item1', 'item2', 'item3'],
  field26_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 26,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 26
const updated26 = await client.model26.update('id_26', {
  name: 'Updated Model 26',
  field26_a: 'updated_value',
  field26_b: 520
});

// Delete operation 26
await client.model26.delete('id_26', { hardDelete: true });
```

### Validation Rules 26

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field26_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field26_b` | number | Yes | Range: 1-1000 |
| `field26_c` | boolean | No | Default: false |
| `field26_d` | array | No | Max 100 items |
| `field26_e.nested_field_1` | string | Yes | Max 100 chars |
| `field26_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field26_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 27

### Data Model 27

```typescript
interface Model27 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field27_a: string;
  field27_b: number;
  field27_c: boolean;
  field27_d: string[];
  field27_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 27

```javascript
// List operation 27
const list27 = await client.model27.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field27_a: 'value',
    field27_b_gt: 10,
    field27_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 27
const created27 = await client.model27.create({
  name: 'New Model 27',
  description: 'Description for model 27',
  field27_a: 'value_a',
  field27_b: 270,
  field27_c: true,
  field27_d: ['item1', 'item2', 'item3'],
  field27_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 27,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 27
const updated27 = await client.model27.update('id_27', {
  name: 'Updated Model 27',
  field27_a: 'updated_value',
  field27_b: 540
});

// Delete operation 27
await client.model27.delete('id_27', { hardDelete: true });
```

### Validation Rules 27

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field27_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field27_b` | number | Yes | Range: 1-1000 |
| `field27_c` | boolean | No | Default: false |
| `field27_d` | array | No | Max 100 items |
| `field27_e.nested_field_1` | string | Yes | Max 100 chars |
| `field27_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field27_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 28

### Data Model 28

```typescript
interface Model28 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field28_a: string;
  field28_b: number;
  field28_c: boolean;
  field28_d: string[];
  field28_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 28

```javascript
// List operation 28
const list28 = await client.model28.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field28_a: 'value',
    field28_b_gt: 10,
    field28_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 28
const created28 = await client.model28.create({
  name: 'New Model 28',
  description: 'Description for model 28',
  field28_a: 'value_a',
  field28_b: 280,
  field28_c: true,
  field28_d: ['item1', 'item2', 'item3'],
  field28_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 28,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 28
const updated28 = await client.model28.update('id_28', {
  name: 'Updated Model 28',
  field28_a: 'updated_value',
  field28_b: 560
});

// Delete operation 28
await client.model28.delete('id_28', { hardDelete: true });
```

### Validation Rules 28

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field28_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field28_b` | number | Yes | Range: 1-1000 |
| `field28_c` | boolean | No | Default: false |
| `field28_d` | array | No | Max 100 items |
| `field28_e.nested_field_1` | string | Yes | Max 100 chars |
| `field28_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field28_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 29

### Data Model 29

```typescript
interface Model29 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field29_a: string;
  field29_b: number;
  field29_c: boolean;
  field29_d: string[];
  field29_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 29

```javascript
// List operation 29
const list29 = await client.model29.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field29_a: 'value',
    field29_b_gt: 10,
    field29_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 29
const created29 = await client.model29.create({
  name: 'New Model 29',
  description: 'Description for model 29',
  field29_a: 'value_a',
  field29_b: 290,
  field29_c: true,
  field29_d: ['item1', 'item2', 'item3'],
  field29_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 29,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 29
const updated29 = await client.model29.update('id_29', {
  name: 'Updated Model 29',
  field29_a: 'updated_value',
  field29_b: 580
});

// Delete operation 29
await client.model29.delete('id_29', { hardDelete: true });
```

### Validation Rules 29

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field29_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field29_b` | number | Yes | Range: 1-1000 |
| `field29_c` | boolean | No | Default: false |
| `field29_d` | array | No | Max 100 items |
| `field29_e.nested_field_1` | string | Yes | Max 100 chars |
| `field29_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field29_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |



## Reference Section 30

### Data Model 30

```typescript
interface Model30 {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  metadata: Record<string, any>;
  field30_a: string;
  field30_b: number;
  field30_c: boolean;
  field30_d: string[];
  field30_e: {
    nested_field_1: string;
    nested_field_2: number;
    nested_field_3: boolean;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
```

### API Operations 30

```javascript
// List operation 30
const list30 = await client.model30.list({
  limit: 100,
  cursor: null,
  filter: {
    status: 'active',
    field30_a: 'value',
    field30_b_gt: 10,
    field30_b_lt: 100
  },
  sort: '-created_at',
  fields: 'id,name,status'
});

// Create operation 30
const created30 = await client.model30.create({
  name: 'New Model 30',
  description: 'Description for model 30',
  field30_a: 'value_a',
  field30_b: 300,
  field30_c: true,
  field30_d: ['item1', 'item2', 'item3'],
  field30_e: {
    nested_field_1: 'nested_value_1',
    nested_field_2: 30,
    nested_field_3: false
  },
  metadata: {
    key1: 'value1',
    key2: 'value2',
    key3: 'value3'
  }
});

// Update operation 30
const updated30 = await client.model30.update('id_30', {
  name: 'Updated Model 30',
  field30_a: 'updated_value',
  field30_b: 600
});

// Delete operation 30
await client.model30.delete('id_30', { hardDelete: true });
```

### Validation Rules 30

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `name` | string | Yes | 1-200 chars |
| `description` | string | No | Max 2000 chars |
| `field30_a` | string | Yes | Alphanumeric, 3-50 chars |
| `field30_b` | number | Yes | Range: 1-1000 |
| `field30_c` | boolean | No | Default: false |
| `field30_d` | array | No | Max 100 items |
| `field30_e.nested_field_1` | string | Yes | Max 100 chars |
| `field30_e.nested_field_2` | number | Yes | Range: 0-999999 |
| `field30_e.nested_field_3` | boolean | No | Default: true |
| `metadata` | object | No | Max 50 keys |

