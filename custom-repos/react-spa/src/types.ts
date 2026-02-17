// Core types for InvoiceTracker

export interface User {
  id: string
  email: string
  name: string
  businessName?: string
}

export interface Client {
  id: string
  name: string
  email: string
  address?: string
  notes?: string
}

export interface Invoice {
  id: string
  invoiceNumber: string
  clientId: string
  items: InvoiceItem[]
  subtotal: number
  tax: number
  total: number
  status: InvoiceStatus
  issueDate: string
  dueDate: string
  paidDate?: string
  notes?: string
}

export interface InvoiceItem {
  description: string
  quantity: number
  unitPrice: number
  total: number
}

export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'

// TODO: Figure out state management
// Options:
// - useState + Context (simple but might get messy)
// - Zustand (lightweight)
// - Redux Toolkit (overkill?)
// - TanStack Query for server state?
