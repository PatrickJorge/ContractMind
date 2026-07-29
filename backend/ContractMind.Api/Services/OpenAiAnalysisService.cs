using System.Text;
using System.Text.Json;
using ContractMind.Api.Models;

namespace ContractMind.Api.Services;

public class OpenAiAnalysisService : IOpenAiAnalysisService
{
    private readonly IConfiguration _configuration;
    private readonly HttpClient _httpClient;
    
    public OpenAiAnalysisService(IConfiguration configuration)
    {
        _configuration = configuration;
        _httpClient = new HttpClient();
    }

    public async Task<ContractAnalysis> AnalyzeContractAsync(string contractText, string fileName)
    {
        var apiKey = _configuration["OPENAI_API_KEY"] ?? "dummy";
        var baseUrl = _configuration["OPENAI_BASE_URL"] ?? "https://api.openai.com/v1";
        var model = _configuration["OPENAI_MODEL"] ?? "gpt-3.5-turbo";

        var requestBody = new
        {
            model = model,
            messages = new[]
            {
                new { role = "system", content = "Você é um assistente jurídico experiente.\nO usuário enviará o texto de um contrato. Você deve analisar o contrato e responder EXATAMENTE neste formato JSON, sem Markdown ou texto adicional:\n{\n    \"executiveSummary\": \"Resumo do que se trata o contrato\",\n    \"legalRisks\": \"Riscos jurídicos encontrados\",\n    \"importantClauses\": \"Principais cláusulas (objeto, foro, etc.)\",\n    \"fines\": \"Multas e penalidades aplicáveis\",\n    \"deadlines\": \"Prazos estabelecidos\",\n    \"simplifiedLanguage\": \"Tradução dos termos complexos para linguagem simples e acessível\"\n}" },
                new { role = "user", content = $"Aqui está o texto do contrato:\n\n{contractText}" }
            },
            temperature = 0.2
        };

        var request = new HttpRequestMessage(HttpMethod.Post, $"{baseUrl}/chat/completions");
        request.Headers.Add("Authorization", $"Bearer {apiKey}");
        request.Content = new StringContent(JsonSerializer.Serialize(requestBody), Encoding.UTF8, "application/json");

        var response = await _httpClient.SendAsync(request);
        var responseContent = await response.Content.ReadAsStringAsync();

        if (!response.IsSuccessStatusCode)
        {
            throw new Exception($"API Error ({response.StatusCode}): {responseContent}");
        }

        try 
        {
            using var doc = JsonDocument.Parse(responseContent);
            var content = doc.RootElement
                .GetProperty("choices")[0]
                .GetProperty("message")
                .GetProperty("content").GetString();

            // Limpeza de possíveis blocos markdown do retorno de IAs como Llama3
            if (content != null && content.StartsWith("```json")) {
                content = content.Replace("```json", "").Replace("```", "").Trim();
            }

            var analysisData = JsonSerializer.Deserialize<Dictionary<string, string>>(content ?? "{}");
            
            return new ContractAnalysis
            {
                FileName = fileName,
                ExecutiveSummary = analysisData?.GetValueOrDefault("executiveSummary") ?? "",
                LegalRisks = analysisData?.GetValueOrDefault("legalRisks") ?? "",
                ImportantClauses = analysisData?.GetValueOrDefault("importantClauses") ?? "",
                Fines = analysisData?.GetValueOrDefault("fines") ?? "",
                Deadlines = analysisData?.GetValueOrDefault("deadlines") ?? "",
                SimplifiedLanguage = analysisData?.GetValueOrDefault("simplifiedLanguage") ?? ""
            };
        }
        catch (Exception ex)
        {
            return new ContractAnalysis
            {
                FileName = fileName,
                ExecutiveSummary = "Erro ao processar a resposta da IA: " + ex.Message,
                SimplifiedLanguage = responseContent
            };
        }
    }
}
