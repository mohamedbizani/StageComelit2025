using Data.Dtos;
using Data;
using Microsoft.AspNetCore.Mvc;
using TestStage.Application;
using AutoMapper;

namespace TestStage.Controllers
{
    [Route("[controller]")]
    public class UserController : ControllerBase
    {
        private readonly UserService _service;
        private readonly IMapper _mapper;

        public UserController(UserService service, IMapper mapper)
        {
            _service = service;
            _mapper = mapper;
        }

        [Route("GetUsers")]
        [HttpGet]
        public IActionResult Get()
        {
            var users = _service.GetUsers();
            return Ok(_mapper.Map<List<UserDto>>(users));
        }

        [Route("GetUser/{id}")]
        [HttpGet]
        public IActionResult GetById(int id)
        {
            if (id <= 0)
            {
                return BadRequest();
            }

            var user = _service.GetUser(id);
            if (user == null)
            {
                return NotFound();
            }

            return Ok(_mapper.Map<UserDto>(user));
        }

        [Route("AddUsers")]
        [HttpPost]
        public IActionResult Post([FromBody] AddUserDto userDto)
        {
            if (userDto == null) return BadRequest();
            var user = _mapper.Map<User>(userDto);
            _service.AddUser(user);
            return Ok();
        }

        [Route("UpdateUser")]
        [HttpPut]
        public IActionResult Put([FromBody] UpdateUserDto userDto)
        {
            if (userDto == null || userDto.id <= 0)
            {
                return BadRequest();
            }

            var user = _mapper.Map<User>(userDto);
            _service.UpdateUser(user);
            return Ok();
        }

        [Route("DeleteUser/{id}")]
        [HttpDelete]
        public IActionResult Delete(int id)
        {
            if (id <= 0)
            {
                return BadRequest();
            }

            var user = _service.GetUser(id);
            if (user == null)
            {
                return NotFound();
            }

            _service.DeleteUser(id);
            return Ok();
        }
        [Route("Login")]
        [HttpPost]
        public IActionResult Login([FromBody] LoginDto loginDto)
        {
            if (loginDto == null || string.IsNullOrEmpty(loginDto.username) || string.IsNullOrEmpty(loginDto.password))
                return BadRequest();

            var success = _service.Login(loginDto.username, loginDto.password);
            if (success)
            {
                // Générez un token JWT ou retournez un succès (à implémenter)
                return Ok(new { Message = "Login successful" });
            }
            return Unauthorized(new { Message = "Invalid username or password" });
        }

        [Route("ForgotPassword")]
        [HttpPost]
        public IActionResult ForgotPassword([FromBody] ForgotPasswordDto forgotPasswordDto)
        {
            if (forgotPasswordDto == null || string.IsNullOrEmpty(forgotPasswordDto.email))
                return BadRequest();

            var token = _service.ForgotPassword(forgotPasswordDto.email);
            if (token == null)
                return NotFound(new { Message = "Email not found" });

            // Envoyez le token par email (à implémenter avec un service d'email)
            // Exemple : return Ok(new { ResetLink = $"https://yourdomain.com/reset?token={token}" });
            return Ok(new { Message = "Reset token generated. Check your email." });
        }

        [Route("ResetPassword")]
        [HttpPost]
        public IActionResult ResetPassword([FromBody] ResetPasswordDto resetPasswordDto)
        {
            if (resetPasswordDto == null || string.IsNullOrEmpty(resetPasswordDto.Email) || string.IsNullOrEmpty(resetPasswordDto.Token) || string.IsNullOrEmpty(resetPasswordDto.NewPassword))
                return BadRequest();

            var success = _service.ResetPassword(resetPasswordDto.Email, resetPasswordDto.Token, resetPasswordDto.NewPassword);
            if (success)
            {
                return Ok(new { Message = "Password reset successful" });
            }
            return BadRequest(new { Message = "Invalid token or expired" });
        }


    }
}