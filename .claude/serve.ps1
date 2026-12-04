# Jednoduchý lokálny statický server pre Guguboo (len na lokálne testovanie, Netlify ho nepoužíva; od 4. 12. 2026 v repe pre worktree aj Mateja).
param([int]$Port = 8787)
$root = Split-Path -Parent $PSScriptRoot
$types = @{ '.html'='text/html; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8';
  '.png'='image/png'; '.jpg'='image/jpeg'; '.svg'='image/svg+xml'; '.mp4'='video/mp4'; '.json'='application/json'; '.webp'='image/webp' }
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Guguboo server: http://localhost:$Port/  (root: $root)"
while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  try {
    $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
    if ($path -eq '' -or $path.EndsWith('/')) { $path += 'index.html' }
    $file = [IO.Path]::GetFullPath((Join-Path $root $path))
    if (-not $file.StartsWith($root) -or -not (Test-Path $file -PathType Leaf)) {
      # Netlify "pretty URLs": /app -> /app.html
      if (Test-Path "$file.html" -PathType Leaf) { $file = "$file.html" } else { $ctx.Response.StatusCode = 404; $ctx.Response.Close(); continue }
    }
    $bytes = [IO.File]::ReadAllBytes($file)
    $ext = [IO.Path]::GetExtension($file).ToLower()
    $ctx.Response.ContentType = $(if ($types[$ext]) { $types[$ext] } else { 'application/octet-stream' })
    $ctx.Response.Headers.Add('Cache-Control', 'no-store')
    $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    Write-Host "$($ctx.Request.HttpMethod) /$path 200"
  } catch { $ctx.Response.StatusCode = 500; Write-Host "ERR $_" }
  finally { $ctx.Response.Close() }
}
