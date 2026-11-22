const API_URL = "http://localhost:5238/api";

export enum PingStatus {
    Success = "Success",
    Fail = "Fail",
    Error = "Error"
}

export interface PingServerRequest {
    gamePin: string
    contestantId: string
}

export interface PingServerResponse {
    status: PingStatus
}

export async function pingServer(request: PingServerRequest): Promise<PingServerResponse> {
    const response = await fetch(`${API_URL}/games/${encodeURIComponent(request.gamePin)}/buzz`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contestantId: request.contestantId })
    });

    if (!response.ok) {
        throw new Error("Failed to buzz");
    }

    return response.json();
}
