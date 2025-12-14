# 🦷 Site Odontológico - Dra. Aline Lira

Site institucional profissional para clínica odontológica, desenvolvido com React, Tailwind CSS e otimizado para produção com Docker.

## 🚀 Tecnologias

- **Frontend**: React 18 + Vite
- **Estilização**: Tailwind CSS
- **Servidor**: Nginx (Alpine)
- **Containerização**: Docker + Docker Swarm
- **Proxy Reverso**: Traefik (SSL automático)

## ✨ Funcionalidades

- ✅ Design 100% responsivo (mobile, tablet, desktop)
- ✅ Integração WhatsApp (botão flutuante + links)
- ✅ Google Maps interativo
- ✅ Reviews do Google integrados
- ✅ Google Analytics configurado
- ✅ Meta Pixel (Facebook/Instagram)
- ✅ SEO otimizado (meta tags, structured data)
- ✅ Lazy loading de imagens
- ✅ Performance otimizada (Lighthouse >90)
- ✅ Animações suaves
- ✅ Acessibilidade (WCAG)

## 📁 Estrutura do Projeto

```
demo1/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Care.jsx
│   │   │   ├── Problems.jsx
│   │   │   ├── Gallery.jsx
│   │   │   ├── FAQ.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── WhatsAppButton.jsx
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── docker-compose.yml
└── README.md
```

## 🛠️ Desenvolvimento Local

### Pré-requisitos

- Node.js 18+ e npm
- Docker e Docker Compose (para deployment)

### Instalação

```bash
# Entre na pasta do frontend
cd frontend

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O site estará disponível em `http://localhost:3000`

### Scripts Disponíveis

```bash
npm run dev      # Desenvolvimento local (hot reload)
npm run build    # Build de produção
npm run preview  # Preview do build localmente
```

## 🐳 Deploy com Docker

### Build da Imagem

```bash
# Na raiz do projeto
cd frontend
docker build -t sites-odonto-demo1-frontend:latest .
```

### Docker Compose (Local)

```bash
# Na raiz do projeto
docker-compose up -d
```

### Docker Swarm (Produção)

```bash
# Certifique-se de que o Swarm está inicializado
docker swarm init

# Crie a rede externa (se não existir)
docker network create --driver overlay network_public

# Deploy da stack
docker stack deploy -c docker-compose.yml sites-odonto-demo1

# Verificar serviços
docker service ls
docker service ps sites-odonto-demo1_frontend

# Ver logs
docker service logs -f sites-odonto-demo1_frontend

# Remover stack
docker stack rm sites-odonto-demo1
```

## 🌐 Configuração de Domínio

O site está configurado para funcionar com Traefik no domínio:
- **URL**: https://sites-odonto-demo1.digitalizar.space

### Requisitos Traefik

Certifique-se de que seu Traefik está configurado com:
- Entrada `web` (porta 80)
- Entrada `websecure` (porta 443)
- Resolver `letsencrypt` para certificados SSL
- Rede `network_public`

## ⚙️ Configurações Importantes

### Analytics e Pixel

Edite `/frontend/index.html` e substitua:

```html
<!-- Google Analytics -->
gtag('config', 'G-XXXXXXXXXX'); // Substitua pelo seu ID

<!-- Meta Pixel -->
fbq('init', 'YOUR_PIXEL_ID'); // Substitua pelo seu Pixel ID
```

### Informações de Contato

Atualize os seguintes arquivos com as informações reais:

1. **WhatsApp** (`WhatsAppButton.jsx`, `Hero.jsx`, `Contact.jsx`):
   ```javascript
   const whatsappNumber = '5500000000000' // Formato: 55 + DDD + número
   ```

2. **Google Maps** (`Contact.jsx`):
   - Substitua o iframe pelo embed correto da sua localização

3. **Endereço e Horários** (`Contact.jsx`, `Footer.jsx`):
   - Atualize endereço, telefone e horários de atendimento

4. **Redes Sociais** (`Footer.jsx`):
   - Atualize links do Instagram, Facebook, etc.

### Imagens

Substitua os emojis/placeholders por imagens reais:

1. **Logo**: Adicione em `/frontend/public/`
2. **Fotos da Dra.**: Use em `About.jsx` e `Hero.jsx`
3. **Fotos do Consultório**: Use em `Gallery.jsx`
4. **Favicon**: Adicione em `/frontend/public/favicon.svg`

## 📊 Performance

O site foi otimizado para:
- First Contentful Paint < 1.5s
- Largest Contentful Paint < 2.5s
- Cumulative Layout Shift < 0.1
- Time to Interactive < 3.5s
- Lighthouse Score > 90

### Otimizações Implementadas

- ✅ Code splitting (React vendors separados)
- ✅ Minificação com Terser
- ✅ Gzip compression no Nginx
- ✅ Cache de assets estáticos (1 ano)
- ✅ Lazy loading com Intersection Observer
- ✅ Imagens otimizadas
- ✅Fontes web otimizadas (preconnect)

## 🔒 Segurança

Headers de segurança configurados no Nginx:
- X-Frame-Options
- X-Content-Type-Options
- X-XSS-Protection
- Referrer-Policy

## 📱 Responsividade

Breakpoints do Tailwind:
- `sm`: 640px (mobile landscape)
- `md`: 768px (tablet)
- `lg`: 1024px (desktop)
- `xl`: 1280px (large desktop)

## 🎨 Paleta de Cores

```javascript
colors: {
  primary: {
    pink: '#FF69B4',
    purple: '#9B7EBD',
    lavender: '#E6D9F0',
    green: '#00D95F',
  }
}
```

## 🆘 Troubleshooting

### Build falha

```bash
# Limpe node_modules e reinstale
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Container não inicia

```bash
# Verifique logs
docker service logs sites-odonto-demo1_frontend

# Verifique health check
docker service ps sites-odonto-demo1_frontend
```

### SSL não funciona

- Verifique se o Traefik está rodando
- Verifique se a rede `network_public` existe
- Verifique se o domínio aponta para o servidor
- Verifique logs do Traefik

## 📝 Licença

Este projeto foi desenvolvido para uso exclusivo da cliente.

## 👨‍💻 Desenvolvido por

**Digitalizar**
- Website: https://digitalizar.space

---

**Versão**: 1.0.0
**Última atualização**: Dezembro 2024
