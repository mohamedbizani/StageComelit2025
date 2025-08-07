using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Data
{
    public interface IArticleRepository
    {
        Article GetById(int id);
        void Add(Article article);
        void Update(Article article);
        void Delete(Article article);
        IEnumerable<Article> GetAll();
    }
}
