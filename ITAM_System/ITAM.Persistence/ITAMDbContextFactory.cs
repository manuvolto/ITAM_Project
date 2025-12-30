using Microsoft.EntityFrameworkCore.Design;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ITAM.Persistence
{
    public class ITAMDbContextFactory : IDesignTimeDbContextFactory<ITAMDbContext>
    {
        public ITAMDbContext CreateDbContext(string[] args)
        {
            var optionsBuilder = new DbContextOptionsBuilder<ITAMDbContext>();

            string connectionString = "Server=DESKTOP-6EE8862\\MSSQLSERVER01;Database=ITAM_DB;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=True";

            optionsBuilder.UseSqlServer(connectionString);

            return new ITAMDbContext(optionsBuilder.Options);
        }
    }
}
