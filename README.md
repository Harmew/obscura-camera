# 📸 Obscura Camera App

Aplicativo experimental feito com **Expo + React Native** focado em testar captura de **foto e vídeo**, preview de mídia, integração com **react-native-vision-camera** e fluxo completo de mídia (captura → visualização → salvar ou descartar).

Este projeto **não tem objetivo de produção** — ele funciona como um **laboratório / playground** para validar arquitetura, APIs modernas do Expo e experiência de câmera.

---

## Funcionalidades

### Câmera

- Captura de **foto**
- Gravação de **vídeo** (pressionar e segurar)
- Alternar câmera frontal / traseira
- Controle de **zoom**
- Controle de **exposição**
- Flash, torch e indicadores visuais de gravação

### Mídia

- Seleção de **imagem ou vídeo da galeria**
- Download automático de mídias na nuvem (`shouldDownloadFromNetwork`)
- Preview dedicado de foto ou vídeo
- Reprodução automática de vídeo

### Ações

- Salvar mídia na galeria do dispositivo
- Descartar e retornar

### Navegação

- Navegação baseada em **Expo Router v6**
- Tela de permissões dedicada
- Separação clara de responsabilidades por tela

---

## Stack utilizada

- **Expo SDK (latest)**
- **React Native**
- **Expo Router v6**
- **react-native-vision-camera**
- **expo-image**
- **expo-video**
- **expo-image-picker**
- **expo-media-library**
- **react-native-gesture-handler**
- **react-native-reanimated**

---

## Estrutura resumida

```md
app/
├─ index.tsx # Tela principal da câmera
├─ media.tsx # Preview da mídia capturada
├─ permissions.tsx # Tela de permissões
│
hooks/
├─ use-camera-controls.ts
├─ use-camera-active.ts
├─ use-video-recording.ts
│
components/
├─ ObscuraButton.tsx
├─ ZoomControls.tsx
├─ ExposureControls.tsx
├─ ThemedView.tsx
└─ ThemedText.tsx
```

---

## Permissões necessárias

O app solicita:

- Câmera
- Microfone (para vídeo)
- Acesso à galeria

Tudo é tratado de forma explícita antes do uso.

---

## Rodando o projeto

```bash
npm install
npx expo prebuild
npx expo run:android
# ou
npx expo run:ios
```

> ⚠️ Este projeto **usa código nativo** (Vision Camera), então **não funciona no Expo Go**.

---

## Objetivo do projeto

Este app existe para:

- Testar APIs modernas de câmera
- Validar fluxo de mídia real (foto + vídeo)
- Experimentar arquitetura com Expo Router
- Servir como base para projetos futuros

Ele **não inclui**:

- Edição avançada de mídia
- Upload para backend
- Persistência de estado

Essas features foram propositalmente deixadas de fora.

---

## Escopo consciente

Este projeto evita **feature creep**.
Tudo aqui existe para:

> _testar, aprender e validar decisões técnicas_

Nada além disso

---

## Licença

Uso livre para estudo, testes e experimentação.
