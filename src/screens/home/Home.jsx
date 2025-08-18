import React from 'react';
import './Home.css';

export default function Home() {
  return (
    <main className="container text-center my-5">
      <h1>Welcome to HealthNote</h1>
      <p className="lead">Book Lab Tests with Doctor’s Note</p>
      <div className="d-flex justify-content-center gap-3">
        <a href="/login" className="btn btn-primary">Login</a>
        <a href="/register" className="btn btn-outline-primary">Register</a>
      </div>
    </main>
  );
}
