import api from "./api";


export async function createChat() {

    const response =
        await api.post(
            "/chat",
            {
                title: "New Chat"
            }
        );

    return response.data;

}



export async function getChats() {

    const response =
        await api.get(
            "/chat"
        );

    return response.data;

}