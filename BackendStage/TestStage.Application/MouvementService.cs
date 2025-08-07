using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Data;

namespace TestStage.Application
{
    public class MouvementService
    {
        private readonly IMouvementRepository _repository;

        public MouvementService(IMouvementRepository repository)
        {
            _repository = repository;
        }

        public Mouvement GetMouvement(int id)
        {
            return _repository.GetById(id);
        }

        public void AddMouvement(Mouvement mouvement)
        {
            _repository.Add(mouvement);
        }

        public void UpdateMouvement(Mouvement mouvement)
        {
            _repository.Update(mouvement);
        }

        public void DeleteMouvement(int id)
        {
            var mouvement = _repository.GetById(id);
            if (mouvement != null)
            {
                _repository.Delete(mouvement);
            }
        }

        public List<Mouvement> GetMouvements()
        {
            return _repository.GetAll().ToList();
        }

    }
}
