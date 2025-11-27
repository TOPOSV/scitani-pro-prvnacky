# Fix encoding and remove BOM/control chars in project files (PowerShell)
# Usage: run this in the project root (C:\Users\apexc\Downloads\scitani-pro-prvnacky)
#   powershell -ExecutionPolicy Bypass -File .\fix-encoding-fixed.ps1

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

# File extensions to process
$exts = '.json','.html','.js','.jsx','.css','.md'

# Find files and clean them
Get-ChildItem -Path $root -Recurse -File | Where-Object { $exts -contains $_.Extension.ToLower() } | ForEach-Object {
    $p = $_.FullName
    try {
        # Read raw text (preserve as-is)
        $text = [System.IO.File]::ReadAllText($p)
        # Remove BOM (U+FEFF) characters
        $clean = $text.Replace([char]0xFEFF, '')
        # Optionally remove stray control characters except \r (13), \n (10), \t (9)
        $sb = New-Object System.Text.StringBuilder
        foreach ($ch in $clean.ToCharArray()) {
            $code = [int]$ch
            if ($code -ge 32 -or $code -in 9,10,13) {
                [void]$sb.Append($ch)
            }
        }
        $final = $sb.ToString()
        # Write back as UTF-8 without BOM
        [System.IO.File]::WriteAllText($p, $final, (New-Object System.Text.UTF8Encoding($false)))
        Write-Host "Re-encoded and cleaned: $p"
    } catch {
        Write-Warning "Could not process: $p — $_"
    }
}

Write-Host 'Done. Now run: npm run dev'