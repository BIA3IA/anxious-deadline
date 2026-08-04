# Architecture

## Overview

Deadline is a static web application. The browser receives pre-built HTML, CSS, JavaScript, and SVG assets; no application server or Node.js runtime is required in production.

```text
Browser
  ↓
Cloudflare DNS
  ↓
Oracle Cloud public network
  ↓
OCI network controls
  ↓
Ubuntu firewall
  ↓
Nginx
  ↓
Static Vite build
```

## DNS and public entry point

Cloudflare manages DNS for the project subdomain. It resolves the application hostname to the public endpoint of the hosting instance.

Cloudflare is used for DNS management only. Requests are served directly by the origin server rather than being proxied through Cloudflare.

## Network and host security

The Oracle Cloud network allows public web traffic through the instance's public subnet, route table, and security rules. The Ubuntu host provides a second firewall layer before traffic reaches the web server.

Both layers must allow HTTP and HTTPS traffic. This separation keeps cloud-level access controls and host-level access controls independent.

## Web server and HTTPS

Nginx serves the static application files and handles HTTPS connections. HTTP requests redirect to HTTPS.

TLS certificates are issued and renewed with Certbot. Domain ownership is verified through a DNS challenge, allowing certificate renewal without relying on an HTTP validation endpoint.

## Build and release flow

Development happens locally with React, TypeScript, and Vite. A production build produces a `dist/` directory containing the static site.

```text
Source code
  ↓ npm run build
Static dist/ output
  ↓ secure file upload
Nginx document root
  ↓
Live site
```

Because the output is static, publishing an update does not require restarting an application process. Replacing the generated files is enough for Nginx to serve the new version.

## Client-side persistence

Deadline settings and the selected interface language are stored in the browser with `localStorage`.

No user accounts, server-side sessions, or application database are involved.
