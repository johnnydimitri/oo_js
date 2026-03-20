
class Pessoa{
    constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
    }
}
    
class Trabalhador extends Pessoa {
    constructor(funcao, salario, nome, idade) {
        super(nome, idade)
        this.funcao = funcao;
        this.salario = salario;    
    }
}

class Aluno extends Pessoa {

    constructor(materia, nome, idade) {
        super(nome, idade)
        this.materia = materia;        
    }
}

const pessoa1 = new Pessoa('Johnny', 27);
const trabalho1 = new Trabalhador('desenvolvedor front-end', 5000, 'Johnny', 27);
const aluno1 = new Aluno('matematica', 'Fernando', 13);

console.log(aluno1);
console.log(pessoa1);
console.log(trabalho1);