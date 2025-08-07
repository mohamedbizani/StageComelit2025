using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using Data.DatabaseContext; // Ajustez selon l'espace de noms réel

namespace TestStage.Infrastructure
{
    public class DesignTimeDbContextFactory : IDesignTimeDbContextFactory<OnlineStoreDBContext>
    {
        public OnlineStoreDBContext CreateDbContext(string[] args)
        {
            var optionsBuilder = new DbContextOptionsBuilder<OnlineStoreDBContext>();
            optionsBuilder.UseSqlServer("Server=localhost\\SQLEXPRESS;Database=TestStage;Trusted_Connection=True;Encrypt=False;TrustServerCertificate=True;");
            return new OnlineStoreDBContext(optionsBuilder.Options);
        }
    }
}