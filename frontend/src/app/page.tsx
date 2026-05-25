export default function Home() {
  return (
    <div className="flex h-screen">

      {/* Sidebar */}

      <div className="w-64 border-r p-4">

        <h1 className="text-xl font-bold mb-4">
          AI RAG Platform
        </h1>

        <button
          className="w-full border p-2 rounded mb-4"
        >
          + New Chat
        </button>

        <button
          className="w-full border p-2 rounded"
        >
          Upload PDF
        </button>

      </div>


      {/* Main Chat Area */}

      <div className="flex-1 flex flex-col">

        <div className="border-b p-4">

          <h2 className="font-bold">
            PPE Research
          </h2>

        </div>


        <div className="flex-1 p-4 overflow-y-auto">

          <div className="mb-4">

            <div className="font-bold">
              AI
            </div>

            <div>
              Welcome to AI RAG Platform
            </div>

          </div>

        </div>


        <div className="border-t p-4 flex gap-2">

          <input
            type="text"
            placeholder="Ask something..."
            className="flex-1 border rounded p-2"
          />

          <button
            className="border rounded p-2"
          >
            Send
          </button>

        </div>

      </div>

    </div>
  );
}