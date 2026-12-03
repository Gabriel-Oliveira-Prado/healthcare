# Healthcare

Portal de saúde desenvolvido com React, TypeScript, Vite, Bootstrap e uma API Node.js.

## Problema e objetivo

O Healthcare reúne em uma interface serviços e informações básicas de saúde para o cidadão, como agendamentos demonstrativos, campanhas, localização de unidades e orientações.

## Funcionalidades

- Cadastro de usuário com validação de nome, e-mail e senha.
- Login com senha protegida por hash e sessão de servidor em cookie HttpOnly.
- Recuperação de senha com código numérico enviado ao e-mail cadastrado.
- Código de recuperação com validade de 15 minutos, uso único e limite de cinco tentativas.
- Logout e proteção de páginas privadas.
- Agendamento demonstrativo de consulta ou exame com unidade fictícia, data futura, escolha de horário, confirmação e cancelamento. Cada conta tem sua própria agenda na aba atual, inclusive depois de recarregar.
- Campanhas demonstrativas de vacinação e prevenção com filtro, detalhes e links para serviços e materiais relacionados.
- Biblioteca com quatro temas e oito resumos. As orientações também levam à biblioteca ou ao mapa.
- Mapa de unidades, farmácias e hospitais com pesquisa por nome e tipo. A busca ao vivo acompanha a área escolhida. Na região inicial, uma seleção de sete locais de Fortaleza permite explorar o mapa enquanto o serviço externo carrega ou está indisponível.

## Tecnologias

React 19, TypeScript, Vite, Bootstrap, Node.js (HTTP nativo), scrypt, cookies HttpOnly e Resend para envio de e-mail.

## Como executar

Para executar o projeto e os testes, use Node.js 22.22.2+ da série 22, 24.15+ da série 24 ou 26+, com npm.

```bash
npm install
npm run dev
```

O comando inicia o front-end Vite em `http://localhost:5173` e a API em `http://127.0.0.1:3001`. A API é necessária para cadastro, login e recuperação de senha. Sem configuração de e-mail, o servidor local em modo de desenvolvimento mostra o código de recuperação na interface para a demonstração da sprint. Esse modo não fica disponível com `NODE_ENV=production` ou quando a API é exposta fora do host local.

## Versão de apresentação

Para demonstrar a versão compilada em um computador com as dependências instaladas, execute os comandos abaixo e mantenha o terminal aberto.

```bash
npm run build
npm start
```

Abra a [aplicação local](http://127.0.0.1:3001). O mesmo servidor entrega o portal e a API. Use uma conta fictícia para a apresentação. Para explorar a recuperação simulada, execute em localhost com as variáveis de e-mail vazias. A cópia de entrega está na [tag v1.0.0](https://github.com/Gabriel-Oliveira-Prado/healthcare/releases/tag/v1.0.0).

### Telas do MVP

![Agendamento de uma consulta com seleção de horário no desktop](docs/imagens/agendamento-desktop.png)

| Campanha de prevenção no celular | Biblioteca de saúde no tablet |
| --- | --- |
| ![Filtro de campanhas e detalhes da ação](docs/imagens/campanhas-celular.png) | ![Categoria e materiais relacionados na biblioteca](docs/imagens/biblioteca-tablet.png) |

### Integração do grupo

A biblioteca de saúde, a navegação e o trabalho de responsividade das branches do grupo fazem parte da entrega. O histórico inclui a [biblioteca](https://github.com/Gabriel-Oliveira-Prado/healthcare/pull/3), a [responsividade](https://github.com/Gabriel-Oliveira-Prado/healthcare/pull/6), a [integração do React Router](https://github.com/Gabriel-Oliveira-Prado/healthcare/pull/7), os [agendamentos](https://github.com/Gabriel-Oliveira-Prado/healthcare/pull/8), a [pesquisa no mapa](https://github.com/Gabriel-Oliveira-Prado/healthcare/pull/9) e as [campanhas](https://github.com/Gabriel-Oliveira-Prado/healthcare/pull/10).

## Configurar o envio de e-mail

A recuperação usa o serviço Resend, sem biblioteca adicional. Para enviar e-mails reais:

1. Crie uma conta em [Resend](https://resend.com/).
2. Cadastre e verifique um domínio de envio no Resend.
3. Crie uma API Key.
4. Configure as variáveis de ambiente antes de iniciar `npm run dev`:

Copie `.env.example` para `.env` na raiz do projeto e preencha os dois valores. Os comandos `dev` e `start` carregam esse arquivo automaticamente. Alternativamente, configure as variáveis diretamente no terminal.

PowerShell (Windows):

```powershell
$env:RESEND_API_KEY="re_sua_chave"
$env:EMAIL_FROM="Healthcare <no-reply@seudominio.com>"
npm run dev
```

Linux/macOS:

```bash
export RESEND_API_KEY="re_sua_chave"
export EMAIL_FROM="Healthcare <no-reply@seudominio.com>"
npm run dev
```

Use como `EMAIL_FROM` um remetente permitido pelo domínio verificado no Resend. **Não coloque a API Key no código, no front-end ou no GitHub.** Sem essas duas variáveis, a recuperação é demonstrativa somente no servidor local de desenvolvimento; em produção a API informa que o envio não está configurado.

O endpoint de recuperação responde da mesma forma para e-mails cadastrados e não cadastrados, para não revelar quais contas existem. Se o endereço estiver cadastrado, o código é enviado por e-mail. Confira também a pasta de spam.

Para testar o envio diretamente para um endereço controlado por você, configure
`.env` e execute:

```bash
npm run test:email -- pessoa@exemplo.com
```

O comando confirma que o Resend aceitou a mensagem; confira a caixa de entrada
e spam para confirmar a entrega.

## Endpoints da API

| Método | Endpoint | Finalidade |
| --- | --- | --- |
| POST | `/api/register` | Criar uma conta |
| POST | `/api/login` | Autenticar e criar sessão |
| GET | `/api/me` | Consultar sessão atual |
| POST | `/api/logout` | Encerrar sessão |
| POST | `/api/forgot-password` | Enviar código de recuperação |
| POST | `/api/reset-password` | Validar código e alterar senha |

As rotas POST exigem requisição JSON da mesma origem. As senhas e códigos de recuperação são armazenados apenas como hashes scrypt. As sessões usam cookie HttpOnly, SameSite=Strict e validade de oito horas. Em produção, publique sempre com HTTPS.

A lista de sessões e códigos de recuperação fica na memória do processo: reiniciar o servidor encerra as sessões e invalida códigos pendentes. Para um sistema de produção, use armazenamento persistente e um provedor de sessão apropriado.

## Testes e build

```bash
npm run test:api
npm test
npm run build
```

Os testes de interface cobrem cadastro, login, recuperação, retorno à rota protegida, logout, reserva e cancelamento, campanhas, navegação na biblioteca e filtros do mapa. O teste da API usa um servidor de e-mail simulado. Na validação da entrega, os fluxos do tema também foram exercitados no Chrome a 390, 768 e 1440 pixels de largura, sem rolagem horizontal da página.

## Integrantes

- Gabriel Oliveira
- Marcelo Justino
- Pedro Henrique Canto Bezerra
- Carlos Henrique

Planejamento: [quadro do Trello](https://trello.com/b/KRnf6XEe/trabalho-uninassau). Repositório: [GitHub](https://github.com/Gabriel-Oliveira-Prado/healthcare).

## Limites do MVP

Os agendamentos, campanhas e orientações ainda são demonstrativos, sem integração com unidades de saúde. Os horários são fictícios e a agenda é descartada ao encerrar a aba. As campanhas são exemplos acadêmicos. O mapa consulta o Overpass e depende de internet para os mosaicos e buscas ao vivo. A seleção local de Fortaleza contém dados de [© OpenStreetMap e colaboradores](https://www.openstreetmap.org/copyright), sob ODbL, obtidos em 03/12/2026 pela API de mapas v0.6. Os nomes e coordenadas podem mudar. O projeto é acadêmico e não substitui sistemas de saúde ou atendimento profissional.
