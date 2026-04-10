import Autor from "../../domain/entities/Autor.js";
export default class CreateAutor {
  constructor(r) { this.r = r; }
  async execute(data) { return await this.r.save(new Autor(data)); }
}
