using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TaskManagementSystem.Entities.Model
{
    public class ProjectTypeMaster
    {

        [Key] // Add this attribute
        public int ProjectId { get; set; } // Primary key
        public string? ProjectName { get; set; }

        public string? Category { get; set; }

        public bool IsActive { get; set; } = true;



    }
}

