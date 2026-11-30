using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Collections.Generic;
using System.Runtime.InteropServices;

public static class PalmCut
{
    private static int Idx(int x, int y, int w) { return y * w + x; }

    private static bool IsBg(byte[] p, int i)
    {
        byte b = p[i * 4], g = p[i * 4 + 1], r = p[i * 4 + 2];
        int mx = Math.Max(r, Math.Max(g, b));
        int mn = Math.Min(r, Math.Min(g, b));
        return mn >= 245 && (mx - mn) <= 12;
    }

    private static void TryAdd(int i, bool[] bg, Queue<int> q, byte[] p)
    {
        if (!bg[i] && IsBg(p, i)) { bg[i] = true; q.Enqueue(i); }
    }

    private static bool HasBgNeighbor(int i, int w, int h, bool[] bg)
    {
        int x = i % w, y = i / w;
        if (x > 0 && bg[i - 1]) return true;
        if (x < w - 1 && bg[i + 1]) return true;
        if (y > 0 && bg[i - w]) return true;
        if (y < h - 1 && bg[i + w]) return true;
        return false;
    }

    public static void Process(string src, string dst, int maxW)
    {
        using (Image img = Image.FromFile(src))
        {
            int w = maxW;
            int h = (int)Math.Round(img.Height * (double)w / img.Width);
            using (Bitmap bmp = new Bitmap(w, h, PixelFormat.Format32bppArgb))
            {
                using (Graphics g = Graphics.FromImage(bmp))
                {
                    g.InterpolationMode = InterpolationMode.HighQualityBicubic;
                    g.DrawImage(img, 0, 0, w, h);
                }

                Rectangle rect = new Rectangle(0, 0, w, h);
                BitmapData data = bmp.LockBits(rect, ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
                int stride = data.Stride;
                byte[] px = new byte[stride * h];
                Marshal.Copy(data.Scan0, px, 0, px.Length);

                bool[] bg = new bool[w * h];
                Queue<int> q = new Queue<int>();

                for (int x = 0; x < w; x++)
                {
                    TryAdd(Idx(x, 0, w), bg, q, px);
                    TryAdd(Idx(x, h - 1, w), bg, q, px);
                }
                for (int y = 0; y < h; y++)
                {
                    TryAdd(Idx(0, y, w), bg, q, px);
                    TryAdd(Idx(w - 1, y, w), bg, q, px);
                }

                while (q.Count > 0)
                {
                    int i = q.Dequeue();
                    int x = i % w, y = i / w;
                    if (x > 0) TryAdd(i - 1, bg, q, px);
                    if (x < w - 1) TryAdd(i + 1, bg, q, px);
                    if (y > 0) TryAdd(i - w, bg, q, px);
                    if (y < h - 1) TryAdd(i + w, bg, q, px);
                }

                for (int i = 0; i < w * h; i++)
                {
                    if (bg[i]) { px[i * 4 + 3] = 0; continue; }
                    byte b = px[i * 4], g = px[i * 4 + 1], r = px[i * 4 + 2];
                    int mx = Math.Max(r, Math.Max(g, b));
                    int mn = Math.Min(r, Math.Min(g, b));
                    if (mn >= 235 && (mx - mn) <= 20 && HasBgNeighbor(i, w, h, bg))
                    {
                        int a = (250 - mn) * 17;
                        if (a < 0) a = 0;
                        if (a > 255) a = 255;
                        if (a < px[i * 4 + 3]) px[i * 4 + 3] = (byte)a;
                    }
                }

                Marshal.Copy(px, 0, data.Scan0, px.Length);
                bmp.UnlockBits(data);
                bmp.Save(dst, ImageFormat.Png);
            }
        }
    }
}
