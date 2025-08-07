using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Data;

namespace TestStage.Infrastructure
{
    public class FamilleArticleRepository : IFamilleArticleRepository
    {
        private readonly OnlineStoreDBContext _context;

        public FamilleArticleRepository(OnlineStoreDBContext context)
        {
            _context = context;
        }

        public FamilleArticle GetById(int id)
        {
            return _context.FamilleArticles.FirstOrDefault(c => c.id == id);
        }

        public void Add(FamilleArticle familleArticle)
        {
            _context.FamilleArticles.Add(familleArticle);
            _context.SaveChanges();
        }
        public void Update(FamilleArticle familleArticle)
        {
            _context.FamilleArticles.Update(familleArticle);
            _context.SaveChanges();
        }

        public void Delete(FamilleArticle familleArticle)
        {
            _context.FamilleArticles.Remove(familleArticle);
            _context.SaveChanges();
        }

        public IEnumerable<FamilleArticle> GetAll()
        {
            return _context.FamilleArticles.ToList();
        }

    }
}
