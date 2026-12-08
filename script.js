//importacao dos arquivos HTML para renderizar o conteúdo das páginas e componentes
import presentation from "./pages/presentation/presentation.html?raw";
import navigation from "./components/navigation.html?raw";
import services from "./pages/services/services.html?raw"; //importo o conteúdo do arquivo services.html como uma string
import jeito from "./pages/jeito/jeito.html?raw";
import orcamento from "./pages/orcamento/orcamento.html?raw";
import footer from "./components/footer/footer.html?raw";
//importacao dos arquivos CSS para estilizar os componentes e páginas
import "./components/navigation.css";
import "./pages/presentation/presentation.css";
import "./pages/services/services.css";
import "./pages/jeito/jeito.css";
import "./pages/orcamento/orcamento.css";
import "./components/footer/footer.css";
//renderizacao do conteúdo das páginas e componentes no index.html
document.querySelector("#presentation").innerHTML = presentation; //querySelector é utilizado para selecionar o elemento com o id "presentation" e innerHTML é utilizado p
//elementos HTML com base em seu id, classes, tipos, atributos, etc...
document.querySelector("#cabecalho").innerHTML = navigation;
document.querySelector("#services").innerHTML = services;
document.querySelector("#jeito").innerHTML = jeito;
document.querySelector("#orcamento").innerHTML = orcamento;
document.querySelector("#footer").innerHTML = footer;
const form = document.querySelector("#orcamento_id");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  // Captura dos dados
  const formData = new FormData(form);

  const service = formData.get("service");
  const eventType = formData.get("eventType");
  const neighborhood = formData.get("neighborhood");
  const date = formData.get("date");
  const guests = formData.get("guests");
  const undecidedDate = formData.has("undecidedDate");

  // Validação da data
  if (!undecidedDate && !date) {
    alert(
      "Por favor, informe a data do evento ou marque a opção de data indefinida.",
    );
    return;
  }

  // Formatação da data
  const formattedDate = undecidedDate
    ? "Ainda estou decidindo"
    : date.split("-").reverse().join("/");

  // Construção da mensagem
  const message = [
    "Olá! Gostaria de solicitar um orçamento para meu evento.",
    "",
    `Serviço escolhido: ${service}`,
    `Tipo de evento: ${eventType}`,
    `Bairro: ${neighborhood}`,
    `Data: ${formattedDate}`,
    `Quantidade de convidados: ${guests}`,
  ].join("\n");

  // Integração com WhatsApp
  const phone = "5515997317272";

  const whatsappURL = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  console.log("mensagem enviada: ", message);
  window.open(whatsappURL, "_blank");
});
