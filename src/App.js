import { useState } from "react"
import { ToastContainer } from "react-toastify"
import RegistrationForm from "./components/RegistrationForm"
import "react-toastify/dist/ReactToastify.css"
import "./styles/app.css"

export default function App() {
  const [submittedData, setSubmittedData] = useState(null)

  return (
    <div className="page">
      <div className="page__container">
        <h1 className="page__title">User Registration</h1>
        <RegistrationForm onSuccess={setSubmittedData} />

        {submittedData && (
          <div className="result">
            <h2 className="result__title">Submitted Data</h2>
            <p className="result__item">
              <span>Name:</span> {submittedData.name}
            </p>
            <p className="result__item">
              <span>Email:</span> {submittedData.email}
            </p>
            <p className="result__item">
              <span>Password:</span> {submittedData.password}
            </p>
          </div>
        )}
      </div>

      <ToastContainer position="top-right" autoClose={2500} />
    </div>
  )
}