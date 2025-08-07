using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore.Design;
using Microsoft.EntityFrameworkCore;

namespace Data.DatabaseContext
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
