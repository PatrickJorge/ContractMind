using System.ComponentModel.DataAnnotations;

namespace ContractMind.Api.Models;

public class ContractAnalysis
{
    [Key]
    public Guid Id { get; set; } = Guid.NewGuid();
    
    public string FileName { get; set; } = string.Empty;
    
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // AI Generated Fields
    public string ExecutiveSummary { get; set; } = string.Empty;
    
    public string LegalRisks { get; set; } = string.Empty;
    
    public string ImportantClauses { get; set; } = string.Empty;
    
    public string Fines { get; set; } = string.Empty;
    
    public string Deadlines { get; set; } = string.Empty;
    
    public string SimplifiedLanguage { get; set; } = string.Empty;
}
