**Usuario(id**, Nome, Email, Senha, Tipo, Data\_cadastro**);**



**Tarefa(id,** *id\_usuario*, Prioridade, Tipo, Status, Descricao, Data\_hora**);**

*id\_usuario* referencia a tabela **Usuário**



**Voluntario(id**, Nome, Email, Telefone, Disponibilidade, Funcao\_preferida**);**



**Escala*(id\_voluntario, id\_tarefa);***

*id\_voluntario* referencia a tabela **Voluntario**

*id\_tarefa* referencia a tabela **Tarefa**



**Canteiro(id**, Area\_m2, Localização, Identificacao, Status, Tipo\_solo**);**



**CanteiroTarefa(*id\_canteiro, id\_tarefa*);**

*id\_canteiro* referencia a tabela **Canteiro**

*id\_tarefa* referencia a tabela **Tarefa**



**Cultura(id**, Nome, Ciclo\_dias, Epoca\_plantio, Espacamento, Exigencia\_luz**);**



**Plantio(id,** *id\_canteiro, id\_cultura*, Status, Metodo\_plantio, Data\_plantio, Data\_prevista\_colheita, Quantidade**);**

*id\_canteiro* referencia a tabela **Canteiro**

*id\_cultura* referencia a tabela **Cultura**



**Colheita(id**, *id\_plantio*, Data\_colheita, Quantidade\_kg, Destino, Observacoes, Qualidade, Ultima\_colheita*\_check**)***

*id\_plantio* referencia a tabela **Plantio**



