import React, { createContext, useContext, useEffect, useState } from 'react'

const ApplicationContext = createContext(null)

const STORAGE_KEY = 'ias_application'

const defaultState = {
  status: 'draft', // draft | submitted | payment_pending | under_review | approved | rejected | issued
  form: {
    name: '',
    fatherName: '',
    cnic: '',
    email: '',
    degreeProgram: '',
  },
  documents: {
    cnicFront: null,
    cnicBack: null,
    matricCertificate: null,
    interCertificate: null,
  },
  payment: {
    method: null, // 'crypto' | 'onelink'
    screenshotName: null,
    submittedAt: null,
  },
  degree: null, // { id, issuedAt, txHash, qrData }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState
    const parsed = JSON.parse(raw)
    return { ...defaultState, ...parsed }
  } catch {
    return defaultState
  }
}

export function ApplicationProvider({ children }) {
  const [application, setApplication] = useState(loadState)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(application))
  }, [application])

  const updateForm = (form) => {
    setApplication((prev) => ({ ...prev, form: { ...prev.form, ...form } }))
  }

  const updateDocuments = (docs) => {
    setApplication((prev) => ({ ...prev, documents: { ...prev.documents, ...docs } }))
  }

  const submitApplication = () => {
    setApplication((prev) => ({ ...prev, status: 'payment_pending' }))
  }

  const submitPayment = (method, screenshotName) => {
    setApplication((prev) => ({
      ...prev,
      status: 'under_review',
      payment: { method, screenshotName, submittedAt: new Date().toISOString() },
    }))
  }

  // Simulates the backend issuing a degree once admin approves the application.
  const simulateApproval = () => {
    const id = 'IU-' + Math.random().toString(36).slice(2, 8).toUpperCase()
    const txHash =
      '0x' +
      Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')
    setApplication((prev) => ({
      ...prev,
      status: 'issued',
      degree: {
        id,
        issuedAt: new Date().toISOString(),
        txHash,
        qrData: `IU-DEGREE:${id}`,
      },
    }))
  }

  const resetApplication = () => {
    localStorage.removeItem(STORAGE_KEY)
    setApplication(defaultState)
  }

  return (
    <ApplicationContext.Provider
      value={{
        application,
        updateForm,
        updateDocuments,
        submitApplication,
        submitPayment,
        simulateApproval,
        resetApplication,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  )
}

export function useApplication() {
  const ctx = useContext(ApplicationContext)
  if (!ctx) throw new Error('useApplication must be used within ApplicationProvider')
  return ctx
}
