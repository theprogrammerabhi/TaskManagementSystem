using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TaskManagementSystem.Entities.Model
{
    public class EmployeeRegistration
    {

         [Key] // Add this attribute
          public int EmployeeId { get; set; } // Primary key
        public string? UserName { get; set; }


        public string? Name { get; set; }

        public string? Designation { get; set; }
    }
}
