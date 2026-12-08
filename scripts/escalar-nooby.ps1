# Escala los sprites de Nooby pixel (assets/nooby-pixel/) a x6 con vecino mas cercano, para la app.
#
#   powershell -File scripts/escalar-nooby.ps1
#
# React Native suaviza las imagenes al escalarlas. Con el sprite ya a x6 (480 px), el telefono solo lo reduce:
# a 80 dp en una pantalla x3 (240 px) o a 160 dp (480 px) cada pixel del sprite sigue siendo un bloque exacto.
# Los cuadros de "respira" (96 x 96) se recortan a 80 x 80 con Nooby al centro, igual que los demas sprites.
# No se recolorea ni se redibuja nada.

Add-Type -AssemblyName System.Drawing

$raiz = Split-Path -Parent $PSScriptRoot
$origen = Join-Path $raiz 'assets/nooby-pixel'
$destino = Join-Path $origen 'x6'
$escala = 6
$lado = 80
New-Item -ItemType Directory -Force $destino | Out-Null

function Escalar-Sprite([string]$entrada, [string]$salida, [int]$x, [int]$y) {
  $fuente = [System.Drawing.Bitmap]::FromFile($entrada)
  $lienzo = New-Object System.Drawing.Bitmap ($lado * $escala), ($lado * $escala), ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($lienzo)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::NearestNeighbor
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::Half
  $g.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceCopy
  $g.DrawImage($fuente, (New-Object System.Drawing.Rectangle 0, 0, ($lado * $escala), ($lado * $escala)), $x, $y, $lado, $lado, [System.Drawing.GraphicsUnit]::Pixel)
  $g.Dispose()
  $lienzo.Save($salida, [System.Drawing.Imaging.ImageFormat]::Png)
  $lienzo.Dispose()
  $fuente.Dispose()
  Write-Output "ok $(Split-Path -Leaf $salida)"
}

foreach ($nombre in 'nooby-cuerpo', 'nooby-error', 'nooby-pose-cintura') {
  Escalar-Sprite (Join-Path $origen "$nombre.png") (Join-Path $destino "$nombre.png") 0 0
}

# Los cuadros miden 96 x 96 y Nooby ocupa x 13-71, y 14-81 en todos: el recorte (3, 8) lo deja centrado.
for ($i = 0; $i -lt 8; $i++) {
  Escalar-Sprite (Join-Path $origen "nooby-respira/cuadro-$i.png") (Join-Path $destino "nooby-respira-$i.png") 3 8
}
