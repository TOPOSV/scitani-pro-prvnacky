# Fix encoding and stray BOM/control chars in project files (Windows PowerShell)
# Usage: run this in the project root (C:\Users\apexc\Downloads\scitani-pro-prvnacky)
#   .\fix-encoding.ps1
# or if ExecutionPolicy blocks:
#   powershell -ExecutionPolicy Bypass -File .\fix-encoding.ps1

$root = Get-Location

Write-Host "Running encoding fix in: $root"

# Recreate index.html with correct Czech title and write as UTF-8 WITHOUT BOM
$indexPath = Join-Path $root "index.html"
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

[System.IO.File]::WriteAllText($indexPath, $indexContent, (New-Object System.Text.UTF8Encoding($false)))
Write-Host "Rewrote index.html as UTF-8 without BOM -> $indexPath"

# For other text files, load as text, remove any BOM char (U+FEFF) and re-save as UTF-8 without BOM
$patterns = @("*.json","*.html","*.js","*.jsx","*.css","*.md")
Get-ChildItem -Path $root -Include $patterns -Recurse -File | ForEach-Object {
    $p = $_.FullName
    try {
        $text = Get-Content -Raw -LiteralPath $p -ErrorAction Stop
        # remove any ZERO-WIDTH NO-BREAK SPACE (BOM) characters inside file
        $clean = $text -replace "`uFEFF",""
        # write back without BOM
        [System.IO.File]::WriteAllText($p, $clean, (New-Object System.Text.UTF8Encoding($false)))
        Write-Host "Re-encoded (UTF8 no BOM) and cleaned: $p"
    } catch {
        Write-Warning "Could not process: $p — $_"
    }
}

Write-Host "Done. Now run: npm run dev"