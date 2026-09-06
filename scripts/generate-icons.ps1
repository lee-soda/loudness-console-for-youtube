Add-Type -AssemblyName System.Drawing

$output = Join-Path $PSScriptRoot "..\assets\icons"
New-Item -ItemType Directory -Force -Path $output | Out-Null

foreach ($size in 16, 32, 48, 128) {
  $scale = $size / 128.0
  $bitmap = [System.Drawing.Bitmap]::new($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.Clear([System.Drawing.Color]::FromArgb(255, 12, 18, 21))

  $gridPen = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(255, 45, 61, 66), [Math]::Max(1, 2 * $scale))
  foreach ($y in 28, 56, 84, 112) {
    $graphics.DrawLine($gridPen, 14 * $scale, $y * $scale, 114 * $scale, $y * $scale)
  }

  $cyan = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(255, 53, 214, 207))
  $yellow = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(255, 243, 189, 85))
  $red = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(255, 255, 89, 100))
  $barWidth = 15 * $scale
  $graphics.FillRectangle($cyan, 20 * $scale, 69 * $scale, $barWidth, 45 * $scale)
  $graphics.FillRectangle($cyan, 45 * $scale, 47 * $scale, $barWidth, 67 * $scale)
  $graphics.FillRectangle($cyan, 70 * $scale, 58 * $scale, $barWidth, 56 * $scale)
  $graphics.FillRectangle($cyan, 95 * $scale, 33 * $scale, $barWidth, 81 * $scale)
  $graphics.FillRectangle($yellow, 95 * $scale, 22 * $scale, $barWidth, 13 * $scale)
  $graphics.FillRectangle($red, 95 * $scale, 14 * $scale, $barWidth, 9 * $scale)

  $targetPen = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(255, 245, 247, 248), [Math]::Max(1, 3 * $scale))
  $graphics.DrawLine($targetPen, 14 * $scale, 42 * $scale, 88 * $scale, 42 * $scale)

  $path = Join-Path $output "icon-$size.png"
  $bitmap.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $targetPen.Dispose(); $gridPen.Dispose(); $cyan.Dispose(); $yellow.Dispose(); $red.Dispose(); $graphics.Dispose(); $bitmap.Dispose()
}
