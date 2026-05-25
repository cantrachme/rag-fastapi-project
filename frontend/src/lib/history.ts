import api from "./api";

export async function getChatMessages(
    chatId: number
) {

    const response =
        await api.get(
            `/chat/${chatId}/messages`
        );

    return response.data;

}