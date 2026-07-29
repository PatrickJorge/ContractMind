using ContractMind.Api.Models;

namespace ContractMind.Api.Services;

public interface IOpenAiAnalysisService
{
    Task<ContractAnalysis> AnalyzeContractAsync(string contractText, string fileName);
}
