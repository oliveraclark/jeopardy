using Microsoft.AspNetCore.SignalR;

namespace Jeopardy.API.Hubs
{
    public class GameHub : Hub
    {
        // Add a client connection to a game group
        public Task JoinGame(string gamePin)
        {
            return Groups.AddToGroupAsync(
                Context.ConnectionId,
                gamePin
            );
        }

        // Add a contestant connection to its game and contestant-specific groups
        public async Task JoinContestantGame(string gamePin, string contestantId)
        {
            await Groups.AddToGroupAsync(Context.ConnectionId, gamePin);
            await Groups.AddToGroupAsync(
                Context.ConnectionId,
                GetContestantGroupName(gamePin, contestantId)
            );
        }

        // Remove a client from a game group
        public Task LeaveGame(string gamePin)
        {
            return Groups.RemoveFromGroupAsync(
                Context.ConnectionId,
                gamePin
            );
        }

        public Task PlayAudio(string gamePin, string contestantId, string audioId)
        {
            return Clients
                .Group(GetContestantGroupName(gamePin, contestantId))
                .SendAsync("PlayAudio", audioId);
        }

        public Task EndGame(string gamePin)
        {
            return Clients
                .Group(gamePin)
                .SendAsync("EndGame");
        }

        private static string GetContestantGroupName(string gamePin, string contestantId) =>
            $"{gamePin}:contestant:{contestantId}";
    }
}