import { Link } from 'react-router-dom';

function Home() {
  return (
    <main>
      <article>
        <section>
          <p>Hello, I'm Jarred. I'm a full stack developer specializing in integration platforms (iPaaS), payroll systems, and HRIS implementations.</p>
          
          <p>Probably like you, I'm that person who is constantly coming up with lots of little project ideas. Whether that be ideas for apps, integrations, automation tools, or business solutions; whatever. I have them all stored on a list, and I know you probably have one of those lists too.</p>
          
          <p>The problem is I never seem to get round to completing them, or even starting them for that matter. The list just grows bigger and bigger.</p>
          
          <p>Not completing any of these ideas comes with a few problems:</p>
          
          <ul>
            <li>The list grows bigger and more daunting</li>
            <li>I feel like a failure because I'm not completing anything</li>
            <li>Missing out on exploring cool ideas with massive potential</li>
          </ul>
          
          <p>The goal of this website is to try and explore as many of these ideas as I can. I'm positioning myself as an expert in <strong>iPaaS (Integration Platform as a Service)</strong>, <strong>payroll integrations</strong>, and <strong>HRIS systems</strong>. Each project I build demonstrates real-world expertise in these domains - from complex data transformations to multi-provider payroll distribution engines.</p>
          
          <p>You can check up on my progress on my <Link to="/projects">projects page</Link>.</p>
        </section>
        
        <section>
          <p><em>This website was inspired by <a href="https://tinyprojects.dev" target="_blank" rel="noopener noreferrer">Tiny Projects</a>. I heard about their website through a friend and loved the concept of showcasing small, focused projects that demonstrate real expertise.</em></p>
        </section>
      </article>
    </main>
  );
}

export default Home;


