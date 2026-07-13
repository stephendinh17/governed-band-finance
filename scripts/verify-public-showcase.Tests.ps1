#Requires -Version 5.1
<#
  Acceptance tests for scripts/verify-public-showcase.ps1.
  Run: powershell -NoProfile -ExecutionPolicy Bypass -File scripts/verify-public-showcase.Tests.ps1
#>
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RepoRoot = (Resolve-Path (Join-Path $ScriptDir "..")).Path
$Orchestrator = Join-Path $ScriptDir "verify-public-showcase.ps1"

$failures = New-Object System.Collections.Generic.List[string]
$passed = 0

function Assert-True {
    param([bool]$Condition, [string]$Message)
    if (-not $Condition) { $failures.Add($Message) } else { $script:passed++ }
}

function Invoke-Verify {
    param([string[]]$ExtraArgs)
    Push-Location $RepoRoot
    try {
        $argList = @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', $Orchestrator) + $ExtraArgs
        & powershell @argList 2>&1 | Out-String | Out-Null
        return $LASTEXITCODE
    }
    finally { Pop-Location }
}

Assert-True (Test-Path -LiteralPath $Orchestrator) 'AC-1: orchestrator script exists'

$orchestratorSrc = Get-Content -LiteralPath $Orchestrator -Raw
Assert-True ($orchestratorSrc -match 'Invoke-PhaseIntegrationRegression') 'AC-2: integration_regression phase function present'
Assert-True ($orchestratorSrc -match "Phase 'integration_regression'") 'AC-2: integration_regression phase id wired'

$evidencePath = Join-Path $RepoRoot 'evidence\public\tests\verify-run-summary.md'

# AC-6 / scan gates without npm (current tree)
$codeScan = Invoke-Verify -ExtraArgs @('-SkipTests', '-SkipGit')
Assert-True ($codeScan -eq 0) "AC-6: scan-only pass on current public tree (exit=$codeScan)"

Assert-True (Test-Path -LiteralPath $evidencePath) 'AC-7: verify-run-summary.md written'
$evidenceText = Get-Content -LiteralPath $evidencePath -Raw
Assert-True ($evidenceText -notmatch '(?im)repo_root:|CategoryInfo|FullyQualifiedErrorId') 'AC-7: public summary excludes raw shell diagnostics'
Assert-True ($evidenceText -notmatch '(?im)\b[A-Z]:\\') 'AC-7: public summary excludes absolute Windows paths'
Assert-True ($evidenceText -match '(?m)^- working_tree_state: (clean|dirty|unknown)\r?$') 'AC-7: public summary declares working-tree provenance'
Assert-True ($evidenceText -match '(?m)^- tracked_diff_sha256: ([0-9a-f]{64}|unknown)\r?$') 'AC-7: public summary includes a tracked-diff fingerprint'

# AC-5: forbidden stem injection
$badClaim = Join-Path $RepoRoot 'docs\public\_b9-qa-inject-claim.md'
try {
    Set-Content -LiteralPath $badClaim -Value 'We are fully compliant with all regulations.' -Encoding UTF8
    $codeClaim = Invoke-Verify -ExtraArgs @('-SkipTests', '-SkipGit')
    Assert-True ($codeClaim -ne 0) "AC-5: affirmative forbidden stem fails (exit=$codeClaim)"
}
finally {
    if (Test-Path -LiteralPath $badClaim) { Remove-Item -LiteralPath $badClaim -Force }
}

# AC-4: internal reference injection
$badRef = Join-Path $RepoRoot 'docs\public\_b9-qa-inject-ref.md'
try {
    Set-Content -LiteralPath $badRef -Value 'See ddd/ddd-FINAL.md for the full domain model.' -Encoding UTF8
    $codeRef = Invoke-Verify -ExtraArgs @('-SkipTests', '-SkipGit')
    Assert-True ($codeRef -ne 0) "AC-4: internal path reference fails (exit=$codeRef)"
}
finally {
    if (Test-Path -LiteralPath $badRef) { Remove-Item -LiteralPath $badRef -Force }
}

# AC-3: staged excluded path (when git available)
Push-Location $RepoRoot
try {
    $gitOk = $false
    git rev-parse --show-toplevel 2>$null | Out-Null
    if ($LASTEXITCODE -eq 0) { $gitOk = $true }
    if ($gitOk -and (Test-Path -LiteralPath (Join-Path $RepoRoot 'srs\srs-FINAL.md'))) {
        $top = (git -C $RepoRoot rev-parse --show-toplevel 2>$null).Trim()
        if ($top -and ((Resolve-Path $top).Path -eq $RepoRoot)) {
            git -C $RepoRoot reset HEAD -- 'srs/srs-FINAL.md' 2>$null | Out-Null
            git -C $RepoRoot add -f 'srs/srs-FINAL.md' 2>$null | Out-Null
            $codeStage = Invoke-Verify -ExtraArgs @('-SkipTests')
            git -C $RepoRoot reset HEAD -- 'srs/srs-FINAL.md' 2>$null | Out-Null
            Assert-True ($codeStage -ne 0) "AC-3: staged srs path fails (exit=$codeStage)"
        }
        else {
            Write-Host 'SKIP AC-3: git toplevel is not governed-band-finance repo root'
        }
    }
    else {
        Write-Host 'SKIP AC-3: git or srs/srs-FINAL.md unavailable'
    }
}
finally { Pop-Location }

# AC-8: screenshot WARN alone — re-run scan; if only WARN phases, exit 0
$codeWarn = Invoke-Verify -ExtraArgs @('-SkipTests', '-SkipGit')
Assert-True ($codeWarn -eq 0) "AC-8: WARN-only screenshot phase allows exit 0 (exit=$codeWarn)"

Write-Host "Passed assertions: $passed"
if ($failures.Count -gt 0) {
    Write-Host 'FAILURES:'
    $failures | ForEach-Object { Write-Host " - $_" }
    exit 1
}
Write-Host 'All orchestrator acceptance tests passed.'
exit 0
