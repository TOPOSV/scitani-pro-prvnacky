$path = Join-Path $PWD "index.html"
# Přečti soubor v "Default" (Windows) kódování a zapiš jako UTF-8 bez BOM
$text = Get-Content -LiteralPath $path -Raw -Encoding Default
[System.IO.File]::WriteAllText($path, $text, (New-Object System.Text.UTF8Encoding($false)))
Write-Host "index.html převeden z lokálního kódování na UTF-8 bez BOM. Spusť: npm run dev"