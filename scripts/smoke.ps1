# Smoke test: install, status, uninstall for both tools against a scratch home.
$root = Split-Path -Parent $PSScriptRoot
$scratch = Join-Path ([IO.Path]::GetTempPath()) ("ai-std-smoke-" + [Guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Force -Path $scratch | Out-Null
$env:AI_STANDARDS_HOST_HOME = $scratch
$script:failed = $false

function Expect([int]$want, [string[]]$arguments) {
    & (Join-Path $root 'ai-standards.ps1') @arguments | Out-Null
    $got = $LASTEXITCODE
    if ($got -ne $want) {
        [Console]::Error.WriteLine("FAIL: '$arguments' exited $got, expected $want")
        $script:failed = $true
    } else {
        Write-Output "ok: $arguments -> $got"
    }
}

Expect 2 @('status', '--tools', 'claude,cursor')
Expect 0 @('install', '--tools', 'claude,cursor')
Expect 0 @('status', '--tools', 'claude,cursor')
Expect 0 @('update', '--tools', 'claude,cursor')
Expect 0 @('uninstall', '--tools', 'claude,cursor')
if (Test-Path (Join-Path $scratch '.claude\skills\iterative-spec\SKILL.md')) { [Console]::Error.WriteLine('FAIL: skills left after uninstall'); $script:failed = $true }
if (Test-Path (Join-Path $scratch '.claude\CLAUDE.md')) { [Console]::Error.WriteLine('FAIL: CLAUDE.md left after uninstall'); $script:failed = $true }

Remove-Item -Recurse -Force $scratch -ErrorAction SilentlyContinue
if ($script:failed) { exit 1 }
Write-Output 'smoke ok'
