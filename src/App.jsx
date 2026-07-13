import "./App.css";
import { Banner } from "./componentes/Banner";
import { FormularioDeEventos } from "./componentes/FormularioDeEventos";
import { Tema } from "./componentes/Tema";
import { CardEvento } from "./componentes/CardEvento";
import { useState } from "react";

function App() {
  const temas = [
    {
      id: 1,
      nome: "Front-end",
    },
    {
      id: 2,
      nome: "Back-end",
    },
    {
      id: 3,
      nome: "Devops",
    },
    {
      id: 4,
      nome: "Inteligência Artificial",
    },
    {
      id: 5,
      nome: "Data Science",
    },
    {
      id: 6,
      nome: "Cloud",
    },
  ];

  const [eventos, setEventos] = useState([
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png",
      tema: temas[0],
      data: new Date(),
      titulo: "Mulheres no Front",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_2.png",
      tema: temas[0],
      data: new Date(),
      titulo: "Pixel & Code",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_3.png",
      tema: temas[1],
      data: new Date(),
      titulo: "Pixel & Code",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_4.png",
      tema: temas[1],
      data: new Date(),
      titulo: "Code to Core",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_5.png",
      tema: temas[1],
      data: new Date(),
      titulo: "Server Side Summit",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_6.png",
      tema: temas[2],
      data: new Date(),
      titulo: "DevOps Evolution",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_7.png",
      tema: temas[3],
      data: new Date(),
      titulo: "Deep Learning Days",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_8.png",
      tema: temas[3],
      data: new Date(),
      titulo: "IA na palma da mão",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_9.png",
      tema: temas[3],
      data: new Date(),
      titulo: "IA Segura e Acessível",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_10.png",
      tema: temas[4],
      data: new Date(),
      titulo: "Data Pulse",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_11.png",
      tema: temas[4],
      data: new Date(),
      titulo: "Data Revolution",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_12.png",
      tema: temas[4],
      data: new Date(),
      titulo: "Driven by Data",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_13.png",
      tema: temas[4],
      data: new Date(),
      titulo: "SQL Summit",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_14.png",
      tema: temas[5],
      data: new Date(),
      titulo: "SkyTech Summit",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_15.png",
      tema: temas[5],
      data: new Date(),
      titulo: "Mundo Cloud",
    },
  ]);

  function adicionarEvento(evento) {
    setEventos([...eventos, evento])
  }

  return (
    <main>
      <header>
        <img src="/logo.png" alt="Logo do TecBoard" />
      </header>
      <Banner />
      <FormularioDeEventos temas={temas} submeterForm={adicionarEvento} />
      <section className="container">
        {temas.map((tema) => {
          if (!eventos.some((evento) => {
            return evento.tema.id == tema.id
          })) {
            return null
          }
          
          return (
            <section key={tema.id}>
              <Tema tema={tema} />
              <div className="eventos">
                {eventos.filter((evento) => {
                  return evento.tema.id == tema.id
                }).map((evento, indice) => {
                  return <CardEvento evento={evento} key={indice} />
                })}
              </div>
            </section>
          );
        })}
      </section>
    </main>
  );
}

export default App;
