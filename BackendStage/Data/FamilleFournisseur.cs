using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

namespace Data
{
    [PrimaryKey("id")]
    public class FamilleFournisseur
    {
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int id { get; set; }

        public string Nom { get; set; }
        public ICollection<Fournisseur> Fournisseurs { get; set; } = new List<Fournisseur>();
    }
}
