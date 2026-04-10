<template>
  <main>
    <h1>Inventario de Autores</h1>
    <form @submit.prevent="handleCreate">
      <AppInput id="nombre" label="Nombre" placeholder="Nombre del autor" v-model="form.nombre" :error="errors.nombre" />
      <AppInput id="nacionalidad" label="Nacionalidad" placeholder="Ej: Japonesa" v-model="form.nacionalidad" :error="errors.nacionalidad" />
      <AppInput id="edad" label="Edad" type="number" placeholder="0" v-model="form.edad" :error="errors.edad" />
      <AppButton type="submit" label="Agregar autor" :disabled="loading" />
    </form>
    <p v-if="error" class="msg-error">{{ error }}</p>
    <table v-if="autores.length">
      <thead>
        <tr><th>Nombre</th><th>Nacionalidad</th><th>Edad</th><th></th></tr>
      </thead>
      <tbody>
        <tr v-for="autor in autores" :key="autor.id || autor._id">
          <td>{{ autor.nombre }}</td>
          <td>{{ autor.nacionalidad }}</td>
          <td>{{ autor.edad }}</td>
          <td><AppButton label="Eliminar" @click="handleDelete(autor.id || autor._id)" /></td>
        </tr>
      </tbody>
    </table>
    <p v-else-if="!loading" class="msg-empty">No hay autores.</p>
  </main>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useAutores }     from "../infrastructure/composables/useAutores.js";
import AppInput           from "../components/AppInput.vue";
import AppButton          from "../components/AppButton.vue";
import { v4 as uuidv4 }  from "uuid";

const { autores, error, loading, fetchAll, create, remove } = useAutores();
const form   = ref({ nombre: "", nacionalidad: "", edad: "" });
const errors = ref({ nombre: "", nacionalidad: "", edad: "" });

function validate() {
  errors.value = { nombre: "", nacionalidad: "", edad: "" };
  if (!form.value.nombre)          errors.value.nombre       = "El nombre es requerido";
  if (!form.value.nacionalidad)    errors.value.nacionalidad = "La nacionalidad es requerida";
  if (form.value.edad === "")      errors.value.edad         = "La edad es requerida";
  return Object.values(errors.value).every(e => e === "");
}

async function handleCreate() {
  if (!validate()) return;
  await create({ id: uuidv4(), ...form.value });
  form.value = { nombre: "", nacionalidad: "", edad: "" };
}

async function handleDelete(id) { await remove(id); }
onMounted(fetchAll);
</script>
