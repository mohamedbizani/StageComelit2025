using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Data.Dtos
{
    public class UpdateMouvementDto
    {
        public int id { get; set; }
        public DateTime date { get; set; }
        public int quantite { get; set; }
        public string type { get; set; }
        public string destination { get; set; }
    }
}
