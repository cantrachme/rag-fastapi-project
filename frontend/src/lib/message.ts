import api from "./api";

export async function sendMessage(
    chatId: number,
    content: string
) {

    const response =
        await api.post(
            `/chat/${chatId}/message`,
            {
                content
            }
        );

    return response.data;

}