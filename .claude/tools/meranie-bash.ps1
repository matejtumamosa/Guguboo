param([string]$Path)
# Výstupy Bash podľa druhu príkazu (prvý príkaz po „cd … &&“), aby bolo vidieť, čo by RTK vôbec vedel skrátiť.
$cmd = @{}; $res = @{}; $cnt = @{}
foreach ($line in [IO.File]::ReadLines($Path)) {
  if (-not $line -or ($line.IndexOf('"tool_use"') -lt 0 -and $line.IndexOf('"tool_result"') -lt 0)) { continue }
  try { $o = $line | ConvertFrom-Json } catch { continue }
  $m = $o.message; if (-not $m) { continue }
  if ($o.type -eq 'assistant') {
    foreach ($c in @($m.content)) {
      if ($c.type -eq 'tool_use' -and $c.name -eq 'Bash') {
        $s = [string]$c.input.command
        $s = $s -replace '^\s*cd\s+[^&;]+(&&|;)\s*', ''
        $s = $s -replace '^\s*([A-Z_]+=\S+\s+)+', ''
        $first = ($s.Trim() -split '\s+')[0]
        if ($first -eq 'git') { $first = 'git ' + (($s.Trim() -split '\s+') | Where-Object { $_ -notmatch '^-' } | Select-Object -Skip 1 -First 1) }
        if ($first -match 'chrome\.exe') { $first = 'chrome (snímky/testy)' }
        $cmd[$c.id] = $first
      }
    }
  } elseif ($o.type -eq 'user' -and $m.content -is [array]) {
    foreach ($c in $m.content) {
      if ($c.type -ne 'tool_result' -or -not $cmd.ContainsKey($c.tool_use_id)) { continue }
      $len = 0
      if ($c.content -is [string]) { $len = $c.content.Length } else { foreach ($p in @($c.content)) { if ($p.type -eq 'text') { $len += ([string]$p.text).Length } } }
      $k = $cmd[$c.tool_use_id]; $res[$k] = [long]$res[$k] + $len; $cnt[$k] = [int]$cnt[$k] + 1
    }
  }
}
$total = ($res.Values | Measure-Object -Sum).Sum
"Bash spolu: {0:N0} znakov" -f $total
$res.GetEnumerator() | Sort-Object Value -Descending | Select-Object -First 18 | ForEach-Object { "{0,-28} {1,10:N0} znakov  {2,5:P0}  volaní {3,5}" -f $_.Key, $_.Value, ($_.Value / [double]$total), $cnt[$_.Key] }
