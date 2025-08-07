using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Data;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace TestStage.Infrastructure
{
    public class OnlineStoreDBContext : IdentityDbContext<IdentityUser>
    {
        public OnlineStoreDBContext(DbContextOptions<OnlineStoreDBContext> options) : base(options) { }
        public DbSet<Customer> Customers { get; set; }
        public DbSet<Item> Items { get; set; }
        public DbSet<Order> Orders { get; set; }
        public DbSet<OrderItem> OrderItems { get; set; }
        public DbSet<User> Users { get; set; }
        public DbSet<Role> Roles { get; set; }
        public DbSet<UserRole> UserRoles { get; set; }
        public DbSet<Mouvement> Mouvements { get; set; }
        public DbSet<Article> Articles { get; set; }
        public DbSet<Fournisseur> Fournisseurs { get; set; }
        public DbSet<FamilleFournisseur> FamilleFournisseurs { get; set; }
        public DbSet<FamilleArticle> FamilleArticles { get; set; }
        public DbSet<Audit> Audit { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure la relation one-to-one
            modelBuilder.Entity<Mouvement>()
                .HasOne(m => m.Article)
                .WithOne(a => a.Mouvement)
                .HasForeignKey<Mouvement>(m => m.ArticleId);

            // Assurez-vous que ArticleId est unique dans Mouvements
            modelBuilder.Entity<Mouvement>()
                .HasIndex(m => m.ArticleId)
                .IsUnique();



            // Relation many-to-many entre User et Role
            modelBuilder.Entity<User>()
                 .HasMany(u => u.UserRoles)
                 .WithOne(ur => ur.User)
                 .HasForeignKey(ur => ur.UserId)
                 .OnDelete(DeleteBehavior.Restrict); // Remplace Cascade par Restrict

            modelBuilder.Entity<Role>()
                .HasMany(r => r.UserRoles)
                .WithOne(ur => ur.Role)
                .HasForeignKey(ur => ur.RoleId)
                .OnDelete(DeleteBehavior.Restrict); // Remplace Cascade par Restrict

            // Définir la clé composite pour UserRole
            modelBuilder.Entity<UserRole>()
                .HasKey(ur => new { ur.UserId, ur.RoleId });


            // Mappage explicite pour les autres tables
            modelBuilder.Entity<Article>().ToTable("Articles");
            modelBuilder.Entity<Mouvement>().ToTable("Mouvements");
            modelBuilder.Entity<FamilleFournisseur>().ToTable("FamilleFournisseurs");
            modelBuilder.Entity<FamilleArticle>().ToTable("FamilleArticles");
            modelBuilder.Entity<Audit>().ToTable("Audit");
            modelBuilder.Entity<Customer>().ToTable("Customers");
            modelBuilder.Entity<Item>().ToTable("Items");
            modelBuilder.Entity<Order>().ToTable("Orders");
            modelBuilder.Entity<OrderItem>().ToTable("OrderItems");



            // Configuration des relations pour Audit
            modelBuilder.Entity<Audit>()
                .HasOne(a => a.User)
                .WithMany() // Pas de navigation inverse définie dans User
                .HasForeignKey(a => a.Userid)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Audit>()
                .HasOne(a => a.Mouvement)
                .WithMany() // Pas de navigation inverse définie dans Mouvement
                .HasForeignKey(a => a.Mouvementid)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Audit>()
                .HasOne(a => a.Fournisseur)
                .WithMany() // Pas de navigation inverse définie dans Fournisseur
                .HasForeignKey(a => a.Fournisseurid)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Audit>()
                .HasOne(a => a.Article)
                .WithMany() // Pas de navigation inverse définie dans Article
                .HasForeignKey(a => a.Articleid)
                .OnDelete(DeleteBehavior.Restrict);
        }

    }
}