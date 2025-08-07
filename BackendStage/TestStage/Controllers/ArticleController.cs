using Data.Dtos;
using Data;
using Microsoft.AspNetCore.Mvc;
using TestStage.Application;
using AutoMapper;

namespace TestStage.Controllers
{
    [Route("[controller]")]
    public class ArticleController : ControllerBase
    {
        private readonly ArticleService _service;
        private readonly IMapper _mapper;

        public ArticleController(ArticleService service, IMapper mapper)
        {
            _service = service;
            _mapper = mapper;
        }

        [Route("GetArticles")]
        [HttpGet]
        public IActionResult Get()
        {
            var articles = _service.GetArticles();
            return Ok(_mapper.Map<List<CustomerDto>>(articles));
        }

        [Route("GetArticle/{id}")]
        [HttpGet]
        public IActionResult GetById(int id)
        {
            if (id <= 0)
            {
                return BadRequest();
            }

            var article = _service.GetArticle(id);
            if (article == null)
            {
                return NotFound();
            }

            return Ok(_mapper.Map<ArticleDto>(article));
        }

        [Route("AddArticles")]
        [HttpPost]
        public IActionResult Post([FromBody] AddArticleDto articleDto)
        {
            if (articleDto == null) return BadRequest();
            var article = _mapper.Map<Article>(articleDto);
            _service.AddArticle(article);
            return Ok();
        }

        [Route("UpdateArticle")]
        [HttpPut]
        public IActionResult Put([FromBody] UpdateArticleDto articleDto)
        {
            if (articleDto == null || articleDto.id <= 0)
            {
                return BadRequest();
            }

            var article = _mapper.Map<Article>(articleDto);
            _service.UpdateArticle(article);
            return Ok();
        }

        [Route("DeleteArticle/{id}")]
        [HttpDelete]
        public IActionResult Delete(int id)
        {
            if (id <= 0)
            {
                return BadRequest();
            }

            var article = _service.GetArticle(id);
            if (article == null)
            {
                return NotFound();
            }

            _service.DeleteArticle(id);
            return Ok();
        }
    }
}
