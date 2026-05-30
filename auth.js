const SUPABASE_URL = "https://yvsoymeiazspkarqchnj.supabase.co";
const SUPABASE_KEY = "sb_publishable_NATvb4fZb0D-eCLgo0MxkQ_aDAr1FLW";

const client = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

async function checkSession() {
  const { data: { session } } = await client.auth.getSession();

  if (session) {
    window.location.href = "dashboard.html";
  }
}

checkSession();

async function register() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    Swal.fire({
      icon: "warning",
      title: "Campos obrigatórios",
      text: "Preencha email e senha"
    });
    return;
  }

  const { error } = await client.auth.signUp({
    email,
    password
  });

  if (error) {
    Swal.fire({
      icon: "error",
      title: "Erro no cadastro",
      text: error.message
    });
    return;
  }

  Swal.fire({
    icon: "success",
    title: "Sucesso!",
    text: "Usuário cadastrado com sucesso!"
  });
}

async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    Swal.fire({
      icon: "warning",
      title: "Campos obrigatórios",
      text: "Preencha email e senha"
    });
    return;
  }

  const { data, error } = await client.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    Swal.fire({
      icon: "error",
      title: "Erro no login",
      text: "Email ou senha inválidos"
    });
    return;
  }

  localStorage.setItem(
    "token",
    data.session.access_token
  );

  Swal.fire({
    icon: "success",
    title: "Login realizado!",
    text: "Redirecionando..."
  });

  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 1200);
}