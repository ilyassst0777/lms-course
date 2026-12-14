$base = "http://localhost:3000/items"
$body = '{"title":"API Test","description":"created from PowerShell","credits":4,"instructor":"Celal Ceken"}'
$upd  = '{"title":"API Test v2","description":"updated","credits":5,"instructor":"Celal Ceken"}'

$list = Invoke-WebRequest -Uri $base -UseBasicParsing
"GET    /items            -> " + $list.StatusCode

$r = Invoke-WebRequest -Uri $base -Method POST -ContentType "application/json" -Body $body -UseBasicParsing
"POST   /items            -> " + $r.StatusCode
$id = ($r.Content | ConvertFrom-Json).id

$g = Invoke-WebRequest -Uri "$base/$id" -UseBasicParsing
"GET    /items/:id        -> " + $g.StatusCode

$u = Invoke-WebRequest -Uri "$base/$id" -Method PUT -ContentType "application/json" -Body $upd -UseBasicParsing
"PUT    /items/:id        -> " + $u.StatusCode

$d = Invoke-WebRequest -Uri "$base/$id" -Method DELETE -UseBasicParsing
"DELETE /items/:id        -> " + $d.StatusCode

try { Invoke-WebRequest -Uri "$base/no-such-id" -UseBasicParsing | Out-Null }
catch { "GET    /items/no-such-id -> " + $_.Exception.Response.StatusCode.value__ }