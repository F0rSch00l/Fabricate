using PdfSharp.Fonts;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using static PdfSharp.Snippets.Font.SegoeWpFontResolver;

namespace TestingOnConsole
{
    /// <summary>
    /// Aktiválja a .ttf fájlokat, hogy dolgozhassunk velük
    /// </summary>
    /// <param name="faceName">Font elnevezése, meghíváskor</param>
    /// <example>
    /// Pl.:
    /// <code>
    /// XFont font = new XFont("Calibri", 9.8, XFontStyleEx.Regular);
    /// </code>
    /// Itt a "Calibri" érték a faceName.
    /// Vagy:
    /// <code>
    /// XFont font = new XFont("Times New Roman", 9.8, XFontStyleEx.Regular);
    /// </code>
    /// Itt pedig a "Times New Roman" értéket veszi fel a faceName
    /// </example>
    public class CustomFontResolver : IFontResolver
    {

        ///<summary>
        ///Meghíváskor ez a kód adja tovább a megfelelő font family-t a <c>GetFont()</c> függvénynek
        ///</summary>
        ///<param name="familyName">A font family neve, amit a főprogramban adunk meg</param>
        ///<param name="isBold">
        ///Tárolja, hogy a kért betűtípus vastag változatát kívánjuk-e használni.
        ///Meghíváskor a harmadik érték, <c>XFontStyleEx.Regular</c>/<c>XFontStyleEx.Bold</c>/<c>XFontStyleEx.BoldItalic</c>
        ///A program bool-ként adja ennek a függvénynek.
        ///</param>
        ///<param name="isItalic">
        ///Ugyanaz mint az előző, csupán azt tárolja, hogy a dőltet-e.
        /// </param>
        public FontResolverInfo ResolveTypeface(
            string familyName,
            bool isBold,
            bool isItalic
            )
        {
            //Debugra -> Console.WriteLine($"Searching for: {familyName} in typeFace");
            if (familyName.Equals("Times New Roman", StringComparison.OrdinalIgnoreCase))
            {
                if (isBold && isItalic) return new FontResolverInfo("TimesNewRoman-BoldItalic");

                if (isBold) return new FontResolverInfo("TimesNewRoman-Bold");

                if (isItalic) return new FontResolverInfo("TimesNewRoman-Italic");

                return new FontResolverInfo("TimesNewRoman-Regular");
            }

            if (familyName.Equals("Calibri", StringComparison.OrdinalIgnoreCase))
            {
                if (isBold) return new FontResolverInfo("Calibri-Bold");

                return new FontResolverInfo("Calibri-Regular");
            }
            throw new ArgumentException("There is no such font file found");
        }

//--------------------------------------------------------------------------------------------------------------------------------------------------

        ///<summary>
        ///Megkeresi a fájlt, ami az adott fonthoz kapcsolódik. Windows rendszereken ez mindig ugyanaz.
        ///</summary>
        ///<param name="faceName">A megadott font family neve</param>
        public byte[]? GetFont(string faceName)
        {
            //Debugra -> Console.WriteLine($"Searching for: {faceName}");

            return faceName switch
            {
                "TimesNewRoman-Regular" =>
                    File.ReadAllBytes(@"C:\Windows\Fonts\times.ttf"),

                "TimesNewRoman-Bold" =>
                    File.ReadAllBytes(@"C:\Windows\Fonts\timesbd.ttf"),

                "TimesNewRoman-Italic" =>
                    File.ReadAllBytes(@"C:\Windows\Fonts\timesi.ttf"),

                "TimesNewRoman-BoldItalic" =>
                    File.ReadAllBytes(@"C:\Windows\Fonts\timesbi.ttf"),

                "Calibri-Regular" =>
                    File.ReadAllBytes(@"C:\Windows\Fonts\calibri.ttf"),

                "Calibri-Bold" =>
                    File.ReadAllBytes(@"C:\Windows\Fonts\calibrib.ttf"),

                _ => throw new ArgumentException(faceName)

            };
        }
    }
}
