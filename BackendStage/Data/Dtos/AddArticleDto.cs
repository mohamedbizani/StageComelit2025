using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Data.Dtos
{
    public class AddArticleDto
    {
        public string nom { get; set; }
        public string photo { get; set; }
        public int familleArticleId { get; set; }
    }
}
