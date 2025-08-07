using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Data;
using Data.DatabaseContext;

namespace TestStage.Infrastructure
{
    public class CustomerRepository : ICustomerRepository
    {
        private readonly OnlineStoreDBContext _context;

        public CustomerRepository(OnlineStoreDBContext context)
        {
            _context = context;
        }

        public Customer GetById(int id)
        {
            return _context.Customers.FirstOrDefault(c => c.Id == id);
        }

        public void Add(Customer customer)
        {
            _context.Customers.Add(customer);
            _context.SaveChanges();
        }
        public void Update(Customer customer)
        {
            _context.Customers.Update(customer);
            _context.SaveChanges();
        }

        public void Delete(Customer customer)
        {
            _context.Customers.Remove(customer);
            _context.SaveChanges();
        }

        public IEnumerable<Customer> GetAll()
        {
            return _context.Customers.ToList();
        }

        public IEnumerable<Customer> SearchByName(string name)
        {
            return _context.Customers
                .Where(c => c.Name.Contains(name)) // Recherche insensible à la casse
                .ToList();
        }
    }
}
