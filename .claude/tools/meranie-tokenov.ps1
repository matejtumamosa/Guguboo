param([string]$Path)
# Použitie: powershell -ExecutionPolicy Bypass -File .claude/tools/meranie-tokenov.ps1 -Path <záznam relácie .jsonl z %USERPROFILE%\.claude\projects\<priečinok projektu>\> (rovnako meranie-bash.ps1)
# Rozbor záznamu relácie Claude Code (JSONL): veľkosť výsledkov nástrojov podľa nástroja a súčet tokenov z polí usage.
$names = @{}; $res = @{}; $cnt = @{}; $img = @{}
$u = @{ input = 0L; cache_read = 0L; cache_create = 0L; output = 0L; msgs = 0 }
$seenMsg = @{}
foreach ($line in [IO.File]::ReadLines($Path)) {
  if (-not $line) { continue }
  try { $o = $line | ConvertFrom-Json } catch { continue }
  $m = $o.message
  if (-not $m) { continue }
  if ($o.type -eq 'assistant') {
    if ($m.usage -and $m.id -and -not $seenMsg.ContainsKey($m.id)) {
      $seenMsg[$m.id] = 1; $u.msgs++
      $u.input += [long]$m.usage.input_tokens; $u.output += [long]$m.usage.output_tokens
      $u.cache_read += [long]$m.usage.cache_read_input_tokens; $u.cache_create += [long]$m.usage.cache_creation_input_tokens
    }
    foreach ($c in @($m.content)) { if ($c.type -eq 'tool_use') { $n = [string]$c.name; if ($n -like 'mcp__Claude_Browser__*') { $n = 'Prehliadač (mcp__Claude_Browser__*)' } elseif ($n -like 'mcp__*') { $n = 'Iné MCP' }; $names[$c.id] = $n } }
  } elseif ($o.type -eq 'user' -and $m.content -is [array]) {
    foreach ($c in $m.content) {
      if ($c.type -ne 'tool_result') { continue }
      $n = $names[$c.tool_use_id]; if (-not $n) { $n = '(neznámy)' }
      $len = 0; $im = 0
      if ($c.content -is [string]) { $len = $c.content.Length }
      else { foreach ($p in @($c.content)) { if ($p.type -eq 'text') { $len += ([string]$p.text).Length } elseif ($p.type -eq 'image') { $im++ } } }
      $res[$n] = [long]$res[$n] + $len; $cnt[$n] = [int]$cnt[$n] + 1; $img[$n] = [int]$img[$n] + $im
    }
  }
}
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$total = ($res.Values | Measure-Object -Sum).Sum
"Výsledky nástrojov spolu: {0:N0} znakov" -f $total
$res.GetEnumerator() | Sort-Object Value -Descending | ForEach-Object { "{0,-40} {1,10:N0} znakov  {2,5:P0}  volaní {3,5}  obrázkov {4}" -f $_.Key, $_.Value, ($_.Value / [double]$total), $cnt[$_.Key], $img[$_.Key] }
""
"Tokeny z polí usage (správy asistenta: {0}):" -f $u.msgs
"  vstup bez cache:   {0,14:N0}" -f $u.input
"  zápis do cache:    {0,14:N0}" -f $u.cache_create
"  čítanie z cache:   {0,14:N0}" -f $u.cache_read
"  výstup (odpovede): {0,14:N0}" -f $u.output
