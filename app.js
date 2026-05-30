const SUPABASE_URL = "https://yvsoymeiazspkarqchnj.supabase.co";
const SUPABASE_KEY = "sb_publishable_NATvb4fZb0D-eCLgo0MxkQ_aDAr1FLW";

const client = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

async function checkAuth() {

  const {
    data: { session }
  } = await client.auth.getSession();

  if (!session) {
    window.location.href = "index.html";
  }
}

checkAuth();

async function loadGenres(){

   const { data, error } = await client
     .from("generos")
     .select("*");

   if (error) {
     console.log(error);
     return;
   }

if (!data) return;

  const select =
    document.getElementById("genero");

  select.innerHTML = `
    <option value="">
      Selecione um gênero
    </option>
  `;

  data.forEach(genero => {

    select.innerHTML += `
      <option value="${genero.id}">
        ${genero.nome}
      </option>
    `;
  });

  select.value = "";
}

async function createMovie(){

  const btn = document.getElementById("saveBtn");

  try {
  btn.disabled = true;
  btn.innerHTML = `<span class="animate-pulse">⏳ Salvando...</span>`;

  const titulo = document.getElementById("titulo").value;
  const diretor = document.getElementById("diretor").value;
  const ano = document.getElementById("ano").value;
  const nota = document.getElementById("nota").value;
  const imagem = document.getElementById("imagem").value;
  const sinopse = document.getElementById("sinopse").value;
  const genero_id = document.getElementById("genero").value;

  if (
    !titulo ||
    !diretor ||
    !ano ||
    !nota ||
    !imagem ||
    !sinopse ||
    !genero_id
  ) {
    Swal.fire({
      icon: "warning",
      title: "Campos obrigatórios",
      text: "Preencha todos os campos."
    });

    btn.disabled = false;
    btn.innerHTML = "Salvar Filme";

    return;
  }

  const { error } =
    await client
      .from("filmes")
      .insert([
        {
          titulo,
          diretor,
          ano,
          nota,
          imagem,
          sinopse,
          genero_id
        }
      ]);

  if(error){
    console.log(error);
    
    Swal.fire({
      icon: "error",
      title: "Erro",
      text: error.message
    });
    
    return;
}

    Swal.fire({
      icon: "success",
      title: "Sucesso!",
      text: "Filme cadastrado!"
    });

    document.getElementById("titulo").value = "";
    document.getElementById("diretor").value = "";
    document.getElementById("ano").value = "";
    document.getElementById("nota").value = "";
    document.getElementById("imagem").value = "";
    document.getElementById("sinopse").value = "";
    document.getElementById("genero").value = "";

  readMovies();

} catch (err) {

    console.log(err);

    Swal.fire({
      icon: "error",
      title: "Erro inesperado",
      text: "Algo deu errado."
    });

  } finally {

    btn.disabled = false;
    btn.innerHTML = "Salvar Filme";
  }
}

async function readMovies(){

  const { data, error } =
    await client
      .from("filmes")
      .select(`
        *,
        generos(nome)
      `);

  if (error) {
    console.log(error);
    return;
  }

  if (!data) return;

  document.getElementById("search").value = "";

  renderMovies(data);
}

async function searchMovies() {

  const value =
    document.getElementById("search").value;

  const { data, error } =
    await client
      .from("filmes")
      .select(`
        *,
        generos(nome)
      `)
      .ilike("titulo", `%${value}%`);

  if (error) {
    console.log(error);
    return;
  }

  if (!data) return;

  renderMovies(data);
}

async function deleteMovie(id){

  const { error } = await client
    .from("filmes")
    .delete()
    .eq("id", id);

  if (error) {
    Swal.fire({
      icon: "error",
      title: "Erro Supabase",
      text: error.message
    });
    return;
  }

  Swal.fire({
    icon: "success",
    title: "Funcionou!",
    text: "Filme deletado"
  });

  readMovies();
}

async function updateMovie(id) {

  const { data, error } = await client
    .from("filmes")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) return;

  const { value: formValues } = await Swal.fire({
    title: "Editar filme",
    html: `
      <input id="swal-titulo" class="swal2-input" placeholder="Título" value="${data.titulo}">
      <input id="swal-diretor" class="swal2-input" placeholder="Diretor" value="${data.diretor}">
      <input id="swal-ano" class="swal2-input" placeholder="Ano" value="${data.ano}">
      <input id="swal-nota" class="swal2-input" placeholder="Nota" value="${data.nota}">
      <input id="swal-imagem" class="swal2-input" placeholder="Imagem" value="${data.imagem}">
      <textarea id="swal-sinopse" class="swal2-textarea" placeholder="Sinopse">${data.sinopse}</textarea>
    `,
    focusConfirm: false,
    showCancelButton: true,
    confirmButtonText: "Salvar",
    preConfirm: () => {
      return {
        titulo: document.getElementById("swal-titulo").value,
        diretor: document.getElementById("swal-diretor").value,
        ano: document.getElementById("swal-ano").value,
        nota: document.getElementById("swal-nota").value,
        imagem: document.getElementById("swal-imagem").value,
        sinopse: document.getElementById("swal-sinopse").value
      };
    }
  });

  if (!formValues) return;

  const { error: updateError } = await client
    .from("filmes")
    .update({
      titulo: formValues.titulo,
      diretor: formValues.diretor,
      ano: formValues.ano,
      nota: formValues.nota,
      imagem: formValues.imagem,
      sinopse: formValues.sinopse
    })
    .eq("id", id);

  if (updateError) {

    Swal.fire({
      icon: "error",
      title: "Erro",
      text: updateError.message
    });

    return;
  }

  Swal.fire({
    icon: "success",
    title: "Atualizado!",
    text: "Filme atualizado com sucesso!"
  });

  readMovies();
}

async function logout(){

  await client.auth.signOut();

  localStorage.removeItem("token");

  window.location.href = "index.html";
}

document
  .getElementById("search")
  .addEventListener("input", searchMovies);

  function renderMovies(data) {

  const movies = document.getElementById("movies");
  const empty = document.getElementById("empty");

  movies.innerHTML = "";

  if (!data || data.length === 0) {
    empty.classList.remove("hidden");
    return;
  }

  empty.classList.add("hidden");

  data.forEach(movie => {

    movies.innerHTML += `
      <div class="bg-gray-900 rounded-xl overflow-hidden shadow-lg">

        <img src="${movie.imagem}" class="w-full h-80 object-cover">

        <div class="p-5">

          <h3 class="text-2xl font-bold mb-2">
            ${movie.titulo}
          </h3>

          <p class="text-gray-400 mb-2">
            ${movie.diretor}
          </p>

          <p class="mb-2">
            🎬 ${movie.generos?.nome || "Sem gênero"}
          </p>

          <p class="mb-2">
            ⭐ ${movie.nota}
          </p>

          <p class="text-sm text-gray-300 mb-4">
            ${movie.sinopse}
          </p>

          <div class="flex gap-2 mt-4">

            <button
              onclick="updateMovie('${movie.id}')"
              class="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded text-white"
            >
              Editar
            </button>

            <button
              onclick="deleteMovie('${movie.id}')"
              class="bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-white"
            >
              Excluir
            </button>

          </div>

        </div>

      </div>
    `;
  });
}

window.addEventListener("DOMContentLoaded", () => {
  loadGenres();
  readMovies();
});