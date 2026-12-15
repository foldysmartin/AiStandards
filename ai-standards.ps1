# Runs the ai-standards installer in Docker. Only Docker is required on the host.
# Usage: .\ai-standards.ps1 <install|update|uninstall|status> --tools <claude|cursor|claude,cursor> [--force]
# Works in Windows PowerShell 5.1 and PowerShell 7+.

$image = 'ai-standards:local'
$hostHome = $env:AI_STANDARDS_HOST_HOME
if (-not $hostHome) { $hostHome = $env:USERPROFILE }
if (-not $hostHome) { $hostHome = $HOME }

function Stop-WithError([string]$message) {
    [Console]::Error.WriteLine("error: $message")
    exit 1
}

if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    Stop-WithError 'docker not found. Install Docker and try again.'
}
docker info *> $null
if ($LASTEXITCODE -ne 0) {
    Stop-WithError 'docker is installed but not running. Start Docker and try again.'
}

foreach ($dir in '.claude', '.cursor', '.ai-standards') {
    New-Item -ItemType Directory -Force -Path (Join-Path $hostHome $dir) | Out-Null
}

docker build -q -t $image $PSScriptRoot | Out-Null
if ($LASTEXITCODE -ne 0) { Stop-WithError 'docker build failed.' }

$ttyArgs = @()
if ((-not [Console]::IsInputRedirected) -and (-not [Console]::IsOutputRedirected)) { $ttyArgs = @('-it') }

docker run --rm @ttyArgs `
    -v "${PSScriptRoot}:/src:ro" `
    -v "$(Join-Path $hostHome '.claude'):/home/.claude" `
    -v "$(Join-Path $hostHome '.cursor'):/home/.cursor" `
    -v "$(Join-Path $hostHome '.ai-standards'):/home/.ai-standards" `
    $image @args
exit $LASTEXITCODE
