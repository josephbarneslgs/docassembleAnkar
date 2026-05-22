# Ankar Contracts

Internal contract management system built on [Docassemble](https://docassemble.org), containerised with Docker Compose.

---

## What's included

| Contract | Interview file |
|---|---|
| Non-Disclosure Agreement (mutual or one-way) | `docker/questions/nda.yml` |
| Professional Services Agreement | `docker/questions/service-agreement.yml` |
| Employment Offer Letter | `docker/questions/employment-offer.yml` |
| Vendor / Supplier Agreement | `docker/questions/vendor-agreement.yml` |
| Dashboard landing page | `docker/questions/dashboard.yml` |

---

## Quick start

### Prerequisites
- Docker ≥ 24
- Docker Compose v2

### 1. Configure
```bash
cp .env.example .env
# Edit .env — set admin email, password, hostname, and secret key
```

### 2. Build & start
```bash
docker compose up -d --build
```

First startup takes **2–3 minutes** while Docassemble initialises its database.

### 3. Open
Navigate to `http://localhost` (or your configured hostname).

Log in with the admin credentials from `.env`.

The **Contract Center** dashboard is at:
```
http://localhost/interview?i=questions/dashboard.yml
```

---

## Architecture

```
 Browser
   │
   ▼
[Nginx :80/:443]  ◄── TLS termination, static asset caching
   │
   ▼
[Docassemble :80] ◄── Python/WSGI interview engine
   │         │
   ▼         ▼
[PostgreSQL] [Redis]
```

All services run in the same Docker Compose stack on a private bridge network. Nginx is the only service exposed externally.

---

## Directory structure

```
.
├── docker-compose.yml
├── .env.example
├── nginx/
│   ├── nginx.conf
│   └── conf.d/
│       ├── docassemble.conf    # Virtual host + upstream
│       └── proxy_params.conf
├── docker/
│   ├── Dockerfile
│   ├── custom_static/
│   │   ├── css/ankar-theme.css   # Custom brand theme
│   │   └── js/ankar-ui.js        # UI enhancements
│   ├── questions/                # All interview YAML files
│   └── templates/                # Word/PDF templates (add yours here)
└── scripts/
    ├── setup.sh    # First-run helper
    ├── reset.sh    # Tear-down (destructive)
    └── logs.sh     # Tail logs
```

---

## Enabling HTTPS

1. Place your certificate at `nginx/ssl/fullchain.pem` and key at `nginx/ssl/privkey.pem`.
2. Uncomment the HTTPS server block in `nginx/conf.d/docassemble.conf`.
3. Set `DA_HOSTNAME` in `.env` to your domain.
4. Restart: `docker compose restart nginx`.

---

## Adding a new contract type

1. Create `docker/questions/my-contract.yml` following the patterns in the existing files.
2. Add a card for it in `docker/questions/dashboard.yml`.
3. Rebuild the image: `docker compose up -d --build docassemble`.

---

## Environment variables

| Variable | Default | Description |
|---|---|---|
| `POSTGRES_USER` | `docassemble` | Database user |
| `POSTGRES_PASSWORD` | — | **Set this** |
| `POSTGRES_DB` | `docassemble` | Database name |
| `DA_ADMIN_EMAIL` | — | Admin login email |
| `DA_ADMIN_PASSWORD` | — | **Set this** |
| `DA_ALLOW_REGISTRATION` | `false` | Allow public sign-up |
| `DA_HOSTNAME` | `localhost` | Public domain |
| `DA_SECRET_KEY` | — | **Set this** (32+ random chars) |
| `TIMEZONE` | `America/New_York` | Server timezone |
| `NGINX_HTTP_PORT` | `80` | Host HTTP port |
| `NGINX_HTTPS_PORT` | `443` | Host HTTPS port |

---

> **Legal notice:** All generated documents are drafts for internal use. Review with qualified legal counsel before execution.
