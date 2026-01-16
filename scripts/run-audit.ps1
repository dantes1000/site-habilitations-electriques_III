# scripts/run-audit.ps1
$env:TS_NODE_PROJECT = "$PSScriptRoot\..\tsconfig.scripts.json"
$env:TS_NODE_TRANSPILE_ONLY = "true"

$tsNodePath = Join-Path $PSScriptRoot "..\node_modules\ts-node\dist\bin.js"
$scriptPath = Join-Path $PSScriptRoot "run-audit.ts"

node $tsNodePath $scriptPath $args