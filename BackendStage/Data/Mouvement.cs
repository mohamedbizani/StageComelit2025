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
    
    public class Mouvement
    {
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Key]
        public int id { get; set; }
        public DateTime date { get; set; }
        public int quantite { get; set; }
        public string type { get; set; }
        public string destination { get; set; }
        [ForeignKey("Article")]
        public int ArticleId { get; set; }
        public virtual Article Article { get; set; }

        [ForeignKey("Fournisseur")]
        public int FournisseurId { get; set; }
        public virtual Fournisseur Fournisseur { get; set; }
    }
}
