import { ref } from "vue";
import { createManga, getAllMangas, deleteManga } from "../config/container.js";

export function useMangas() {
  const mangas  = ref([]);
  const error   = ref(null);
  const loading = ref(false);

  async function fetchAll() {
    loading.value = true;
    try { mangas.value = await getAllMangas.execute(); }
    catch (err) { error.value = err.message; }
    finally { loading.value = false; }
  }

  async function create(data) {
    try { await createManga.execute(data); await fetchAll(); }
    catch (err) { error.value = err.message; }
  }

  async function remove(id) {
    try { await deleteManga.execute(id); await fetchAll(); }
    catch (err) { error.value = err.message; }
  }

  return { mangas, error, loading, fetchAll, create, remove };
}
