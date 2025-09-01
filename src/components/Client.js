import Avatar from "react-avatar"

function Client({ username }) {
  return (
    <div className="flex items-center p-3 bg-gray-50 rounded-lg mb-2 transition-all duration-200 hover:bg-gray-100 hover:shadow-sm">
      <Avatar
        name={username.toString()}
        size={40}
        round="8px"
        className="mr-3 transition-transform duration-200 hover:scale-110"
        colors={["#000000", "#333333", "#666666", "#999999"]}
        textSizeRatio={2}
      />
      <span className="text-black font-medium text-sm">{username.toString()}</span>
    </div>
  )
}

export default Client
