using TestStage.Application;
using TestStage.Infrastructure;

namespace TestStage
{
    public static class DependencyInjection
    {
        public static IServiceCollection AddTestStageDI(this IServiceCollection services)
        {
            services.AddApplicationDI()
                .AddInfrastructureDI();

            return services;
        }
    }
}
