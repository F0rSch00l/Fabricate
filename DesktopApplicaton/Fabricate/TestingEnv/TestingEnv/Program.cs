using System;
using Aspose.Pdf;
using Aspose.Pdf.Text;

namespace TestingEnv
{
    internal class Program
    {
            static void Main(string[] args)
            {
                string inputPath = @"Resources\Határozat - ATLAS SOFT Kft..pdf";
                string outputPath = @"Resources\output.pdf";

                // 1. PDF betöltése
                using (Document pdf = new Document(inputPath))
                {
                    Console.WriteLine(
                        $"Oldalak száma: {pdf.Pages.Count}");

                    // 2. Teljes szöveg kiolvasása
                    TextAbsorber textAbsorber =
                        new TextAbsorber();

                    pdf.Pages.Accept(textAbsorber);

                    string originalText = textAbsorber.Text;

                    Console.WriteLine("Eredeti tartalom:");
                    Console.WriteLine(originalText);

                    // 3. Szöveg keresése
                    TextFragmentAbsorber search =
                        new TextFragmentAbsorber("629 100 Ft");

                    pdf.Pages.Accept(search);

                    // 4. Szöveg módosítása
                    foreach (TextFragment fragment
                             in search.TextFragments)
                    {
                        fragment.Text = "030/";
                    }

                    // 5. Módosított PDF mentése
                    pdf.Save(outputPath);

                    Console.WriteLine("PDF módosítva!");

                    // 6. Módosított tartalom kiolvasása
                    TextAbsorber newAbsorber =
                        new TextAbsorber();

                    pdf.Pages.Accept(newAbsorber);

                    Console.WriteLine("Új tartalom:");
                    Console.WriteLine(newAbsorber.Text);
                }
            }
        }

    }
