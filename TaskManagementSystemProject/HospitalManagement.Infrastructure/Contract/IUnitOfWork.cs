using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;


namespace TaskManagementSystem.Infrastructure.Contract
{
    public interface IUnitOfWork 
    {
        IEmployeeRegistrationRepository EmployeeRegistrationRepository { get; }

        ITaskRegisterRepository TaskRegisterRepository { get; }
    }
}
