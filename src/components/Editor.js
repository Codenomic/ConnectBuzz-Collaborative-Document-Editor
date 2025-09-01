"use client"

import { useEffect, useRef } from "react"
import "codemirror/mode/javascript/javascript"
import "codemirror/addon/edit/closetag"
import "codemirror/addon/edit/closebrackets"
import "codemirror/lib/codemirror.css"
import CodeMirror from "codemirror"
import axios from "axios" // For API requests
import { ACTIONS } from "../Actions"

function Editor({ socketRef, roomId, onCodeChange }) {
  const editorRef = useRef(null)

  useEffect(() => {
    const init = async () => {
      const editor = CodeMirror.fromTextArea(document.getElementById("realtimeEditor"), {
        mode: { name: "javascript", json: true },
        theme: "default",
        autoCloseTags: true,
        autoCloseBrackets: true,
        lineNumbers: true,
        scrollbarStyle: null, // Remove scrollbar
        lineWrapping: true, // Wrap long lines
        styleActiveLine: true,
        matchBrackets: true,
        indentUnit: 2,
        tabSize: 2,
        extraKeys: {
          "Ctrl-Space": "autocomplete",
        },
      })
      editorRef.current = editor
      // Set editor size
      editor.setSize(null, "100%")

      const editorWrapper = editor.getWrapperElement()
      editorWrapper.style.border = "1px solid #e5e5e5"
      editorWrapper.style.borderRadius = "8px"
      editorWrapper.style.fontFamily = "'Courier New', monospace"
      editorWrapper.style.fontSize = "14px"
      editorWrapper.style.transition = "all 0.3s ease"

      // Add focus styling
      editor.on("focus", () => {
        editorWrapper.style.borderColor = "#000000"
        editorWrapper.style.boxShadow = "0 0 0 2px rgba(0, 0, 0, 0.1)"
      })

      editor.on("blur", () => {
        editorWrapper.style.borderColor = "#e5e5e5"
        editorWrapper.style.boxShadow = "none"
      })

      // Handle changes in the editor
      editorRef.current.on("change", (instance, changes) => {
        const { origin } = changes
        const code = instance.getValue()
        onCodeChange(code)
        if (origin !== "setValue") {
          socketRef.current.emit(ACTIONS.CODE_CHANGE, {
            roomId,
            code,
          })
        }
      })

      // Fetch initial code from MongoDB
      try {
        const response = await axios.get(`http://localhost:5000/download/${roomId}`)
        if (response.status === 200 && response.data) {
          editor.setValue(response.data) // Set the pre-written code in the editor
        } else {
          console.log("Room does not exist or has no pre-written code.")
        }
      } catch (err) {
        console.error("Error fetching code:", err)
      }
    }

    init()
  }, [roomId, socketRef, onCodeChange])

  // Listen for changes from the server and update the editor
  useEffect(() => {
    if (socketRef.current) {
      socketRef.current.on(ACTIONS.CODE_CHANGE, ({ code }) => {
        if (code !== null && code !== editorRef.current.getValue()) {
          editorRef.current.setValue(code)
        }
      })
    }
    return () => {
      socketRef.current.off(ACTIONS.CODE_CHANGE)
    }
  }, [socketRef.current])

  return (
    <div className="h-full p-4 bg-white">
      <div className="h-full rounded-lg overflow-hidden shadow-sm border border-gray-200">
        <textarea id="realtimeEditor"></textarea>
      </div>
    </div>
  )
}

export default Editor
