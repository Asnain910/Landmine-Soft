# Landmine Soft Website

A modern, responsive, and professional company website for Landmine Soft, built with React, Tailwind CSS, and Framer Motion.

## Features

-   **Modern UI/UX**: Clean design with a professional color palette and typography.
-   **Responsive Design**: Fully optimized for mobile, tablet, and desktop devices.
-   **Page Transitions**: Smooth animations between pages using Framer Motion.
-   **Reusable Components**: Modular architecture with reusable UI components (Buttons, Inputs, Cards).
-   **Interactive Elements**: Hover effects, mobile menu, and dynamic content rendering.

## Pages Implemented

1.  **Home Page**: Hero section, Services overview, Why Choose Us, Technologies, Testimonials, CTA.
2.  **About Us**: Mission, Vision, Team, Core Values.
3.  **Services**: Detailed list of services with icons and descriptions.
4.  **Contact Us**: Contact form (UI), company info, and map placeholder.
5.  **Careers**: Company culture, benefits, and open job positions.
6.  **Login & Register**: Authentication forms with modern styling.

## Tech Stack

-   **Frontend Framework**: React.js (Vite)
-   **Styling**: Tailwind CSS
-   **Routing**: React Router DOM
-   **Icons**: Lucide React
-   **Animations**: Framer Motion
-   **Utilities**: clsx, tailwind-merge

## Getting Started

### Prerequisites

-   Node.js (v14 or higher)
-   npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/landmine-soft.git
    ```
2.  Navigate to the project directory:
    ```bash
    cd Landminesoft
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```

### Running the Project

Start the development server:

```bash
npm run dev
```

Open your browser and visit `http://localhost:5173` (or the port shown in the terminal).

## Project Structure

```
src/
├── assets/          # Static assets
├── components/      # Reusable components
│   ├── layout/      # Navbar, Footer, PageTransition
│   ├── ui/          # Button, etc.
│   └── sections/    # Page-specific sections
├── pages/           # Page components (Home, About, etc.)
├── styles/          # Global styles (Tailwind config)
├── App.jsx          # Main application component with routing
└── main.jsx         # Entry point
```

## License

This project is for educational purposes as part of the Landmine Soft internship assignment.
