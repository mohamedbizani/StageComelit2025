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
    public class Article
    {
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int id { get; set; }
        public string nom { get; set; }
        public string photo { get; set; }

        [ForeignKey("FamilleArticle")]
        public int famillearticleId { get; set; }
        public virtual FamilleArticle FamilleArticle { get; set; }
        public virtual Mouvement Mouvement { get; set; }

    }
}
