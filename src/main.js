// ================= REGISTRO / LOGIN =================
const telaRegistro = document.getElementById("telaRegistro");
const telaLogin = document.getElementById("telaLogin");
const telaInventario = document.getElementById("telaInventario");
const telaCRIS = document.getElementById("telaCRIS");

const btnRegistrar = document.getElementById("btnRegistrar");
const btnLogin = document.getElementById("btnLogin");
const linkLogin = document.getElementById("linkLogin");
const linkRegistro = document.getElementById("linkRegistro");

const regUsuario = document.getElementById("regUsuario");
const regSenha = document.getElementById("regSenha");
const loginUsuario = document.getElementById("loginUsuario");
const loginSenha = document.getElementById("loginSenha");

const msgRegistro = document.getElementById("msgRegistro");
const msgLogin = document.getElementById("msgLogin");

let contas = {};
let fichas = [];
let fichaAtualIndex = null;

// ===== Registro/Login =====
btnRegistrar.addEventListener("click", () => {
  const user = regUsuario.value.trim();
  const pass = regSenha.value.trim();
  if (!user || !pass) { msgRegistro.textContent = "Preencha todos os campos."; return; }
  if (contas[user]) { msgRegistro.textContent = "Usuário já existe."; return; }
  contas[user] = pass;
  msgRegistro.textContent = "Conta criada! Faça login.";
  regUsuario.value = ""; regSenha.value = "";
  telaRegistro.classList.add("hidden");
  telaLogin.classList.remove("hidden");
});

linkLogin.addEventListener("click", () => { telaRegistro.classList.add("hidden"); telaLogin.classList.remove("hidden"); });
linkRegistro.addEventListener("click", () => { telaLogin.classList.add("hidden"); telaRegistro.classList.remove("hidden"); });

btnLogin.addEventListener("click", () => {
  const user = loginUsuario.value.trim();
  const pass = loginSenha.value.trim();
  if (contas[user] && contas[user] === pass) {
    telaLogin.classList.add("hidden");
    telaInventario.classList.remove("hidden");
    atualizarInventario();
  } else { msgLogin.textContent = "Usuário ou senha incorretos."; }
});

// ================= INVENTÁRIO =================
const btnCriarFicha = document.getElementById("btnCriarFicha");
const listaFichas = document.getElementById("listaFichas");
const contadorFichas = document.getElementById("contadorFichas");

btnCriarFicha.addEventListener("click", () => { fichaAtualIndex = null; abrirCRIS(); });

function atualizarInventario() {
  listaFichas.innerHTML = "";
  fichas.forEach((ficha, index) => {
    const div = document.createElement("div");
    div.classList.add("ficha");
    div.innerHTML = `
      <p><strong>${ficha.nome}</strong></p>
      <p>Idade: ${ficha.idade}</p>
      <p>Altura: ${ficha.altura}</p>
      <p>PV: ${ficha.pvAtual} / ${ficha.pvMax}</p>
      <p>Stamina: ${ficha.staminaAtual} / ${ficha.staminaMax}</p>
      <button>Editar</button>
    `;
    div.querySelector("button").addEventListener("click", () => {
      fichaAtualIndex = index;
      abrirCRIS(ficha);
    });
    listaFichas.appendChild(div);
  });
  contadorFichas.textContent = fichas.length;
}

// ================= CRIS =================
const btnVoltarInventario = document.getElementById("btnVoltarInventario");
const btnSalvar = document.getElementById("btnSalvar");

const nomeInput = document.getElementById("nomePersonagem");
const idadeInput = document.getElementById("idadePersonagem");
const alturaInput = document.getElementById("alturaPersonagem");
const aparenciaInput = document.getElementById("aparenciaPersonagem");

const constituicaoInput = document.getElementById("constituicao");
const sentidosInput = document.getElementById("sentidos");
const nivelInput = document.getElementById("nivel");

const pvAtualInput = document.getElementById("pvAtual");
const pvMaxInput = document.getElementById("pvMax");
const staminaAtualInput = document.getElementById("staminaAtual");
const staminaMaxInput = document.getElementById("staminaMax");

const bonusPVInput = document.getElementById("bonusPVInput");
const bonusStaminaInput = document.getElementById("bonusStaminaInput");

const forcaInput = document.getElementById("forca");
const destrezaInput = document.getElementById("destreza");
const inteligenciaInput = document.getElementById("inteligencia");
const carismaInput = document.getElementById("carisma");

let bonusPV = 0;
let bonusStamina = 0;

function abrirCRIS(ficha = null) {
  telaInventario.classList.add("hidden");
  telaCRIS.classList.remove("hidden");

  if (ficha) {
    nomeInput.value = ficha.nome; idadeInput.value = ficha.idade; alturaInput.value = ficha.altura; aparenciaInput.value = ficha.aparencia;
    constituicaoInput.value = ficha.constituicao; sentidosInput.value = ficha.sentidos; nivelInput.value = ficha.nivel;
    forcaInput.value = ficha.forca; destrezaInput.value = ficha.destreza; inteligenciaInput.value = ficha.inteligencia; carismaInput.value = ficha.carisma;
    bonusPVInput.value = ficha.bonusPV; bonusStaminaInput.value = ficha.bonusStamina;
    bonusPV = ficha.bonusPV; bonusStamina = ficha.bonusStamina;
    pvAtualInput.value = ficha.pvAtual; staminaAtualInput.value = ficha.staminaAtual;
  } else {
    nomeInput.value = ""; idadeInput.value = ""; alturaInput.value = ""; aparenciaInput.value = "";
    constituicaoInput.value = 0; sentidosInput.value = 0; nivelInput.value = 1;
    forcaInput.value = 0; destrezaInput.value = 0; inteligenciaInput.value = 0; carismaInput.value = 0;
    bonusPVInput.value = 0; bonusStaminaInput.value = 0; bonusPV = 0; bonusStamina = 0;
    pvAtualInput.value = 0; staminaAtualInput.value = 0;
  }
  atualizarStatus();
}

function atualizarStatus() {
  const constituicao = Number(constituicaoInput.value) || 0;
  const sentidos = Number(sentidosInput.value) || 0;
  const nivel = Math.max(1, Number(nivelInput.value) || 1);

  bonusPV = Number(bonusPVInput.value) || 0;
  bonusStamina = Number(bonusStaminaInput.value) || 0;

  const pvBase = 20 + constituicao + (nivel - 1) * (10 + constituicao);
  const staminaBase = 8 + sentidos + (nivel - 1) * (4 + sentidos);

  const pvMaxFinal = pvBase + bonusPV;
  const staminaMaxFinal = staminaBase + bonusStamina;

  pvMaxInput.value = pvMaxFinal;
  staminaMaxInput.value = staminaMaxFinal;

  if (!pvAtualInput.value) pvAtualInput.value = pvMaxFinal;
  if (!staminaAtualInput.value) staminaAtualInput.value = staminaMaxFinal;
}

[constituicaoInput, sentidosInput, nivelInput, bonusPVInput, bonusStaminaInput].forEach(el => el.addEventListener("input", atualizarStatus));

btnVoltarInventario.addEventListener("click", () => { telaCRIS.classList.add("hidden"); telaInventario.classList.remove("hidden"); atualizarInventario(); });

btnSalvar.addEventListener("click", () => {
  const ficha = {
    nome: nomeInput.value || "Sem Nome",
    idade: idadeInput.value || "",
    altura: alturaInput.value || "",
    aparencia: aparenciaInput.value || "",
    constituicao: Number(constituicaoInput.value) || 0,
    sentidos: Number(sentidosInput.value) || 0,
    nivel: Number(nivelInput.value) || 1,
    forca: Number(forcaInput.value) || 0,
    destreza: Number(destrezaInput.value) || 0,
    inteligencia: Number(inteligenciaInput.value) || 0,
    carisma: Number(carismaInput.value) || 0,
    bonusPV: bonusPV,
    bonusStamina: bonusStamina,
    pvAtual: Number(pvAtualInput.value) || 0,
    pvMax: Number(pvMaxInput.value) || 0,
    staminaAtual: Number(staminaAtualInput.value) || 0,
    staminaMax: Number(staminaMaxInput.value) || 0
  };

  if (fichaAtualIndex !== null) {
    fichas[fichaAtualIndex] = ficha;
  } else {
    if (fichas.length >= 50) { alert("Limite de 50 fichas atingido!"); return; }
    fichas.push(ficha);
  }

  telaCRIS.classList.add("hidden");
  telaInventario.classList.remove("hidden");
  atualizarInventario();
});
