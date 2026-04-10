export default class DeleteAutor {
  constructor(r) { this.r = r; }
  async execute(id) { return await this.r.delete(id); }
}
