param(
  [Parameter(Mandatory = $true)] [string] $Repo,
  [Parameter(Mandatory = $true)] [string] $ZipPath,
  [string] $Tag = "",
  [string] $Title = "",
  [string] $Notes = "Automatic release upload"
)

# Check gh is installed
if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
  Write-Error "GitHub CLI (gh) is not installed. Install it from https://cli.github.com/"
  exit 1
}

# Check ZIP exists
if (-not (Test-Path $ZipPath)) {
  Write-Error "ZIP file not found: $ZipPath"
  exit 1
}

# Default tag and title
if ([string]::IsNullOrWhiteSpace($Tag)) {
  $Tag = "v" + (Get-Date).ToString("yyyyMMdd-HHmmss")
}
if ([string]::IsNullOrWhiteSpace($Title)) {
  $Title = "$Repo release $Tag"
}

Write-Host "Repo: $Repo"
Write-Host "Zip:  $ZipPath"
Write-Host "Tag:  $Tag"

# Try to view release by tag to see if it exists
Write-Host "Checking if release exists..."
& gh release view $Tag --repo $Repo 2>$null
$rc = $LASTEXITCODE

if ($rc -eq 0) {
  Write-Host "Release $Tag exists. Uploading asset (will replace if name matches)..."
  & gh release upload $Tag $ZipPath --repo $Repo --clobber
  if ($LASTEXITCODE -eq 0) {
    Write-Host "Asset uploaded successfully."
    exit 0
  } else {
    Write-Error "Failed to upload asset to existing release."
    exit 1
  }
} else {
  Write-Host "Release $Tag does not exist. Creating release and uploading asset..."
  & gh release create $Tag $ZipPath --repo $Repo --title $Title --notes $Notes
  if ($LASTEXITCODE -eq 0) {
    Write-Host "Release created and asset uploaded successfully."
    exit 0
  } else {
    Write-Error "Failed to create release or upload asset."
    exit 1
  }
}