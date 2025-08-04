using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TaskManagementSystem.Entities.Model
{
    public class TaskAssignment
    {
        public int Id { get; set; }
        public string? ProjectName { get; set; }

        public string? Category {  get; set; }
        public string? AssignedTo { get; set; }

        public DateTime CreateDate { get; set; }
        public DateTime DueDate { get; set; }

        public String? Description { get; set; }
        public string? Status { get; set; }

    }
}
