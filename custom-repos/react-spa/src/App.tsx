import { useState } from 'react'
import './index.css'

// TODO: Move these to a proper types file
interface Invoice {
  id: string
  clientName: string
  amount: number
  status: 'draft' | 'sent' | 'paid' | 'overdue'
  dueDate: string
}

// Mock data - TODO: Replace with real API calls
const mockInvoices: Invoice[] = [
  { id: '1', clientName: 'Acme Corp', amount: 1500, status: 'paid', dueDate: '2024-01-15' },
  { id: '2', clientName: 'TechStart Inc', amount: 3200, status: 'sent', dueDate: '2024-02-01' },
  { id: '3', clientName: 'Design Studio', amount: 800, status: 'overdue', dueDate: '2024-01-10' },
]

function App() {
  const [invoices] = useState<Invoice[]>(mockInvoices)

  // TODO: Add authentication check
  // TODO: Fetch invoices from backend
  // TODO: Add loading state

  const totalOutstanding = invoices
    .filter(i => i.status === 'sent' || i.status === 'overdue')
    .reduce((sum, i) => sum + i.amount, 0)

  return (
    <div className="app">
      <header>
        <h1>InvoiceTracker</h1>
        {/* TODO: Add user menu / logout */}
      </header>

      <main>
        {/* Dashboard Summary */}
        <section className="dashboard">
          <div className="stat-card">
            <h3>Outstanding</h3>
            <p className="amount">${totalOutstanding.toLocaleString()}</p>
          </div>
          <div className="stat-card">
            <h3>Invoices</h3>
            <p className="amount">{invoices.length}</p>
          </div>
          {/* TODO: Add chart showing income over time */}
        </section>

        {/* Invoice List */}
        <section className="invoices">
          <div className="section-header">
            <h2>Invoices</h2>
            <button onClick={() => alert('TODO: Open create invoice modal')}>
              + New Invoice
            </button>
          </div>

          <table>
            <thead>
              <tr>
                <th>Client</th>
                <th>Amount</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map(invoice => (
                <tr key={invoice.id}>
                  <td>{invoice.clientName}</td>
                  <td>${invoice.amount.toLocaleString()}</td>
                  <td>{invoice.dueDate}</td>
                  <td>
                    <span className={`status status-${invoice.status}`}>
                      {invoice.status}
                    </span>
                  </td>
                  <td>
                    <button onClick={() => alert('TODO: Edit invoice')}>Edit</button>
                    <button onClick={() => alert('TODO: Download PDF')}>PDF</button>
                    <button onClick={() => alert('TODO: Send reminder email')}>Remind</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* TODO: Add client management section */}
        {/* TODO: Add settings page */}
      </main>
    </div>
  )
}

export default App
