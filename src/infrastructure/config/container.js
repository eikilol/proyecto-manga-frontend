import ApiMangaRepository from "../repositories/ApiMangaRepository.js";
import ApiAutorRepository from "../repositories/ApiAutorRepository.js";
import CreateManga        from "../../application/usecases/CreateManga.js";
import GetAllMangas       from "../../application/usecases/GetAllMangas.js";
import DeleteManga        from "../../application/usecases/DeleteManga.js";
import CreateAutor        from "../../application/usecases/CreateAutor.js";
import GetAllAutores      from "../../application/usecases/GetAllAutores.js";
import DeleteAutor        from "../../application/usecases/DeleteAutor.js";

const mangaRepository = new ApiMangaRepository();
const autorRepository = new ApiAutorRepository();

export const createManga  = new CreateManga(mangaRepository);
export const getAllMangas  = new GetAllMangas(mangaRepository);
export const deleteManga  = new DeleteManga(mangaRepository);

export const createAutor  = new CreateAutor(autorRepository);
export const getAllAutores = new GetAllAutores(autorRepository);
export const deleteAutor  = new DeleteAutor(autorRepository);
