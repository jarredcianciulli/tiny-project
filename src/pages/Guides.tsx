function Guides() {
  return (
    <main>
      <article>
        <h1>Guides</h1>
        
        <section>
          <h2>SFTP Export Engine (Payroll Distribution Engine)</h2>
          
          <p>This project is a high-fidelity simulation of an onboarding platform's core integration engine. It demonstrates the "one-to-many" transformation logic required to take a single, complex "source of truth" new-hire file and distribute that data to multiple downstream payroll providers (e.g., ADP, QuickBooks), each with its own unique file format, data schema, and business logic.</p>
          
          <p>Built using <strong>Node.js</strong>, <strong>React</strong>, <strong>TypeScript</strong>, and <strong>Vite</strong> to demonstrate advanced domain expertise in payroll, benefits, and compliance integrations.</p>
          
          <h3>Core Features Demonstrated</h3>
          
          <ul>
            <li><strong>Complex Data Mapping:</strong> Takes a single multi-record format CSV file (HDR/DET/FTR structure) with 82 fields per detail record and transforms it into two completely different provider-specific schemas.</li>
            <li><strong>Data Transformations:</strong> Handles conversions like annual salary to per-paycheck rate, code mapping (e.g., "Married" → "M" for ADP, but "Married" → "married_filing_jointly" for QuickBooks), and complex field combinations.</li>
            <li><strong>Full-Scope Payroll Data:</strong> Comprehensive handling of employee identity, compensation, tax information, deductions, compliance data (I-9, E-Verify), and EEO-1 reporting.</li>
            <li><strong>Error Handling & Validation:</strong> Robust error detection, correction workflows, and compliance gate checks.</li>
          </ul>
          
          <p>This project showcases real-world expertise in:</p>
          
          <ul>
            <li>iPaaS architecture and data transformation patterns</li>
            <li>Payroll system integrations and multi-provider support</li>
            <li>HRIS data mapping and compliance requirements</li>
            <li>Complex business logic implementation</li>
          </ul>
          
          <p><a href="https://github.com/jarredcianciulli/sftp-export-engine" target="_blank" rel="noopener noreferrer">View on GitHub</a></p>
        </section>
        
        <section>
          <h2>More Guides Coming Soon</h2>
          <p>I'm constantly working on new guides and detailed project documentation. Check back soon for updates.</p>
        </section>
      </article>
    </main>
  );
}

export default Guides;

