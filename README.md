# AutoPrime Garage

Projeto acadêmico Expo para gestão de estoque de veículos com Supabase.
O catálogo inclui busca, filtros, cadastro, edição e exclusão. Um veículo
disponível pode ser reservado. Da reserva, pode voltar a disponível ou ser
marcado como vendido.

## Execução local

```sh
npm ci
npm start
npm run web
```

`EXPO_PUBLIC_SUPABASE_URL` e `EXPO_PUBLIC_SUPABASE_ANON_KEY` podem apontar
para um projeto Supabase de teste. Use uma chave pública no aplicativo.
O app aceita login por e-mail e senha e indica quando o cadastro exige
confirmação por e-mail.

## Atualização do banco existente

A migração em `supabase/migrations/` pressupõe a tabela `public.cars` do
projeto. Aplique em um ambiente de teste antes de atualizar a publicação.
Ela revoga o acesso anônimo e restringe cada estoque à conta proprietária.

Contas locais antigas precisam ser cadastradas novamente no Supabase Auth.
As linhas antigas são preservadas no banco e ficam ocultas no app até que
um administrador atribua o campo `owner_id` ao UUID da conta correspondente.
Para cada carro legado, associe o proprietário correto pelo SQL Editor antes
de passar a usar o catálogo atualizado.

## Verificação

```sh
npm run typecheck
npm run predeploy
```
