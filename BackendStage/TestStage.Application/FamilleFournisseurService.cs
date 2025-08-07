using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Data;

namespace TestStage.Application
{
    public class FamilleFournisseurService
    {
        private readonly IFamilleFournisseurRepository _repository;

        public FamilleFournisseurService(IFamilleFournisseurRepository repository)
        {
            _repository = repository;
        }

        public FamilleFournisseur GetFamilleFournisseur(int id)
        {
            return _repository.GetById(id);
        }

        public void AddFamilleFournisseur(FamilleFournisseur familleFournisseur)
        {
            _repository.Add(familleFournisseur);
        }

        public void UpdateFamilleFournisseur(FamilleFournisseur familleFournisseur)
        {
            _repository.Update(familleFournisseur);
        }

        public void DeleteFamilleFournisseur(int id)
        {
            var familleFournisseur = _repository.GetById(id);
            if (familleFournisseur != null)
            {
                _repository.Delete(familleFournisseur);
            }
        }

        public List<FamilleFournisseur> GetFamilleFournisseurs()
        {
            return _repository.GetAll().ToList();
        }
    }
}
