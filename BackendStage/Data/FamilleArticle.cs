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
    public class FamilleArticle
    {
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int id { get; set; }

        public string Nom { get; set; }
        public ICollection<Article> Articles { get; set; } = new List<Article>();
    }
}
