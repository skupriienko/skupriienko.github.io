# auth.md — Agent Discovery, Access & Registration Guide

This document defines access, discovery, and authentication procedures for autonomous AI agents, search crawlers, and developer tools interacting with https://skupriienko.github.io/ .

## Overview

- **Service URL:** https://skupriienko.github.io/
- **Audience:** AI coding assistants, search/grounding agents, technical recruiters, and engineering teams.
- **API Catalog (RFC 9727):** [api-catalog](https://skupriienko.github.io/.well-known/api-catalog)
- **ARD Manifest:** [ai-catalog.json](https://skupriienko.github.io/.well-known/ai-catalog.json)
- **MCP Server Card (SEP-1649):** [server-card.json](https://skupriienko.github.io/.well-known/mcp/server-card.json)
- **A2A Agent Card (v1.0):** [agent-card.json](https://skupriienko.github.io/.well-known/agent-card.json)

## Access & Authentication Flows

### 1. Anonymous Public Read Access (Default)
All engineering documentation, protocol specifications, interactive WebMCP browser tools, Markdown endpoints (`/index.md`, `/search.md`), and `llms.txt` / `llms-full.txt` manifests are publicly readable with zero authentication required.
- **Supported Flow:** `anonymous`
- **Scope:** `read:public`
- **Content Signal:** `ai-train=no, search=yes, ai-input=yes`

### 2. Identity Assertion & Federated Discovery
For automated agent ecosystems validating OAuth/OIDC discovery metadata:
- **Protected Resource Metadata (RFC 9728):** [oauth-protected-resource](https://skupriienko.github.io/.well-known/oauth-protected-resource)
- **Authorization Server Metadata (RFC 8414):** [oauth-authorization-server](https://skupriienko.github.io/.well-known/oauth-authorization-server)
- **Assertion Types Supported:** `urn:ietf:params:oauth:token-type:id-jag`, `verified_email`, `anonymous`

## Agent Registration

This is a static read-only public engineering hub (`read:public`). No client registration, API key, or bearer token is required to read Markdown endpoints, A2A cards, MCP server cards, or `SKILL.md` manifests. Autonomous agents may operate under `anonymous` or `identity_assertion` (`urn:ietf:params:oauth:token-type:id-jag`, `verified_email`) discovery flows with `access_token` or `api_key` bearer header semantics (`grant_types_supported`: `urn:ietf:params:oauth:grant-type:jwt-bearer`).

## Claim Ceremony {#claim}

- **Claim URI:** https://skupriienko.github.io/auth.md#claim
- **Supported Credential Types:** `access_token`, `api_key`
- **Procedure:** Because all public engineering resources are static and read-only (`read:public`), no interactive human claim ceremony is required for public discovery.

## Revocation & Security Events {#revoke}

- **Revocation URI:** https://skupriienko.github.io/auth.md#revoke
- **Events Supported:** https://schemas.openid.net/secevent/oauth/event-type/token-revoked
- **Public Verification Keys:** https://skupriienko.github.io/.well-known/http-message-signatures-directory

## Contact & Responsible Security Disclosure
- **GitHub:** https://github.com/skupriienko
- **LinkedIn (Hiring & Collaboration):** https://www.linkedin.com/in/serhii-kupriienko/
- **Security Policy:** https://github.com/skupriienko/skupriienko.github.io/blob/master/SECURITY.md
- **Security Advisories:** https://github.com/skupriienko/skupriienko.github.io/security/advisories/new
