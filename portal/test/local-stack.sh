#!/usr/bin/env bash
# Starts a throwaway copy of the portal's backend for testing: PostgreSQL plus
# Supabase's own login and data services. Needs Docker. Nothing here is a real key.
#   ./test/local-stack.sh up | down
set -euo pipefail
cd "$(dirname "$0")/.."
names=(portal-test-db portal-test-auth portal-test-rest)
docker rm -fv "${names[@]}" >/dev/null 2>&1 || true
[ "${1:-up}" = down ] && exit 0

secret="local-testing-secret-that-is-at-least-32-characters"
docker run -d --name portal-test-db --network host -e POSTGRES_PASSWORD=local \
  postgres:17-alpine -c port=54329 -c listen_addresses=127.0.0.1 >/dev/null
db() { docker exec -i portal-test-db psql -h 127.0.0.1 -p 54329 -U postgres -v ON_ERROR_STOP=1 -q "$@"; }
until db -c 'select 1' >/dev/null 2>&1; do sleep 0.3; done
db < test/local-supabase.sql

docker run -d --name portal-test-auth --network host \
  -e GOTRUE_API_HOST=127.0.0.1 -e PORT=54331 -e API_EXTERNAL_URL=http://127.0.0.1:54330/auth/v1 \
  -e GOTRUE_DB_DRIVER=postgres -e GOTRUE_SITE_URL=http://localhost:3300 \
  -e DATABASE_URL="postgres://supabase_auth_admin:local@127.0.0.1:54329/postgres" \
  -e GOTRUE_JWT_SECRET="$secret" -e GOTRUE_JWT_AUD=authenticated -e GOTRUE_JWT_EXP=3600 \
  -e GOTRUE_JWT_ADMIN_ROLES=service_role -e GOTRUE_JWT_DEFAULT_GROUP_NAME=authenticated \
  -e GOTRUE_DISABLE_SIGNUP=true -e GOTRUE_EXTERNAL_EMAIL_ENABLED=true \
  -e GOTRUE_MFA_TOTP_ENROLL_ENABLED=true -e GOTRUE_MFA_TOTP_VERIFY_ENABLED=true \
  -e GOTRUE_PASSWORD_MIN_LENGTH=12 supabase/gotrue:v2.177.0 >/dev/null
until curl -sf http://127.0.0.1:54331/health >/dev/null; do sleep 0.3; done
db -c 'grant usage on schema auth to postgres, anon, authenticated, service_role' 
db < supabase/migrations/0001_stock_core.sql

docker run -d --name portal-test-rest --network host \
  -e PGRST_DB_URI="postgres://authenticator:local@127.0.0.1:54329/postgres" \
  -e PGRST_DB_SCHEMAS=public -e PGRST_DB_ANON_ROLE=anon -e PGRST_JWT_SECRET="$secret" \
  -e PGRST_DB_MAX_ROWS=1000 -e PGRST_SERVER_HOST=127.0.0.1 -e PGRST_SERVER_PORT=54332 \
  postgrest/postgrest:v12.2.12 >/dev/null
until curl -sf http://127.0.0.1:54332/ >/dev/null; do sleep 0.3; done
echo "Ready. Start the gateway with: node test/gateway.mts"
