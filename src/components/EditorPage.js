"use client"

import { useEffect, useRef, useState } from "react"
import Client from "./Client"
import Editor from "./Editor"
import { initSocket } from "../Socket"
import { ACTIONS } from "../Actions"
import { useNavigate, useLocation, Navigate, useParams } from "react-router-dom"
import { toast } from "react-hot-toast"

function EditorPage() {
  const [clients, setClients] = useState([])
  const codeRef = useRef(null)
  const Location = useLocation()
  const navigate = useNavigate()
  const { roomId } = useParams()

  const handleDownload = () => {
    navigate(`/download/${roomId}`)
  }

  const socketRef = useRef(null)

  useEffect(() => {
    const init = async () => {
      socketRef.current = await initSocket()
      socketRef.current.on("connect_error", (err) => handleErrors(err))
      socketRef.current.on("connect_failed", (err) => handleErrors(err))

      const handleErrors = (err) => {
        console.log("Error", err)
        toast.error("Socket connection failed, Try again later")
        navigate("/")
      }

      socketRef.current.emit(ACTIONS.JOIN, {
        roomId,
        username: Location.state?.username,
      })

      socketRef.current.on(ACTIONS.JOINED, ({ clients, username, socketId }) => {
        if (username !== Location.state?.username) {
          toast.success(`${username} joined the room.`)
        }
        setClients(clients)
        socketRef.current.emit(ACTIONS.SYNC_CODE, {
          code: codeRef.current,
          socketId,
        })
      })

      socketRef.current.on(ACTIONS.DISCONNECTED, ({ socketId, username }) => {
        toast.success(`${username} left the room`)
        setClients((prev) => {
          return prev.filter((client) => client.socketId !== socketId)
        })
      })
    }

    init()

    return () => {
      socketRef.current && socketRef.current.disconnect()
      socketRef.current.off(ACTIONS.JOINED)
      socketRef.current.off(ACTIONS.DISCONNECTED)
    }
  }, [])

  if (!Location.state) {
    return <Navigate to="/" />
  }

  const copyRoomId = async () => {
    try {
      await navigator.clipboard.writeText(roomId)
      toast.success(`Room ID is copied`)
    } catch (error) {
      console.log(error)
      toast.error("Unable to copy the room ID")
    }
  }

  const leaveRoom = async () => {
    navigate("/")
    toast.success("Left the room")
  }

  return (
    <div className="h-screen bg-black flex">
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col shadow-lg">
        <div className="p-4 border-b border-gray-200">
          <img
            src="/images/ConnectBuzz.png"
            alt="ConnectBuzz Logo"
            className="w-24 h-auto mx-auto transition-transform duration-300 hover:scale-110"
          />
        </div>

        {/* Client list container */}
        <div className="flex-1 p-4 overflow-auto">
          <h3 className="text-black font-semibold mb-4">Connected Members</h3>
          <div className="space-y-2">
            {clients.map((client) => (
              <Client key={client.socketId} username={client.username} />
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="p-4 border-t border-gray-200 space-y-2">
          <button
            className="w-full bg-black text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-800 transition-all duration-200 transform hover:scale-105"
            onClick={copyRoomId}
          >
            Copy Room ID
          </button>
          <button
            className="w-full bg-white text-black py-2 px-4 rounded-lg font-medium border-2 border-black hover:bg-black hover:text-white transition-all duration-200 transform hover:scale-105"
            onClick={leaveRoom}
          >
            Leave Room
          </button>
        </div>
      </div>

      {/* Editor panel */}
      <div className="flex-1 bg-gray-50 flex flex-col">
        <div className="p-4 bg-white border-b border-gray-200 flex justify-end">
          <button
            className="bg-black text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-800 transition-all duration-200 transform hover:scale-105"
            onClick={handleDownload}
          >
            Download File
          </button>
        </div>
        <div className="flex-1">
          <Editor
            socketRef={socketRef}
            roomId={roomId}
            onCodeChange={(code) => {
              codeRef.current = code
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default EditorPage
