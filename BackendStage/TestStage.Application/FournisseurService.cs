using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Data;

namespace TestStage.Application
{
    public class FournisseurService
    {
        private readonly IFournisseurRepository _repository;

        public FournisseurService(IFournisseurRepository repository)
        {
            _repository = repository;
        }

        public Fournisseur GetFournisseur(int id)
        {
            return _repository.GetById(id);
        }

        public void AddFournisseur(Fournisseur fournisseur)
        {
            _repository.Add(fournisseur);
        }

        public void UpdateFournisseur(Fournisseur fournisseur)
        {
            _repository.Update(fournisseur);
        }

        public void DeleteFournisseur(int id)
        {
            var fournisseur = _repository.GetById(id);
            if (fournisseur != null)
            {
                _repository.Delete(fournisseur);
            }
        }

        public List<Fournisseur> GetFournisseurs()
        {
            return _repository.GetAll().ToList();
        }

    }
}
