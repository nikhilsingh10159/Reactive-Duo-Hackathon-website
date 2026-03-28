$css = Get-Content 'c:\Users\krish\OneDrive\Documents\reactive duo\style.css' -Raw
$css = [regex]::Replace($css, '/\*[^*]*\*+(?:[^/*][^*]*\*+)*/', '')
$css = $css -replace '(?m)^\s*$\r?\n', ''
Set-Content 'c:\Users\krish\OneDrive\Documents\reactive duo\style.css' -Value $css -NoNewline
Write-Host "CSS comments removed"

$files = @('index.html', 'practice.html', 'code-of-conduct.html', 'terms.html')
foreach ($f in $files) {
    $path = "c:\Users\krish\OneDrive\Documents\reactive duo\$f"
    if (Test-Path $path) {
        $content = Get-Content $path -Raw
        $content = [regex]::Replace($content, '<!--[\s\S]*?-->', '')
        $content = $content -replace '(?m)^\s*$\r?\n', ''
        Set-Content $path -Value $content -NoNewline
        Write-Host "$f comments removed"
    }
}

$jsx = 'c:\Users\krish\OneDrive\Documents\reactive duo\App.jsx'
if (Test-Path $jsx) {
    $content = Get-Content $jsx -Raw
    $content = [regex]::Replace($content, '/\*[^*]*\*+(?:[^/*][^*]*\*+)*/', '')
    $content = $content -replace '(?m)^\s*//.*$', ''
    $content = $content -replace '(?m)^\s*$\r?\n', ''
    Set-Content $jsx -Value $content -NoNewline
    Write-Host "App.jsx comments removed"
}

Write-Host "Done!"
