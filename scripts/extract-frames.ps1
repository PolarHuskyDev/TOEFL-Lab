<#
.SYNOPSIS
  Descarga un video de YouTube y extrae un fotograma por cada pantalla distinta.

.DESCRIPTION
  Usa yt-dlp para bajar el video (sin audio, hasta 1080p) y ffmpeg para
  guardar solo los fotogramas donde la imagen cambia (deteccion de escena),
  descartando los casi identicos. El resultado queda en captures/<Name>/frames.

.EXAMPLE
  .\scripts\extract-frames.ps1 "https://www.youtube.com/watch?v=XXXX"

.EXAMPLE
  .\scripts\extract-frames.ps1 "https://youtu.be/XXXX" -Name reading-test-3 -Threshold 0.1

.EXAMPLE
  # Videos con cambios muy sutiles: una captura cada 4 segundos
  .\scripts\extract-frames.ps1 "https://youtu.be/XXXX" -Interval 4
#>
param(
  [Parameter(Mandatory = $true, Position = 0)]
  [string]$Url,

  # Nombre de la carpeta de salida. Por defecto, el id del video.
  [string]$Name,

  # Sensibilidad al cambio de escena (0-1). Mas bajo = mas capturas.
  [double]$Threshold = 0.15,

  # Si se indica, ignora la deteccion de escena y captura cada N segundos.
  [int]$Interval = 0,

  # Conserva el video descargado (por defecto se borra al terminar).
  [switch]$KeepVideo
)

$ErrorActionPreference = 'Stop'

foreach ($tool in 'yt-dlp', 'ffmpeg') {
  if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) {
    Write-Error "No se encontro '$tool'. Instalalo con: winget install Gyan.FFmpeg yt-dlp.yt-dlp (y abre una terminal nueva)."
  }
}

if (-not $Name) {
  $Name = (& yt-dlp --no-warnings --print id $Url | Select-Object -First 1).Trim()
  if ($LASTEXITCODE -ne 0 -or -not $Name) { Write-Error "No se pudo leer el id del video: $Url" }
}

$root = Split-Path -Parent $PSScriptRoot
$outDir = Join-Path $root "captures\$Name"
$framesDir = Join-Path $outDir 'frames'
New-Item -ItemType Directory -Force $framesDir | Out-Null

# Limpia capturas previas de esta misma carpeta para no mezclar corridas.
Get-ChildItem $framesDir -Filter *.png -ErrorAction SilentlyContinue | Remove-Item -Force

Write-Host "Descargando video en $outDir ..." -ForegroundColor Cyan
& yt-dlp --no-warnings --no-playlist `
  -f 'bv*[height<=1080][ext=mp4]/bv*[height<=1080]/b[height<=1080]/b' `
  -o (Join-Path $outDir 'video.%(ext)s') `
  $Url
if ($LASTEXITCODE -ne 0) { Write-Error 'yt-dlp fallo al descargar el video.' }

$video = Get-ChildItem $outDir -Filter 'video.*' | Select-Object -First 1
if (-not $video) { Write-Error 'No se encontro el video descargado.' }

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
if ($LASTEXITCODE -ne 0) { Write-Error 'ffmpeg fallo al extraer los fotogramas.' }

if (-not $KeepVideo) { Remove-Item $video.FullName -Force }

$count = (Get-ChildItem $framesDir -Filter *.png).Count
Write-Host "Listo: $count capturas en $framesDir" -ForegroundColor Green
if ($count -eq 0) {
  Write-Host 'Ninguna captura. Prueba con -Threshold 0.05 o con -Interval 3.' -ForegroundColor Yellow
}
