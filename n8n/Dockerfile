FROM docker.n8n.io/n8nio/n8n:latest

# Production defaults for Render / Railway reverse-proxied deployments
ENV N8N_PORT=5678 \
    N8N_PROTOCOL=https \
    N8N_PROXY_HOPS=1 \
    GENERIC_TIMEZONE=Asia/Kolkata \
    TZ=Asia/Kolkata \
    EXECUTIONS_DATA_PRUNE=true \
    EXECUTIONS_DATA_MAX_AGE=168 \
    N8N_DIAGNOSTICS_ENABLED=false \
    N8N_PERSONALIZATION_ENABLED=false

EXPOSE 5678
