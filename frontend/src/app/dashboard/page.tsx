"use client";

import { useEffect, useRef, useState } from "react";

import { sendMessage } from "@/lib/message";
import { uploadPDF } from "@/lib/upload";
import { getChatMessages } from "@/lib/history";
import {
  createChat,
  getChats
} from "@/lib/chat";
import { Message } from "@/types/chat";

export default function DashboardPage() {

const [chatId,setChatId]=
useState<number|null>(null);

const [chatList,setChatList]=
useState<any[]>([]);

const [message,setMessage]=
useState("");

const [messages,setMessages]=
useState<Message[]>([]);

const [loading,setLoading]=
useState(false);

const fileInputRef=
useRef<HTMLInputElement>(null);



useEffect(()=>{

loadChats();

},[]);



async function loadChats(){

try{

const chats=
await getChats();

setChatList(
chats
);

}catch{

console.log(
"Loading chats failed"
);

}

}



async function handleNewChat(){

const chat=
await createChat();

setChatId(
chat.id
);

setMessages([]);

loadChats();

}



async function selectChat(
id:number
){

setChatId(id);

const data=
await getChatMessages(
id
);

setMessages(
data
);

}



async function handleSend(){

if(
!chatId||
!message.trim()
)return;


const current=
message;


setMessages(
prev=>[
...prev,
{
role:"user",
content:current
}
]
);

setMessage("");

setLoading(true);


const data=
await sendMessage(
chatId,
current
);


setMessages(
prev=>[
...prev,
{
role:"assistant",
content:data.content
}
]
);

setLoading(false);

}



async function handleUpload(
e:any
){

const file=
e.target.files[0];

if(!file)return;

await uploadPDF(
file
);

alert(
"PDF uploaded"
);

}



return(

<div className="h-screen flex bg-[#0f172a] text-white">


<div className="w-72 bg-[#020617] p-4 border-r border-gray-800">

<h1 className="text-2xl font-bold mb-5">

AI RAG

</h1>


<button
onClick={
handleNewChat
}
className="w-full bg-blue-600 rounded-xl p-3 mb-4"
>

+ New Chat

</button>


<button
onClick={()=>
fileInputRef.current?.click()
}
className="w-full bg-green-600 rounded-xl p-3 mb-5"
>

Upload PDF

</button>


<input
type="file"
ref={fileInputRef}
accept=".pdf"
onChange={handleUpload}
className="hidden"
/>


<div className="text-sm text-gray-400 mb-3">

Chats

</div>


<div className="space-y-2">

{chatList.map(
(chat)=>(
<div
key={chat.id}
onClick={()=>
selectChat(
chat.id
)
}
className={`cursor-pointer p-3 rounded-lg hover:bg-gray-800 ${
chatId===chat.id
?"bg-gray-800"
:""
}`}
>

{chat.title}

</div>
)
)}

</div>

</div>




<div className="flex-1 flex flex-col">

<div className="p-4 border-b border-gray-800">

Chat ID:

{" "}

{chatId??"None"}

</div>


<div className="flex-1 overflow-y-auto p-8">

{messages.map(
(msg,index)=>(

<div
key={index}
className={`mb-5 flex ${
msg.role==="user"
?"justify-end"
:"justify-start"
}`}
>

<div
className={`p-4 rounded-2xl max-w-[70%] ${
msg.role==="user"
?"bg-blue-600"
:"bg-[#1e293b]"
}`}
>

<div className="font-bold mb-2">

{
msg.role==="user"
?"You"
:"AI"
}

</div>

{msg.content}

</div>

</div>

))
}

{loading&&(

<div>

AI typing...

</div>

)}

</div>


<div className="p-4 border-t border-gray-800 flex gap-3">

<input
value={message}
onChange={(e)=>
setMessage(
e.target.value
)
}
placeholder="Ask something..."
className="flex-1 bg-[#1e293b] rounded-xl p-4"
/>

<button
onClick={
handleSend
}
className="bg-blue-600 px-6 rounded-xl"
>

Send

</button>

</div>

</div>

</div>

);

}