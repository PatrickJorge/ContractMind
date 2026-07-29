using Microsoft.EntityFrameworkCore;
using ContractMind.Api.Models;

namespace ContractMind.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<ContractAnalysis> ContractAnalyses { get; set; }
}
