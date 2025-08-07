using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Data;

namespace TestStage.Infrastructure
{
    public class ArticleRepository : IArticleRepository
    {
        private readonly OnlineStoreDBContext _context;

        public ArticleRepository(OnlineStoreDBContext context)
        {
            _context = context;
        }

        public Article GetById(int id)
        {
            return _context.Articles.FirstOrDefault(c => c.id == id);
        }

        public void Add(Article article)
        {
            _context.Articles.Add(article);
            _context.SaveChanges();
        }
        public void Update(Article article)
        {
            _context.Articles.Update(article);
            _context.SaveChanges();
        }

        public void Delete(Article article)
        {
            _context.Articles.Remove(article);
            _context.SaveChanges();
        }

        public IEnumerable<Article> GetAll()
        {
            return _context.Articles.ToList();
        }

    }
}
