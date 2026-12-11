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
FROM ghcr.io/getpaseo/paseo:0.21.1@sha256:240bf45867d4f94c58b5aa1293b0199fa5c86cdcb4686d6803a423bd97e2cd2c

USER root

# Coding-agent CLIs. Pinned for reproducible builds; bump alongside the Paseo
# version when updating the package (see UPDATING.md).
# Keep npm lifecycle scripts out of the home directory used by the daemon.
RUN install_home="$(mktemp -d)" \
    && export HOME="$install_home" \
    && unset XDG_CONFIG_HOME XDG_DATA_HOME XDG_STATE_HOME XDG_CACHE_HOME \
    && npm install -g --no-audit --no-fund \
      @anthropic-ai/claude-code@2.1.341 \
      @openai/codex@0.177.1 \
      @opencode/cli@2.5.1 \
    && rm -rf "$install_home"
