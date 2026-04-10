export default class GetAllMangas {
  constructor(r) { this.r = r; }
  async execute() { return await this.r.findAll(); }
}
