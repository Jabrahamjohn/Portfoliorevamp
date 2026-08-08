import os
import pymupdf  # PyMuPDF

# Paths to source PDFs provided in prompt/session
PDF1_PATH = r"C:\Users\lenovo\.gemini\antigravity-ide\brain\c334b7ce-b0cd-4082-9d40-b3669f853e2a\media__1786176865603.pdf"
PDF2_PATH = r"C:\Users\lenovo\.gemini\antigravity-ide\brain\c334b7ce-b0cd-4082-9d40-b3669f853e2a\media__1786176865720.pdf"

OUT_PDF_DIR = r"C:\Users\lenovo\AJ\Portfoliorevamp\public\certificates"
OUT_IMG_DIR = r"C:\Users\lenovo\AJ\Portfoliorevamp\public\certificates\previews"

os.makedirs(OUT_PDF_DIR, exist_ok=True)
os.makedirs(OUT_IMG_DIR, exist_ok=True)

# Mapping of target certificate filename to list of (source_pdf, zero_indexed_pages)
CERTIFICATE_SPECS = [
    {
        "filename": "rotary-develop-a-speech.pdf",
        "preview_name": "rotary-develop-a-speech.png",
        "source": PDF1_PATH,
        "pages": [0],
    },
    {
        "filename": "alx-software-engineering-backend.pdf",
        "preview_name": "alx-software-engineering-backend.png",
        "source": PDF2_PATH,
        "pages": [0],
    },
    {
        "filename": "alx-ai-starter-kit.pdf",
        "preview_name": "alx-ai-starter-kit.png",
        "source": PDF2_PATH,
        "pages": [1],
    },
    {
        "filename": "cybershujaa-ec-council-ethical-hacking.pdf",
        "preview_name": "cybershujaa-ec-council-ethical-hacking.png",
        "source": PDF2_PATH,
        "pages": [2],
    },
    {
        "filename": "alx-virtual-assistant.pdf",
        "preview_name": "alx-virtual-assistant.png",
        "source": PDF2_PATH,
        "pages": [3, 4],  # Certificate (p4) + Validation details (p5)
    },
    {
        "filename": "cisco-ccnav7-introduction-to-networks.pdf",
        "preview_name": "cisco-ccnav7-introduction-to-networks.png",
        "source": PDF2_PATH,
        "pages": [5, 18],  # Cert (p6) + Congratulatory Letter (p19)
    },
    {
        "filename": "cisco-ethical-hacker.pdf",
        "preview_name": "cisco-ethical-hacker.png",
        "source": PDF2_PATH,
        "pages": [7],  # Page 8
    },
    {
        "filename": "cisco-network-defense.pdf",
        "preview_name": "cisco-network-defense.png",
        "source": PDF2_PATH,
        "pages": [8],  # Page 9
    },
    {
        "filename": "cisco-discovering-entrepreneurship.pdf",
        "preview_name": "cisco-discovering-entrepreneurship.png",
        "source": PDF2_PATH,
        "pages": [6],  # Page 7
    },
    {
        "filename": "ndg-linux-unhatched.pdf",
        "preview_name": "ndg-linux-unhatched.png",
        "source": PDF2_PATH,
        "pages": [10],  # Page 11
    },
    {
        "filename": "moh-health-information-systems-security.pdf",
        "preview_name": "moh-health-information-systems-security.png",
        "source": PDF2_PATH,
        "pages": [9],  # Page 10
    },
    {
        "filename": "alx-se-volunteer-peer-reviewer.pdf",
        "preview_name": "alx-se-volunteer-peer-reviewer.png",
        "source": PDF2_PATH,
        "pages": [15, 16],  # Pages 16 & 17
    },
    {
        "filename": "sgs-kenya-it-attachment-confirmation.pdf",
        "preview_name": "sgs-kenya-it-attachment-confirmation.png",
        "source": PDF2_PATH,
        "pages": [17],  # Page 18
    },
    {
        "filename": "kcse-secondary-education-certificate.pdf",
        "preview_name": "kcse-secondary-education-certificate.png",
        "source": PDF2_PATH,
        "pages": [11, 12],  # Certificate (p12) + Result slip (p13)
    },
    {
        "filename": "kcpe-primary-education-certificate.pdf",
        "preview_name": "kcpe-primary-education-certificate.png",
        "source": PDF2_PATH,
        "pages": [13, 14],  # Certificate (p14) + Result slip (p15)
    },
]

print("Starting PDF unmerging process...")

for spec in CERTIFICATE_SPECS:
    src_doc = pymupdf.open(spec["source"])
    new_doc = pymupdf.open()

    for p in spec["pages"]:
        new_doc.insert_pdf(src_doc, from_page=p, to_page=p)

    # Save output PDF
    out_pdf_path = os.path.join(OUT_PDF_DIR, spec["filename"])
    new_doc.save(out_pdf_path)
    new_doc.close()
    src_doc.close()

    # Render first page as high resolution PNG preview (150 DPI)
    render_doc = pymupdf.open(out_pdf_path)
    first_page = render_doc[0]
    pix = first_page.get_pixmap(dpi=150)
    out_img_path = os.path.join(OUT_IMG_DIR, spec["preview_name"])
    pix.save(out_img_path)
    render_doc.close()

    print(f"Successfully generated: {spec['filename']} and preview {spec['preview_name']}")

print("All 15 certificates unmerged and previews generated successfully!")
