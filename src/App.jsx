import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";
import { ThemeProvider } from "./context/ThemeContext";
import { ContactsProvider } from "./context/ContactsContext";

function App() {
  return (
    <ThemeProvider>
      <ContactsProvider>
        <div className="min-h-screen bg-white dark:bg-slate-950">
          <Navbar />
          <div className="flex pt-16 min-h-screen">
            <Sidebar />
            <main className="flex-1 overflow-x-hidden">
              <Outlet />
            </main>
          </div>
        </div>
      </ContactsProvider>
    </ThemeProvider>
  );
}

export default App;
