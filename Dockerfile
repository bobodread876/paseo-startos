# Paseo for StartOS
#
# Child image of the official Paseo image (pinned by digest), adding the
# coding-agent CLIs that Paseo orchestrates. This follows upstream's documented
# pattern (docker/Dockerfile.agents.example in getpaseo/paseo): the daemon
# discovers agent CLIs on PATH, so shipping them in the image makes agents
# work out of the box on StartOS.
#
# The base image already: runs tini as an init, drops root -> paseo (1000) via
# gosu, listens on 0.0.0.0:6767, serves the web UI, and health-checks
# /api/health. StartOS drives it with its own entrypoint contract
# (sdk.useEntrypoint() + runAsInit) and passes PASEO_PASSWORD/PASEO_HOSTNAMES
# via env at runtime.
FROM ghcr.io/getpaseo/paseo:0.19.2@sha256:59b50665006dfd3d2bebfdf82211650bb70a22eaa74e8b8fd505371e21661851

USER root

# Coding-agent CLIs. Pinned for reproducible builds; bump alongside the Paseo
# version when updating the package (see UPDATING.md).
# Keep npm lifecycle scripts out of the home directory used by the daemon.
RUN install_home="$(mktemp -d)" \
    && export HOME="$install_home" \
    && unset XDG_CONFIG_HOME XDG_DATA_HOME XDG_STATE_HOME XDG_CACHE_HOME \
    && npm install -g --no-audit --no-fund \
      @anthropic-ai/claude-code@2.1.337 \
      @openai/codex@0.174.0 \
      @opencode/cli@2.4.5 \
    && rm -rf "$install_home"
