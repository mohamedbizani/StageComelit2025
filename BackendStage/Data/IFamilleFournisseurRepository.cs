using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Data
{
    public interface IFamilleFournisseurRepository
    {
        FamilleFournisseur GetById(int id);
        void Add(FamilleFournisseur familleFournisseur);
        void Update(FamilleFournisseur familleFournisseur);
        void Delete(FamilleFournisseur familleFournisseur);
        IEnumerable<FamilleFournisseur> GetAll();
    }
}
