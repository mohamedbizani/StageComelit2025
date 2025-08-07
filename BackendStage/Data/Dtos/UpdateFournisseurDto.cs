using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Data.Dtos
{
    public class UpdateFournisseurDto
    {
        public int id { get; set; }

        public string nom { get; set; }
        public string contactinfo { get; set; }
        public string adresse { get; set; }
       
        public int famillefournisseurId { get; set; }
    }
}
