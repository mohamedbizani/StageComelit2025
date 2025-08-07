using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Data;

namespace TestStage.Infrastructure
{
    public class FournisseurRepository: IFournisseurRepository
    {
        private readonly OnlineStoreDBContext _context;

        public FournisseurRepository(OnlineStoreDBContext context)
        {
            _context = context;
        }

        public Fournisseur GetById(int id)
        {
            return _context.Fournisseurs.FirstOrDefault(c => c.id == id);
        }

        public void Add(Fournisseur fournisseur)
        {
            _context.Fournisseurs.Add(fournisseur);
            _context.SaveChanges();
        }
        public void Update(Fournisseur fournisseur)
        {
            _context.Fournisseurs.Update(fournisseur);
            _context.SaveChanges();
        }

        public void Delete(Fournisseur fournisseur)
        {
            _context.Fournisseurs.Remove(fournisseur);
            _context.SaveChanges();
        }

        public IEnumerable<Fournisseur> GetAll()
        {
            return _context.Fournisseurs.ToList();
        }

    }
}
