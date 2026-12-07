#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
NOVA_ROOT="${NOVA_ROOT:-$(cd "${SCRIPT_DIR}/.." && pwd)}"
OSWORLD_DIR="${OSWORLD_DIR:-${NOVA_ROOT}/build-cache/OSWorld}"
OSWORLD_VENV="${OSWORLD_VENV:-/root/nova-osworld-venv}"

if [[ ! -d "${OSWORLD_DIR}" ]]; then
  echo "OSWorld directory not found: ${OSWORLD_DIR}" >&2
  exit 1
fi

if [[ ! -f "${OSWORLD_VENV}/bin/activate" ]]; then
  echo "OSWorld venv not found: ${OSWORLD_VENV}" >&2
  echo "Run ${NOVA_ROOT}/scripts/setup-osworld-wsl.sh full first." >&2
  exit 1
fi

source "${OSWORLD_VENV}/bin/activate"
export PYTHONPATH="${NOVA_ROOT}/scripts/osworld:${OSWORLD_DIR}:${PYTHONPATH:-}"

cd "${OSWORLD_DIR}"
python "${NOVA_ROOT}/scripts/osworld/run_clean_nova_osworld.py" "$@"
