# Meu Consumo

Programa de celular para calcular o consumo médio de gasolina e guardar o histórico de abastecimentos. Funciona sem internet e pode ser instalado na tela inicial.

## Publicar

1. Crie um repositório **público** no GitHub (ex.: `meu-consumo`).
2. Em **Settings > Pages > Source**, escolha **GitHub Actions**.
3. Envie todos os arquivos desta pasta para a branch `main`, incluindo a pasta `.github`.
4. Na aba **Actions**, espere "Publicar no GitHub Pages" ficar verde.
5. Abra `https://SEU-USUARIO.github.io/meu-consumo/` no celular e instale.

Se a publicação rodou antes do passo 2, abra a execução em **Actions** e clique em **Re-run all jobs**.

Pelo terminal, dentro desta pasta:

```bash
git init -b main
git add .
git commit -m "Meu Consumo"
git remote add origin https://github.com/SEU-USUARIO/meu-consumo.git
git push -u origin main
```

## Como a média é calculada

- Km rodados: km do painel deste abastecimento menos o km do painel do anterior.
- Cada abastecimento: km rodados ÷ litros colocados agora. O primeiro serve só de ponto de partida.
- Abastecimento sem km do painel: os litros entram na conta do próximo que tiver.
- Média geral: soma dos km rodados ÷ soma dos litros desses trechos.

O valor de cada abastecimento é exato quando o tanque é enchido até o mesmo ponto. Sem encher, a média geral vai ficando mais confiável conforme o histórico cresce.

## Dados

Ficam só no aparelho e não vão para o GitHub. Use **Cópia > Guardar cópia agora** para não perder o histórico ou para trocar de celular.
