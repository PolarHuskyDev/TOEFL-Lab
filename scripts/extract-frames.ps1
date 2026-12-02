<#
.SYNOPSIS
  Descarga un video (o toda una playlist) de YouTube y extrae un fotograma por
  cada pantalla distinta.

.DESCRIPTION
  Usa yt-dlp para bajar el video (sin audio, hasta 1080p) y ffmpeg para
  guardar solo los fotogramas donde la imagen cambia (deteccion de escena),
  descartando los casi identicos. El resultado queda en captures/<Name>/frames.

  Con una playlist (URL /playlist?list=... o el switch -Playlist), procesa cada
  video y guarda el resultado en captures/<Name>/<NN>-<id>/frames, donde <Name>
  es por defecto el id de la playlist. Si un video falla, sigue con el resto.

.EXAMPLE
  .\scripts\extract-frames.ps1 "https://www.youtube.com/watch?v=XXXX"

.EXAMPLE
  .\scripts\extract-frames.ps1 "https://youtu.be/XXXX" -Name reading-test-3 -Threshold 0.1

.EXAMPLE
  # Videos con cambios muy sutiles: una captura cada 4 segundos
  .\scripts\extract-frames.ps1 "https://youtu.be/XXXX" -Interval 4

.EXAMPLE
  # Toda una playlist
  .\scripts\extract-frames.ps1 "https://www.youtube.com/playlist?list=PLXXXX" -Name reading-tests

.EXAMPLE
  # URL de un video dentro de una playlist: -Playlist procesa la playlist completa
  .\scripts\extract-frames.ps1 "https://www.youtube.com/watch?v=XXXX&list=PLXXXX" -Playlist

.EXAMPLE
  # Solo los videos 3 a 7 de la playlist
  .\scripts\extract-frames.ps1 "https://www.youtube.com/playlist?list=PLXXXX" -Items 3-7
#>
param(
  [Parameter(Mandatory = $true, Position = 0)]
  [string]$Url,

  # Nombre de la carpeta de salida. Por defecto, el id del video o de la playlist.
  [string]$Name,

  # Sensibilidad al cambio de escena (0-1). Mas bajo = mas capturas.
  [double]$Threshold = 0.15,

  # Si se indica, ignora la deteccion de escena y captura cada N segundos.
  [int]$Interval = 0,

  # Conserva el video descargado (por defecto se borra al terminar).
  [switch]$KeepVideo,

  # Procesa la playlist completa aunque la URL sea de un video (watch?v=...&list=...).
  [switch]$Playlist,

  # Rango de videos de la playlist, con la sintaxis de yt-dlp (ej. "1-5", "2,4,7", "3:").
  [string]$Items
)

$ErrorActionPreference = 'Stop'

foreach ($tool in 'yt-dlp', 'ffmpeg') {
  if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) {
    Write-Error "No se encontro '$tool'. Instalalo con: winget install Gyan.FFmpeg yt-dlp.yt-dlp (y abre una terminal nueva)."
  }
}

$root = Split-Path -Parent $PSScriptRoot

function Invoke-ExtractFrames {
  param(
    [string]$VideoUrl,
    [string]$OutDir
  )

  $framesDir = Join-Path $OutDir 'frames'
  New-Item -ItemType Directory -Force $framesDir | Out-Null

  # Limpia capturas previas de esta misma carpeta para no mezclar corridas.
  Get-ChildItem $framesDir -Filter *.png -ErrorAction SilentlyContinue | Remove-Item -Force
  Get-ChildItem $OutDir -Filter 'video.*' -ErrorAction SilentlyContinue | Remove-Item -Force

  Write-Host "Descargando video en $OutDir ..." -ForegroundColor Cyan
  & yt-dlp --no-warnings --no-playlist `
    -f 'bv*[height<=1080][ext=mp4]/bv*[height<=1080]/b[height<=1080]/b' `
    -o (Join-Path $OutDir 'video.%(ext)s') `
    $VideoUrl
  if ($LASTEXITCODE -ne 0) { throw "yt-dlp fallo al descargar el video: $VideoUrl" }

  $video = Get-ChildItem $OutDir -Filter 'video.*' | Select-Object -First 1
  if (-not $video) { throw 'No se encontro el video descargado.' }

  if ($Interval -gt 0) {
    $filter = "fps=1/$Interval,mpdecimate"
    Write-Host "Extrayendo un fotograma cada $Interval s ..." -ForegroundColor Cyan
  } else {
    $t = $Threshold.ToString([System.Globalization.CultureInfo]::InvariantCulture)
    # Siempre incluye el primer fotograma, luego solo cambios de escena.
    $filter = "select=eq(n\,0)+gt(scene\,$t),mpdecimate"
    Write-Host "Extrayendo fotogramas con cambio de escena (umbral $t) ..." -ForegroundColor Cyan
  }

  & ffmpeg -hide_banner -loglevel error -y `
    -i $video.FullName `
    -vf $filter `
    -fps_mode vfr `
    (Join-Path $framesDir '%04d.png')
  if ($LASTEXITCODE -ne 0) { throw 'ffmpeg fallo al extraer los fotogramas.' }

  if (-not $KeepVideo) { Remove-Item $video.FullName -Force }

  $count = (Get-ChildItem $framesDir -Filter *.png).Count
  Write-Host "Listo: $count capturas en $framesDir" -ForegroundColor Green
  if ($count -eq 0) {
    Write-Host 'Ninguna captura. Prueba con -Threshold 0.05 o con -Interval 3.' -ForegroundColor Yellow
  }
  return $count
}

$isPlaylist = $Playlist -or ($Url -match '/playlist\?') -or ($Url -match '[?&]list=' -and $Url -notmatch '[?&]v=')

if (-not $isPlaylist) {
  if (-not $Name) {
    $Name = (& yt-dlp --no-warnings --print id --no-playlist $Url | Select-Object -First 1).Trim()
    if ($LASTEXITCODE -ne 0 -or -not $Name) { Write-Error "No se pudo leer el id del video: $Url" }
  }
  Invoke-ExtractFrames -VideoUrl $Url -OutDir (Join-Path $root "captures\$Name") | Out-Null
  return
}

# --- Playlist ---
if ($Url -match '[?&]list=([^&#]+)') {
  $listId = $Matches[1]
  $playlistUrl = "https://www.youtube.com/playlist?list=$listId"
} else {
  Write-Error "No se encontro el parametro list= en la URL: $Url"
}
if (-not $Name) { $Name = $listId }

Write-Host "Leyendo la playlist $listId ..." -ForegroundColor Cyan
$ytArgs = @('--no-warnings', '--flat-playlist', '--print', '%(playlist_index)s|%(id)s|%(title)s')
if ($Items) { $ytArgs += @('-I', $Items) }
$entries = @(& yt-dlp @ytArgs $playlistUrl)
if ($LASTEXITCODE -ne 0 -or $entries.Count -eq 0) { Write-Error "No se pudo leer la playlist: $playlistUrl" }

$total = $entries.Count
$pad = [Math]::Max(2, "$total".Length)
$playlistDir = Join-Path $root "captures\$Name"
Write-Host "$total videos -> $playlistDir" -ForegroundColor Cyan

$failed = @()
$n = 0
foreach ($line in $entries) {
  $n++
  $index, $id, $title = $line -split '\|', 3
  if ($index -notmatch '^\d+$') { $index = $n }
  $folder = ('{0}-{1}' -f ([int]$index).ToString("D$pad"), $id)
  Write-Host ""
  Write-Host "[$n/$total] $title ($id)" -ForegroundColor Magenta
  try {
    Invoke-ExtractFrames -VideoUrl "https://www.youtube.com/watch?v=$id" -OutDir (Join-Path $playlistDir $folder) | Out-Null
  } catch {
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
    $failed += "$folder  $title"
  }
}

Write-Host ""
Write-Host "Playlist terminada: $($total - $failed.Count)/$total videos en $playlistDir" -ForegroundColor Green
if ($failed.Count -gt 0) {
  Write-Host 'Fallaron:' -ForegroundColor Yellow
  $failed | ForEach-Object { Write-Host "  $_" -ForegroundColor Yellow }
}
