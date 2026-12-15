# Third-party software and data

This project uses React, Vite, Tailwind CSS, Lucide, Recharts, react-pdf/PDF.js, JSZip, Google GenAI SDK, FastAPI, ESPEI, PyCalphad and scientific Python packages. Consult their upstream distributions for license texts and attribution requirements.

`backend_logic.py` and `pduq_core.py` contain plotting and analysis helpers. The supplied source does not include a complete provenance record. Before assigning a project-wide license, review adapted upstream portions and retain their required notices.

## SGTE Unary Database

The original local `public/sgte.tdb` identifies itself as SGTE Unary Database v5.0, dated 2 June 2009. It is excluded from publication because redistribution terms were not supplied. Obtain an appropriately licensed copy separately if needed for local TDB extraction.

## External browser resources

The existing application uses Plotly from its CDN, PDF.js workers from unpkg and Google Fonts. Browser access to these resources may be necessary for the corresponding features.
