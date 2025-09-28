import React from 'react';
import {  Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Editor from './pages/Editor';
import Retrieve from './pages/Retrieve';

const PrivateRoute = ({ children }) => {
const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" replace />;
};

export default function App() {
  return (
   
      <Routes>
      <Route path="/" element={<Navigate to="/editor" replace />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/editor" element={
    <PrivateRoute><Editor/></PrivateRoute>
        } />
      <Route path="/retrieve" element={<Retrieve/>} />
      <Route path="/retrieve/:code" element={<Retrieve/>} />
    </Routes>
   
  );
}
