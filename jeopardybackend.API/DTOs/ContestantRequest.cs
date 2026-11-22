using Jeopardy.API.Models;
public record CreateContestantRequest(
    string name
);

public class CreateContestantResponse
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
}

public class AddScoreRequest
{
    public Guid Id { get; set; }
    public int Score { get; set; }
    public string QuestionId { get; set; } = string.Empty;
}

public class SwitchBuzzersRequest
{
    public BuzzerStatus BuzzerStatus { get; set; }
    public string? QuestionId { get; set; } = null;
}

public class ReceivePingRequest
{
    public Guid contestantId { get; set; }
}

public class ReceivePingResponse
{
    public string status { get; set; } = string.Empty;
}

