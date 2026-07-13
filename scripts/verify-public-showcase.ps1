#Requires -Version 5.1
<#
.SYNOPSIS
  Public showcase verification orchestrator.
#>
param(
    [switch]$SkipGit,
    [switch]$SkipTests,
    [string]$EvidenceOut = "evidence/public/tests/verify-run-summary.md"
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RepoRoot = (Resolve-Path (Join-Path $ScriptDir "..")).Path
$ConfigPath = Join-Path $ScriptDir "verify-config.json"

function New-PhaseResult {
    param(
        [string]$Phase,
        [string]$Status,
        [string]$Detail,
        [string[]]$EvidenceLines = @()
    )
    return [PSCustomObject]@{
        phase          = $Phase
        status         = $Status
        detail         = $Detail
        evidence_lines = $EvidenceLines
    }
}

function Get-VerifyConfig {
    if (-not (Test-Path -LiteralPath $ConfigPath)) {
        throw "Missing config: $ConfigPath"
    }
    $config = Get-Content -LiteralPath $ConfigPath -Raw | ConvertFrom-Json
    $privateConfigPath = Join-Path $RepoRoot '_private\verify-private-markers.json'
    if (Test-Path -LiteralPath $privateConfigPath) {
        $privateConfig = Get-Content -LiteralPath $privateConfigPath -Raw | ConvertFrom-Json
        foreach ($propertyName in @('internalReferenceSubstrings', 'privateRegexPatterns')) {
            $privateProperty = $privateConfig.PSObject.Properties[$propertyName]
            if ($null -ne $privateProperty) {
                $config.$propertyName = @($config.$propertyName) + @($privateProperty.Value)
            }
        }
    }
    return $config
}

function Test-RepoLayout {
    $appPkg = Join-Path $RepoRoot "app\package.json"
    if (-not (Test-Path -LiteralPath $appPkg)) {
        throw "Repo root invalid (app/package.json missing): $RepoRoot"
    }
}

function Get-ShortGitCommit {
    try {
        Push-Location $RepoRoot
        $sha = git rev-parse --short HEAD 2>$null
        if ($LASTEXITCODE -eq 0 -and $sha) { return $sha.Trim() }
    }
    catch { }
    finally { Pop-Location }
    return 'unknown'
}

function Get-TrackedWorkingTreeMetadata {
    $previousEap = $ErrorActionPreference
    try {
        $ErrorActionPreference = 'Continue'
        Push-Location $RepoRoot
        $pathspec = @(
            '.',
            ':(exclude)evidence/public/tests/integration-run-summary.md',
            ':(exclude)evidence/public/tests/verify-run-summary.md'
        )
        git diff --quiet HEAD -- @pathspec 2>$null
        $diffExit = $LASTEXITCODE
        if ($diffExit -ne 0 -and $diffExit -ne 1) { throw 'git diff check failed' }
        $untracked = @(git ls-files --others --exclude-standard -- @pathspec 2>$null)
        if ($LASTEXITCODE -ne 0) { throw 'git untracked-file check failed' }
        $state = if ($diffExit -eq 1 -or $untracked.Count -gt 0) { 'dirty' } else { 'clean' }
        $diffText = git diff --binary HEAD -- @pathspec 2>$null | Out-String
        if ($LASTEXITCODE -ne 0) { throw 'git diff failed' }
        $sha = [System.Security.Cryptography.SHA256]::Create()
        try {
            $bytes = [System.Text.Encoding]::UTF8.GetBytes($diffText)
            $hash = ($sha.ComputeHash($bytes) | ForEach-Object { $_.ToString('x2') }) -join ''
        }
        finally {
            $sha.Dispose()
        }
        return [PSCustomObject]@{
            state = $state
            tracked_diff_sha256 = $hash
        }
    }
    catch {
        return [PSCustomObject]@{
            state = 'unknown'
            tracked_diff_sha256 = 'unknown'
        }
    }
    finally {
        $ErrorActionPreference = $previousEap
        Pop-Location
    }
}

function Test-PathMatchesExcluded {
    param(
        [string]$RelativePath,
        $Config
    )
    $normalized = $RelativePath -replace '\\', '/'
    foreach ($prefix in $Config.excludedPathPrefixes) {
        if ($normalized -eq $prefix.TrimEnd('/') -or $normalized.StartsWith($prefix)) {
            return $true
        }
    }
    foreach ($glob in $Config.excludedPathGlobs) {
        $pattern = ($glob -replace '\*\*/', '(?:.*/)?' -replace '\*', '[^/]*' -replace '\.', '\.')
        if ($normalized -match "^$pattern$") { return $true }
        if ($glob -like '**/*' -and $normalized -match ($glob -replace '\*\*/', '' -replace '\*', '.*')) {
            return $true
        }
    }
    if ($normalized -match '(?i)(^|/)CHECKLIST-' -or $normalized -match '(?i)(^|/)SKILL-') {
        if ($normalized -match '(?i)^(srs|sad|ddd|feature-build|_private|test|ui-design)/') {
            return $true
        }
    }
    return $false
}

function Test-IsNegationOrDisclaimerLine {
    param([string]$Line)
    $trim = $Line.Trim()
    if ([string]::IsNullOrWhiteSpace($trim)) { return $true }
    $patterns = @(
        '(?i)^not\s',
        '(?i)^no\s',
        '(?i)\|\s*No\s',
        '(?i)\bNo\s+ISO',
        '(?i)\bnever\b',
        '(?i)MUST\s+NOT',
        '(?i)must\s+\*\*not\*\*',
        '(?i)Do\s+\*\*not\*\*',
        '(?i)do\s+not\s',
        '(?i)is\s+\*\*not\*\*',
        '(?i)are\s+\*\*not\*\*',
        '(?i)\*\*no\s',
        '(?i)does\s+not\b',
        '(?i)does not assert',
        '(?i)not\s+(?:a\s+)?statement\s+of',
        '(?i)—\s*not\b',
        '(?i)\bnot\s+(ISO|certification|compliance|audit)',
        '(?i)forbidden_public_claims',
        '(?i)excluded_globs',
        '(?i)Do not publish',
        '(?i)Do not assert',
        '(?i)non-exhaustive guardrail',
        '(?i)Not claimed:',
        '(?i)does not certify',
        '(?i)not sufficient',
        '(?i)out of scope',
        '(?i)money movement off-app',
        '(?i)no money movement',
        '(?i)certification boundary',
        '(?i)or guaranteed schedules',
        '(?i)is not reproduced',
        '(?i)must not imply'
    )
    foreach ($p in $patterns) {
        if ($trim -match $p) { return $true }
    }
    return $false
}

function Get-MarkdownSectionLines {
    param(
        [string[]]$Lines,
        [string]$SectionHeading
    )
    $inSection = $false
    $sectionLines = @()
    foreach ($line in $Lines) {
        if ($line -match '^##\s+' -and -not $line.StartsWith($SectionHeading)) {
            if ($inSection) { break }
        }
        if ($line.StartsWith($SectionHeading)) {
            $inSection = $true
            continue
        }
        if ($inSection) { $sectionLines += $line }
    }
    return @($sectionLines)
}

function Test-LineInAllowedClaimSection {
    param(
        [string]$RelativeFile,
        [int]$LineNumber,
        [string[]]$AllLines,
        $Config
    )
    $rel = $RelativeFile -replace '\\', '/'
    if ($rel -eq 'evidence/public/evidence-map.md') {
        $inYaml = $false
        $inForbiddenBlock = $false
        for ($i = 0; $i -lt $AllLines.Count; $i++) {
            if ($AllLines[$i] -match '^```yaml') { $inYaml = $true; continue }
            if ($inYaml -and $AllLines[$i] -match '^```') { $inYaml = $false; continue }
            if ($AllLines[$i] -match '\*\*Forbidden public claims\*\*') { $inForbiddenBlock = $true; continue }
            if ($inForbiddenBlock -and $AllLines[$i] -match '^##\s+') { $inForbiddenBlock = $false }
            if ($i + 1 -eq $LineNumber -and ($inYaml -or $inForbiddenBlock)) { return $true }
        }
        if ($AllLines[$LineNumber - 1] -match '(?i)Publication boundary|forbidden|not certification|Never publish') {
            return $true
        }
    }
    foreach ($entry in $Config.claimScanSectionAllowlists) {
        if ($rel -ne ($entry.file -replace '\\', '/')) { continue }
        $sectionLines = Get-MarkdownSectionLines -Lines $AllLines -SectionHeading $entry.sectionHeading
        $sectionStart = -1
        for ($si = 0; $si -lt $AllLines.Count; $si++) {
            if ($AllLines[$si].StartsWith($entry.sectionHeading)) { $sectionStart = $si; break }
        }
        if ($sectionStart -lt 0) { continue }
        $idx = $LineNumber - 1
        $end = $sectionStart + 1 + @($sectionLines).Count
        if ($idx -gt $sectionStart -and $idx -le $end) { return $true }
    }
    if ($rel -eq 'docs/public/design-summary.md') {
        $boundaryStart = [array]::IndexOf($AllLines, '## Publication boundary')
        if ($boundaryStart -ge 0 -and $LineNumber -gt $boundaryStart) {
            $nextH2 = $false
            for ($j = $boundaryStart + 1; $j -lt $AllLines.Count; $j++) {
                if ($AllLines[$j] -match '^##\s+' -and $j -ne $boundaryStart) { break }
                if ($j + 1 -eq $LineNumber) { return $true }
            }
        }
    }
    if ($rel -eq 'evidence/public/README.md' -or $rel -eq 'evidence/public/controls/selected-controls-summary.md') {
        if (Test-IsNegationOrDisclaimerLine -Line $AllLines[$LineNumber - 1]) { return $true }
    }
    if ($rel -eq 'docs/public/claim-safety-copy-bank.md') {
        $isoStart = -1
        for ($i = 0; $i -lt $AllLines.Count; $i++) {
            if ($AllLines[$i].StartsWith('## ISO/IEC 42001')) { $isoStart = $i; break }
        }
        if ($isoStart -ge 0 -and $LineNumber -gt $isoStart + 1) {
            $next = $isoStart + 1
            while ($next -lt $AllLines.Count -and -not ($AllLines[$next] -match '^##\s+')) {
                if ($next + 1 -eq $LineNumber) { return $true }
                $next++
            }
        }
    }
    return $false
}

function Test-LineAllowsInternalReference {
    param(
        [string]$RelativeFile,
        [string]$Line,
        $Config,
        [int]$LineNumber = 0,
        [string[]]$AllLines = @()
    )
    $rel = $RelativeFile -replace '\\', '/'
    foreach ($allowed in $Config.internalRefAllowlistFiles) {
        if ($rel -eq ($allowed -replace '\\', '/')) { return $true }
    }
    if (Test-IsNegationOrDisclaimerLine -Line $Line) { return $true }
    if ($Line -match '(?i)output_dir|_gh-update|Wrong paths|internal specification|wholesale copies') {
        return $true
    }
    if ($rel -eq 'docs/public/design-summary.md' -and $Line -match '(?i)Publication boundary|Do not publish') {
        return $true
    }
    if ($rel -eq 'docs/public/demo-script.md' -and $LineNumber -gt 0 -and $AllLines.Count -gt 0) {
        $boundaryStart = -1
        for ($bi = 0; $bi -lt $AllLines.Count; $bi++) {
            if ($AllLines[$bi] -match '^## Publication boundary') { $boundaryStart = $bi; break }
        }
        if ($boundaryStart -ge 0 -and $LineNumber -gt ($boundaryStart + 1)) {
            for ($bj = $boundaryStart + 1; $bj -lt $AllLines.Count; $bj++) {
                if ($AllLines[$bj] -match '^##\s+' -and $bj -ne $boundaryStart) { break }
                if ($bj + 1 -eq $LineNumber) { return $true }
            }
        }
    }
    if ($rel -eq 'evidence/public/evidence-map.md') { return $true }
    if ($rel -eq 'evidence/public/README.md' -and $Line -match '(?i)Internal specs|publication boundary|\*\*not\*\* published') {
        return $true
    }
    if ($rel -eq 'docs/public/sdlc-evidence-panel.md' -and $Line -match '(?i)does not assert|excluded from rendered') {
        return $true
    }
    if ($rel -eq 'README.md' -and $Line -match '(?i)publication_boundary|Excluded categories|glob intent|Do not\*\* copy|Do not copy non-public|/\*\*') {
        return $true
    }
    return $false
}

function Get-PublicScanFiles {
    param($Config)
    $files = New-Object System.Collections.Generic.List[string]
    foreach ($root in $Config.publicScanRoots) {
        $full = Join-Path $RepoRoot $root
        if (-not (Test-Path -LiteralPath $full)) { continue }
        Get-ChildItem -LiteralPath $full -Recurse -File -Filter '*.md' | ForEach-Object {
            $rel = $_.FullName.Substring($RepoRoot.Length).TrimStart('\', '/')
            $relNorm = $rel -replace '\\', '/'
            if ($relNorm -eq 'evidence/public/tests/verify-run-summary.md') { return }
            $files.Add($rel)
        }
    }
    foreach ($extra in $Config.publicScanExtraFiles) {
        $full = Join-Path $RepoRoot ($extra -replace '/', '\')
        if (Test-Path -LiteralPath $full) {
            $files.Add(($extra -replace '\\', '/'))
        }
    }
    return $files | Select-Object -Unique
}

function Invoke-PhaseIntegrationRegression {
    if ($SkipTests) {
        return New-PhaseResult -Phase 'integration_regression' -Status 'SKIP' -Detail '-SkipTests set'
    }
    $appDir = Join-Path $RepoRoot 'app'
    Push-Location $appDir
    try {
        $prevEap = $ErrorActionPreference
        $ErrorActionPreference = 'Continue'
        $npm = if (Get-Command npm.cmd -ErrorAction SilentlyContinue) { 'npm.cmd' } else { 'npm' }
        $output = & $npm run test:integration 2>&1 | Out-String
        $ErrorActionPreference = $prevEap
        $tail = ($output -split "`n" | Select-Object -Last 20) -join "`n"
        if ($LASTEXITCODE -ne 0) {
            return New-PhaseResult -Phase 'integration_regression' -Status 'FAIL' -Detail "test:integration exit $LASTEXITCODE" -EvidenceLines @($tail)
        }
        return New-PhaseResult -Phase 'integration_regression' -Status 'PASS' -Detail 'test:integration exit 0' -EvidenceLines @($tail)
    }
    finally {
        Pop-Location
    }
}

function Invoke-PhaseNpmTest {
    if ($SkipTests) {
        return New-PhaseResult -Phase 'npm_test' -Status 'SKIP' -Detail '-SkipTests set'
    }
    $appDir = Join-Path $RepoRoot 'app'
    Push-Location $appDir
    try {
        $prevEap = $ErrorActionPreference
        $ErrorActionPreference = 'Continue'
        $npm = if (Get-Command npm.cmd -ErrorAction SilentlyContinue) { 'npm.cmd' } else { 'npm' }
        $output = & $npm test 2>&1 | Out-String
        $ErrorActionPreference = $prevEap
        $tail = ($output -split "`n" | Select-Object -Last 15) -join "`n"
        if ($LASTEXITCODE -ne 0) {
            return New-PhaseResult -Phase 'npm_test' -Status 'FAIL' -Detail "npm test exit $LASTEXITCODE" -EvidenceLines @($tail)
        }
        return New-PhaseResult -Phase 'npm_test' -Status 'PASS' -Detail 'npm test exit 0' -EvidenceLines @($tail)
    }
    finally {
        Pop-Location
    }
}

function Invoke-PhasePrivateGuard {
    param($Config)
    $hits = New-Object System.Collections.Generic.List[string]
    $gitWarn = $null

    if (-not $SkipGit) {
        try {
            Push-Location $RepoRoot
            $top = git rev-parse --show-toplevel 2>$null
            if ($LASTEXITCODE -ne 0) {
                $gitWarn = 'git unavailable; staged-path guard skipped'
            }
            else {
                $topNorm = (Resolve-Path $top).Path
                if ($topNorm -ne $RepoRoot) {
                    $gitWarn = "git toplevel differs from script repo root ($topNorm); staged-path guard skipped"
                    $staged = @()
                }
                else {
                    $staged = @(git diff --cached --name-only 2>$null)
                    if ($LASTEXITCODE -eq 0) {
                        foreach ($path in $staged) {
                            if ([string]::IsNullOrWhiteSpace($path)) { continue }
                            if (Test-PathMatchesExcluded -RelativePath $path -Config $Config) {
                                $hits.Add("staged excluded path: $path")
                            }
                        }
                    }
                }
            }
        }
        catch {
            $gitWarn = "git error: $($_.Exception.Message)"
        }
        finally { Pop-Location }
    }
    else {
        $gitWarn = '-SkipGit set; staged-path guard skipped'
    }

    foreach ($relFile in (Get-PublicScanFiles -Config $Config)) {
        $full = Join-Path $RepoRoot ($relFile -replace '/', '\')
        $lines = @(Get-Content -LiteralPath $full)
        for ($i = 0; $i -lt $lines.Count; $i++) {
            $line = $lines[$i]
            foreach ($sub in $Config.internalReferenceSubstrings) {
                if ($line -notlike "*$sub*") { continue }
                if (Test-LineAllowsInternalReference -RelativeFile $relFile -Line $line -Config $Config -LineNumber ($i + 1) -AllLines $lines) { continue }
                $hits.Add("$relFile`:$($i + 1): internal reference '$sub'")
            }
            foreach ($pattern in $Config.privateRegexPatterns) {
                if ($line -match $pattern) {
                    $hits.Add("$relFile`:$($i + 1): private-pattern match")
                }
            }
            if ($line -match '(?i)governance/prompt-engineering') {
                if (-not (Test-LineAllowsInternalReference -RelativeFile $relFile -Line $line -Config $Config -LineNumber ($i + 1) -AllLines $lines)) {
                    $hits.Add("$relFile`:$($i + 1): internal governance path")
                }
            }
        }
    }

    if ($hits.Count -gt 0) {
        return New-PhaseResult -Phase 'private_guard' -Status 'FAIL' -Detail "$($hits.Count) violation(s)" -EvidenceLines (@($hits | Select-Object -First 20))
    }
    $detail = 'No staged excluded paths; no disallowed internal references in public scan roots'
    if ($gitWarn) {
        return New-PhaseResult -Phase 'private_guard' -Status 'WARN' -Detail $detail -EvidenceLines @($gitWarn)
    }
    return New-PhaseResult -Phase 'private_guard' -Status 'PASS' -Detail $detail
}

function Invoke-PhaseBannedClaims {
    param($Config)
    $hits = New-Object System.Collections.Generic.List[string]
    foreach ($relFile in (Get-PublicScanFiles -Config $Config)) {
        $full = Join-Path $RepoRoot ($relFile -replace '/', '\')
        $lines = @(Get-Content -LiteralPath $full)
        for ($i = 0; $i -lt $lines.Count; $i++) {
            $line = $lines[$i]
            if (Test-IsNegationOrDisclaimerLine -Line $line) { continue }
            if (Test-LineInAllowedClaimSection -RelativeFile $relFile -LineNumber ($i + 1) -AllLines $lines -Config $Config) {
                continue
            }
            $lower = $line.ToLowerInvariant()
            foreach ($stem in $Config.forbiddenClaimStems) {
                if ($lower.Contains($stem.ToLowerInvariant())) {
                    $hits.Add("$relFile`:$($i + 1): forbidden stem '$stem'")
                }
            }
        }
    }
    if ($hits.Count -gt 0) {
        return New-PhaseResult -Phase 'banned_claims' -Status 'FAIL' -Detail "$($hits.Count) hit(s)" -EvidenceLines (@($hits | Select-Object -First 25))
    }
    return New-PhaseResult -Phase 'banned_claims' -Status 'PASS' -Detail 'No disallowed affirmative forbidden stems in public scan roots'
}

function Invoke-PhaseScreenshotReadiness {
    param($Config)
    $found = @()
    $missing = @()
    foreach ($rel in $Config.screenshotPaths) {
        $full = Join-Path $RepoRoot ($rel -replace '/', '\')
        if (Test-Path -LiteralPath $full) { $found += $rel } else { $missing += $rel }
    }
    if ($missing.Count -eq 0) {
        return New-PhaseResult -Phase 'screenshot_readiness' -Status 'PASS' -Detail 'All four screenshot paths present'
    }
    if ($found.Count -eq 0) {
        return New-PhaseResult -Phase 'screenshot_readiness' -Status 'WARN' -Detail 'All expected screenshots missing' -EvidenceLines (@($missing))
    }
    return New-PhaseResult -Phase 'screenshot_readiness' -Status 'WARN' -Detail "Partial set: $($found.Count) found, $($missing.Count) missing" -EvidenceLines (@($missing | Select-Object -First 10))
}

function Write-VerifyEvidence {
    param(
        [object[]]$Phases,
        [string]$EvidenceRelative
    )
    $outFull = Join-Path $RepoRoot ($EvidenceRelative -replace '/', '\')
    $outDir = Split-Path -Parent $outFull
    if (-not (Test-Path -LiteralPath $outDir)) {
        New-Item -ItemType Directory -Path $outDir -Force | Out-Null
    }
    $utc = (Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ssZ')
    $commit = Get-ShortGitCommit
    $tree = Get-TrackedWorkingTreeMetadata
    $sb = New-Object System.Text.StringBuilder
    [void]$sb.AppendLine('---')
    [void]$sb.AppendLine('doc_id: gbf-public-verify-run-summary-v2')
    [void]$sb.AppendLine('artifact_type: VERIFICATION_RUN_SUMMARY')
    [void]$sb.AppendLine("issued_at: $utc")
    [void]$sb.AppendLine('status: RECORDED')
    [void]$sb.AppendLine('scope: public showcase local verification')
    [void]$sb.AppendLine('---')
    [void]$sb.AppendLine('')
    [void]$sb.AppendLine('# Public showcase verification run')
    [void]$sb.AppendLine('')
    [void]$sb.AppendLine("- run_at_utc: $utc")
    [void]$sb.AppendLine("- git_base_commit: $commit")
    [void]$sb.AppendLine("- working_tree_state: $($tree.state)")
    [void]$sb.AppendLine("- tracked_diff_sha256: $($tree.tracked_diff_sha256)")
    [void]$sb.AppendLine('')
    [void]$sb.AppendLine('| Phase | Status | Detail |')
    [void]$sb.AppendLine('| --- | --- | --- |')
    foreach ($p in $Phases) {
        $detail = ($p.detail -replace '\|', '/')
        [void]$sb.AppendLine("| $($p.phase) | $($p.status) | $detail |")
    }
    [void]$sb.AppendLine('')
    [void]$sb.AppendLine('Detailed command output remains local and is intentionally excluded from this public summary.')
    [void]$sb.AppendLine('')
    [void]$sb.AppendLine('This summary supports **selected-control partial / process evidence** only - not certification, compliance, audit pass, or production readiness.')
    $utf8NoBom = New-Object System.Text.UTF8Encoding $false
    [System.IO.File]::WriteAllText($outFull, $sb.ToString(), $utf8NoBom)
}

function Get-AggregateExitCode {
    param([object[]]$Phases)
    foreach ($p in $Phases) {
        if ($p.status -eq 'FAIL') { return 1 }
    }
    return 0
}

# --- main ---
Test-RepoLayout
$config = Get-VerifyConfig
$phases = @(
    (Invoke-PhaseNpmTest)
    (Invoke-PhaseIntegrationRegression)
    (Invoke-PhasePrivateGuard -Config $config)
    (Invoke-PhaseBannedClaims -Config $config)
    (Invoke-PhaseScreenshotReadiness -Config $config)
)
Write-VerifyEvidence -Phases $phases -EvidenceRelative $EvidenceOut

foreach ($p in $phases) {
    Write-Host ("[{0}] {1} - {2}" -f $p.status, $p.phase, $p.detail)
    $evLines = @($p.evidence_lines)
    if ($evLines.Count -gt 0) {
        foreach ($el in ($evLines | Select-Object -First 5)) {
            Write-Host "  $el"
        }
    }
}

exit (Get-AggregateExitCode -Phases $phases)
