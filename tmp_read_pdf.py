import PyPDF2

def extract_pages(filepath, start_page, end_page, outfile):
    try:
        with open(filepath, 'rb') as file:
            reader = PyPDF2.PdfReader(file)
            num_pages = len(reader.pages)
            
            with open(outfile, 'w', encoding='utf-8') as out:
                for i in range(start_page, min(end_page, num_pages)):
                    text = reader.pages[i].extract_text()
                    if text:
                        out.write(f"\n\n--- PAGE {i+1} ---\n\n")
                        out.write(text)
                        
        print(f"Successfully extracted pages {start_page} to {end_page} to {outfile}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    extract_pages(r"c:\Users\47940\OneDrive - OsloMet\Skrivebord\mineProsjekter\Nabawi\The sealed nectar\English_ArRaheeq_AlMakhtum_THE_SEALED_NECTAR.pdf", 14, 40, "pdf_extract2.txt")
