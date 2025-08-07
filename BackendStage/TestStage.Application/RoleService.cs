using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Data;

namespace TestStage.Application
{
    public class RoleService
    {
        private readonly IRoleRepository _repository;

        public RoleService(IRoleRepository repository)
        {
            _repository = repository;
        }

        public Role GetRole(int id)
        {
            return _repository.GetById(id);
        }

        public void AddRole(Role role)
        {
            _repository.Add(role);
        }

        public void UpdateRole(Role role)
        {
            _repository.Update(role);
        }

        public void DeleteRole(int id)
        {
            var role = _repository.GetById(id);
            if (role != null)
            {
                _repository.Delete(role);
            }
        }

        public List<Role> GetRoles()
        {
            return _repository.GetAll().ToList();
        }
    }
}
