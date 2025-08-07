using Data.Dtos;
using Data;
using Microsoft.AspNetCore.Mvc;
using TestStage.Application;
using AutoMapper;

namespace TestStage.Controllers
{
    [Route("[controller]")]
    public class FamilleArticleController : ControllerBase
    {
        private readonly FamilleArticleService _service;
        private readonly IMapper _mapper;

        public FamilleArticleController(FamilleArticleService service, IMapper mapper)
        {
            _service = service;
            _mapper = mapper;
        }

        [Route("GetFamilleArticles")]
        [HttpGet]
        public IActionResult Get()
        {
            var familleArticles = _service.GetFamilleArticles();
            return Ok(_mapper.Map<List<FamilleArticleDto>>(familleArticles));
        }

        [Route("GetFamilleArticle/{id}")]
        [HttpGet]
        public IActionResult GetById(int id)
        {
            if (id <= 0)
            {
                return BadRequest();
            }

            var familleArticle = _service.GetFamilleArticle(id);
            if (familleArticle == null)
            {
                return NotFound();
            }

            return Ok(_mapper.Map<ArticleDto>(familleArticle));
        }

        [Route("AddFamilleArticles")]
        [HttpPost]
        public IActionResult Post([FromBody] AddFamilleArticleDto familleArticleDto)
        {
            if (familleArticleDto == null) return BadRequest();
            var familleArticle = _mapper.Map<FamilleArticle>(familleArticleDto);
            _service.AddFamilleArticle(familleArticle);
            return Ok();
        }

        [Route("UpdateFamilleArticle")]
        [HttpPut]
        public IActionResult Put([FromBody] UpdateFamilleArticleDto familleArticleDto)
        {
            if (familleArticleDto == null || familleArticleDto.id <= 0)
            {
                return BadRequest();
            }

            var familleArticle = _mapper.Map<FamilleArticle>(familleArticleDto);
            _service.UpdateFamilleArticle(familleArticle);
            return Ok();
        }

        [Route("DeleteFamilleArticle/{id}")]
        [HttpDelete]
        public IActionResult Delete(int id)
        {
            if (id <= 0)
            {
                return BadRequest();
            }

            var familleArticle = _service.GetFamilleArticle(id);
            if (familleArticle == null)
            {
                return NotFound();
            }

            _service.DeleteFamilleArticle(id);
            return Ok();
        }
    }
}
