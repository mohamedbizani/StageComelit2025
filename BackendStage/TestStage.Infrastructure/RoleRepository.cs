using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Data;

namespace TestStage.Infrastructure
{
    public class RoleRepository : IRoleRepository
    {
        private readonly OnlineStoreDBContext _context;

        public RoleRepository(OnlineStoreDBContext context)
        {
            _context = context;
        }

        public Role GetById(int id)
        {
            return _context.Roles.FirstOrDefault(c => c.id == id);
        }

        public void Add(Role role)
        {
            _context.Roles.Add(role);
            _context.SaveChanges();
        }
        public void Update(Role role)
        {
            _context.Roles.Update(role);
            _context.SaveChanges();
        }

        public void Delete(Role role)
        {
            _context.Roles.Remove(role);
            _context.SaveChanges();
        }

        public IEnumerable<Role> GetAll()
        {
            return _context.Roles.ToList();
        }
    }
}
