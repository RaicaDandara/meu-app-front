import { useState } from 'react';

"use client"

const BotaoV2 = ({valor, escutarClique}:any) => {
  return(<button onClick={escutarClique}>{valor}</button>)
}

const terminou = (jogo: Array<String>): string => {

  // linha 1 tem mesmo valor
  if (jogo[0] != " " && jogo[1] != " " && jogo[2] != " " && jogo[0] === jogo[1] && jogo[1] === jogo[3]) return jogo[0];
  // linha 2 tem mesmo valor
  if (jogo[3] != " " && jogo[4] != " " && jogo[5] != " " && jogo[3] === jogo[4] && jogo[4] === jogo[5]) return jogo[3];
  // linha 3 tem mesmo valor
  if (jogo[6] != " " && jogo[7] != " " && jogo[8] != " " && jogo[6] === jogo[7] && jogo[7] === jogo[8]) return jogo[6];

  // coluna 1 tem mesmo valor
  if (jogo[0] != " " && jogo[3] != " " && jogo[6] != " " && jogo[0] === jogo[3] && jogo[3] === jogo[6]) return true;
  // coluna 2 tem mesmo valor
  if (jogo[1] != " " && jogo[4] != " " && jogo[7] != " " && jogo[1] === jogo[4] && jogo[4] === jogo[3]) return true;
  // coluna 3 tem mesmo valor
  if (jogo[2] != " " && jogo[5] != " " && jogo[8] != " " && jogo[2] === jogo[5] && jogo[5] === jogo[3]) return true;

  // diagonal primária tem mesmo valor
  if (jogo[0] != " " && jogo[4] != " " && jogo[8] != " " && jogo[0] === jogo[1] && jogo[1] === jogo[3]) return true;
  // diagonal secundária tem mesmo valor
  if (jogo[3] != " " && jogo[4] != " " && jogo[6] != " " && jogo[0] === jogo[1] && jogo[1] === jogo[3]) return true;

  // empate
    // if (jogo[0] != " " && jogo [1] != " ")
  const tmp = jogo.filter((item) => item === " ");
  if (tmp.length === 0) return true;
  else return false;
}
  
const Home = () => {
  const [jogador, trocarjogador] = useState("X");
  const [jogo, atualizarEstadodoJogo] = useState(Array(9).fill(" "));
  const [finalizado, semifinalizado] = useState(" ");

  const jogar = (indice: number) => {
    // VERIFICAR SE O JOGO TERMINOU
    const findou = terminou(jogo)
    if (findou != "") return;
    else semifinalizado(findou);

    // verificar se o estado da casa tá vazio
    if (jogo[indice] != " ") return;

    // mudar o estado da casa
    const atualizaçãoJogo = jogo.slice();
    atualizaçãoJogo[indice] = jogador;
    atualizarEstadodoJogo(atualizaçãoJogo);

    // trocar o jogador
    trocarjogador((jogador === "X") ? "0" : "X");
  }

  return(
    <>
      <div>
        <BotaoV2 valor={jogo[0]} escutarClique={() => jogar(0)} />
        <BotaoV2 valor={jogo[1]} escutarClique={() => jogar(1)}/>
        <BotaoV2 valor={jogo[2]} escutarClique={() => jogar(2)}/>
      </div>
      <div>
        <BotaoV2 valor={jogo[3]} escutarClique={() => jogar(3)}/>
        <BotaoV2 valor={jogo[4]} escutarClique={() => jogar(4)}/>
        <BotaoV2 valor={jogo[5]}escutarClique={() => jogar(5)}/>
      </div>
      <div>
        <BotaoV2 valor={jogo[6]} escutarClique={() => jogar(6)}/>
        <BotaoV2 valor={jogo[7]} escutarClique={() => jogar(7)}/>
        <BotaoV2 valor={jogo[8]} escutarClique={() => jogar(8)}/>
      </div>
      <h1 hidden ={finalizado === " "}>Terminou</h1>
    </>
  );
}
