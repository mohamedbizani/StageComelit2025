using Data.Dtos;
using Data;
using Microsoft.AspNetCore.Mvc;
using TestStage.Application;
using AutoMapper;

namespace TestStage.Controllers
{
    [Route("[controller]")]
    public class RoleController : ControllerBase
    {
        private readonly RoleService _service;
        private readonly IMapper _mapper;

        public RoleController(RoleService service, IMapper mapper)
        {
            _service = service;
            _mapper = mapper;
        }

        [Route("Get Roles")]
        [HttpGet]
        public IActionResult Get()
        {
            var roles = _service.GetRoles();
            return Ok(_mapper.Map<List<CustomerDto>>(roles));
        }

        [Route("Get Role/{id}")]
        [HttpGet]
        public IActionResult GetById(int id)
        {
            if (id <= 0)
            {
                return BadRequest();
            }

            var role = _service.GetRole(id);
            if (role == null)
            {
                return NotFound();
            }

            return Ok(_mapper.Map<RoleDto>(role));
        }

        [Route("Add Roles")]
        [HttpPost]
        public IActionResult Post([FromBody] AddRoleDto roleDto)
        {
            if (roleDto == null) return BadRequest();
            var article = _mapper.Map<Role>(roleDto);
            _service.AddRole(article);
            return Ok();
        }

        [Route("UpdateRole")]
        [HttpPut]
        public IActionResult Put([FromBody] UpdateRoleDto roleDto)
        {
            if (roleDto == null || roleDto.id <= 0)
            {
                return BadRequest();
            }

            var role = _mapper.Map<Role>(roleDto);
            _service.UpdateRole(role);
            return Ok();
        }

        [Route("DeleteRole/{id}")]
        [HttpDelete]
        public IActionResult Delete(int id)
        {
            if (id <= 0)
            {
                return BadRequest();
            }

            var role = _service.GetRole(id);
            if (role == null)
            {
                return NotFound();
            }

            _service.DeleteRole(id);
            return Ok();
        }
    }
}
