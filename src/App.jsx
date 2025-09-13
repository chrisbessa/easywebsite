import React from 'react'

export default function App() {
  const theme = {
    navy: '#1F4E79',
    gold: '#C79A2F'
  }

  return (
    <div className="min-h-screen bg-white text-gray-800 antialiased">
      <header className="max-w-4xl mx-auto px-6 py-10">
        <div className="flex items-center gap-6">
          <img
            src="/headshot.jpg"
            alt="Christopher Bessa headshot"
            className="w-28 h-28 rounded-full object-cover border-4"
            style={{ borderColor: theme.navy }}
          />
          <div>
            <h1 className="text-3xl font-bold" style={{ color: theme.navy }}>Christopher Bessa</h1>
            <p className="mt-1 text-sm text-gray-600">Aspiring Investment Banking Professional • Capital Raising • Deal Execution</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a href="mailto:Chris.M.Bessa@gmail.com" className="px-4 py-2 border rounded-md text-sm hover:bg-gray-50">Chris.M.Bessa@gmail.com</a>
              <a href="#resume" className="px-4 py-2 rounded-md text-sm" style={{ backgroundColor: theme.navy, color: 'white' }}>Download Resume</a>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 pb-20 space-y-12">
        <section id="about" className="bg-white shadow-sm rounded-lg p-6">
          <h2 className="text-xl font-semibold" style={{ color: theme.navy }}>About</h2>
          <p className="mt-3 text-gray-700 leading-relaxed">
            Entrepreneurial business leader with 10+ years of experience raising over <strong>$3M</strong> in private equity and angel funding, negotiating <strong>$7M+</strong> in contracts,
            and managing P&L across ventures in the chemical, pharmaceutical, and manufacturing sectors. Skilled in financial analysis, transaction structuring, and investor relations, with proven ability to deliver multimillion-dollar growth and execute complex deals.
            I am transitioning into investment banking to bring deal-making expertise, capital markets exposure, and rigorous financial discipline to M&A and capital markets advisory.
          </p>
        </section>

        <section id="experience" className="bg-white shadow-sm rounded-lg p-6">
          <h2 className="text-xl font-semibold" style={{ color: theme.navy }}>Experience & Notable Transactions</h2>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold">Capital Raising</h3>
              <ul className="mt-2 list-disc list-inside text-gray-700">
                <li>Raised <strong>$1M+</strong> in private equity/angel funding for ISBC Agro Chem; negotiated term sheets and investor agreements.</li>
                <li>Raised <strong>$2.2M+</strong> in private equity for FCG Chemical; produced investor decks and due diligence materials.</li>
              </ul>
            </div>

            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold">Deals & Contracts</h3>
              <ul className="mt-2 list-disc list-inside text-gray-700">
                <li>Negotiated and secured <strong>$7M+</strong> in contracts across adhesives, catalysts, and pharmaceutical projects.</li>
                <li>Closed <strong>$15.5M+</strong> in projects in 2023 across government, chemical, and pharma clients.</li>
              </ul>
            </div>

            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold">Operational Finance</h3>
              <ul className="mt-2 list-disc list-inside text-gray-700">
                <li>Managed P&L, budgeting, and capital allocation for multiple ventures and projects.</li>
                <li>Executed CAPEX projects ($500K to $15M) on time and within budget with measurable ROI.</li>
              </ul>
            </div>

            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold">Leadership & Growth</h3>
              <ul className="mt-2 list-disc list-inside text-gray-700">
                <li>Built and led teams of up to 30 employees; scaled startup operations and go-to-market efforts.</li>
                <li>Expanded client base by 100+ accounts in one year, boosting recurring revenue and pipeline.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="resume" className="bg-white shadow-sm rounded-lg p-6">
          <h2 className="text-xl font-semibold" style={{ color: theme.navy }}>Resume & Documents</h2>
          <p className="mt-2 text-gray-700">Download my application documents (replace placeholder files in /public/files/).</p>

          <div className="mt-4 flex flex-wrap gap-3">
            <a href="/files/Christopher_Bessa_Investment_Banking_Resume_With_Picture.docx" className="px-4 py-2 rounded-md text-sm flex items-center gap-2 border" download>
              Resume (DOCX)
            </a>
            <a href="/files/Christopher_Bessa_Investment_Banking_Cover_Letter_With_Picture.docx" className="px-4 py-2 rounded-md text-sm flex items-center gap-2 border" download>
              Cover Letter (DOCX)
            </a>
            <a href="/files/Christopher_Bessa_Investment_Banking_Executive_Summary_With_Picture.docx" className="px-4 py-2 rounded-md text-sm flex items-center gap-2 border" download>
              Executive Summary (DOCX)
            </a>
          </div>
        </section>

        <section id="contact" className="bg-white shadow-sm rounded-lg p-6">
          <h2 className="text-xl font-semibold" style={{ color: theme.navy }}>Contact</h2>
          <p className="mt-3 text-gray-700">Email: <a href="mailto:Chris.M.Bessa@gmail.com" className="text-blue-700">Chris.M.Bessa@gmail.com</a></p>
          <p className="mt-1 text-gray-700">LinkedIn: <a href="https://www.linkedin.com/in/your-linkedin" target="_blank" rel="noreferrer" className="text-blue-700">linkedin.com/in/your-linkedin</a></p>
          <div className="mt-6">
            <a href="mailto:Chris.M.Bessa@gmail.com" className="inline-block px-5 py-3 rounded-md font-medium" style={{ backgroundColor: theme.gold, color: '#1F1F1F' }}>Get in touch</a>
          </div>
        </section>
      </main>

      <footer className="border-t pt-6 mt-6">
        <div className="max-w-4xl mx-auto px-6 pb-8 text-sm text-gray-500">© {new Date().getFullYear()} Christopher Bessa — Built for investment banking applications</div>
      </footer>
    </div>
  )
}
