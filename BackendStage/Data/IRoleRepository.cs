using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Data
{
    public interface IRoleRepository
    {
        Role GetById(int id);
        void Add(Role role);
        void Update(Role role);
        void Delete(Role role);
        IEnumerable<Role> GetAll();
    }
}
