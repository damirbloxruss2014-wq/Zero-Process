# Генерация иконки приложения assets/app.ico (несколько PNG-размеров в одном ICO).
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$source = @'
using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.IO;

public static class IconGenerator
{
    public static void Create(string outputPath)
    {
        int[] sizes = new int[] { 256, 128, 64, 48, 32, 24, 16 };
        List<byte[]> images = new List<byte[]>();
        foreach (int size in sizes)
        {
            using (Bitmap bmp = Render(size))
            using (MemoryStream ms = new MemoryStream())
            {
                bmp.Save(ms, ImageFormat.Png);
                images.Add(ms.ToArray());
            }
        }

        using (FileStream fs = new FileStream(outputPath, FileMode.Create, FileAccess.Write))
        using (BinaryWriter writer = new BinaryWriter(fs))
        {
            writer.Write((ushort)0);
            writer.Write((ushort)1);
            writer.Write((ushort)sizes.Length);

            int offset = 6 + 16 * sizes.Length;
            for (int i = 0; i < sizes.Length; i++)
            {
                writer.Write((byte)(sizes[i] >= 256 ? 0 : sizes[i]));
                writer.Write((byte)(sizes[i] >= 256 ? 0 : sizes[i]));
                writer.Write((byte)0);
                writer.Write((byte)0);
                writer.Write((ushort)1);
                writer.Write((ushort)32);
                writer.Write((uint)images[i].Length);
                writer.Write((uint)offset);
                offset += images[i].Length;
            }
            for (int i = 0; i < images.Count; i++)
            {
                writer.Write(images[i]);
            }
        }
    }

    private static Bitmap Render(int size)
    {
        Bitmap bmp = new Bitmap(size, size, PixelFormat.Format32bppArgb);
        using (Graphics g = Graphics.FromImage(bmp))
        {
            g.SmoothingMode = SmoothingMode.AntiAlias;
            g.InterpolationMode = InterpolationMode.HighQualityBicubic;
            g.PixelOffsetMode = PixelOffsetMode.HighQuality;
            g.Clear(Color.Transparent);
            g.ScaleTransform(size / 256f, size / 256f);

            // Фон: тёмный скруглённый квадрат.
            RectangleF bgRect = new RectangleF(8f, 8f, 240f, 240f);
            using (GraphicsPath bg = Round(bgRect, 56f))
            using (LinearGradientBrush brush = new LinearGradientBrush(bgRect,
                Color.FromArgb(255, 17, 45, 84), Color.FromArgb(255, 6, 17, 35), 55f))
            {
                g.FillPath(brush, bg);
            }
            using (GraphicsPath bgBorder = Round(new RectangleF(9f, 9f, 238f, 238f), 55f))
            using (Pen pen = new Pen(Color.FromArgb(150, 56, 189, 248), 3f))
            {
                g.DrawPath(pen, bgBorder);
            }

            // Контакты чипа памяти.
            Color pinColor = Color.FromArgb(255, 125, 211, 252);
            float[] pins = new float[] { 80f, 108f, 136f, 164f };
            for (int i = 0; i < pins.Length; i++)
            {
                float c = pins[i];
                FillRound(g, new RectangleF(c, 42f, 12f, 30f), 6f, pinColor);
                FillRound(g, new RectangleF(c, 184f, 12f, 30f), 6f, pinColor);
                FillRound(g, new RectangleF(42f, c, 30f, 12f), 6f, pinColor);
                FillRound(g, new RectangleF(184f, c, 30f, 12f), 6f, pinColor);
            }

            // Корпус чипа.
            RectangleF chipRect = new RectangleF(60f, 60f, 136f, 136f);
            using (GraphicsPath chip = Round(chipRect, 30f))
            using (LinearGradientBrush brush = new LinearGradientBrush(chipRect,
                Color.FromArgb(255, 34, 211, 238), Color.FromArgb(255, 59, 130, 246), 45f))
            {
                g.FillPath(brush, chip);
            }

            // Внутреннее тёмное поле.
            RectangleF innerRect = new RectangleF(82f, 82f, 92f, 92f);
            using (GraphicsPath inner = Round(innerRect, 18f))
            using (LinearGradientBrush brush = new LinearGradientBrush(innerRect,
                Color.FromArgb(255, 9, 23, 45), Color.FromArgb(255, 15, 37, 68), 90f))
            {
                g.FillPath(brush, inner);
            }

            // Молния — символ ускорения и освобождения памяти.
            PointF[] bolt = new PointF[]
            {
                new PointF(139f, 92f),
                new PointF(108f, 134f),
                new PointF(127f, 134f),
                new PointF(118f, 166f),
                new PointF(150f, 122f),
                new PointF(132f, 122f)
            };
            using (GraphicsPath boltPath = new GraphicsPath())
            {
                boltPath.AddPolygon(bolt);
                using (LinearGradientBrush brush = new LinearGradientBrush(
                    new RectangleF(105f, 90f, 50f, 80f),
                    Color.FromArgb(255, 167, 243, 208), Color.FromArgb(255, 52, 211, 153), 90f))
                {
                    g.FillPath(brush, boltPath);
                }
                using (Pen outline = new Pen(Color.FromArgb(90, 5, 46, 34), 2.5f))
                {
                    outline.LineJoin = LineJoin.Round;
                    g.DrawPath(outline, boltPath);
                }
            }
        }
        return bmp;
    }

    private static void FillRound(Graphics g, RectangleF rect, float radius, Color color)
    {
        using (GraphicsPath path = Round(rect, radius))
        using (SolidBrush brush = new SolidBrush(color))
        {
            g.FillPath(brush, path);
        }
    }

    private static GraphicsPath Round(RectangleF rect, float radius)
    {
        GraphicsPath path = new GraphicsPath();
        float d = radius * 2f;
        if (d > rect.Width) d = rect.Width;
        if (d > rect.Height) d = rect.Height;
        path.AddArc(rect.X, rect.Y, d, d, 180f, 90f);
        path.AddArc(rect.Right - d, rect.Y, d, d, 270f, 90f);
        path.AddArc(rect.Right - d, rect.Bottom - d, d, d, 0f, 90f);
        path.AddArc(rect.X, rect.Bottom - d, d, d, 90f, 90f);
        path.CloseFigure();
        return path;
    }
}
'@

Add-Type -TypeDefinition $source -ReferencedAssemblies System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$assets = Join-Path $root 'assets'
if (-not (Test-Path $assets)) { New-Item -ItemType Directory -Path $assets | Out-Null }
$output = Join-Path $assets 'app.ico'

[IconGenerator]::Create($output)
Write-Host "Иконка создана: $output ($((Get-Item $output).Length) байт)"
