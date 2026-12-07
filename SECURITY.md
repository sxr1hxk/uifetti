# Security policy

## Scope

Uifetti is a static website and a framework-light UI starter. It does not currently operate user accounts, payment processing, private APIs, analytics collection or an administrative backend.

## Reporting

Please report suspected vulnerabilities privately to the repository owner through GitHub's private vulnerability reporting feature if it is enabled for this repository. If it is not enabled, contact the maintainer through a verified channel before publishing exploit details. Do not include secrets or personal data in public issues.

## Security boundaries

- Never place API keys, passwords, tokens or other secrets in client-side code.
- A hidden URL, frontend password prompt or localStorage flag is not secure authentication.
- Administrative actions require server-side authentication and authorization.
- Review third-party dependencies and licenses before adding them.
- Static GitHub Pages cannot set all desired HTTP security headers; use a suitable hosting layer or proxy if strict headers are required.

No security certification or guarantee of vulnerability-free operation is claimed. Deployers remain responsible for testing and reviewing their integration.
