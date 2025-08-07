using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Data;

namespace TestStage.Application
{
    public class FamilleArticleService
    {
        private readonly IFamilleArticleRepository _repository;

        public FamilleArticleService(IFamilleArticleRepository repository)
        {
            _repository = repository;
        }

        public FamilleArticle GetFamilleArticle(int id)
        {
            return _repository.GetById(id);
        }

        public void AddFamilleArticle(FamilleArticle familleArticle)
        {
            _repository.Add(familleArticle);
        }

        public void UpdateFamilleArticle(FamilleArticle familleArticle)
        {
            _repository.Update(familleArticle);
        }

        public void DeleteFamilleArticle(int id)
        {
            var familleArticle = _repository.GetById(id);
            if (familleArticle != null)
            {
                _repository.Delete(familleArticle);
            }
        }

        public List<FamilleArticle> GetFamilleArticles()
        {
            return _repository.GetAll().ToList();
        }
    }
}
