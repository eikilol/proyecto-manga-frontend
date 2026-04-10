import MangaRepository from "../../domain/repositories/MangaRepository.js";
const BASE_URL = import.meta.env.VITE_API_URL;

export default class ApiMangaRepository extends MangaRepository {
  async save(manga) {
    const res = await fetch(`${BASE_URL}/mangas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(manga),
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  }
  async findAll() {
    const res = await fetch(`${BASE_URL}/mangas`);
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  }
  async findByTitulo(titulo) {
    const res = await fetch(`${BASE_URL}/mangas/${encodeURIComponent(titulo)}`);
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  }
  async delete(id) {
    const res = await fetch(`${BASE_URL}/mangas/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error(await res.text());
  }
}
