# Restore Czech title using explicit Unicode codepoints and write index.html as UTF-8 without BOM.
# Run from project root (C:\Users\apexc\Downloads\scitani-pro-prvnacky):
#   powershell -ExecutionPolicy Bypass -File .\restore-title-unicode.ps1

# Build the Czech title from Unicode code points to avoid any encoding issues in this script file.
$chars = @(
    0x0053, # S
    0x010D, # č
    0x00ED, # í
    0x0074, # t
    0x00E1, # á
    0x006E, # n
    0x00ED, # í
    0x0020, # space
    0x0070, # p
    0x0072, # r
    0x006F, # o
    0x0020, # space
    0x0070, # p
    0x0072, # r
    0x0076, # v
    0x0148, # ň
    0x00E1, # á
    0x010D, # č
    0x006B, # k
    0x0079  # y
)
$title = -join ($chars | ForEach-Object { [char]$_ })

$indexPath = Join-Path $PWD "index.html"

# Create HTML content using the $title variable (will be inserted literally in the file)
$content = @"
<!doctype html>
<html lang="cs">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>$title</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
"@

# Write file as UTF-8 without BOM
[System.IO.File]::WriteAllText($indexPath, $content, (New-Object System.Text.UTF8Encoding($false)))
Write-Host "index.html updated with Czech title. Now refresh the page (Ctrl+F5) or restart vite (npm run dev)."