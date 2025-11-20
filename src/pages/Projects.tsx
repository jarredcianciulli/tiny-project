import { Link } from 'react-router-dom';

function Projects() {
  const projects = [
    "SFTP Export Engine (Payroll Distribution Engine)",
    // Add more projects here as they're created
  ];

  // Reverse to show newest first (descending order)
  const reversedProjects = [...projects].reverse();

  return (
    <main>
      <article>
        <h1>Projects</h1>
        
        <ol reversed>
          {reversedProjects.map((project, index) => (
            <li key={index}>
              <Link to="/guides">{project}</Link>
            </li>
          ))}
        </ol>
      </article>
    </main>
  );
}

export default Projects;


