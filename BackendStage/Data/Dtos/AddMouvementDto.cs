using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Data.Dtos
{
    public class AddMouvementDto
    {
        public DateTime date { get; set; }
        public int quantite { get; set; }
        public string type { get; set; }
        public string destination { get; set; }
       
        public int ArticleId { get; set; }
        
        public int FournisseurId { get; set; }
    }
}
