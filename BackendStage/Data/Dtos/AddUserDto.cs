using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Data.Dtos
{
    public class AddUserDto
    {
        public string username { get; set; }
        public string password { get; set; }
        public string email { get; set; }
    }
}
