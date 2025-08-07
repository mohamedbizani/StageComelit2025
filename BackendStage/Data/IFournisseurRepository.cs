using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Data
{
    public interface IFournisseurRepository
    {
        Fournisseur GetById(int id);
        void Add(Fournisseur fournisseur);
        void Update(Fournisseur fournisseur);
        void Delete(Fournisseur fournisseur);
        IEnumerable<Fournisseur> GetAll();
    }
}
