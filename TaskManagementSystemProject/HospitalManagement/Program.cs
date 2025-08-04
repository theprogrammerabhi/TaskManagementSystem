using Microsoft.EntityFrameworkCore;
using TaskManagementSystem.Business.EmployeeRegistrationBAL;
using TaskManagementSystem.Business.ProjectTypeMasterBAL;
using TaskManagementSystem.Business.TaskRegisterBAL;
using TaskManagementSystem.Data;
using TaskManagementSystem.Infrastructure.Contract;
using TaskManagementSystem.Infrastructure.Repository;

var builder = WebApplication.CreateBuilder(args);

// Add DbContext
builder.Services.AddDbContext<TaskManagementSystemContext>(options =>
 options.UseSqlServer(builder.Configuration.GetConnectionString("Conn")));

// Register UnitOfWork (now correctly implementing IUnitOfWork)
builder.Services.AddScoped<IUnitOfWork, UnitOfWork>();
builder.Services.AddScoped<EmployeeRegistrationBAL, EmployeeRegistrationBAL>();
builder.Services.AddScoped<ITaskRegisterRepository, TaskRegisterRepository>();
// Register TaskRegisterBAL
builder.Services.AddScoped<TaskRegisterBAL, TaskRegisterBAL>();

builder.Services.AddScoped<ProjectTypeMasterBAL>();


// Add services to the container.
builder.Services.AddControllersWithViews();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();

app.UseAuthorization();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.Run();
