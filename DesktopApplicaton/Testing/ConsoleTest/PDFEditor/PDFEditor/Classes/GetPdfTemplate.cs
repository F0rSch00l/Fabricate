using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using PdfSharp;
using PdfSharp.Pdf;
using PdfSharp.Pdf.IO;


namespace PDFEditor.Classes
{
    internal class PdfTemplate
    {
        string filePath;

        public string FilePath { get => filePath; set => filePath = (value != string.Empty
                ? value
                : throw new InvalidDataException("Helytelen elérési útvonal!")
                );
        }

        PdfDocument pdfDocument;

        public PdfTemplate()
        {

        }

        public PdfTemplate(string _filePath)
        {
            this.filePath = _filePath;
            this.pdfDocument = PdfReader.Open(filePath, PdfDocumentOpenMode.Modify);
        }

        public void getAllContent()
        {

        }
    }
}
