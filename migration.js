const db = require("./db")

// DROP na ordem inversa das FKs: itens -> compra -> imagem -> produto -> cliente
const ESTRUTURA_CLIENTE = `
    DROP TABLE IF EXISTS item_compra;
    DROP TABLE IF EXISTS compra;
    DROP TABLE IF EXISTS produto;
    DROP TABLE IF EXISTS cliente;

    CREATE TABLE cliente (
        id int(11) NOT NULL AUTO_INCREMENT,
        nome varchar(100) NOT NULL,
        cpf char(14) NOT NULL,
        celular char(14) NOT NULL,
        email varchar(100) NOT NULL,
        senha varchar(512) NOT NULL,
        PRIMARY KEY (id),
        UNIQUE KEY cpf (cpf),
        UNIQUE KEY email (email)
    ) ENGINE=InnoDB AUTO_INCREMENT=39 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
`

const DADOS_CLIENTE = `
    INSERT INTO cliente VALUES 
        (12,'Nicolas Galvão','123.456.789-00','(42)99966-4444','galvao@gmail.com','$2b$10$N8b2YuzXWdMJVAAd670qG.ScLlmdFsuTJ7C6/GWtMKWhj8O0pU6Pu'),(13,'Nicolas Galvão','123.456.789-02','(42)99966-4444','galvao2@gmail.com','$2b$10$rNwWgUx8kezhoZXXuVG7NeBXqPFAzpkc37Sg4P.ETVtiSaWWqBHxy'),
        (14,'Patrick','123.123.123-12','(42)999669966','patrick123@gmail.com','$2b$10$MZMnDj10f7JnV6ArP.5hm.TAHDZ5NwECYSw6i5kbNowwhPuqbC/W.'),(19,'Richard','148.211.069-57','(42) 99931-865','bellusci.richard@escola.pr.gov.br','$2b$10$v3aTKV7iVqrcBJozlOZwie8I7yO2CyQIfuVk4uxR2RSDPELZSeyxS'),
        (28,'Patrick','111.222.333-49','(42)99999-4444','patrick67@gmail.com','$2b$10$QRU70xwZs0JYccsQcf/BFe7IIGYaqlS0xb.TIkGsv7UKviM2A26pq'),(29,'Kauã silva de lima','152.915.999-79','(42)99999-4444','kaua.lima11@escola.pr.gov.br','$2b$10$Ax80a.N/1RUsBU48IO1hX.d4hyiNt/15aV8.8VJuPziVuzTwGe8ly'),
        (30,'Bruno','120.897.429-76','(42)99830-3607','derbli@gmail.com','$2b$10$t8fYQCnQRXxvbLczF6YJNu31UvNT1qWhZ1r9GiftnFLy1rABdFKfG'),(31,'Guilherme','111.333.444-78','(42)55555-9999','poisler456@gmail.com','$2b$10$r9QmvPFklIeeoCoHfISzGeJNnjScdYm4JZiNBmffsblVzk48uyHXa'),
        (32,'Rhuan','137.604.709-80','(42)99999-4444','rhuan@gmail.com','$2b$10$QA3mNPH90POZijUIri.hKO5pQQH223KGKyYOYycQA0GtPuKGhPrkS');
`

const ESTRUTURA_PRODUTO = `
    CREATE TABLE produto (
        id int(11) NOT NULL AUTO_INCREMENT,
        nome varchar(200) NOT NULL,
        descricao text NOT NULL,
        categoria varchar(50) NOT NULL,
        preco decimal(10,2) NOT NULL,
        caminho_img varchar(50) NOT NULL,
        quantidade_img int(11) NOT NULL,
        PRIMARY KEY (id)
    ) ENGINE=InnoDB AUTO_INCREMENT=50 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
`

const DADOS_PRODUTO = `
    INSERT INTO produto VALUES 
        (1,'Bola de Futebol Infantil','Bola de futebol infantil colorida, leve e macia, ideal para crianças a partir de 3 anos.','Brinquedos ao Ar Livre',49.90,'assets/img/bola-futebol-infantil.jpg',15),(2,'Pipa Colorida','Pipa em formato de estrela com varas de fibra e linha inclusa, diversão garantida ao ar livre.','Brinquedos ao Ar Livre',29.90,'assets/img/pipa-colorida.jpg',20),(3,'Bambolê Infantil','Bambolê colorido em plástico resistente, ideal para brincadeiras e atividades físicas.','Brinquedos ao Ar Livre',19.90,'assets/img/bambole-infantil.jpg',25),(4,'Pula-Pula Inflável','Pula-pula inflável com capacidade para 2 crianças, bomba de ar inclusa.','Brinquedos ao Ar Livre',299.90,'assets/img/pula-pula.jpg',8),(5,'Corda de Pular Infantil','Corda de pular com cabos coloridos e ajuste de comprimento, ideal para crianças.','Brinquedos ao Ar Livre',14.90,'assets/img/corda-pular-infantil.jpg',30),
        (6,'Carrinho de Controle Remoto','Carrinho de controle remoto com tração 4x4, recarregável e bateria inclusa.','Veículos de Brinquedo',199.90,'assets/img/carrinho-controle.jpg',10),(7,'Pista de Corrida com Looping','Pista de corrida com looping e carrinhos inclusos, montagem fácil para crianças.','Veículos de Brinquedo',149.90,'assets/img/pista-corrida.jpg',12),(8,'Trenzinho de Madeira','Trenzinho de madeira com vagões e trilhos, brinquedo educativo para montar.','Veículos de Brinquedo',129.90,'assets/img/trenzinho-madeira.jpg',14),(9,'Caminhão de Bombeiro','Caminhão de bombeiro com som e luz, escada móvel e peças removíveis.','Veículos de Brinquedo',89.90,'assets/img/caminhao-bombeiro.jpg',18),(10,'Avião de Brinquedo','Avião de brinquedo em plástico resistente, com rodas que giram e hélice móvel.','Veículos de Brinquedo',59.90,'assets/img/aviao-brinquedo.jpg',20),
        (11,'Boneca Fashion','Boneca com vestido fashion, cabelos penteados e acessórios inclusos.','Bonecas e Bonecos',79.90,'assets/img/boneca-fashion.jpg',15),(12,'Boneco de Ação Articulado','Boneco de ação com 12 pontos de articulação e acessórios intercambiáveis.','Bonecas e Bonecos',99.90,'assets/img/boneco-acao.jpg',12),(13,'Casa de Bonecas','Casa de bonecas com móveis e acessórios, ideal para brincadeiras de faz de conta.','Bonecas e Bonecos',249.90,'assets/img/casa-bonecas.jpg',6),(14,'Kit Bebê Reborn','Bebê reborn com roupinha, mamadeira e chupeta, simulação realista.','Bonecas e Bonecos',179.90,'assets/img/bebe-reborn.jpg',8),(15,'Boneco Super-Herói','Boneco de super-herói com capa e acessórios, articulado e colorido.','Bonecas e Bonecos',69.90,'assets/img/boneco-heroi.jpg',20),
        (16,'Quebra-Cabeça 100 Peças','Quebra-cabeça educativo com 100 peças coloridas, tema animais.','Jogos e Quebra-Cabeças',39.90,'assets/img/quebra-cabeca-100.jpg',25),(17,'Jogo da Memória','Jogo da memória em madeira com pares de animais, educativo e divertido.','Jogos e Quebra-Cabeças',29.90,'assets/img/jogo-memoria.jpg',30),(18,'Jogo de Xadrez Infantil','Jogo de xadrez em madeira com peças grandes, ideal para iniciantes.','Jogos e Quebra-Cabeças',79.90,'assets/img/xadrez-infantil.jpg',15),(19,'Dominó Colorido','Dominó em madeira com peças coloridas e caixa para armazenamento.','Jogos e Quebra-Cabeças',34.90,'assets/img/domino-colorido.jpg',22),(20,'Jogo da Velha','Jogo da velha em madeira com peças magnéticas, compacto e portátil.','Jogos e Quebra-Cabeças',24.90,'assets/img/jogo-velha.jpg',28),
        (21,'Blocos de Montar 200 Peças','Blocos de montar coloridos com 200 peças, compatíveis entre si.','Blocos de Montar',89.90,'assets/img/blocos-montar.jpg',18),(22,'Kit Lego Cidade','Kit de montar cidade com 500 peças, prédios, carros e bonecos inclusos.','Blocos de Montar',299.90,'assets/img/kit-lego-cidade.jpg',6),(23,'Blocos Magnéticos','Blocos magnéticos coloridos com 50 peças, ideal para criar formas e estruturas.','Blocos de Montar',149.90,'assets/img/blocos-magneticos.jpg',10),(24,'Blocos de Encaixe Educativo','Blocos de encaixe em plástico atóxico, desenvolvem coordenação motora.','Blocos de Montar',59.90,'assets/img/blocos-encaixe.jpg',20),
        (25,'Pelúcia Urso Grande','Ursinho de pelúcia grande, macio e abraçável, com 60cm de altura.','Pelúcias',129.90,'assets/img/pelucia-urso.jpg',12),(26,'Pelúcia Coelho','Coelhinho de pelúcia macio com orelhas grandes e laço colorido.','Pelúcias',69.90,'assets/img/pelucia-coelho.jpg',18),(27,'Pelúcia Unicórnio','Unicórnio de pelúcia com chifre dourado e crina colorida, super macio.','Pelúcias',99.90,'assets/img/pelucia-unicornio.jpg',14),(28,'Almofada Pelúcia Nuvem','Almofada em formato de nuvem, macia e decorativa para quarto infantil.','Pelúcias',79.90,'assets/img/almofada-nuvem.jpg',20),
        (29,'Massa de Modelar 12 Cores','Kit com 12 potes de massa de modelar atóxica, cores variadas.','Brinquedos Educativos',39.90,'assets/img/massa-modelar.jpg',25),(30,'Kit Pintura Infantil','Kit de pintura com tintas, pincéis e papel, ideal para pequenos artistas.','Brinquedos Educativos',59.90,'assets/img/kit-pintura.jpg',18),(31,'Ábaco de Madeira','Ábaco educativo em madeira, ideal para ensinar matemática de forma lúdica.','Brinquedos Educativos',49.90,'assets/img/abaco-madeira.jpg',20),(32,'Globo Terrestre Infantil','Globo terrestre colorido com base, ideal para aprender geografia.','Brinquedos Educativos',89.90,'assets/img/globo-terrestre.jpg',10),(33,'Microscópio Infantil','Microscópio de brinquedo com lâminas e acessórios, para pequenos cientistas.','Brinquedos Educativos',149.90,'assets/img/microscopio-infantil.jpg',8),
        (34,'Fantasia de Princesa','Fantasia de princesa com vestido rodado e coroa, tamanhos infantis.','Fantasia e Cosplay',119.90,'assets/img/fantasia-princesa.jpg',12),(35,'Capa de Super-Herói','Capa de super-herói com máscara, tecido leve e colorido.','Fantasia e Cosplay',49.90,'assets/img/capa-heroi.jpg',22),(36,'Kit Fantasia Pirata','Kit fantasia pirata com chapéu, tapa-olho, espada e colete.','Fantasia e Cosplay',79.90,'assets/img/kit-pirata.jpg',15),(37,'Orelhas de Coelho','Tiara com orelhas de coelho peludas, ideal para festas e brincadeiras.','Fantasia e Cosplay',24.90,'assets/img/orelhas-coelho.jpg',30),
        (38,'Pistola de Água','Pistola de água colorida com reservatório de 500ml, diversão no verão.','Brinquedos Aquáticos',39.90,'assets/img/pistola-agua.jpg',25),(39,'Piscina Inflável Infantil','Piscina inflável infantil com 1,5m de diâmetro, bomba inclusa.','Brinquedos Aquáticos',89.90,'assets/img/piscina-inflavel.jpg',12),(40,'Bola de Praia','Bola de praia colorida inflável com 50cm de diâmetro.','Brinquedos Aquáticos',19.90,'assets/img/bola-praia.jpg',30),
        (41,'Instrumento Musical Infantil','Kit de instrumentos musicais infantis com pandeiro, chocalho e flauta.','Brinquedos Musicais',69.90,'assets/img/instrumentos-infantis.jpg',18),(42,'Piano de Brinquedo','Piano de brinquedo com 25 teclas e sons variados, ideal para iniciantes.','Brinquedos Musicais',129.90,'assets/img/piano-brinquedo.jpg',10),(43,'Microfone Karaokê','Microfone infantil de karaokê com luzes e efeitos sonoros.','Brinquedos Musicais',79.90,'assets/img/microfone-karaoke.jpg',15),
        (44,'Casinha de Brinquedo','Casinha de brinquedo em plástico com portas e janelas, para brincar ao ar livre.','Brinquedos ao Ar Livre',399.90,'assets/img/casinha-brinquedo.jpg',5),(45,'Escorregador Infantil','Escorregador infantil em plástico resistente, com 1,2m de altura.','Brinquedos ao Ar Livre',249.90,'assets/img/escorregador-infantil.jpg',7),(46,'Balde de Praia','Kit de praia com balde, pá e forminhas coloridas para areia.','Brinquedos Aquáticos',24.90,'assets/img/kit-praia.jpg',35),
        (47,'Kit Médico Infantil','Kit médico de brinquedo com estetoscópio, seringa e maleta.','Faz de Conta',59.90,'assets/img/kit-medico.jpg',20),(48,'Cozinha de Brinquedo','Cozinha infantil de brinquedo com panelas, utensílios e fogão simulado.','Faz de Conta',199.90,'assets/img/cozinha-brinquedo.jpg',8),(49,'Caixa Registradora Infantil','Caixa registradora de brinquedo com dinheiro, cartão e calculadora.','Faz de Conta',89.90,'assets/img/caixa-registradora.jpg',14);
`

// Tabela de compras e itens (AV3)
const ESTRUTURA_COMPRA = `
    CREATE TABLE compra (
        id int(11) NOT NULL AUTO_INCREMENT,
        cliente_id int(11) NOT NULL,
        data_compra datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
        valor_total decimal(10,2) NOT NULL,
        status varchar(30) NOT NULL DEFAULT 'pendente',
        PRIMARY KEY (id),
        KEY fk_compra_cliente (cliente_id),
        CONSTRAINT fk_compra_cliente FOREIGN KEY (cliente_id) REFERENCES cliente (id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

    CREATE TABLE item_compra (
        id int(11) NOT NULL AUTO_INCREMENT,
        compra_id int(11) NOT NULL,
        produto_id int(11) NOT NULL,
        quantidade int(11) NOT NULL,
        preco_unitario decimal(10,2) NOT NULL,
        subtotal decimal(10,2) NOT NULL,
        PRIMARY KEY (id),
        KEY fk_item_compra (compra_id),
        KEY fk_item_produto (produto_id),
        CONSTRAINT fk_item_compra FOREIGN KEY (compra_id) REFERENCES compra (id) ON DELETE CASCADE,
        CONSTRAINT fk_item_produto FOREIGN KEY (produto_id) REFERENCES produto (id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
`

async function criar_tabelas() {
    const connection = await db.pool.getConnection();
    try {
        await connection.beginTransaction();

        console.log("Criando tabela 'cliente'...");
        await connection.query(ESTRUTURA_CLIENTE);
        await connection.query(DADOS_CLIENTE);

        console.log("Criando tabela 'produto'...");
        await connection.query(ESTRUTURA_PRODUTO);
        await connection.query(DADOS_PRODUTO);

        console.log("Criando tabelas 'compra' e 'item_compra'...");
        await connection.query(ESTRUTURA_COMPRA);

        await connection.commit();
        console.log("Migration executada com sucesso!");
        process.exit(0);
    } catch (error) {
        await connection.rollback();
        console.log(error)
        process.exit(1);
    } finally {
        connection.release();
    }
}
criar_tabelas()
