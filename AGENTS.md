# Padrões do Projeto — TMG Automações

Estas regras devem ser seguidas em qualquer alteração neste repositório:

1. **Angular idiomático:** usar `HttpClient` + `Observable` (RxJS), standalone components, signals, lazy loading e TypeScript `strict`.
2. **Arquivos separados por componente:** todo componente/página deve ter seus arquivos separados (`.ts`, `.html`, `.css` e `.spec.ts`). Não escrever templates ou CSS longos inline no `.ts`.
3. **Simplicidade primeiro (sem over-engineering):** escolher sempre a solução mais simples e funcional que resolve o problema real, sem criar camadas, interfaces ou proxies extras antes de haver necessidade concreta.
4. **Execução incremental (sem caixa-preta):** explicar antes o que será alterado e em quais arquivos, e avançar passo a passo. Em fluxos de automação (ex.: n8n), orientar nó por nó e configuração por configuração — nunca entregar JSON pronto para importar.
5. **Honestidade e segurança:** nunca inventar clientes, números ou depoimentos; nunca commitar senhas ou tokens; nunca alterar os 7 registros do Zoho Mail (`DNS only`); nunca fazer merge ou publicação sem aprovação explícita.
