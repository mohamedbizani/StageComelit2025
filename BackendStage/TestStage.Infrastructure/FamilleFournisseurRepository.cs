using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Data;

namespace TestStage.Infrastructure
{
    public class FamilleFournisseurRepository : IFamilleFournisseurRepository
    {
        private readonly OnlineStoreDBContext _context;

        public FamilleFournisseurRepository(OnlineStoreDBContext context)
        {
            _context = context;
        }

        public FamilleFournisseur GetById(int id)
        {
            return _context.FamilleFournisseurs.FirstOrDefault(c => c.id == id);
        }

        public void Add(FamilleFournisseur familleFournisseur)
        {
            _context.FamilleFournisseurs.Add(familleFournisseur);
            _context.SaveChanges();
        }
        public void Update(FamilleFournisseur familleFournisseur)
        {
            _context.FamilleFournisseurs.Update(familleFournisseur);
            _context.SaveChanges();
        }

        public void Delete(FamilleFournisseur familleFournisseur)
        {
            _context.FamilleFournisseurs.Remove(familleFournisseur);
            _context.SaveChanges();
        }

        public IEnumerable<FamilleFournisseur> GetAll()
        {
            return _context.FamilleFournisseurs.ToList();
        }
    }
}
