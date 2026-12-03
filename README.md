# Formulário de inscrição — Programa Trilhas

Implementação responsiva inspirada na referência visual fornecida para o Desafio 2. A interface inclui os campos de nome completo, data de nascimento, CPF, sexo, e-mail e telefone, aceite dos termos, ilustração vetorial e mensagens de validação próximas aos campos.

## Executar

```bash
npm install
npm run dev -- --host 0.0.0.0 --port 3000 --strictPort
```

Para compilar a versão de produção, execute `npm run build`.

## Regras de validação adotadas

O material enviado informa que quatro campos precisam de validação, mas não contém as regras detalhadas. Para completar a demonstração, foram adotados critérios comuns: data existente e não futura no formato DD/MM/AAAA; CPF com 11 dígitos e dígitos verificadores válidos; e-mail com estrutura local@domínio.extensão; e telefone brasileiro com DDD e 10 ou 11 dígitos. Confirme esses critérios com o enunciado completo ou com a dupla antes da entrega final.

O formulário é apenas demonstrativo: não envia nem armazena dados. Os links de Termos e Política são âncoras ilustrativas, pois o conteúdo dos documentos não foi fornecido.
