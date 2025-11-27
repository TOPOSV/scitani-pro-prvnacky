# Opraví "mojibake" (špatné zobrazení diakritiky) v textových souborech projektu.
# Co dělá:
# - zálohuje každý soubor jako *.bak
# - vezme aktuální text (pravděpodobně vzniklý tím, že UTF-8 bajty byly přečteny jako CP1250)
# - získá bajty pomocí CP1250 a dekóduje je jako UTF-8 -> tím se obnoví původní české znaky
# - zapíše opravený obsah jako UTF-8 bez BOM
#
# Spusť v kořenové složce projektu:
#   powershell -ExecutionPolicy Bypass -File .\fix-mojibake.ps1

$root = Get-Location
Write-Host "Running mojibake fixer in: $root"

# přípony souborů které chceme zpracovat
$patterns = @("*.html","*.js","*.jsx","*.css","*.md")

# code pages
$cp1250 = [System.Text.Encoding]::GetEncoding(1250)
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

Get-ChildItem -Path $root -Recurse -File -Include $patterns | ForEach-Object {
    $p = $_.FullName
    try {
        Write-Host "Processing: $p"
        # read using system default (Windows) encoding to get the current garbled text
        $text = Get-Content -LiteralPath $p -Raw -Encoding Default

        # backup original (only if backup doesn't already exist)
        $bak = $p + ".bak"
        if (-not (Test-Path $bak)) {
            Copy-Item -LiteralPath $p -Destination $bak -Force
            Write-Host "  Backup created: $bak"
        } else {
            Write-Host "  Backup already exists: $bak"
        }

        # Convert: encode the garbled text as CP1250 bytes, then decode those bytes as UTF8
        $bytes = $cp1250.GetBytes($text)
        $fixed = $utf8NoBom.GetString($bytes)

        if ($fixed -ne $text) {
            [System.IO.File]::WriteAllText($p, $fixed, $utf8NoBom)
            Write-Host "  Replaced (mojibake fixed)"
        } else {
            Write-Host "  No change needed"
        }
    } catch {
        Write-Warning "  Failed to process $p : $_"
    }
}

Write-Host "Done. Nyní: 1) restartuj Vite (Ctrl+C v okně, npm run dev), 2) v prohlížeči tvrdý refresh (Ctrl+F5)."