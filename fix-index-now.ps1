# Overwrite index.html as UTF-8 (no BOM) and show first bytes before/after to debug encoding issues.
# Run from project root (C:\Users\apexc\Downloads\scitani-pro-prvnacky):
# powershell -ExecutionPolicy Bypass -File .\fix-index-now.ps1
$path = Join-Path $PWD "index.html"

function Dump-FirstBytes($p) {
    if (-Not (Test-Path $p)) { Write-Host "File not found: $p"; return }
    $bytes = [System.IO.File]::ReadAllBytes($p)
    $take = [Math]::Min($bytes.Length, 64)
    $hex = for ($i = 0; $i -lt $take; $i++) { $bytes[$i].ToString("X2") }
    Write-Host ($hex -join " ")
}

Write-Host "=== BEFORE: first bytes of index.html ==="
Dump-FirstBytes $path

# New clean HTML content (UTF-8 without BOM)
$indexContent = @'
<!doctype html>
<html lang="cs">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Sčítání pro prvňáčky</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
'@

# Write using .NET UTF8Encoding(false) to ensure no BOM
[System.IO.File]::WriteAllText($path, $indexContent, (New-Object System.Text.UTF8Encoding($false)))
Write-Host "Wrote index.html as UTF-8 without BOM."

Write-Host "=== AFTER: first bytes of index.html ==="
Dump-FirstBytes $path

Write-Host "=== Show first 12 lines of index.html ==="
Get-Content -LiteralPath $path -TotalCount 12 | ForEach-Object { Write-Host $_ }

Write-Host ""
Write-Host "Now run: npm run dev"