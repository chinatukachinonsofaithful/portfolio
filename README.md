# Chinonso Faithful Chinatuka — Portfolio

A clean, mobile-first personal portfolio built with React 18, Tailwind CSS v4, and EmailJS. Showcases my projects, skills, and provides a working contact form.

## 🚀 Live Demo

[View Portfolio](https://chinonsofaithfulchinatuka.vercel.app/) ← replace with your actual Vercel URL

---

## 🛠️ Built With

- **React 18** — Functional components + hooks
- **Vite** — Build tool and dev server
- **Tailwind CSS v4** — Utility-first styling
- **EmailJS** — Contact form email delivery
- **Font Awesome 6** — Icons
- **CSS Animations** — No animation libraries, pure CSS keyframes + IntersectionObserver

---

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── logo.png
│   ├── portrait-hero.png
│   ├── portrait-about.png
│   └── chinonso-cv.pdf
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── CV.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   ├── projects.js
│   │   ├── skills.js
│   │   └── links.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

---

## ✨ Features

- Mobile-first, fully responsive layout
- Sticky navbar with hamburger menu on mobile
- Dynamic rotating headline in Hero section
- Projects and Skills driven entirely from JS arrays — add or remove entries and the UI updates automatically
- Scroll-triggered animations using IntersectionObserver — no libraries
- Working contact form via EmailJS
- CV download button
- Dynamic copyright year in Footer

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/chinatukachinonsofaithful/portfolio.git
cd portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root:

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Get these values from [emailjs.com](https://www.emailjs.com).

### 4. Add your assets

Place these files in the `public/` folder:

- `logo.png`
- `portrait-hero.png`
- `portrait-about.png`
- `chinonso-cv.pdf`

### 5. Run the dev server

```bash
npm run dev
```

---

## 📦 Deployment

This portfolio is deployed on **Vercel**. To deploy your own:

1. Push to GitHub
2. Import the repo on [vercel.com](https://vercel.com)
3. Add your environment variables in Vercel project settings
4. Deploy!

---

## 🔧 Customization

### Adding a Project

Open `src/data/projects.js` and add a new object to the array:

```js
{
  id: 4,
  title: "Project Name",
  subtitle: "Short Description",
  description: "Full description of the project.",
  tags: ["React", "Node.js"],
  live: "https://yourproject.com",
  github: "https://github.com/yourusername/yourproject",
}
```

### Adding a Skill Category

Open `src/data/skills.js` and add a new object:

```js
{
  category: "Category Name",
  icon: "fa-solid fa-icon-name",
  items: ["Skill 1", "Skill 2", "Skill 3"],
}
```

---

## 📬 Contact

- **Email:** chinatukachinonsofaithful@gmail.com
- **GitHub:** [github.com/chinatukachinonsofaithful](https://github.com/chinatukachinonsofaithful)
- **LinkedIn:** [linkedin.com/in/chinatukachinonsofaithful](https://www.linkedin.com/in/chinatukachinonsofaithful/)
- **X:** [x.com/chinonsochinatu](https://x.com/chinonsochinatu)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
