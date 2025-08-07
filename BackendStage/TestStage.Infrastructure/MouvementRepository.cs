using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Data;

namespace TestStage.Infrastructure
{
    public class MouvementRepository :IMouvementRepository
    {
        private readonly OnlineStoreDBContext _context;

        public MouvementRepository(OnlineStoreDBContext context)
        {
            _context = context;
        }

        public Mouvement GetById(int id)
        {
            return _context.Mouvements.FirstOrDefault(c => c.id == id);
        }

        public void Add(Mouvement mouvement)
        {
            _context.Mouvements.Add(mouvement);
            _context.SaveChanges();
        }
        public void Update(Mouvement mouvement)
        {
            _context.Mouvements.Update(mouvement);
            _context.SaveChanges();
        }

        public void Delete(Mouvement mouvement)
        {
            _context.Mouvements.Remove(mouvement);
            _context.SaveChanges();
        }

        public IEnumerable<Mouvement> GetAll()
        {
            return _context.Mouvements.ToList();
        }
    }
}
