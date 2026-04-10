import { ref } from "vue";
import { createAutor, getAllAutores, deleteAutor } from "../config/container.js";

export function useAutores() {
  const autores = ref([]);
  const error   = ref(null);
  const loading = ref(false);

  async function fetchAll() {
    loading.value = true;
    try { autores.value = await getAllAutores.execute(); }
    catch (err) { error.value = err.message; }
    finally { loading.value = false; }
  }

  async function create(data) {
    try { await createAutor.execute(data); await fetchAll(); }
    catch (err) { error.value = err.message; }
  }

  async function remove(id) {
    try { await deleteAutor.execute(id); await fetchAll(); }
    catch (err) { error.value = err.message; }
  }

  return { autores, error, loading, fetchAll, create, remove };
}
