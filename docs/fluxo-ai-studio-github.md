# Fluxo AI Studio ↔ GitHub

O app é criado e testado no **Google AI Studio (Build)**, mas a **fonte única da
verdade é este repositório no GitHub**. Aqui ficam as melhorias de segurança,
dados e servidor que o AI Studio não conhece (AlegrIA protegida por login e cota,
IA gratuita com travas, gravação no Supabase em vez de arquivos JSON etc.).

## Como trazer um zip novo do AI Studio

1. Baixe o zip no AI Studio.
2. Num branch de trabalho (nunca na `main`):
   ```bash
   git checkout -b importa/aistudio-AAAA-MM-DD origin/main
   scripts/importar-zip-aistudio.sh ~/Downloads/felicidadeparatodos2027.zip
   ```
3. O script guarda o zip como um "retrato" do AI Studio e junta só **o que mudou
   desde o retrato anterior**. Assim, o que já foi corrigido aqui não é desfeito.
4. Se houver conflito, mantenha as melhorias do GitHub e acrescente as do AI Studio.
5. Rode `npm run quality` (ou ao menos `typecheck`, `lint`, `test`, `build`,
   `security:gate`) e abra o PR.
6. **Mescle o PR com "Create a merge commit"**, não com "Squash". O merge commit
   guarda o retrato, e o próximo import usa ele como base. Se precisar, informe o
   retrato à mão: `scripts/importar-zip-aistudio.sh arquivo.zip <commit>`.

## O que nunca entra no repositório

- `.aistudio/` (capturas de tela e áudios de trabalho do agente do AI Studio)
- `.data/` e `data/admin-leads-auth.json` (dados e senha de administrador gravados
  pelo servidor em execução)
- `.env` e qualquer chave de API

## Manter o AI Studio em dia

O AI Studio continua com a versão antiga do servidor e da AlegrIA até receber o
código do GitHub. Depois de cada PR mesclado, leve a `main` de volta para o AI
Studio (importando o repositório ou um zip da `main`) antes de pedir novas
mudanças lá. Quanto menor a distância entre os dois, menos conflitos.

## Cuidados ao pedir mudanças ao AI Studio

- Peça para **não mexer** em `server.ts` (rotas `/api/alegria/*`),
  `server/alegria-*.ts`, `server/storage/` e `supabase/migrations/`.
- O AI Studio não roda `typecheck`; erros de tipo aparecem só aqui.
- Números, fontes científicas e nomes de universidades nos textos precisam de
  conferência antes de publicar.
