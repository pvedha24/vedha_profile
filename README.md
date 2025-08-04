# Vedha's Digital Stage - Personal Portfolio

Hi, I'm **Vedha Divya Sri P**, and this is my personal portfolio website — my digital stage 🎤 where I showcase my skills, projects, achievements, and professional journey.

> 🟢 **Live Website:** [vedha-profile.vercel.app](https://vedha-profile.vercel.app/)

I built this site to reflect both my personality and my technical capabilities using a modern, scalable tech stack. It's clean, responsive, and super easy to maintain and customize.

## Features

- **Interactive Hero Section**: Engaging introduction with animated background elements.
- **Dynamic Content**: All personal data (links, skills, projects, etc.) is managed in a single file for easy updates.
- **Component-Based Architecture**: Built with reusable React components.
- **Responsive Design**: Looks great on all devices, from mobile phones to desktop computers.
- **Subtle Animations**: Smooth, professional animations using Framer Motion.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (using the App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## Getting Started

Follow these steps to set up and run the project on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18.x or later recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js) or another package manager like Yarn or pnpm.

### 1. Set Up Your Project Folder

Create a new folder on your computer for this project and copy all the files from this project into it.

### 2. Install Dependencies

Open your terminal, navigate to your project folder, and run the following command to install all the necessary packages:

```bash
npm install
```

### 3. Run the Development Server

Once the installation is complete, start the local development server:

```bash
npm run dev
```

The application will now be running. You can view it in your browser at [http://localhost:9003](http://localhost:9003).

---

## Customizing Your Portfolio

All the personal data for the portfolio is centrally located in one file for easy editing. No need to dig through component files to change your information!

**File to Edit**: `src/lib/data.ts`

Open this file to update any of the following:

- **Personal Information**: Your name, title, and social media links (`professionalName`, `professionalTitle`, `githubLink`, etc.).
- **Education**: Your academic history.
- **Skills**: Your technical skills, categorized for clarity. You can add or remove skills and even change the icons (using icons from the `lucide-react` library).
- **Projects**: Your project showcase. Add titles, descriptions, tech stacks, and links.
- **Internships**: Your work experience and internship details.
- **Achievements**: Any awards or recognitions you want to highlight.

### Changing Your Photo

1.  Place your photo (e.g., `my-photo.jpg`) inside the `public/` folder at the root of the project.
2.  Open `src/components/sections/about.tsx`.
3.  Find the `<Image>` component and change the `src` attribute to the path of your new image (e.g., `src="/my-photo.jpg"`).

### Changing the Color Scheme

The website's color theme can be changed easily:

1.  Open `src/app/globals.css`.
2.  In the `:root` block, you will see CSS variables for colors like `--primary`, `--background`, and `--accent`.
3.  You can change the HSL values for these variables to match your preferred color palette.

---

## Deployment

This project is optimized for deployment on modern platforms that support Next.js. The `apphosting.yaml` file is pre-configured for easy deployment with **Firebase App Hosting**.

To deploy, you can follow the instructions for your hosting provider of choice, such as Vercel, Netlify, or Firebase App Hosting.

