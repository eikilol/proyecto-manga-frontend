export default class Manga {
  constructor({ id, titulo, autor, precio, stock }) {
    if (!titulo) throw new Error("Titulo is required");
    if (!autor)  throw new Error("Autor is required");
    if (precio == null || Number(precio) < 0) throw new Error("Precio must be >= 0");
    if (stock == null || !Number.isInteger(Number(stock)) || Number(stock) < 0)
      throw new Error("Stock must be an integer >= 0");

    this.id     = id;
    this.titulo = titulo;
    this.autor  = autor;
    this.precio = Number(precio);
    this.stock  = Number(stock);
  }
}
