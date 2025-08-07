using Data.Dtos;
using Data;
using Microsoft.AspNetCore.Mvc;
using TestStage.Application;
using AutoMapper;

namespace TestStage.Controllers
{
    [Route("[controller]")]
    public class FournisseurController : ControllerBase
    {
        private readonly FournisseurService _service;
        private readonly IMapper _mapper;

        public FournisseurController(FournisseurService service, IMapper mapper)
        {
            _service = service;
            _mapper = mapper;
        }

        [Route("GetFournisseurs")]
        [HttpGet]
        public IActionResult Get()
        {
            var fournisseurs = _service.GetFournisseurs();
            return Ok(_mapper.Map<List<FournisseurDto>>(fournisseurs));
        }

        [Route("GetFournisseur/{id}")]
        [HttpGet]
        public IActionResult GetById(int id)
        {
            if (id <= 0)
            {
                return BadRequest();
            }

            var fournisseur = _service.GetFournisseur(id);
            if (fournisseur == null)
            {
                return NotFound();
            }

            return Ok(_mapper.Map<FournisseurDto>(fournisseur));
        }

        [Route("AddFournisseurs")]
        [HttpPost]
        public IActionResult Post([FromBody] AddFournisseurDto fournisseurDto)
        {
            if (fournisseurDto == null) return BadRequest();
            var fournisseur = _mapper.Map<Fournisseur>(fournisseurDto);
            _service.AddFournisseur(fournisseur);
            return Ok();
        }

        [Route("UpdateFournisseur")]
        [HttpPut]
        public IActionResult Put([FromBody] UpdateFournisseurDto fournisseurDto)
        {
            if (fournisseurDto == null || fournisseurDto.id <= 0)
            {
                return BadRequest();
            }

            var fournisseur = _mapper.Map<Fournisseur>(fournisseurDto);
            _service.UpdateFournisseur(fournisseur);
            return Ok();
        }

        [Route("DeleteFournisseur/{id}")]
        [HttpDelete]
        public IActionResult Delete(int id)
        {
            if (id <= 0)
            {
                return BadRequest();
            }

            var fournisseur = _service.GetFournisseur(id);
            if (fournisseur == null)
            {
                return NotFound();
            }

            _service.DeleteFournisseur(id);
            return Ok();
        }
    }
}
