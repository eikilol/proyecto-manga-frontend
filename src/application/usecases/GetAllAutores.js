export default class GetAllAutores {
  constructor(r) { this.r = r; }
  async execute() { return await this.r.findAll(); }
}
