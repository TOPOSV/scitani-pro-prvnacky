# Remove UTF-8 BOM from all .json files in current folder and subfolders
Get-ChildItem -Path . -Filter *.json -Recurse | ForEach-Object {
  $path = $_.FullName
  $bytes = [System.IO.File]::ReadAllBytes($path)
  if ($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF) {
    $newBytes = $bytes[3..($bytes.Length - 1)]
    [System.IO.File]::WriteAllBytes($path, $newBytes)
    Write-Host "Removed BOM from: $path"
  }
}
Write-Host "Done. Now run: npm run dev"