using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Data.Dtos
{
    public class UpdateArticleDto
    {
        public int id { get; set; }
        public string nom { get; set; }
        public string photo { get; set; }
    }
}
