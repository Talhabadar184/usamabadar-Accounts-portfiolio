import React from 'react';

const About = () => {
  return (
    <div id='about' className="bg-white  justify-center items-center flex py-12 px-6 md:px-16 text-gray-800">
      <div className="max-w-7xl mx-auto grid justify-center grid-cols-1 md:grid-cols-3 gap-12  border-gray-200 ">
        
        {/* Who Am I */}
        <div>
          <h2 className="text-2xl font-semibold mb-2 border-b-2 border-blue-700 inline-block">Who am I ?</h2>
          <h3 className="mt-4 text-lg font-medium">Chartered Accountant (Finalist)</h3>
          <p className="mt-2 text-sm text-gray-600 text-justify">
  As a CA Finalist (20/21) and Manager – Accounts & Finance at Mahmood Group of Industries, I bring over four years of diverse experience spanning external audit and corporate finance within multi-entity environments. Currently, I oversee end-to-end finance operations within a shared services framework, managing financial reporting, general ledger integrity, and working capital optimization across retail, F&B, and agriculture sectors.

My role involves preparation and analysis of IFRS-compliant financial statements, driving monthly reporting and variance analysis to support strategic decision-making. I lead core finance functions including procure-to-pay (P2P), accounts receivable, treasury, and cash flow planning, while ensuring robust internal controls and process standardization across entities.
<br/>
<br/>

Leveraging my prior experience with Nexia International, I bring a strong foundation in audit, risk assessment, and internal controls, enabling me to enhance financial governance and operational efficiency. I actively collaborate with cross-functional teams to streamline processes, implement SOPs, and improve reporting accuracy in dynamic, high-pressure environments.

I am recognized for my analytical mindset, leadership capabilities, and ability to bridge audit rigor with practical finance operations, delivering value-driven insights and sustainable process improvements.
</p>

<a
  href="/Usama_Badar_Resume.pdf"
  download
  className="mt-4 inline-block px-5 py-2 border border-blue-700 text-blue-700 transition-all duration-300 hover:text-lg hover:bg-blue-800 hover:text-white  rounded"
>
  Download My CV
</a>

        </div>

        {/* Personal Info */}
        <div>
          <h2 className="text-2xl font-semibold mb-2 border-b-2 border-blue-700 inline-block">Personal Info</h2>
          <ul className="mt-4 text-sm space-y-2">
            <li className='mt-4'><strong>Birth Date:</strong> July 31, 2000            </li>
            <li className='mt-4'><strong>Email:</strong> usamabadar.finance@gmail.com</li>
            <li className='mt-4'><strong>Phone:</strong> +923314052004</li>
            <li className='mt-4'><strong>Address:</strong> Lahore. Punjab. Pakistan</li>
          </ul>
          <div className="mt-4 flex gap-4 text-blue-700 text-xl">
            {/* Icons */}
          </div>
        </div>

        {/* My Expertise */}
        <div>
          <h2 className="text-2xl font-semibold mb-2 border-b-2 border-blue-700 inline-block"> Skills and Expertise</h2>
          <div className="mt-4 space-y-6">
            <div>
              <h4 className="flex items-center gap-2 text-lg font-medium">
                
              Financial Reporting & IFRS

              </h4>
              <p className="text-sm text-gray-600">Financial statements preparation, IFRS 15 (revenue recognition), IFRS 16 (leases), IFRS 9 (expected credit losses), fixed asset management, inventory valuation..</p>
            </div>
            <div>
              <h4 className="flex items-center gap-2 text-lg font-medium">
             Month-End & Year-End Close
              </h4>
              <p className="text-sm text-gray-600">General ledger management, month-end and year-end close, bank, POS and e-commerce reconciliations, financial planning & analysis (FP&A).</p>
            </div>
            <div>
              <h4 className="flex items-center gap-2 text-lg font-medium">
             Budgeting, Forecasting & Working Capital

              </h4>
              <p className="text-sm text-gray-600">Budgeting and forecasting, variance analysis, cash flow planning, treasury operations, working capital management.</p>
            </div>
            <div>
              <h4 className="flex items-center gap-2 text-lg font-medium">
              Accounts Payable & Receivable
              </h4>
              <p className="text-sm text-gray-600">Full procure-to-pay (P2P) cycle, vendor management, collections, payment execution for CAPEX and operational expenditure.</p>
            </div>
             <div>
              <h4 className="flex items-center gap-2 text-lg font-medium">
              Systems & ERP 
              </h4>
              <p className="text-sm text-gray-600">Odoo ERP (implementation, customisations and go-live), SAP, Oracle, QuickBooks, Xero, Power BI, MS Office.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
