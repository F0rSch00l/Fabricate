using UglyToad.PdfPig;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TestingOnConsole
{
    internal class LocateTextFields
    {
        public static void locateText(string text, string pdfPath)
        {
            Console.WriteLine("The search has started...");

            var pdfFile = PdfDocument.Open(pdfPath);

            foreach (var page in pdfFile.GetPages())
            {
                foreach (var word in page.GetWords())
                {
                    Console.WriteLine();
                    Console.Write(word.Text + " ");
                    if(word.Text ==  text)
                    {
                        Console.WriteLine($"Found {text} at: X={word.BoundingBox.Left} Y={word.BoundingBox.Bottom}");
                    }
                }
            }
        }
    }
}
