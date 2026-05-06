import React from "react";
import { BrowserRouter, NavLink, Routes, Route } from "react-router-dom";
import Home from "./Component/Home";
import About from "./Component/About";
import Services, {
  ServicesOverview,
  WebDevelopment,
  AppDevelopment,
  UIUXDesign,
} from "./Component/Services";
import Contact from "./Component/Contact";
import Profile from "./Component/Profile";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <header className="app-header">
          <nav className="main-nav">
            <NavLink to="/home" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              Home
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              About
            </NavLink>
            <NavLink to="/services" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              Services
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              Contact
            </NavLink>
            <NavLink to="/profile" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              Profile
            </NavLink>
          </nav>
        </header>

        <main className="page-shell">
          <div className="content-wrapper">
            <Routes>
              <Route path="/home" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />}>
                <Route index element={<ServicesOverview />} />
                <Route path="web-development" element={<WebDevelopment />} />
                <Route path="app-development" element={<AppDevelopment />} />
                <Route path="ui-ux-design" element={<UIUXDesign />} />
              </Route>
              <Route path="/contact" element={<Contact />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/" element={<Home />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}
