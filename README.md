# Javlonbek Amirkulov - Portfolio

Professional portfolio website for Javlonbek Amirkulov, a Junior Web Developer specializing in React, AI integration, and modern web technologies.

## 🚀 Features

- **Interactive AI Demo:** Integrated with Google's Gemini API to demonstrate AI capabilities directly within the portfolio.
- **Modern UI/UX:** Built with React and Tailwind CSS for a responsive and clean design.
- **Project Showcase:** Highlights of recent projects and skills.
- **Contact Section:** Easy way for potential employers or collaborators to get in touch.

## 🛠️ Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **AI Integration:** Google GenAI SDK (Gemini)

## 📋 Prerequisites

Before you begin, ensure you have met the following requirements:

- **Node.js:** v18 or higher installed on your machine.
- **Gemini API Key:** You need an API key from Google AI Studio to use the AI features. Get it [here](https://aistudio.google.com/app/apikey).

## ⚙️ Installation

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd javlonbek-amirkulov-portfolio
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**

    Create a `.env.local` file in the root directory and add your Gemini API key:

    ```env
    GEMINI_API_KEY=your_actual_api_key_here
    ```

## 🏃‍♂️ Running the Project

To start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or the port shown in your terminal) to view the application in your browser.

## 📦 Building for Production

To build the project for production:

```bash
npm run build
```

This will create a `dist` folder with the optimized production build.

You can preview the production build locally using:

```bash
npm run preview
```

## 📂 Project Structure

- `src/components`: Reusable UI components (Header, Hero, About, etc.)
- `src/services`: Service integration files (e.g., `geminiService.ts`)
- `src/App.tsx`: Main application component
- `src/index.tsx`: Entry point

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request
