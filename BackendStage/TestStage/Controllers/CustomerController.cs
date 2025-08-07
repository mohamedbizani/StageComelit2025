using System.Net;
using Data;
using Data.DatabaseContext;
using Data.Dtos;
using Microsoft.AspNetCore.Mvc;
using AutoMapper;
using TestStage.Application;

namespace TestStage.Controllers
{
    [Route("[controller]")]
    public class CustomerController : ControllerBase
    {
        private readonly CustomerService _service;
        private readonly IMapper _mapper;

        public CustomerController(CustomerService service, IMapper mapper)
        {
            _service = service;
            _mapper = mapper;
        }

        [Route("GetCustomers")]
        [HttpGet]
        public IActionResult Get()
        {
            var customers = _service.GetCustomers();
            return Ok(_mapper.Map<List<CustomerDto>>(customers));
        }

        [Route("GetCustomer/{id}")]
        [HttpGet]
        public IActionResult GetById(int id)
        {
            if (id <= 0)
            {
                return BadRequest();
            }

            var customer = _service.GetCustomer(id);
            if (customer == null)
            {
                return NotFound();
            }

            return Ok(_mapper.Map<CustomerDto>(customer));
        }

        [Route("AddCustomers")]
        [HttpPost]
        public IActionResult Post([FromBody] AddCustomerDto customerDto)
        {
            if (customerDto == null) return BadRequest();
            var customer = _mapper.Map<Customer>(customerDto);
            _service.AddCustomer(customer);
            return Ok();
        }

        [Route("UpdateCustomer")]
        [HttpPut]
        public IActionResult Put([FromBody] UpdateCustomerDto customerDto)
        {
            if (customerDto == null || customerDto.Id <= 0)
            {
                return BadRequest();
            }

            var customer = _mapper.Map<Customer>(customerDto);
            _service.UpdateCustomer(customer);
            return Ok();
        }

        [Route("DeleteCustomer/{id}")]
        [HttpDelete]
        public IActionResult Delete(int id)
        {
            if (id <= 0)
            {
                return BadRequest();
            }

            var customer = _service.GetCustomer(id);
            if (customer == null)
            {
                return NotFound();
            }

            _service.DeleteCustomer(id);
            return Ok();
        }


        [Route("SearchCustomers")]
        [HttpGet]
        public IActionResult Search(string name)
        {
            if (string.IsNullOrWhiteSpace(name))
            {
                return BadRequest("Le paramètre 'name' est requis.");
            }

            var customers = _service.SearchCustomersByName(name);
            return Ok(_mapper.Map<List<CustomerDto>>(customers));
        }
    }
}