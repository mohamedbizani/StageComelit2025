using Data.Dtos;
using Data;
using Microsoft.AspNetCore.Mvc;
using TestStage.Application;
using AutoMapper;

namespace TestStage.Controllers
{
    [Route("[controller]")]
    public class MouvementController : ControllerBase
    {
        private readonly MouvementService _service;
        private readonly IMapper _mapper;

        public MouvementController(MouvementService service, IMapper mapper)
        {
            _service = service;
            _mapper = mapper;
        }

        [Route("GetMouvements")]
        [HttpGet]
        public IActionResult Get()
        {
            var mouvements = _service.GetMouvements();
            return Ok(_mapper.Map<List<MouvementDto>>(mouvements));
        }

        [Route("GetMouvement/{id}")]
        [HttpGet]
        public IActionResult GetById(int id)
        {
            if (id <= 0)
            {
                return BadRequest();
            }

            var mouvement = _service.GetMouvement(id);
            if (mouvement == null)
            {
                return NotFound();
            }

            return Ok(_mapper.Map<MouvementDto>(mouvement));
        }

        [Route("AddMouvements")]
        [HttpPost]
        public IActionResult Post([FromBody] AddMouvementDto mouvementDto)
        {
            if (mouvementDto == null) return BadRequest();
            var mouvement = _mapper.Map<Mouvement>(mouvementDto);
            _service.AddMouvement(mouvement);
            return Ok();
        }

        [Route("UpdateMouvement")]
        [HttpPut]
        public IActionResult Put([FromBody] UpdateMouvementDto mouvementDto)
        {
            if (mouvementDto == null || mouvementDto.id <= 0)
            {
                return BadRequest();
            }

            var mouvement = _mapper.Map<Mouvement>(mouvementDto);
            _service.UpdateMouvement(mouvement);
            return Ok();
        }

        [Route("DeleteMouvement/{id}")]
        [HttpDelete]
        public IActionResult Delete(int id)
        {
            if (id <= 0)
            {
                return BadRequest();
            }

            var mouvement = _service.GetMouvement(id);
            if (mouvement == null)
            {
                return NotFound();
            }

            _service.DeleteMouvement(id);
            return Ok();
        }
    }
}
