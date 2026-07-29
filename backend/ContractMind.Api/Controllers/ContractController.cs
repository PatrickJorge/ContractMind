using Microsoft.AspNetCore.Mvc;
using ContractMind.Api.Data;
using ContractMind.Api.Services;
using ContractMind.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ContractMind.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContractController : ControllerBase
{
    private readonly IPdfExtractionService _pdfExtractionService;
    private readonly IOpenAiAnalysisService _openAiAnalysisService;
    private readonly AppDbContext _dbContext;

    public ContractController(
        IPdfExtractionService pdfExtractionService,
        IOpenAiAnalysisService openAiAnalysisService,
        AppDbContext dbContext)
    {
        _pdfExtractionService = pdfExtractionService;
        _openAiAnalysisService = openAiAnalysisService;
        _dbContext = dbContext;
    }

    [HttpPost("analyze")]
    public async Task<IActionResult> AnalyzeContract(IFormFile file)
    {
        if (file == null || file.Length == 0)
            return BadRequest("Please upload a valid PDF file.");

        if (file.ContentType != "application/pdf")
            return BadRequest("Only PDF files are supported.");

        try
        {
            // 1. Extract text from PDF
            using var stream = file.OpenReadStream();
            var extractedText = await _pdfExtractionService.ExtractTextAsync(stream);

            if (string.IsNullOrWhiteSpace(extractedText))
                return BadRequest("Could not extract text from the PDF. The file might be empty or scanned as an image.");

            // 2. Send text to OpenAI for analysis
            var analysisResult = await _openAiAnalysisService.AnalyzeContractAsync(extractedText, file.FileName);

            // 3. Save result to Database
            _dbContext.ContractAnalyses.Add(analysisResult);
            await _dbContext.SaveChangesAsync();

            // 4. Return result to client
            return Ok(analysisResult);
        }
        catch (Exception ex)
        {
            return StatusCode(500, $"An error occurred during analysis: {ex.Message}");
        }
    }

    [HttpGet("history")]
    public async Task<IActionResult> GetHistory()
    {
        var history = await _dbContext.ContractAnalyses
            .OrderByDescending(c => c.CreatedAt)
            .ToListAsync();
            
        return Ok(history);
    }
}
