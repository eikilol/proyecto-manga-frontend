<template>
  <main>
    <h1>Inventario de Mangas</h1>
    <form @submit.prevent="handleCreate">
      <AppInput id="titulo" label="Título" placeholder="Título del manga" v-model="form.titulo" :error="errors.titulo" />
      <AppInput id="autor" label="Autor" placeholder="Nombre del autor" v-model="form.autor" :error="errors.autor" />
      <AppInput id="precio" label="Precio" type="number" placeholder="0" v-model="form.precio" :error="errors.precio" />
      <AppInput id="stock" label="Stock" type="number" placeholder="0" v-model="form.stock" :error="errors.stock" />
      <AppButton type="submit" label="Agregar manga" :disabled="loading" />
    </form>
    <p v-if="error" class="msg-error">{{ error }}</p>
    <table v-if="mangas.length">
      <thead>
        <tr><th>Título</th><th>Autor</th><th>Precio</th><th>Stock</th><th></th></tr>
      </thead>
      <tbody>
        <tr v-for="manga in mangas" :key="manga.id || manga._id">
          <td>{{ manga.titulo }}</td>
          <td>{{ manga.autor }}</td>
          <td>{{ manga.precio }}</td>
          <td>{{ manga.stock }}</td>
          <td><AppButton label="Eliminar" @click="handleDelete(manga.id || manga._id)" /></td>
        </tr>
      </tbody>
    </table>
    <p v-else-if="!loading" class="msg-empty">No hay mangas.</p>
  </main>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useMangas }      from "../infrastructure/composables/useMangas.js";
import AppInput           from "../components/AppInput.vue";
import AppButton          from "../components/AppButton.vue";
import { v4 as uuidv4 }  from "uuid";

const { mangas, error, loading, fetchAll, create, remove } = useMangas();
const form   = ref({ titulo: "", autor: "", precio: "", stock: "" });
const errors = ref({ titulo: "", autor: "", precio: "", stock: "" });

function validate() {
  errors.value = { titulo: "", autor: "", precio: "", stock: "" };
  if (!form.value.titulo)       errors.value.titulo = "El título es requerido";
  if (!form.value.autor)        errors.value.autor  = "El autor es requerido";
  if (form.value.precio === "") errors.value.precio = "El precio es requerido";
  if (form.value.stock  === "") errors.value.stock  = "El stock es requerido";
  return Object.values(errors.value).every(e => e === "");
}

async function handleCreate() {
  if (!validate()) return;
  await create({ id: uuidv4(), ...form.value });
  form.value = { titulo: "", autor: "", precio: "", stock: "" };
}

async function handleDelete(id) { await remove(id); }
onMounted(fetchAll);
</script>
