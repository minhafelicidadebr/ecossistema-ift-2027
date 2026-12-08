#!/usr/bin/env bash
# Importa um zip baixado do Google AI Studio para o repositório sem desfazer
# o que já foi melhorado no GitHub.
#
# Como funciona (merge de três vias):
#   1. Parte do último "retrato" (snapshot) do AI Studio já importado.
#   2. Cria um novo retrato com o conteúdo do zip novo, num branch temporário.
#   3. Junta (merge) esse retrato no branch atual. O Git aplica só o que o
#      AI Studio mudou entre um zip e outro; as melhorias feitas aqui ficam.
#
# Uso:  scripts/importar-zip-aistudio.sh caminho/do/arquivo.zip [commit-do-retrato-anterior]
# Rode a partir da raiz do repositório, num branch de trabalho (nunca na main).
#
# O zip é tratado como dado não confiável: nada de dentro dele é executado.
set -euo pipefail

ZIP="${1:?Informe o caminho do zip do AI Studio}"
SNAPSHOT_PREFIX="chore(import): snapshot do zip"

[ -f "$ZIP" ] || { echo "Zip não encontrado: $ZIP" >&2; exit 1; }
git diff --quiet && git diff --cached --quiet || {
  echo "Há mudanças não salvas. Faça commit ou guarde-as antes." >&2; exit 1; }

CURRENT_BRANCH="$(git branch --show-current)"
[ "$CURRENT_BRANCH" != "main" ] || { echo "Crie um branch de trabalho antes (não importe direto na main)." >&2; exit 1; }

# Último retrato importado (o primeiro commit do repositório também vale como retrato).
# Pode ser informado à mão como 2º argumento (útil se o PR foi mesclado com "squash").
BASE="${2:-$(git log --all --format=%H --grep="^${SNAPSHOT_PREFIX}" -n 1)}"
[ -n "$BASE" ] || BASE="$(git rev-list --max-parents=0 HEAD | tail -n 1)"
echo "Retrato anterior do AI Studio: $(git log -1 --format='%h %s' "$BASE")"

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"; git worktree remove --force "$WORK/tree" 2>/dev/null || true' EXIT
mkdir "$WORK/zip"
unzip -q "$ZIP" -d "$WORK/zip"

# Se o zip tiver uma única pasta raiz, usa o conteúdo dela.
SRC="$WORK/zip"
if [ "$(find "$SRC" -mindepth 1 -maxdepth 1 | wc -l)" = "1" ] && [ -d "$(find "$SRC" -mindepth 1 -maxdepth 1)" ]; then
  SRC="$(find "$SRC" -mindepth 1 -maxdepth 1)"
fi

TMP_BRANCH="import/aistudio-$(date +%Y%m%d%H%M%S)"
git worktree add -q -b "$TMP_BRANCH" "$WORK/tree" "$BASE"
(
  cd "$WORK/tree"
  # Apaga os arquivos versionados (menos .gitignore) e copia o zip por cima,
  # deixando de fora o que nunca deve ir para o GitHub.
  git ls-files -z | grep -zv '^\.gitignore$' | xargs -0 rm -f
  tar -C "$SRC" -cf - \
    --exclude=./.aistudio --exclude=./.data --exclude=./node_modules \
    --exclude=./.gitignore --exclude=./.env --exclude='./.env.*.local' \
    --exclude=./data/admin-leads-auth.json \
    . | tar -xf -
  git add -A
  git commit -q -m "${SNAPSHOT_PREFIX} do AI Studio ($(basename "$ZIP"))" || echo "Zip igual ao retrato anterior."
)

echo "Juntando o retrato novo em $CURRENT_BRANCH..."
if git merge --no-ff --no-commit "$TMP_BRANCH"; then
  echo "Merge sem conflitos. Revise com 'git diff --cached' e rode 'npm run quality' antes do commit."
else
  echo "Há conflitos: o AI Studio mexeu em trechos que também mudamos aqui."
  echo "Resolva mantendo as melhorias do GitHub (segurança, AlegrIA, servidor) e depois faça o commit."
fi
git worktree remove --force "$WORK/tree"
git branch -D "$TMP_BRANCH" >/dev/null 2>&1 || true
