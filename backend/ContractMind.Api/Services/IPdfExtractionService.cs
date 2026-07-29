namespace ContractMind.Api.Services;

public interface IPdfExtractionService
{
    Task<string> ExtractTextAsync(Stream pdfStream);
}
