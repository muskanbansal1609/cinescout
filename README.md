# 🎬 CINESCOUT

A dynamic, fully responsive web application designed for exploring and discovering movies and web shows in real time. Built from scratch using modern React patterns, the app integrates with The Movie Database (TMDB) API to deliver an immersive, cinematic browsing experience.

Live: https://cine-scout.netlify.app/

---

## 🚀 Key Features

- **Real-time Data Fetching:** Seamlessly integrates with the TMDB API using **Axios** to fetch up-to-date movie details, trending shows, and metadata.
- **Global State Management:** Uses **Redux** for predictable state management across components (e.g., managing user preferences, search states, or cached data).
- **Custom Hooks Architecture:** Built with reusability in mind, utilizing custom React hooks to isolate data-fetching logic and keep components clean.
- **Fully Responsive Design:** A mobile-first, fluid layout that looks stunning on desktops, tablets, and smartphones.
- **Modern UI Components:** Leverages popular React libraries to create smooth transitions, skeleton loaders, and interactive carousels.

---

## 🛠️ Tech Stack

| Layer                  | Technology                                        |
| :--------------------- | :------------------------------------------------ |
| **Frontend Framework** | React.js (Custom Hooks Architecture)              |
| **State Management**   | Redux / Redux Toolkit                             |
| **API Client**         | Axios                                             |
| **Data Source**        | TMDB (The Movie Database) API                     |
| **Styling**            | _[e.g., Tailwind CSS / Styled Components / Sass]_ |

---

## 📦 Installation & Setup

Follow these steps to get a local copy of the project up and running.

### 1. Clone the repository

```bash
git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
cd your-repo-name
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a .env file in the root directory and add your TMDB API credentials: REACT_APP_TMDB_API_KEY=your_api_key_here

### 4. Start the development server

```bash
npm run preview
```
