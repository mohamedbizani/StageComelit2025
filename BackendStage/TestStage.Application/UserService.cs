using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Data;
using BCrypt.Net;
namespace TestStage.Application
{
    public class UserService
    {
        private readonly IUserRepository _repository;

        public UserService(IUserRepository repository)
        {
            _repository = repository;
        }

        public User GetUser(int id)
        {
            return _repository.GetById(id);
        }

        public void AddUser(User user)
        {
            user.password = BCrypt.Net.BCrypt.HashPassword(user.password);
            user.passwordResetToken = string.Empty; // Initialisation par défaut
            user.passwordResetTokenExpiry = null; // Initialisation par défaut
            _repository.Add(user);
        }

        public void UpdateUser(User user)
        {
            if (!string.IsNullOrEmpty(user.password))
            {
                user.password = BCrypt.Net.BCrypt.HashPassword(user.password);
            }
            _repository.Update(user);
        }

        public void DeleteUser(int id)
        {
            var user = _repository.GetById(id);
            if (user != null)
            {
                _repository.Delete(user);
            }
        }

        public List<User> GetUsers()
        {
            return _repository.GetAll().ToList();
        }

        public bool Login(string username, string password)
        {
            var user = _repository.GetAll().FirstOrDefault(u => u.username == username);
            if (user == null || string.IsNullOrEmpty(user.password))
                return false;

            try
            {
                return BCrypt.Net.BCrypt.Verify(password, user.password);
            }
            catch (SaltParseException ex)
            {
                // Loggez l'erreur pour débogage
                Console.WriteLine($"SaltParseException: {ex.Message}");
                return false; // Ou mettez à jour le hash si possible
            }
        }
        public string ForgotPassword(string email)
        {
            var user = _repository.GetAll().FirstOrDefault(u => u.email == email);
            if (user == null) return null;

            // Générez un token temporaire (par exemple, un GUID)
            var token = Guid.NewGuid().ToString();
            // Stockez le token avec une date d'expiration (vous pouvez ajouter une table ou une colonne)
            // Pour simplifier, supposons une colonne temporaire dans User (à implémenter via migration)
            user.passwordResetToken = token;
            user.passwordResetTokenExpiry = DateTime.UtcNow.AddHours(1); // Expire dans 1 heure
            _repository.Update(user);

            return token; // Retournez le token pour l'envoyer par email
        }

        public bool ResetPassword(string email, string token, string newPassword)
        {
            var user = _repository.GetAll().FirstOrDefault(u => u.email == email);
            if (user == null || string.IsNullOrEmpty(user.passwordResetToken) || user.passwordResetTokenExpiry == null)
                return false;

            if (user.passwordResetToken != token || user.passwordResetTokenExpiry < DateTime.UtcNow)
                return false;

            user.password = BCrypt.Net.BCrypt.HashPassword(newPassword);
            user.passwordResetToken = string.Empty; 
            user.passwordResetTokenExpiry = null;
            _repository.Update(user);

            return true;
        }



    }
}
