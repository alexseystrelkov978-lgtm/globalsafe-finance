#!/usr/bin/env bash
# После принятия transfer на vladymyrzaicenko1992-ai — допушить код и workflows.
set -euo pipefail
REMOTE="git@github.com:vladymyrzaicenko1992-ai/globalsafe-finance.git"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "Ожидание репозитория $REMOTE ..."
for i in $(seq 1 40); do
  if git ls-remote "$REMOTE" HEAD &>/dev/null; then
    echo "Репозиторий доступен."
    git remote set-url origin "$REMOTE"
    git push -u origin main || true
    if git rev-parse HEAD^{tree} >/dev/null 2>&1; then
      git push origin HEAD:refs/heads/main 2>/dev/null || true
    fi
    echo "Готово: https://github.com/vladymyrzaicenko1992-ai/globalsafe-finance"
    exit 0
  fi
  sleep 3
done
echo "Репозиторий ещё не виден. Примите transfer: https://github.com/notifications (аккаунт vladymyrzaicenko1992-ai)"
exit 1
