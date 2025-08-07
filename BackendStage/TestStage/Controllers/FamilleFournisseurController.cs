using Data.Dtos;
using Data;
using Microsoft.AspNetCore.Mvc;
using TestStage.Application;
using AutoMapper;

namespace TestStage.Controllers
{
    [Route("[controller]")]
    public class FamilleFournisseurController : ControllerBase
    {
        private readonly FamilleFournisseurService _service;
        private readonly IMapper _mapper;

        public FamilleFournisseurController(FamilleFournisseurService service, IMapper mapper)
        {
            _service = service;
            _mapper = mapper;
        }

        [Route("GetFamilleFournisseurs")]
        [HttpGet]
        public IActionResult Get()
        {
            var familleFournisseurs = _service.GetFamilleFournisseurs();
            return Ok(_mapper.Map<List<FamilleFournisseurDto>>(familleFournisseurs));
        }

        [Route("GetFamilleFournisseur/{id}")]
        [HttpGet]
        public IActionResult GetById(int id)
        {
            if (id <= 0)
            {
                return BadRequest();
            }

            var familleFournisseur = _service.GetFamilleFournisseur(id);
            if (familleFournisseur == null)
            {
                return NotFound();
            }

            return Ok(_mapper.Map<ArticleDto>(familleFournisseur));
        }

        [Route("AddFamilleFournisseurs")]
        [HttpPost]
        public IActionResult Post([FromBody] AddFamilleFournisseurDto familleFournisseurDto)
        {
            if (familleFournisseurDto == null) return BadRequest();
            var familleFournisseur = _mapper.Map<FamilleFournisseur>(familleFournisseurDto);
            _service.AddFamilleFournisseur(familleFournisseur);
            return Ok();
        }

        [Route("UpdateFamilleFournisseur")]
        [HttpPut]
        public IActionResult Put([FromBody] UpdateFamilleFournisseurDto familleFournisseurDto)
        {
            if (familleFournisseurDto == null || familleFournisseurDto.id <= 0)
            {
                return BadRequest();
            }

            var familleFournisseur = _mapper.Map<FamilleFournisseur>(familleFournisseurDto);
            _service.UpdateFamilleFournisseur(familleFournisseur);
            return Ok();
        }

        [Route("DeleteFamilleFournisseur/{id}")]
        [HttpDelete]
        public IActionResult Delete(int id)
        {
            if (id <= 0)
            {
                return BadRequest();
            }

            var familleFournisseur = _service.GetFamilleFournisseur(id);
            if (familleFournisseur == null)
            {
                return NotFound();
            }

            _service.DeleteFamilleFournisseur(id);
            return Ok();
        }
    }
}
