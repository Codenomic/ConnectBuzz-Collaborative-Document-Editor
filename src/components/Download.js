"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { useParams, useNavigate } from "react-router-dom"

const Download = () => {
  const { roomId } = useParams()
  const navigate = useNavigate()
  const [status, setStatus] = useState("downloading")

  useEffect(() => {
    const downloadText = async () => {
      try {
        setStatus("downloading")
        const response = await axios.get(`http://localhost:5000/download/${roomId}`, {
          responseType: "blob",
        })
        const url = window.URL.createObjectURL(new Blob([response.data]))
        const link = document.createElement("a")
        link.href = url
        link.setAttribute("download", "code.txt")
        document.body.appendChild(link)
        link.click()
        link.remove()

        setStatus("completed")

        // Redirect back to editor after 2 seconds
        setTimeout(() => {
          navigate(`/editor/${roomId}`)
        }, 2000)
      } catch (err) {
        console.error("Error downloading text:", err)
        setStatus("error")
      }
    }

    downloadText()
  }, [roomId, navigate])

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 text-center max-w-md w-full transform transition-all duration-300 hover:scale-105">
        <div className="mb-6">
          <img
            src="/images/ConnectBuzz.png"
            alt="ConnectBuzz Logo"
            className="w-20 h-auto mx-auto mb-4 transition-transform duration-300 hover:scale-110"
          />
        </div>

        {status === "downloading" && (
          <div className="space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-black mx-auto"></div>
            <h1 className="text-2xl font-bold text-black">Downloading...</h1>
            <p className="text-gray-600">Your code file is being prepared</p>
          </div>
        )}

        {status === "completed" && (
          <div className="space-y-4">
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-black">Download Complete!</h1>
            <p className="text-gray-600">Redirecting back to editor...</p>
          </div>
        )}

        {status === "error" && (
          <div className="space-y-4">
            <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-black">Download Failed</h1>
            <p className="text-gray-600">Please try again later</p>
            <button
              onClick={() => navigate(`/editor/${roomId}`)}
              className="bg-black text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors duration-200"
            >
              Back to Editor
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Download
