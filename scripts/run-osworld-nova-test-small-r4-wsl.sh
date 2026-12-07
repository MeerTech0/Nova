#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
NOVA_ROOT="${NOVA_ROOT:-$(cd "${SCRIPT_DIR}/.." && pwd)}"
export RESULT_DIR="${NOVA_ROOT}/eval-results/engineering/osworld-nova-test-small-r4"
export PER_TASK_TIMEOUT_SECONDS=420

bash "${NOVA_ROOT}/scripts/run-osworld-nova-test-small-wsl.sh"
