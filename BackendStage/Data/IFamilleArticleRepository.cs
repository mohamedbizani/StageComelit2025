using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Data
{
    public interface IFamilleArticleRepository
    {
        FamilleArticle GetById(int id);
        void Add(FamilleArticle familleArticle);
        void Update(FamilleArticle familleArticle);
        void Delete(FamilleArticle familleArticle);
        IEnumerable<FamilleArticle> GetAll();
    }
}
