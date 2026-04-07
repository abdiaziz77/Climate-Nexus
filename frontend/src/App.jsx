import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './App.css';

// Import Pages
import Home from './pages/Home';
import About from './pages/About';
import Blogs from './pages/Blogs';
import ClimateData from './pages/ClimateData';
import Contacts from './pages/Contacts';
import Donate from './pages/Donate';
import InteractiveMap from './pages/InteractiveMap';
import Projects from './pages/Projects';
import Volunteer from './pages/Volunteer';

// Import Components
import Navbar from './components/Navbar';

// Import Dashboard Components
import Dashboard from './Dashboard/Dashboard';
import BlogPosts from './Dashboard/BlogPosts';
import ContactsDashboard from './Dashboard/Contacts';
import Donations from './Dashboard/Donations';
import ProjectsManagements from './Dashboard/ProjectsManagements';
import UserManagements from './Dashboard/UserManagements';
import Volunteers from './Dashboard/Volunteers';

// Layout component to conditionally show Navbar
function AppLayout() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');
  
  return (
    <div className="App">
      {!isDashboard && <Navbar />}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/climate-data" element={<ClimateData />} />
        <Route path="/contact" element={<Contacts />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/map" element={<InteractiveMap />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/volunteer" element={<Volunteer />} />

        {/* Dashboard Routes - Protected Admin Area */}
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<Navigate to="overview" replace />} />
          <Route path="overview" element={<div>Dashboard Overview</div>} />
          <Route path="blog-posts" element={<BlogPosts />} />
          <Route path="contacts" element={<ContactsDashboard />} />
          <Route path="donations" element={<Donations />} />
          <Route path="projects" element={<ProjectsManagements />} />
          <Route path="users" element={<UserManagements />} />
          <Route path="volunteers" element={<Volunteers />} />
        </Route>

        {/* 404 Route */}
        <Route path="*" element={<div>404 - Page Not Found</div>} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;