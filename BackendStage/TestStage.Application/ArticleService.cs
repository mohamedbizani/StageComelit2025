using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Data;

namespace TestStage.Application
{
    public class ArticleService
    {
        private readonly IArticleRepository _repository;

        public ArticleService(IArticleRepository repository)
        {
            _repository = repository;
        }

        public Article GetArticle(int id)
        {
            return _repository.GetById(id);
        }

        public void AddArticle(Article article)
        {
            _repository.Add(article);
        }

        public void UpdateArticle(Article article)
        {
            _repository.Update(article);
        }

        public void DeleteArticle(int id)
        {
            var article = _repository.GetById(id);
            if (article != null)
            {
                _repository.Delete(article);
            }
        }

        public List<Article> GetArticles()
        {
            return _repository.GetAll().ToList();
        }

    }
}
