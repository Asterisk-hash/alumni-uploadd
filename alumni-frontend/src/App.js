import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ManageAlumni from './pages/ManageAlumni';
import EditAlumni from './pages/EditAlumni';
import ManageStudents from './pages/ManageStudents';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/alumni" element={<ManageAlumni />} />
        <Route path="/admin/alumni/edit/:id" element={<EditAlumni />} />
        <Route path="/admin/students" element={<ManageStudents />} />
      </Routes>
    </Router>
  );
}

export default App;