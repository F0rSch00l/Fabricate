using PDFEditor.Classes;
using PdfSharp;
using PdfSharp.Drawing;
using PdfSharp.Pdf;
using PdfSharp.Pdf.Advanced;
using PdfSharp.Pdf.IO;
using PdfSharp.Snippets;
using System.Net.WebSockets;

namespace PDFEditor
{
    internal class Program
    {
        static void Main(string[] args)
        {
            string testPdfPath = @"./PDFs/Határozat - ATLAS SOFT Kft..pdf";

            PdfDocument doc = PdfReader.Open(testPdfPath, PdfDocumentOpenMode.Modify);

            Console.WriteLine(doc.Pages[0].Contents);


        }
    }
}
