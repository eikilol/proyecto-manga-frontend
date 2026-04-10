import Manga from "../../domain/entities/Manga.js";
export default class CreateManga {
  constructor(r) { this.r = r; }
  async execute(data) { return await this.r.save(new Manga(data)); }
}
