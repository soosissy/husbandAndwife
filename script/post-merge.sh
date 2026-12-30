#!/usr/bin/env bash
set -euo pipefail

# Keep the merged workspace reproducible without prompting for input.
npm ci --ignore-scripts --no-audit --no-fund
npm run test:bargain
npm run build