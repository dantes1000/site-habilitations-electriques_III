@echo off
setlocal

REM Définir les variables d'environnement pour ts-node
set TS_NODE_PROJECT=tsconfig.scripts.json
set TS_NODE_TRANSPILE_ONLY=true

REM Exécuter ts-node
npx ts-node scripts/run-audit.ts %*

endlocal