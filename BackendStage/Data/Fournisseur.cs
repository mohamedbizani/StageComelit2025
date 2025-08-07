using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

namespace Data
{
    
    public class Fournisseur
    {
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Key]
        public int id { get; set; }

        public string nom { get; set; }
        public string contactinfo { get; set; }
        public string adresse { get; set; }
        [ForeignKey("FamilleFournisseur")]
        public int famillefournisseurId { get; set; }
        public virtual FamilleFournisseur FamilleFournisseur { get; set; }

        public virtual ICollection<Mouvement> Mouvements { get; set; } = new List<Mouvement>();
    }
}
