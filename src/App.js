import "./App.css"
import { Routes, Route } from "react-router-dom"
import Home from "./components/Home"
import EditorPage from "./components/EditorPage"
import Download from "./components/Download"
import { Toaster } from "react-hot-toast"

function App() {
  return (
    <>
      <div>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#ffffff",
              color: "#000000",
              border: "1px solid #e5e5e5",
              borderRadius: "8px",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
              fontWeight: "500",
            },
            success: {
              iconTheme: {
                primary: "#000000",
                secondary: "#ffffff",
              },
            },
            error: {
              iconTheme: {
                primary: "#dc2626",
                secondary: "#ffffff",
              },
            },
          }}
        />
      </div>
      <div className="page-fade-in">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/editor/:roomId" element={<EditorPage />} />
          <Route path="/download/:roomId" element={<Download />} />
        </Routes>
      </div>
    </>
  )
}

export default App
