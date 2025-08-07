using Data;
using Data.DatabaseContext;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.OpenApi.Models;
using TestStage;
using TestStage.Application;
using TestStage.Infrastructure;



var builder = WebApplication.CreateBuilder(args);



builder.Services.AddControllers();

//builder.Services.AddDbContext<ApplicationDbContext>(options =>options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
builder.Services.AddDbContext<TestStage.Infrastructure.OnlineStoreDBContext>(options => options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
//builder.Services.AddAutoMapper(typeof(Program));
//builder.Services.AddDbContext<Data.DatabaseContext.OnlineStoreDBContext>(options => options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
//builder.Services.AddDbContext<AuthDbContext>(options => options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
builder.Services.AddAutoMapper(typeof(Program));
builder.Services.AddOpenApi();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
options.SwaggerDoc("v1", new Microsoft.OpenApi.Models.OpenApiInfo()
{

    Title = "Auth Demo",
    Version = "v1"
});
options.AddSecurityDefinition("Bearer", new Microsoft.OpenApi.Models.OpenApiSecurityScheme{
    In = Microsoft.OpenApi.Models.ParameterLocation.Header,
    Description = "Please enter a token",
    Name = "Authorization",
    Type = Microsoft.OpenApi.Models.SecuritySchemeType.Http,
    BearerFormat = "JWT",
    Scheme = "bearer"
});
    options.AddSecurityRequirement(new Microsoft.OpenApi.Models.OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference= new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            []
        }

    });
    });
builder.Services.AddTestStageDI();
builder.Services.AddScoped<ICustomerRepository,CustomerRepository>();
builder.Services.AddScoped<CustomerService>();
builder.Services.AddScoped<IUserRepository, UserRepository>();
builder.Services.AddScoped<UserService>();
builder.Services.AddScoped<IMouvementRepository, MouvementRepository>();
builder.Services.AddScoped<MouvementService>();

builder.Services.AddScoped<IArticleRepository, ArticleRepository>();
builder.Services.AddScoped<ArticleService>();

builder.Services.AddScoped<IFamilleArticleRepository, FamilleArticleRepository>();
builder.Services.AddScoped<FamilleArticleService>();

builder.Services.AddScoped<IFamilleFournisseurRepository, FamilleFournisseurRepository>();
builder.Services.AddScoped<FamilleFournisseurService>();

builder.Services.AddScoped<IFournisseurRepository, FournisseurRepository>();
builder.Services.AddScoped<FournisseurService>();
builder.Services.AddScoped<IRoleRepository, RoleRepository>();
builder.Services.AddScoped<RoleService>();

builder.Services.AddAuthorization();

//builder.Services.AddAuthentication().AddCookie(IdentityConstants.ApplicationScheme);
//builder.Services.AddIdentity<IdentityUser, IdentityRole>()
//    .AddEntityFrameworkStores<TestStage.Infrastructure.OnlineStoreDBContext>()
//    .AddDefaultTokenProviders();

builder.Services.AddIdentityApiEndpoints<IdentityUser>()
     .AddEntityFrameworkStores<TestStage.Infrastructure.OnlineStoreDBContext>()
     .AddDefaultTokenProviders();

//builder.Services.AddIdentityApiEndpoints<IdentityUser>()
//     .AddEntityFrameworkStores<Data.DatabaseContext.OnlineStoreDBContext>();

var app = builder.Build();
app.MapIdentityApi<IdentityUser>();
// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();
//Test.TestDB();

app.Run();
