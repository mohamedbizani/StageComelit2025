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
    public class Audit
    {
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int id { get; set; }
        [ForeignKey("User")]
        public int Userid { get; set; }
        public virtual User User { get; set; }

        [ForeignKey("Mouvement")]
        public int Mouvementid { get; set; }
        public virtual Mouvement Mouvement { get; set; }

        [ForeignKey("Fournisseur")]
        public int Fournisseurid { get; set; }
        public virtual Fournisseur Fournisseur { get; set; }

        [ForeignKey("Article")]
        public int Articleid { get; set; }
        public virtual Article Article { get; set; }
    }
}
