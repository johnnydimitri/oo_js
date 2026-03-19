
function Pessoa(nome, idade) {
    this.nome = nome;
    this.idade = idade;
}
    
function Trabalhador(funcao, salario, nome, idade) {
        Pessoa.call(this, nome, idade)
        this.funcao = funcao;
        this.salario = salario        
    }

function Aluno (materia, nome, idade) {
        Pessoa.call(this, nome, idade)
        this.materia = materia;        
    }


const pessoa1 = new Pessoa('Johnny', 27);
const trabalho1 = new Trabalhador('desenvolvedor front-end', 5000, 'Johnny', 27);
const aluno1 = new Aluno('matematica', 'Fernando', 13);

console.log(aluno1);