export default function About() {
  return (
    <section className="page-container">
      <h1>About Bade Weather Tell</h1>
      <p>Bade Weather Tell is a client-side Single Page Application built with React, React Router, and the Open-Meteo REST API.</p>
      <div className="info-card">
        <h2>Technology Stack</h2>
        <ul>
          <li><strong>React & Vite:</strong> Component-based UI architecture and fast bundling.</li>
          <li><strong>React Router DOM:</strong> Client-side routing without full-page reloads.</li>
          <li><strong>Open-Meteo REST API:</strong> Real-time weather data fetched asynchronously via useEffect.</li>
          <li><strong>Local Storage:</strong> Persists temperature unit and dark/light theme settings.</li>
        </ul>
      </div>
    </section>
  );
}
