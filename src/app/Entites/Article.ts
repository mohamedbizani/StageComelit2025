export class Article{
    constructor(
        public id?:number,
        public nom?:string,
        public photo?:string,
        public type?:string,
        public dimension?:string,
        public familleArticleId?:number,
){}
}