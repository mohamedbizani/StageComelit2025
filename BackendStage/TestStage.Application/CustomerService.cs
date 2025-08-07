using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Data;

namespace TestStage.Application
{
    public class CustomerService
    {
        private readonly ICustomerRepository _repository;

        public CustomerService(ICustomerRepository repository)
        {
            _repository = repository;
        }

        public Customer GetCustomer(int id)
        {
            return _repository.GetById(id);
        }

        public void AddCustomer(Customer customer)
        {
            _repository.Add(customer);
        }

        public void UpdateCustomer(Customer customer)
        {
            _repository.Update(customer); 
        }

        public void DeleteCustomer(int id)
        {
            var customer = _repository.GetById(id);
            if (customer != null)
            {
                _repository.Delete(customer); 
            }
        }

        public List<Customer> GetCustomers()
        {
            return _repository.GetAll().ToList(); 
        }


        public List<Customer> SearchCustomersByName(string name)
        {
            if (string.IsNullOrWhiteSpace(name))
            {
                return GetCustomers(); // Retourne tous les clients si le nom est vide
            }
            return _repository.SearchByName(name).ToList();
        }
    }
}