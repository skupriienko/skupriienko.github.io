# auth.md — Agent Discovery, Access & Registration Guide

This document defines access, discovery, and authentication procedures for autonomous AI agents, search crawlers, and developer tools interacting with **https://skupriienko.github.io/**.

## Overview

- **Service URL:** `https://skupriienko.github.io`
- **Audience:** AI coding assistants, search/grounding agents, technical recruiters, and engineering teams.
- **API Catalog (RFC 9727):** `https://skupriienko.github.io/.well-known/api-catalog`
- **ARD Manifest:** `https://skupriienko.github.io/.well-known/ai-catalog.json`
- **MCP Server Card (SEP-1649):** `https://skupriienko.github.io/.well-known/mcp/server-card.json`
- **A2A Agent Card (v1.0):** `https://skupriienko.github.io/.well-known/agent-card.json`

## Access & Authentication Flows

### 1. Anonymous Public Read Access (Default)
All engineering documentation, protocol specifications, interactive WebMCP browser tools, Markdown endpoints (`/index.md`, `/search.md`), and `llms.txt` / `llms-full.txt` manifests are publicly readable with zero authentication required.
- **Supported Flow:** `anonymous`
- **Scope:** `read:public`
- **Content Signal:** `ai-train=no, search=yes, ai-input=yes`

### 2. Identity Assertion & Federated Discovery
For automated agent ecosystems validating OAuth/OIDC discovery metadata:
- **Protected Resource Metadata (RFC 9728):** `https://skupriienko.github.io/.well-known/oauth-protected-resource`
- **Authorization Server Metadata (RFC 8414):** `https://skupriienko.github.io/.well-known/oauth-authorization-server`
- **Assertion Types Supported:** `urn:ietf:params:oauth:token-type:id-jag`, `verified_email`, `anonymous`

## Contact & Responsible Security Disclosure
- **GitHub:** https://github.com/skupriienko
- **LinkedIn (Hiring & Collaboration):** https://www.linkedin.com/in/serhii-kupriienko/
- **Security Advisories:** https://github.com/skupriienko/skupriienko.github.io/security/advisories/new
