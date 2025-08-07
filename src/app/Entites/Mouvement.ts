export class Mouvement{
    constructor(
        public id?:number,
        public date?:Date,
        public quantite?:number,
        public type?:string,
        public destination?:string,
        public ArticleId?:number,
        public FournisseurId?:number,
){}
}