using Microsoft.EntityFrameworkCore;
using TaskManagementSystem.Entities.Model;

namespace TaskManagementSystem.Data;

public partial class TaskManagementSystemContext : DbContext
{
    public TaskManagementSystemContext()
    {
    }

    public TaskManagementSystemContext(DbContextOptions<TaskManagementSystemContext> options)
        : base(options)
    {
    }
    public  DbSet<EmployeeRegistration> EmployeeRegistration { get; set; } // Added by Abhishek Gupta

    public DbSet<TaskRegister> TaskRegister { get; set; } // Added by Abhishek Gupta

    public DbSet<ProjectTypeMaster> ProjectTypeMaster { get; set; } // Added by Abhishek Gupta
    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
        => optionsBuilder.UseSqlServer("Server=DESKTOP-GMOF4JI;Database=TaskManagementSystem;Trusted_Connection=True;TrustServerCertificate=True");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
