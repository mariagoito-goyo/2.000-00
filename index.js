const readline = require('readline');

function caixaEletronico() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    // Saldo inicial do usuário
    let saldo = 2000.00;

    console.log("=== BEM-VINDO AO CAIXA ELETRÔNICO ===");

    function exibirMenu() {
        console.log("\n-----------------------------");
        console.log(`SALDO ATUAL: R$ ${saldo.toFixed(2)}`);
        console.log("-----------------------------");
        console.log("1. Ver Saldo");
        console.log("2. Depositar");
        console.log("3. Sacar");
        console.log("4. Sair");
        console.log("-----------------------------");

        rl.question("Escolha uma opção (1-4): ", (opcao) => {
            switch (opcao.trim()) {
                case '1':
                    console.log(`\n💰 Seu saldo atual é: R$ ${saldo.toFixed(2)}`);
                    exibirMenu(); // Volta para o menu
                    break;

                case '2':
                    rl.question("\nDigite o valor do DEPÓSITO: R$ ", (valorEntrada) => {
                        let valorDeposito = parseFloat(valorEntrada.replace(',', '.'));
                        
                        if (!isNaN(valorDeposito) && valorDeposito > 0) {
                            saldo += valorDeposito; // Atualiza o saldo somando
                            console.log(`✅ Depósito de R$ ${valorDeposito.toFixed(2)} realizado com sucesso!`);
                        } else {
                            console.log("❌ Valor de depósito inválido.");
                        }
                        exibirMenu();
                    });
                    break;

                case '3':
                    rl.question("\nDigite o valor do SAQUE: R$ ", (valorEntrada) => {
                        let valorSaque = parseFloat(valorEntrada.replace(',', '.'));
                        
                        if (!isNaN(valorSaque) && valorSaque > 0) {
                            // Regra: Não permitir saque maior que o saldo
                            if (valorSaque <= saldo) {
                                saldo -= valorSaque; // Atualiza o saldo subtraindo
                                console.log(`✅ Saque de R$ ${valorSaque.toFixed(2)} realizado com sucesso!`);
                            } else {
                                console.log("❌ Saldo insuficiente para realizar este saque.");
                            }
                        } else {
                            console.log("❌ Valor de saque inválido.");
                        }
                        exibirMenu();
                    });
                    break;

                case '4':
                    console.log("\n👋 Obrigado por utilizar nosso caixa eletrônico. Até logo!");
                    rl.close(); // Encerra o programa
                    break;

                default:
                    console.log("❌ Opção inválida! Escolha um número de 1 a 4.");
                    exibirMenu();
                    break;
            }
        });
    }

    // Inicia o menu pela primeira vez
    exibirMenu();
}

caixaEletronico();