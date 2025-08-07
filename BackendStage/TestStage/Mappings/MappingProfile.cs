using AutoMapper;
using Data;
using Data.Dtos;
using Microsoft.AspNetCore.Identity;

namespace TestStage.Mappings
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            // Mappage de User vers UserDto
            CreateMap<User, UserDto>()
               .ForMember(dest => dest.username, opt => opt.MapFrom(src => src.username))
               .ForMember(dest => dest.email, opt => opt.MapFrom(src => src.email))
               .ForMember(dest => dest.password, opt => opt.MapFrom(src => BCrypt.Net.BCrypt.HashPassword(src.password)));
               

            // Mappage de AddCustomerDto vers Customer
            CreateMap<AddUserDto, User>().ForMember(dest => dest.id, opt => opt.Ignore());
               // .ForMember(dest => dest.username, opt => opt.MapFrom(src => src.username)) // Mappe Username vers UserName (Identity)
               // .ForMember(dest => dest.email, opt => opt.MapFrom(src => src.email))
               // .ForMember(dest => dest.UserRoles, opt => opt.Ignore())
               // .AfterMap((src, dest) => dest.PasswordHash = new PasswordHasher<User>().HashPassword(dest, src.password)); // Hache le mot de passe

            // Mappage de UpdateCustomerDto vers Customer
            CreateMap<UpdateUserDto, User>();

            // Nouveau mappage pour Mouvement
            CreateMap<AddMouvementDto, Mouvement>()
                .ForMember(dest => dest.id, opt => opt.Ignore()) // id est auto-incrémenté
                .ForMember(dest => dest.date, opt => opt.MapFrom(src => src.date))
                .ForMember(dest => dest.quantite, opt => opt.MapFrom(src => src.quantite))
                .ForMember(dest => dest.type, opt => opt.MapFrom(src => src.type))
                .ForMember(dest => dest.destination, opt => opt.MapFrom(src => src.destination))
                .ForMember(dest => dest.ArticleId, opt => opt.MapFrom(src => src.ArticleId))
                .ForMember(dest => dest.FournisseurId, opt => opt.MapFrom(src => src.FournisseurId))
                .ForMember(dest => dest.Article, opt => opt.Ignore())
                .ForMember(dest => dest.Fournisseur, opt => opt.Ignore());


            // Nouveau mappage pour Article
            CreateMap<AddArticleDto, Article>()
                .ForMember(dest => dest.id, opt => opt.Ignore()) // id est auto-incrémenté
                .ForMember(dest => dest.nom, opt => opt.MapFrom(src => src.nom))
                .ForMember(dest => dest.photo, opt => opt.MapFrom(src => src.photo))
                .ForMember(dest => dest.famillearticleId, opt => opt.MapFrom(src => src.familleArticleId))
                .ForMember(dest => dest.Mouvement, opt => opt.Ignore()); // Relation ignorée


            // Nouveau mappage pour Article
            CreateMap<UpdateArticleDto, Article>()
                .ForMember(dest => dest.id, opt => opt.Ignore()) // id est auto-incrémenté
                .ForMember(dest => dest.nom, opt => opt.MapFrom(src => src.nom))
                .ForMember(dest => dest.photo, opt => opt.MapFrom(src => src.photo));

            CreateMap<AddFamilleArticleDto, FamilleArticle>()
               .ForMember(dest => dest.id, opt => opt.Ignore()) // id est auto-incrémenté
               .ForMember(dest => dest.Nom, opt => opt.MapFrom(src => src.Nom));

            // Nouveau mappage pour FamilleArticle
            CreateMap<UpdateFamilleArticleDto, FamilleArticle>()
                .ForMember(dest => dest.id, opt => opt.MapFrom(src => src.id)) // id est fourni pour la mise à jour
                .ForMember(dest => dest.Nom, opt => opt.MapFrom(src => src.Nom));
                

            CreateMap<AddFamilleFournisseurDto, FamilleFournisseur>()
              .ForMember(dest => dest.id, opt => opt.Ignore()) // id est auto-incrémenté
              .ForMember(dest => dest.Nom, opt => opt.MapFrom(src => src.Nom));

            CreateMap<UpdateFamilleFournisseurDto, FamilleFournisseur>()
                .ForMember(dest => dest.id, opt => opt.MapFrom(src => src.id)) // id est fourni pour la mise à jour
                .ForMember(dest => dest.Nom, opt => opt.MapFrom(src => src.Nom));


            CreateMap<AddFournisseurDto, Fournisseur>()
                .ForMember(dest => dest.id, opt => opt.Ignore()) // id est auto-incrémenté
                .ForMember(dest => dest.nom, opt => opt.MapFrom(src => src.nom))
                .ForMember(dest => dest.contactinfo, opt => opt.MapFrom(src => src.contactinfo))
                .ForMember(dest => dest.adresse, opt => opt.MapFrom(src => src.adresse))
                .ForMember(dest => dest.famillefournisseurId, opt => opt.MapFrom(src => src.famillefournisseurId))
                .ForMember(dest => dest.Mouvements, opt => opt.Ignore()); // Relation ignorée


            CreateMap<UpdateFournisseurDto, Fournisseur>()
                            .ForMember(dest => dest.id, opt => opt.MapFrom(src => src.id)) // id est fourni pour la mise à jour
                            .ForMember(dest => dest.nom, opt => opt.MapFrom(src => src.nom))
                            .ForMember(dest => dest.contactinfo, opt => opt.MapFrom(src => src.contactinfo))
                            .ForMember(dest => dest.adresse, opt => opt.MapFrom(src => src.adresse))
                            .ForMember(dest => dest.Mouvements, opt => opt.Ignore()); // Relation ignorée



            CreateMap<AddRoleDto, Role>()
                .ForMember(dest => dest.id, opt => opt.Ignore()) // id est auto-incrémenté
                .ForMember(dest => dest.rolename, opt => opt.MapFrom(src => src.rolename))
                .ForMember(dest => dest.UserRoles, opt => opt.Ignore()); // Relation ignorée



        }
    }
}