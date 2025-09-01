"use client"

import { useState } from "react"
import { v4 as uuid } from "uuid"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"

function Home() {
  const [roomId, setRoomId] = useState("")
  const [username, setUsername] = useState("")

  const navigate = useNavigate()

  const generateRoomId = (e) => {
    e.preventDefault()
    const Id = uuid()
    setRoomId(Id)
    toast.success("Room Id is generated")
  }

  const joinRoom = () => {
    if (!roomId || !username) {
      toast.error("Both the field is requried")
      return
    }

    // redirect
    navigate(`/editor/${roomId}`, {
      state: {
        username,
      },
    })
    toast.success("room is created")
  }

  // when enter then also join
  const handleInputEnter = (e) => {
    if (e.code === "Enter") {
      joinRoom()
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-2xl p-8 transform transition-all duration-300 hover:scale-105">
          <div className="text-center">
            <img
              src="/images/ConnectBuzz.png"
              alt="ConnectBuzz Logo"
              className="w-32 h-auto mx-auto mb-6 transition-transform duration-300 hover:scale-110"
            />
            <h1 className="text-2xl font-bold text-black mb-6">Enter Room Details</h1>

            <div className="space-y-4">
              <div>
                <input
                  type="text"
                  value={roomId}
                  onChange={(e) => setRoomId(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none transition-colors duration-200 text-black placeholder-gray-500"
                  placeholder="ROOM ID"
                  onKeyUp={handleInputEnter}
                />
              </div>
              <div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none transition-colors duration-200 text-black placeholder-gray-500"
                  placeholder="USERNAME"
                  onKeyUp={handleInputEnter}
                />
              </div>
              <button
                onClick={joinRoom}
                className="w-full bg-black text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200 transform hover:scale-105"
              >
                JOIN ROOM
              </button>
              <p className="text-gray-600 mt-4">
                Don't have a room ID?{" "}
                <span
                  onClick={generateRoomId}
                  className="text-black font-semibold cursor-pointer hover:underline transition-all duration-200"
                >
                  Create New Room
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
