# Digital Marketing Website Template

Welcome to the Digital Marketing Website Template repository! This project is a comprehensive digital marketing website template designed to showcase various services and strategies for effective online marketing.

## Table of Contents

- [Digital Marketing Website Template](#digital-marketing-website-template)
  - [Table of Contents](#table-of-contents)
  - [Features](#features)
  - [Technologies Used](#technologies-used)
  - [Installation](#installation)
  - [Project Structure](#project-structure)

## Features

- **Responsive Design**: Optimized for all devices including mobile, tablet, and desktop.
- **Service Sections**: Detailed information about different digital marketing services offered.
<!-- - **Blog**: A blog section to share articles and insights on digital marketing trends. -->
- **Contact Form**: Easy-to-use contact form for potential clients to reach out.
<!-- - **SEO Optimized**: Designed with best practices for search engine optimization. -->
- **Modern UI**: Clean and professional user interface using modern web technologies.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Tailwind CSS
- React
- Gsap
<!-- - [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/) -->

## Installation

To get a local copy up & running, follow these simple steps:

1. **Clone the repository:**
   ```sh
   git clone https://github.com/KumarRahul01/Marketing-Website.git

2. **Navigate to the project directory:**
    ```sh
    cd digital-marketing-website
  
3. **Install dependencies:**
   ```sh
   npm install

4. **To run:**
   ```sh
   npm run dev

Open your browser and go to http://localhost:5173/Marketing-Website/ to see the website in action.


## Project Structure

Imports use the `@` alias for `src/` (e.g. `@/components/layout/NavBar`). Files in the same folder use `./`.

```text
src/
├── main.jsx, App.jsx, index.css     # entry point + global styles
├── routes/
│   └── Routings.jsx                 # every URL -> page mapping
├── data/
│   ├── caseStudiesData.js           # case studies data and lookup helper
│   ├── portfolioData.js             # portfolio showcase items and categories
│   └── servicesData.js              # services content (used by Services, Footer, Contact, detail pages)
├── assets/                          # active visual assets: brand, graphics, clients, portfolio, team
├── components/                      # shared across pages
│   ├── effects/                     # custom cursor
│   ├── floating-contact/            # floating WhatsApp/Messenger/Instagram widget
│   ├── layout/                      # NavBar, Footer, Newsletter, PageLayout, Section
│   ├── sections/                    # CtaBanner, faq/
│   └── ui/                          # Accordian, SectionHeading
└── pages/                           # active page components
    ├── home/       Home.jsx          + sections/ (Hero, Results, AboutPreview, Industries, WorkProcess, Testimonials)
    ├── about/      AboutPage.jsx
    ├── services/   ServicesPage.jsx, ServiceDetailPage.jsx + sections/ (Services)
    ├── portfolio/  PortfolioPage.jsx, CaseStudiesPage.jsx, CaseStudyDetailPage.jsx + sections/ (Portfolio)
    └── contact/    ContactPage.jsx   + sections/ (Contact)
```
