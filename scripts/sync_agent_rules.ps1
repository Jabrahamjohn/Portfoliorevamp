<#
.SYNOPSIS
Synchronizes the canonical project AGENTS.md to all required IDE and Global paths.

.DESCRIPTION
Adhering to the AJNETWORKS Layer 3 Execution philosophy, this deterministic script ensures that the engineering standards defined in the canonical AGENTS.md file at the repository root are mirrored to all locations that various AI IDEs natively inspect.

This script copies the root AGENTS.md to:
- C:\Users\lenovo\.gemini\config\AGENTS.md (Antigravity Global Scope)
- C:\Users\lenovo\.gemini\GEMINI.md (Antigravity IDE Native Root)
- .agents\AGENTS.md (Antigravity Workspace Scope)
#>

$ErrorActionPreference = "Stop"

# Define Paths
$ProjectRoot = "c:\Users\lenovo\AJ\Portfoliorevamp"
$CanonicalFile = Join-Path $ProjectRoot "AGENTS.md"

$GlobalConfigTarget = "C:\Users\lenovo\.gemini\config\AGENTS.md"
$GlobalNativeTarget = "C:\Users\lenovo\.gemini\GEMINI.md"
$WorkspaceTarget = Join-Path $ProjectRoot ".agents\AGENTS.md"

$Targets = @($GlobalConfigTarget, $GlobalNativeTarget, $WorkspaceTarget)

if (-Not (Test-Path $CanonicalFile)) {
    Write-Error "Canonical AGENTS.md not found at $CanonicalFile!"
    exit 1
}

Write-Host "Syncing AGENTS.md to all IDE scopes..." -ForegroundColor Cyan

foreach ($Target in $Targets) {
    $TargetDir = Split-Path $Target
    if (-Not (Test-Path $TargetDir)) {
        New-Item -ItemType Directory -Force -Path $TargetDir | Out-Null
    }
    
    Copy-Item -Path $CanonicalFile -Destination $Target -Force
    Write-Host "[SUCCESS] Synced to: $Target" -ForegroundColor Green
}

Write-Host "Done! Single source of truth maintained." -ForegroundColor Cyan
