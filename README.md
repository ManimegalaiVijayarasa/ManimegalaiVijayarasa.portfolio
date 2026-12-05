# Manimegalai Vijayarasa — Personal Portfolio

A custom, zero-dependency, responsive engineering portfolio and printable CV built from your curriculum vitae.

## Highlights
- **Single Source of Truth (`scripts/data.js`)**: Update projects, skills, GPA, certifications, or contact links in one file—`index.html` updates automatically.
- **Interactive Skills ↔ Projects Matrix**: Clicking a linked technology pill (e.g. `React Native`, `Node.js`, `Firebase`, `C#`) filters the projects where that technology was used.
- **Project Case Study Modals**: Detailed breakdown of features, course codes (`IT3162`, `IT3133`, `IT2212`, `IT2143`), and tech stacks with custom SVG architectural previews.
- **Recruiter Command Palette (`Ctrl+K` / `Cmd+K`)**: Instant keyboard navigation, one-click email/phone copy, theme toggle, and project inspection.
- **Dark & Light Themes**: Persisted automatically in `localStorage`.
- **Original PDF CV (`assets/Manimegalai_Vijayarasa_CV.pdf`)**: Linked directly from the header, hero, and Quick Jump palette.

## Preview Locally
You can double-click `index.html` directly in Windows File Explorer, or run a local server:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Free Deployment Options
1. **GitHub Pages**: Push this folder to a GitHub repository (`username.github.io`) and enable **Settings → Pages → Deploy from branch (`main`)**.
2. **Netlify / Vercel / Cloudflare Pages**: Drag and drop the `manimegalai-portfolio` folder directly into Netlify Drop or connect your Git repository—no build command needed.
