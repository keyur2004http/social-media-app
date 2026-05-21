import { useEffect, useState } from "react";
import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';
import { getAllUsers, getMessages } from "../services/api";

const Chat = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [stompClient, setStompClient] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState([{}]);

  const myUsername = localStorage.getItem("username") || "Anonymous";
  useEffect(() => {
    fatchUsers();
    fetchMessages();
    const client = new Client({
      webSocketFactory: () => new SockJS('http://localhost:8080/chat'),
      onConnect: () => {
        client.subscribe("/topic/messages", (msg) => {
          const newMessage = JSON.parse(msg.body);
          setMessages((prev) => [...prev, newMessage]);
        });
      },
    });

    client.activate();
    setStompClient(client);

    return () => {
      if (client) client.deactivate();
    };
  }, [message]);

  const fatchUsers = async () => {
    try {
      const response = await getAllUsers();
      setUsers(response);
    } catch (error) {
      console.log(error)
    }
  }

  const fetchMessages =async ()=>{
  const data =
      await getMessages();

  setMessages(data);
};

  const sendMessage = () => {
    if (stompClient && stompClient.connected && selectedUser && message.trim()) {
      stompClient.publish({
  destination: "/app/sendMessage",

  body: JSON.stringify({

    senderId: myUsername,

    receiverId:
      selectedUser.username,

    message: message
  })
});
      setMessage("");
    }
  };

  // Filters messages to show ONLY conversations between You and the Selected User
  const currentChatMessages = messages.filter(msg =>
    (msg.senderId === myUsername && msg.receiverId === selectedUser?.username) ||
    (msg.senderId === selectedUser?.username && msg.receiverId === myUsername)
  );
return (
  <div className="flex h-screen bg-gray-50 overflow-hidden">
    {/* Left Sidebar: Users List */}
    <div className="w-80 border-r border-blue-100 bg-blue-50/40 flex flex-col h-full">
      <div className="border-b border-blue-100 px-6 py-5 bg-white shrink-0">
        <h2 className="text-xl font-bold text-gray-800">Messages</h2>
        <p className="text-sm text-gray-500 mt-1">Chat with your friends</p>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {users.map((user) => (
          <button
            key={user.id}
            onClick={() => setSelectedUser(user)}
            className={`w-full flex items-center space-x-3 rounded-2xl px-4 py-3 transition text-left ${
              selectedUser?.id === user.id
                ? "bg-blue-500 text-white shadow-sm"
                : "bg-white text-gray-700 hover:bg-blue-50 border border-blue-100"
            }`}
          >
            <div className={`h-10 w-10 rounded-full flex items-center justify-center text-sm font-bold uppercase shrink-0 ${
              selectedUser?.id === user.id ? "bg-white text-blue-500" : "bg-blue-100 text-blue-600"
            }`}>
              {user.username ? user.username.charAt(0) : "U"}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold truncate">{user.username}</p>
              <p className={`text-xs truncate ${selectedUser?.id === user.id ? "text-blue-100" : "text-gray-400"}`}>
                {user.email}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>

    {/* Right Window: Active Chat Space */}
    <div className="flex-1 flex flex-col bg-gray-50 h-full">
      {selectedUser ? (
        <>
          {/* Sticky Chat Header */}
          <div className="border-b border-blue-100 bg-white px-6 py-4 flex items-center shrink-0 z-10 shadow-sm">
            <div className="h-11 w-11 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold uppercase shrink-0">
              {selectedUser.username?.charAt(0)}
            </div>
            <div className="ml-3">
              <h1 className="text-sm font-semibold text-gray-800">@{selectedUser.username}</h1>
              <p className="text-xs text-gray-400">Active now</p>
            </div>
          </div>

          {/* Scrollable Messages Stream */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
            {currentChatMessages.map((msg, index) => {
              const isMe = msg.senderId === myUsername;
              return (
                <div key={index} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-md rounded-2xl px-4 py-3 text-sm shadow-sm ${
                    isMe ? "bg-blue-500 text-white" : "bg-white border border-blue-100 text-gray-700"
                  }`}>
                    <p className="whitespace-pre-wrap break-words">{msg.message}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="border-t border-blue-100 bg-white p-4 shrink-0 z-10">
            <div className="flex items-center space-x-3 max-w-5xl mx-auto">
              <input
                type="text"
                value={message}
                placeholder={`Message @${selectedUser.username}...`}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                className="flex-1 rounded-2xl border border-blue-100 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none focus:border-blue-400 transition"
              />
              <button
                onClick={sendMessage}
                className="rounded-2xl bg-blue-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 active:scale-[0.98]"
              >
                Send
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center text-gray-400 h-full">
          <div className="h-20 w-20 rounded-full bg-blue-100 flex items-center justify-center text-3xl">
            💬
          </div>
          <h2 className="mt-5 text-lg font-semibold text-gray-700">Your Messages</h2>
          <p className="mt-2 text-sm">Select a conversation from the list to start chatting</p>
        </div>
      )}
    </div>
  </div>
);
};

export default Chat;