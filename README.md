# 🍭 Sweet Success Studios – Freelance Digital Delights

[![Made with Love](https://img.shields.io/badge/Made%20with-❤️-red)](https://github.com/affan675)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

> **A whimsical, candy‑themed portfolio website for a freelance web designer.**  
> Fully responsive, accessible, and ready to impress your clients.

---

## 🌟 Features

- 🎨 **Day/Night Theme** – Toggle between a bright “candy land” and a dark “chocolate” mode. User preference is saved in `localStorage`.
- 📱 **Fully Responsive** – Works flawlessly on desktops, tablets, and mobile devices (with a hamburger menu for small screens).
- ♿ **Accessible** – Skip link, ARIA attributes, proper focus indicators, and high contrast where needed.
- ✨ **Scroll‑Reveal Animations** – Elements fade and slide up as you scroll, with a smooth staggered effect.
- 🍬 **Interactive Service Cards** – Hover effects with playful glows and bouncy transforms.
- 📬 **Contact Form** – Integrated with [Formspree](https://formspree.io) (easy to replace with your own backend).
- 🖨️ **Print‑Friendly Styles** – Clean layout for printing.
- ⚡ **Performance Optimized** – Lazy‑loaded images, minimal JavaScript, and efficient CSS.
- 🔍 **SEO & Social Ready** – Meta descriptions, Open Graph tags, and canonical URL included.

---

## 🛠️ Tech Stack

- **HTML5** – Semantic markup.
- **CSS3** – Custom properties (CSS variables) for theming, Flexbox, Grid, and animations.
- **JavaScript (Vanilla)** – Theme toggle, hamburger menu, scroll reveal, and dynamic footer year.
- **Google Fonts** – *Fredoka One* (headings) and *Open Sans* (body).
- **Unsplash** – High‑quality, royalty‑free background image.

---

## 📦 Installation & Setup

1. **Clone the repository** (or download the ZIP):
   ```bash
   git clone https://github.com/affan675/sweet-success-studios.git
   cd sweet-success-studios
   ```

2. **Open the project** – Simply open `index.html` in your favourite browser. No build tools or server required (though a local server is recommended for best performance).

3. **Optional** – If you want to test the contact form, replace the Formspree endpoint in `index.html` with your own:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
   Get a free Formspree endpoint at [formspree.io](https://formspree.io).

---

## 🚀 Usage

- **Navigate** – Use the sticky header to jump to sections.
- **Toggle Theme** – Click the 🌙/☀️ button in the header.
- **Mobile** – Tap the hamburger (☰) to open/close the navigation.
- **Contact** – Fill out the form; messages will be sent to your configured email.

---

## 🎨 Customization

### Colors & Theming
All theme colours are controlled by CSS variables in `style.css`. You can adjust:
- `--bg-primary`, `--text-primary`, `--accent-pink`, etc.
- Day and night variants are defined under `body[data-theme="day"]` and `body[data-theme="night"]`.

### Content
- Edit the HTML in `index.html` to change text, images, or sections.
- Replace the hero background gradient or overlay as needed.

### Logo & Branding
- The site logo uses a playful font and colour; you can replace it with your own SVG or text.

### Animations
- Scroll‑reveal delays and transition durations are set in `script.js` and `style.css`. Adjust to your taste.

---

## 📁 Project Structure

```
sweet-success-studios/
├── index.html          # Main HTML file
├── style.css           # Base styles & theming
├── responsive.css      # Media queries & print styles
├── script.js           # Theme toggle, hamburger, scroll reveal, year
└── README.md           # This file
```

---

## 🌐 Deployment

Deploy this static site anywhere:

- **Netlify** – Drag‑and‑drop or connect your GitHub repo.
- **Vercel** – Same ease.
- **GitHub Pages** – Push to a `gh-pages` branch.
- **Any static hosting** – Upload the files to your favourite host.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!  
Feel free to check the [issues page](https://github.com/affan675/sweet-success-studios/issues).

1. Fork the project.
2. Create your feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m 'Add some amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 📬 Contact

**Affan Adil** – Freelance Web Designer & Developer

- ✉️ [affanadil119@gmail.com](mailto:affanadil119@gmail.com)
- 🐙 [GitHub](https://github.com/affan675)
- 💼 [LinkedIn](https://linkedin.com/in/affanadil) (optional)

---

## 🙏 Acknowledgements

- [Unsplash](https://unsplash.com) for the beautiful imagery.
- [Google Fonts](https://fonts.google.com) for the typography.
- [Formspree](https://formspree.io) for the hassle‑free form handling.
- All the lovely open‑source projects that make the web sweeter.

---

> Made with 🍬 and ☕ by [Affan Adil](https://github.com/affan675) – because the internet deserves more sweetness.

