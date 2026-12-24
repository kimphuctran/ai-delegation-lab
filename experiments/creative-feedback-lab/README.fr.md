# Production créative avec retour de l’IA

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## De meilleures notes signifient-elles que l’équipe a produit plus d’idées répondant aux critères ?

Un studio de design confie une mission à chacune de 100 personnes. Certaines ne proposent rien et les juges n’évaluent qu’une partie des idées. Comparez la production avec retour de l’IA à celle d’un groupe témoin de même taille entièrement évalué.

[Ouvrir le laboratoire](https://kimphuctran.github.io/ai-delegation-lab/experiments/creative-feedback-lab/?lang=fr) · [Télécharger la version autonome](https://github.com/kimphuctran/ai-delegation-lab/raw/refs/heads/master/experiments/creative-feedback-lab/index.html) · [Examiner le calcul](model.js) · [Vérifier les exemples](model.test.js)

## Manuscrit associé

*Evaluating creative output under AI feedback: Participation and rating uncertainty*  
Kim Phuc Tran · **En cours d’évaluation**

[![Production selon la qualité des idées non évaluées](preview.webp)](https://kimphuctran.github.io/ai-delegation-lab/experiments/creative-feedback-lab/?lang=fr)

### Origine de la recherche

Le programme sur l’IA et la science des données dans la mode a débuté en **2019**. Comment mesurer la production créative d’une équipe si certaines personnes ne proposent rien et si le jury ne note qu’une partie des idées ?

## Première expérience

Comparez les trois scénarios au même taux d’admissibilité parmi les idées évaluées. Revenez à « Question ouverte » et augmentez la couverture. Quand la borne inférieure dépasse-t-elle la production sans aide ?

Avant de modifier un paramètre, choisissez **Épingler pour comparer**. Comparez les valeurs enregistrées aux valeurs actuelles au-dessus du graphique. **Afficher les résultats chiffrés** donne les points de la courbe. **Exporter en CSV** enregistre la série actuelle et **Enregistrer en JSON** conserve la comparaison détaillée.

| Scénario | Borne inférieure | Borne supérieure | Idées non évaluées | Interprétation |
|---|---:|---:|---:|---|
| Question ouverte | 29.4 | 57.4 | 28 | Les évaluations manquantes peuvent inverser le résultat. |
| Moins de soumissions | 25.2 | 34.2 | 9 | Le groupe sans aide reste en tête même à la borne supérieure. |
| Participation élargie | 56.7 | 65.7 | 9 | Le groupe avec retour mène même à la borne inférieure. |

Pour atteindre 40 idées admissibles, 10.6 des 28 soumissions non évaluées devraient convenir (37.86 %). La part évaluée ne suffit pas pour conclure.

## Question de recherche et hypothèses

L’évaluation dépend des participants et des idées retenues par les juges. La conclusion sur le total d’idées admissibles tient-elle pour tous les résultats possibles des idées non évaluées ?

```text
Output = 100p[rq + (1 − r)u]    ·    Bounds = [100prq, 100prq + 100p(1 − r)]
```

| Paramètre | Plage | Valeur initiale |
|---|---:|---:|
| Soumissions avec retour | 0–100 % | 70 % |
| Soumissions évaluées | 0–100 % | 60 % |
| Idées évaluées admissibles | 0–100 % | 70 % |
| Production sans aide | 0–100 idées | 40 idées |

Chacun peut soumettre une idée. Un seuil fixe d’originalité détermine son admissibilité. Utilisez les proportions de soumission p, d’évaluation r et d’admissibilité parmi les idées évaluées q ou non évaluées u. Une absence de soumission vaut zéro. Le graphique fait varier u de zéro à un.

Les effectifs attendus pour 100 missions peuvent être fractionnaires. L’intervalle reflète uniquement les évaluations manquantes, sans supposer de sélection aléatoire. Toutes les soumissions témoins sont évaluées. Ces comparaisons simulées n’établissent aucun effet de l’IA sur la créativité.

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
