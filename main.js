//REFERÊNCIA PARA O CAMPO DE TELA (DISPLAY)

const tela = document.getElementById("tela")

function adicionarValor(valor){
    tela.value += valor
}

//LIMPAR A TELA

function limparTela(){
    tela.value = ""
}

//APAGA O ÚLTIMO CARACTERE DA TELA

function apagarUltimo(){
    tela.value = tela.value.slice(0, -1)
}

//CALCULAR RESULTADO

function calcularResultado(){

    try{
        tela.value = eval(tela.value)
    }
    catch(erro){
        tela.value = "Erro"
    }    
}

//EVENTOS

//PERMITE EXECUTAR O CÓDIGO QUANDO UM EVENTO/ALGO ACONTECE

//TECLADO - 

document.addEventListener("keydown",function(evento){
    //evento.kay guarda a tecla que foi pressionada
    const tecla = evento.key

    if("0123456789/*+-.".includes(tecla)){
        adicionarValor(tecla)
    }

    if(tecla === "Enter" || tecla === "="){
        calcularResultado()
    }

    if (tecla === "Backspace"){
        apagarUltimo()
    }

    if (tecla === "Escape"){
        limparTela()
    }
})
