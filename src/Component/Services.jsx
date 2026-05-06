import React from "react";
import { NavLink, Outlet } from "react-router-dom";

export function ServicesOverview() {
  return (
    <div>
      <h2>Our Services</h2>
      <p>We offer web development, app development, and UI/UX design.</p>
    </div>
  );
}

export function WebDevelopment() {
  return (
    <div>
      <h2>Web Development</h2>
      <p>
        We create modern, responsive websites that deliver exceptional user experiences.
        Our web development services include custom website design, e-commerce solutions,
        content management systems, and web application development.
      </p>
      <h3>Technologies We Use:</h3>
      <p>HTML5, CSS3, JavaScript, React, Node.js, Express, MongoDB, PostgreSQL, AWS, Docker</p>
    </div>
  );
}

export function AppDevelopment() {
  return (
    <div>
      <h2>App Development</h2>
      <p>
        We develop innovative mobile and desktop applications that solve real-world problems.
        Our app development process focuses on user-centered design, performance, and scalability
        to create applications that users love to use.
      </p>
      <h3>Mobile App Development:</h3>
      <ul>
        <li><strong>iOS Development:</strong> Native Swift/Objective-C applications</li>
        <li><strong>Android Development:</strong> Native Kotlin/Java applications</li>
        <li><strong>Cross-Platform:</strong> React Native, Flutter applications</li>
        <li><strong>Hybrid Apps:</strong> Cordova, Ionic framework solutions</li>
      </ul>
      <h3>Technologies:</h3>
      <p>React Native, Flutter, Swift, Kotlin, Java, .NET, Electron, Firebase, SQLite</p>
    </div>
  );
}


export default function Services() {
  return (
    <div>
      <h1>Services</h1>
      <div className="services-layout">
        <nav className="services-nav">
          <NavLink to="/services" end className={({ isActive }) => (isActive ? "service-link active" : "service-link")}>
            Overview
          </NavLink>
          <NavLink to="web-development" className={({ isActive }) => (isActive ? "service-link active" : "service-link")}>
            Web Development
          </NavLink>
          <NavLink to="app-development" className={({ isActive }) => (isActive ? "service-link active" : "service-link")}>
            App Development
          </NavLink>
          
        </nav>
        <div className="services-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
