function descricao() {
  return "Nome do Personagem: " + this.nome + "\n"
    + "Codinome do Personagem: " + this.codinome + "\n"
    + "Arma Principal: " + this.armaPrincipal + "\n"
    + "Arma Secundária: " + this.armaSecundaria + "\n"
    + "Nível de Velocidade: " + this.velocidade + "\n"
    + "Nível de Força: " + this.forca + "\n"
    + "Nível de Resistência: " + this.resistencia + "\n";
}

const personagens = [
  {
    nome: "Steve Rogers",
    codinome: "Capitão América",
    armaPrincipal: "Escudo americano",
    armaSecundaria: "Mjolnir",
    velocidade: 85,
    forca: 75,
    resistencia: 80,
    descricao: descricao
  },

  {
    nome: "Tony Stark",
    codinome: "Homem de Tungstênio",
    armaPrincipal: "Armadura tecnológica",
    armaSecundaria: "Repulsores",
    velocidade: 90,
    forca: 85,
    resistencia: 80,
    descricao: descricao
  },

  {
    nome: "Thor Odinson",
    codinome: "Thor",
    armaPrincipal: "Mjolnir",
    armaSecundaria: "Stormbreaker",
    velocidade: 95,
    forca: 100,
    resistencia: 100,
    descricao: descricao
  },

  {
    nome: "Bruce Banner",
    codinome: "Hulk",
    armaPrincipal: "Força física",
    armaSecundaria: "Não possui",
    velocidade: 70,
    forca: 100,
    resistencia: 100,
    descricao: descricao
  },

  {
    nome: "Natasha Romanoff",
    codinome: "Viúva Negra",
    armaPrincipal: "Pistolas",
    armaSecundaria: "Bastões elétricos",
    velocidade: 85,
    forca: 60,
    resistencia: 65,
    descricao: descricao
  },

  {
    nome: "Clint Barton",
    codinome: "Gavião Arqueiro",
    armaPrincipal: "Arco e flechas",
    armaSecundaria: "Flechas especiais",
    velocidade: 75,
    forca: 65,
    resistencia: 70,
    descricao: descricao
  },

  {
    nome: "Wanda Maximoff",
    codinome: "Feiticeira Escarlate",
    armaPrincipal: "Magia do caos",
    armaSecundaria: "Telecinese",
    velocidade: 80,
    forca: 95,
    resistencia: 85,
    descricao: descricao
  },

  {
    nome: "Vision",
    codinome: "Visão",
    armaPrincipal: "Joia da Mente",
    armaSecundaria: "Manipulação de densidade",
    velocidade: 90,
    forca: 90,
    resistencia: 95,
    descricao: descricao
  },

  {
    nome: "Sam Wilson",
    codinome: "Falcão",
    armaPrincipal: "Asas tecnológicas",
    armaSecundaria: "Redwing",
    velocidade: 90,
    forca: 65,
    resistencia: 70,
    descricao: descricao
  },

  {
    nome: "Bucky Barnes",
    codinome: "Soldado Invernal",
    armaPrincipal: "Braço biônico",
    armaSecundaria: "Armas de fogo",
    velocidade: 80,
    forca: 85,
    resistencia: 85,
    descricao: descricao
  },

  {
    nome: "Scott Lang",
    codinome: "Homem-Formiga",
    armaPrincipal: "Traje do Homem-Formiga",
    armaSecundaria: "Partículas Pym",
    velocidade: 75,
    forca: 80,
    resistencia: 75,
    descricao: descricao
  },

  {
    nome: "Hope van Dyne",
    codinome: "Vespa",
    armaPrincipal: "Traje da Vespa",
    armaSecundaria: "Disparadores elétricos",
    velocidade: 95,
    forca: 70,
    resistencia: 75,
    descricao: descricao
  },

  {
    nome: "T'Challa",
    codinome: "Pantera Negra",
    armaPrincipal: "Traje de Vibranium",
    armaSecundaria: "Garras de Vibranium",
    velocidade: 90,
    forca: 80,
    resistencia: 90,
    descricao: descricao
  },

  {
    nome: "Peter Parker",
    codinome: "Homem-Aranha",
    armaPrincipal: "Teias artificiais",
    armaSecundaria: "Sentido aranha",
    velocidade: 95,
    forca: 85,
    resistencia: 85,
    descricao: descricao
  },

  {
    nome: "Carol Danvers",
    codinome: "Capitã Marvel",
    armaPrincipal: "Poderes cósmicos",
    armaSecundaria: "Rajadas de energia",
    velocidade: 100,
    forca: 100,
    resistencia: 100,
    descricao: descricao
  },
  {
    nome: "Thanos",
    codinome: "Thanos",
    armaPrincipal: "Manopla do Infinito",
    armaSecundaria: "Espada de lâmina dupla",
    velocidade: 80,
    forca: 100,
    resistencia: 100,
    descricao: descricao
  }
];

maior_atributos = 0
maisforte = {}

for (let i = 0; i < personagens.length; i++) {
  if (personagens[i].velocidade + personagens[i].forca + personagens[i].resistencia > maior_atributos) {
    maior_atributos = personagens[i].velocidade + personagens[i].forca + personagens[i].resistencia
    maisforte = personagens[i]
  }
  console.log(personagens[i].descricao())
}

console.log(`O personagem vencedor é: ${maisforte.nome} com total de pontos de: ${maior_atributos}`)
