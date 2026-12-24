# La valeur de la délégation à l’IA

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Un service d’IA peut-il prendre de la valeur sans s’améliorer ?

Une équipe prépare des offres commerciales. Comparez trois services d’IA de rapidité et de rigueur différentes à mesure que l’équipe change ses priorités et gagne en autonomie.

[Ouvrir le laboratoire](https://kimphuctran.github.io/ai-delegation-lab/?lang=fr) · [Télécharger la version autonome](https://github.com/kimphuctran/ai-delegation-lab/raw/refs/heads/master/index.html) · [Examiner le calcul](model.js) · [Vérifier les exemples](model.test.js)

## Manuscrit associé

*Adaptive Behavioural Economics: Endogenous Valuation and the Demand for AI Delegation*  
Kim Phuc Tran · **En cours d’évaluation**

[![Valeur de chaque service après déduction des frais](preview.webp)](https://kimphuctran.github.io/ai-delegation-lab/?lang=fr)

### Origine de la recherche

Le programme sur l’IA et la science des données dans la mode a relié dès **2019** prévision et décision en entreprise. Cette étude examine comment l’expérience d’un assistant modifie les critères de délégation de la tâche suivante.

## Première expérience

Comparez rapidité et rigueur. Quel service conserve sa valeur ? Dans le premier scénario, quel gain autonome annulerait l’avantage net du service rapide ?

Avant de modifier un paramètre, choisissez **Épingler pour comparer**. Comparez les valeurs enregistrées aux valeurs actuelles au-dessus du graphique. **Afficher les résultats chiffrés** donne les points de la courbe. **Exporter en CSV** enregistre la série actuelle et **Enregistrer en JSON** conserve la comparaison détaillée.

| Scénario | Poids de la rapidité | Meilleure valeur nette | Offres intéressantes | Interprétation |
|---|---:|---:|---:|---|
| Priorité à la rapidité | 82.6% | +6.43 | 1 sur 3 | Le service le plus rapide a le plus de valeur |
| Priorité à la rigueur | 17.4% | +6.43 | 1 sur 3 | Le service le plus rigoureux a le plus de valeur |
| Rattrapage des compétences | 82.6% | -7.57 | 0 sur 3 | Le travail autonome a le plus de valeur |

Au tour 12, la meilleure offre gagne 10.43 crédits en plus des 20 initiaux. Après déduction de 3 pour la pratique autonome et de 21 pour les frais, l’écart est de +6.43 crédits par rapport au travail autonome.

## Question de recherche et hypothèses

L’économie comportementale adaptative étudie comment les choix antérieurs modifient les critères d’évaluation d’une aide future. Un même changement de priorités peut accroître la demande d’un service et réduire celle d’un autre.

```text
wₜ₊₁ = wₜ + a(q − wₜ)   ·   Net value = wₜs + (1 − wₜ)h − gt/12 − fee
```

| Paramètre | Plage | Valeur initiale |
|---|---:|---:|
| Poids cible de la rapidité | 0–100 % | 85 % |
| Ajustement par tour | 0–60 % | 20 % |
| Gain sans aide au tour 12 | 0–24 credits | 3 credits |
| Frais par offre | 0–40 credits | 21 credits |

Le poids w de la rapidité part de 50 % et comble à chaque tour une fraction a de l’écart à la cible q. Les gains de rapidité et de rigueur (s, h) par rapport au travail autonome valent (36, 4), (4, 36) et (20, 20) crédits. Chaque service vaut au départ 20 crédits avant frais.

En 12 tours, la pratique ajoute g crédits au travail autonome. La trajectoire d’ajustement est supposée et les performances restent fixes. Une valeur nette positive favorise la délégation. À égalité, le choix reste ouvert. Ces préférences fictives ne démontrent aucun gain de bien-être.

Les chiffres proviennent de scénarios simulés qui illustrent une question de recherche. Ils ne constituent ni des estimations empiriques ni une preuve d’efficacité sur le terrain.

## Exécution et vérification

Enregistrez `index.html` et ouvrez-le dans un navigateur. Les calculs et les exports s’effectuent en local. Après téléchargement, aucune installation, connexion Internet, création de compte ou transmission de données n’est nécessaire.

Avec Node.js 18 ou une version ultérieure, vérifiez le modèle et testez les trois scénarios prédéfinis ainsi que les 81 combinaisons de paramètres.

```bash
node model.test.js
node scenarios.test.js
```

La page autonome reprend le calcul de `model.js`. Après toute modification du modèle, lancez `node sync.js` pour actualiser la copie intégrée. Le tableau et la capture d’écran du README correspondent aux paramètres initiaux.

[Parcourir les logiciels de recherche](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

## Expériences associées dans ce dépôt

- [Friction cognitive en classe](https://kimphuctran.github.io/ai-delegation-lab/experiments/cognitive-friction-lab/?lang=fr) · Que savent encore résoudre les étudiants une fois l’assistant désactivé ? [Code et hypothèses](https://github.com/kimphuctran/ai-delegation-lab/tree/master/experiments/cognitive-friction-lab)  
  Manuscrit associé · [*Cognitive Friction as a Pedagogical Philosophy for Critical Thinking in the Age of Generative AI: A Human-Centered Framework for Engineering, Economics and Management Education*](https://github.com/kimphuctran/ai-delegation-lab/tree/master/experiments/cognitive-friction-lab#related-manuscript)  
  Kim Phuc Tran et Thi Anh Dao Nguyen
- [Production créative avec retour de l’IA](https://kimphuctran.github.io/ai-delegation-lab/experiments/creative-feedback-lab/?lang=fr) · De meilleures notes signifient-elles que l’équipe a produit plus d’idées répondant aux critères ? [Code et hypothèses](https://github.com/kimphuctran/ai-delegation-lab/tree/master/experiments/creative-feedback-lab)  
  Manuscrit associé · [*Evaluating creative output under AI feedback: Participation and rating uncertainty*](https://github.com/kimphuctran/ai-delegation-lab/tree/master/experiments/creative-feedback-lab#related-manuscript)

[Découvrir les 17 laboratoires interactifs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=fr)
