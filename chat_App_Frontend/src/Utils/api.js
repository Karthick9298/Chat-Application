export async function apiRequest(url, method = "POST", data = null) {
    try {
        const res = await fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include", // for cookies if your backend uses them
            body: data ? JSON.stringify(data) : undefined,
        });

        const result = await res.json();
        if (!res.ok) throw new Error(result.message || "Something went wrong");
        return result;
    } catch (err) {
        throw err;
    }
}

export async function getCurrentUser() {
    return apiRequest("http://localhost:5000/api/users/me","GET");
}