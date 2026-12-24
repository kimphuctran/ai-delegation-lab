# Friction cognitive en classe

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · Thi Anh Dao Nguyen

## Que savent encore résoudre les étudiants une fois l’assistant désactivé ?

Des élèves ingénieurs utilisent l’IA pour ordonnancer des tâches sur une ligne de production. Certains vérifient que le planning respecte les contraintes. Ensuite, chacun travaille seul sur un problème similaire puis sur une nouvelle tâche d’ordonnancement.

[Ouvrir le laboratoire](https://kimphuctran.github.io/ai-delegation-lab/experiments/cognitive-friction-lab/?lang=fr) · [Télécharger la version autonome](https://github.com/kimphuctran/ai-delegation-lab/raw/refs/heads/master/experiments/cognitive-friction-lab/index.html) · [Examiner le calcul](model.js) · [Vérifier les exemples](model.test.js)

## Manuscrit associé

*Cognitive Friction as a Pedagogical Philosophy for Critical Thinking in the Age of Generative AI: A Human-Centered Framework for Engineering, Economics and Management Education*  
Kim Phuc Tran et Thi Anh Dao Nguyen · **En cours d’évaluation**

[![Performance en pratique, rétention et transfert](preview.webp)](https://kimphuctran.github.io/ai-delegation-lab/experiments/cognitive-friction-lab/?lang=fr)

### Origine de la recherche

En **2021**, Kim Phuc Tran a présidé le comité de conception d’une formation d’ingénieur en IA et science des données à l’université Dong A. Quel effort consacrer à vérifier une suggestion de l’IA pour résoudre ensuite un problème sans aide ?

## Première expérience

Avec 100 % d’IA, comparez l’acceptation immédiate à cinq minutes de vérification. Essayez ensuite dix minutes. Quelle répartition du temps aide le plus au test autonome et pourquoi ?

Avant de modifier un paramètre, choisissez **Épingler pour comparer**. Comparez les valeurs enregistrées aux valeurs actuelles au-dessus du graphique. **Afficher les résultats chiffrés** donne les points de la courbe. **Exporter en CSV** enregistre la série actuelle et **Enregistrer en JSON** conserve la comparaison détaillée.

| Scénario | Score d’entraînement | Nouveau test sans aide | Transfert | Interprétation |
|---|---:|---:|---:|---|
| Vérifier la proposition | 92.0% | 71.7% | 57.7% | Vérifier permet de s’exercer seul même après un premier recours à l’IA |
| Accepter aussitôt | 85.0% | 25.0% | 25.0% | Commencer avec l’IA ne laisse ici aucune pratique autonome |
| S’exercer sans aide | 92.5% | 82.4% | 65.2% | Toute la pratique est autonome |

Après 18 séances, la classe conserve 46.7 points au-dessus du niveau initial de 25 % sur une tâche connue. Avec 70 % de recoupement, 32.7 points se transfèrent à la nouvelle tâche.

## Question de recherche et hypothèses

L’exercice distingue la performance immédiate avec aide du raisonnement autonome, de la rétention et du transfert. Il montre comment le temps limité peut réduire l’intérêt de vérifier une suggestion de l’IA.

```text
g = 1 − a + a min(m/6, 1)(1 − m/12)   •   S′ = S + 0.12 g (1 − S)
```

| Paramètre | Plage | Valeur initiale |
|---|---:|---:|
| Tâches commencées avec l’IA | 0–100 % | 80 % |
| Vérification par tâche | 0–10 min | 5 min |
| Délai avant le nouveau test | 0–42 days | 7 days |
| Recoupement des tâches | 0–100 % | 70 % |

La réussite autonome S démarre à 25 %. Une part a des tâches commence avec l’IA. Vérifier pendant m minutes couvre une fraction q = min(m/6, 1) des contrôles et laisse 1 − m/12 du temps pour pratiquer. L’IA réussit dans 85 % des cas. L’étudiant corrige une fraction qS des erreurs restantes. Le score moyen combine les deux types de tâches.

Après chaque séance, imaginez un arrêt suivi d’un test sans IA. Les gains au-delà de 25 % diminuent de moitié tous les 30 jours. Seule la part choisie des gains conservés se transfère à la nouvelle tâche. Les taux sont illustratifs et les courbes décrivent des groupes fictifs sans évaluation individuelle.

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

[Découvrir les 17 laboratoires interactifs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=fr)
