import AutorRepository from "../../domain/repositories/AutorRepository.js";
const BASE_URL = import.meta.env.VITE_API_URL;

export default class ApiAutorRepository extends AutorRepository {
  async save(autor) {
    const res = await fetch(`${BASE_URL}/autores`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(autor),
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  }
  async findAll() {
    const res = await fetch(`${BASE_URL}/autores`);
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  }
  async findByNombre(nombre) {
    const res = await fetch(`${BASE_URL}/autores/${encodeURIComponent(nombre)}`);
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  }
  async delete(id) {
    const res = await fetch(`${BASE_URL}/autores/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error(await res.text());
  }
}
