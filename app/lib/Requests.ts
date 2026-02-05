export const post = async (url: string, token: string | undefined, reqBody: string): Promise<Response> => {
    return await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: reqBody
    });
}