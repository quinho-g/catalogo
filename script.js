let titulo = document.getElementById('ti')
let tex = document.getElementById('tex')
let con = 0
function prox() {
    con++
    if(con == 0){
        titulo.innerText = 'Peças de Alta Qualidade'
        tex.innerHTML = 'Selecionamos cuidadosamente roupas e calçados produzidos com materiais confortáveis e duráveis, garantindo estilo e resistência para o uso no dia a dia.'
    }if(con == 1){
        titulo.innerText = 'Ambiente Limpo e Organizado'
        tex.innerHTML = 'Pensamos em cada detalhe do espaço para proporcionar uma experiência confortável, com um ambiente limpo, moderno e fácil de explorar.'   
    }if(con == 2){
        titulo.innerText = 'Variedade de Produtos'
        tex.innerHTML = 'Nossa loja oferece diferentes modelos de roupas e tênis para atender vários estilos, desde o casual até o urbano moderno.'   
    }if(con == 3){
        titulo.innerText = 'Preços Justos'
        tex.innerHTML = 'Trabalhamos para oferecer produtos de qualidade com preços acessíveis, garantindo que nossos clientes encontrem estilo e conforto sem precisar gastar muito.'  
    }if(con == 4){
        titulo.innerText = 'Formas de pagamento'
        tex.innerHTML = 'Aceitamos Pix, dinheiro, cartões de débito e crédito, oferecendo praticidade e segurança para que sua compra seja rápida e sem complicações.'  
    }if(con == 5){
        titulo.innerText = 'Atendimento Amigável'
        tex.innerHTML = 'Nosso atendimento é feito com atenção e respeito, sempre buscando ajudar cada cliente da melhor forma possível para que a experiência de compra seja simples e agradável.'  
        con = -1
    }
}

