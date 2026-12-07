#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
NOVA_ROOT="${NOVA_ROOT:-$(cd "${SCRIPT_DIR}/.." && pwd)}"
export TEST_META="${TEST_META:-${NOVA_ROOT}/evals/engineering/osworld-nova-deterministic-smoke.json}"
export RESULT_DIR="${RESULT_DIR:-${NOVA_ROOT}/eval-results/engineering/osworld-nova-deterministic-smoke}"
export OBSERVATION_TYPE="${OBSERVATION_TYPE:-screenshot_a11y_tree}"
export MODEL_NAME="${MODEL_NAME:-nova-osworld}"
export MAX_STEPS="${MAX_STEPS:-8}"
export PER_TASK_TIMEOUT_SECONDS="${PER_TASK_TIMEOUT_SECONDS:-420}"
export PREFETCH_ASSETS="${PREFETCH_ASSETS:-1}"

bash "${NOVA_ROOT}/scripts/run-osworld-nova-test-small-wsl.sh"
