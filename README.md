# German VPD Calculator

A modern React + Vite web app to estimate German grade conversion using the modified Bavarian formula, with bilingual grade labels and a downloadable PDF report.

## Preview

![German VPD Calculator - Main View](img/s1.png)

## Screenshot Gallery

![Calculator View](img/s2.png)
![Grade Details View](img/s3.png)
![Guide View](img/s4.png)
![Documents and FAQ View](img/s5.png)

## Features

- German grade conversion using the modified Bavarian formula
- Bilingual grade naming (German / English), for example:
  - Sehr Gut / Excellent
  - Gut / Good
  - Befriedigend / Satisfactory
  - Ausreichend / Sufficient
  - Mangelhaft / Deficient
- Bangla mode toggle for additional HSC-based context
- Live assessment panel with grade indicator
- PDF report download with:
  - Input values
  - Converted results
  - Formula
  - Disclaimer
  - Footer attribution
- Input placeholders and improved refresh behavior for form fields
- Responsive, modern UI

## Tech Stack

- React 18
- Vite 7
- Tailwind (CDN in HTML)
- jsPDF
- lucide-react

## Formula Used

The app applies this conversion formula:

`G = 1 + 3 * ((Nmax - Nd) / (Nmax - Nmin))`

Where:

- `G` = German grade
- `Nd` = your obtained grade
- `Nmax` = maximum possible grade
- `Nmin` = minimum passing grade

## Project Structure

```text
.
|-- app.jsx
|-- main.jsx
|-- index.html
|-- package.json
|-- public/
|   `-- favicon.svg
|-- img/
|   |-- s1.png
|   |-- s2.png
|   |-- s3.png
|   |-- s4.png
|   `-- s5.png
`-- dist/
```

## Getting Started

### 1. Prerequisites

- Node.js 18+
- npm 9+

### 2. Install dependencies

```bash
npm install
```

### 3. Run in development

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

### 5. Preview production build

```bash
npm run preview
```

## Deploying

### Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Framework preset: Vite (auto-detected).
4. Build command: `npm run build`
5. Output directory: `dist`

## Notes

- The PDF output avoids unsupported glyph issues by using safe text and a drawn heart icon in the footer.
- If you update UI labels, keep PDF labels in sync for consistency.

## License

This project is for educational and personal use.
