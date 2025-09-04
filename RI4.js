import {
    Empresa, Cliente, Telefone, Endereco
} from "ri4"

let empresa = new Empresa('ABCD LTDA', 'Mercado Online', '99999999999')
let telefoneEmpresa1 = new Telefone('12', '99999-9999')
let telefoneEmpresa2 = new Telefone('12', '88888-8888')
let endereco1 = new Endereco('SP', 'São Paulo', 'Rua Andromeda', '5241')
empresa.adicionarTelefone(telefoneEmpresa1)
empresa.adicionarTelefone(telefoneEmpresa2)
empresa.adicionarEndereco(endereco1)

let cliente1 = new Cliente('Rafael', '456.123.789-54')
let telefoneCliente1 = new Telefone('12', '77777-7777')
let telefoneCliente2 = new Telefone('12', '66666-6666')
let endereco2 = new Endereco('SP', 'Taubaté', 'Rua dos Ipês', '30')
cliente1.adicionarEndereco(endereco2)
cliente1.adicionarTelefone(telefoneCliente1)
cliente1.adicionarTelefone(telefoneCliente2)

let cliente2 = new Cliente('Rebeca', '321.123.752-54')
let telefoneCliente3 = new Telefone('12', '55555-5555')
let telefoneCliente4 = new Telefone('12', '44444-4444')
let endereco3 = new Endereco('SP', 'São José dos Campos', 'Rua dos Miosotis', '30')
cliente2.adicionarEndereco(endereco3)
cliente2.adicionarTelefone(telefoneCliente3)
cliente2.adicionarTelefone(telefoneCliente4)

let cliente3 = new Cliente('Moura', '852.155.789-54')
let telefoneCliente5 = new Telefone('12', '33333-3333')
let telefoneCliente6 = new Telefone('12', '22222-2222')
let endereco4 = new Endereco('SP', 'Taubaté', 'Rua Vitória Régia', '320')
cliente3.adicionarEndereco(endereco4)
cliente3.adicionarTelefone(telefoneCliente5)
cliente3.adicionarTelefone(telefoneCliente6)

let cliente4 = new Cliente('Rubim', '111.111.111-11')
let telefoneCliente7 = new Telefone('12', '11111-1111')
let telefoneCliente8 = new Telefone('12', '00000-0000')
let endereco5 = new Endereco('SP', 'Taubaté', 'Rua das Mangueiras', '8947')
cliente4.adicionarEndereco(endereco5)
cliente4.adicionarTelefone(telefoneCliente7)
cliente4.adicionarTelefone(telefoneCliente8)

let cliente5 = new Cliente('Lázaro', '222.222.222-22')
let telefoneCliente9 = new Telefone('11', '12121-2121')
let telefoneCliente10 = new Telefone('11', '13131-3131')
let endereco6 = new Endereco('SP', 'Jundíai', 'Rua das Rosas', '562')
cliente5.adicionarEndereco(endereco6)
cliente5.adicionarTelefone(telefoneCliente9)
cliente5.adicionarTelefone(telefoneCliente10)

empresa.adicionarCliente(cliente1)
empresa.adicionarCliente(cliente2)
empresa.adicionarCliente(cliente3)
empresa.adicionarCliente(cliente4)
empresa.adicionarCliente(cliente5)

console.log(empresa.detalhe())