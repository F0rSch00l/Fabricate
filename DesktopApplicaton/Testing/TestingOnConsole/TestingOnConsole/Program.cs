using PdfSharp.Drawing;
using PdfSharp.Fonts;
using PdfSharp.Pdf;
using PdfSharp.Pdf.IO;
using PdfSharp.UniversalAccessibility.Drawing;

namespace TestingOnConsole
{
    internal class Program
    {
        static void Main(string[] args)
        {
           GlobalFontSettings.FontResolver = new CustomFontResolver();

            string path = @"./Pdfs/Határozat - ATLAS SOFT Kft..pdf";

            PdfDocument doc = PdfReader.Open(path, PdfDocumentOpenMode.Modify);

            PdfPage page = doc.Pages[0];

            XGraphics gfx = XGraphics.FromPdfPage(page);

            XFont font = new XFont("Calibri", 10, XFontStyleEx.Regular);

            XRect IktatoszamKoordinatak = new(376.1099853515625, 130.25, 80.5899963378906, 10.57000732421875);
            gfx.DrawRectangle(XBrushes.White, IktatoszamKoordinatak);
            
            gfx.DrawString(
                "XVII/1205-02/2026",
                font,
                XBrushes.Black,
                new XPoint(376.1099853515625, 138)
                );

            doc.Save("done.pdf");

            Console.WriteLine("Modified");

        }
    }
}
