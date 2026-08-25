# -*- coding: utf-8 -*-
import io, os

os.chdir(r"C:\Users\hadem\projet_Serieux\riz-senegal\app\components")

def patch(fname, pairs):
    s = io.open(fname, encoding="utf-8").read()
    for old, new in pairs:
        assert old in s, (fname, old[:70])
        s = s.replace(old, new)
    io.open(fname, "w", encoding="utf-8").write(s)
    print("ok", fname)

patch("Producteurs.js", [
 ("Dans le delta du fleuve Sénégal, Dembo Diabang fait rimer riziculture avec patience. Vingt-deux ans qu'il cultive ses six hectares, hérités de son père. Ici, dans la vallée, l'eau ne dépend pas du ciel : elle arrive par les canaux.",
  "Dans le delta du fleuve Sénégal, Dembo Diabang cultive depuis 22 ans six hectares hérités de son père. Ici, l'eau ne dépend pas du ciel : elle arrive par les canaux."),
 ("Grâce au pompage dans le fleuve, Dembo mène deux campagnes par an : le hivernage et la contre-saison chaude. Là est toute la différence avec le reste du pays  son calendrier agricole ne s'arrête jamais vraiment.",
  "Le pompage dans le fleuve permet deux campagnes par an, hivernage et contre-saison : un calendrier agricole qui ne s'arrête jamais, toute la différence avec le reste du pays."),
 ("Avec environ six tonnes par hectare, Dembo récolte près de 36 tonnes de paddy chaque année. Un tiers part nourrir le ménage et la famille élargie, le reste est vendu à la rizerie du coin. « Le riz, c'est notre banque », aime-t-il répéter.",
  "Environ six tonnes par hectare : 36 tonnes de paddy par an. « Le riz, c'est notre banque », aime à répéter Dembo."),
 ("À des centaines de kilomètres de là, en Basse-Casamance, El Hadj Sagna attend la pluie. Sur ses trois hectares de riz pluvial, pas de canal, pas de pompe : seulement le ciel et la sueur. Il cultive depuis trente ans, comme son père avant lui.",
  "En Basse-Casamance, El Hadj Sagna attend la pluie. Sur ses trois hectares de riz pluvial, ni canal ni pompe : seulement le ciel et la sueur, depuis trente ans."),
 ("Une seule campagne par an, celle de l'hivernage, et un rendement qui oscille au gré des saisons : à peine une tonne et demie par hectare les mauvaises années. Quand les pluies tardent, El Hadj sait déjà que la récolte sera maigre.",
  "Une seule campagne, celle de l'hivernage, et un rendement au gré des saisons : 1,5 tonne par hectare les mauvaises années."),
 ("À leur échelle, quelques hectares et quelques tonnes. Mais à l'échelle du Sénégal, avec 90 kilogrammes de riz consommés par habitant et par an, ce sont plus d'un million et demi de tonnes qu'il faut produire chaque année.",
  "À leur échelle, quelques hectares, quelques tonnes. À celle du Sénégal, avec 90 kg consommés par habitant et par an, il faut produire plus d'1,5 million de tonnes par an."),
])

patch("ProfilAgricole.js", [
 ("À défaut de données strictement rizicoles, les statistiques sur\n          l&apos;ensemble des ménages agricoles issues de la matrice des indicateurs de l'ANSD\n          dessinent un portrait préoccupant : les jeunes de moins de 35 ans sont rarement \n          chefs de ménage. C'est compréhensible, puisque dans la société sénégalaise, l'autorité \n          du ménage revient le plus souvent aux aînés.",
  "Les statistiques des ménages agricoles de l'ANSD dessinent un portrait \n          préoccupant : les moins de 35 ans sont rarement chefs de ménage — l'autorité \n          revient le plus souvent aux aînés."),
 ("Selon les données de l'autorité de statistique nationale, \n          sur 860 768 chefs de ménage agricoles en 2024, la\n          proportion de femmes progresse lentement (8,3% en 2017, 12% en 2024), \n          signe d'une contribution grandissante des femmes à la lutte contre \n          la dépendance alimentaire. Toutefois, dans un contexte agricole mondial marqué par \n          la mise en place de solutions agritech utilisant l'intelligence artificielle et \n          le développement de l'agriculture de précision, l'accès à la formation reste faible : \n          seuls 6,3% des chefs de ménage ont reçu une formation agricole et 7,1% ont atteint\n          le niveau secondaire ou supérieur.",
  "Sur 860 768 chefs de ménage agricoles en 2024, la part des femmes progresse \n          lentement (8,3% en 2017, 12% en 2024). Mais à l'heure de l'agritech et de \n          l'agriculture de précision, la formation reste rare : 6,3% seulement ont été \n          formés en agriculture, 7,1% ont atteint le secondaire ou le supérieur."),
])

patch("ConditionsVie.js", [
 ("La production étant essentiellement rurale — vallée du fleuve Sénégal, Casamance, \n          bassin arachidier —, les services publics y ont coutume d'être le parent pauvre du \n          système. Néanmoins, depuis 2020, l'État s'efforce de les rapprocher des populations.",
  "La production étant essentiellement rurale — vallée du fleuve, Casamance, \n          bassin arachidier —, les services publics y restent le parent pauvre. \n          Depuis 2020, l'État s'efforce de les rapprocher des populations."),
 ("Le nombre d'infirmiers d'État en Casamance a progressé de 70,73%, passant de \n          164 en 2016 à 280 en 2022. La santé maternelle a aussi été renforcée : \n          trois gynécologues seulement en 2016, un effectif qui a plus que triplé pour s'établir à \n          10 en 2022. Le nombre de postes de santé dans la même région a augmenté de 20,79%.",
  "En Casamance, les infirmiers d'État bondissent de 70,73% (164 en 2016, \n          280 en 2022), les gynécologues passent de 3 à 10, et les postes de santé \n          augmentent de 20,79%."),
 ("Toujours sur la même période et en milieu rural, les robinets publics et les puits non protégés \n          ont reculé — de 20,2% à 8,8% pour les premiers, de 21,9% à 15,4% pour les seconds — \n          au profit des robinets dans les logements, dont la part passe de 34,8% à 59,2%.",
  "En milieu rural, robinets publics (20,2% → 8,8%) et puits non protégés \n          (21,9% → 15,4%) reculent au profit des robinets dans les logements \n          (34,8% → 59,2%)."),
 ("Cette extension de la couverture ouvre de nouvelles opportunités en termes de \n          gains de productivité et d'utilisation de matériel plus moderne. « Grâce à l'électricité, \n          nous pouvons utiliser des moissonneuses, des batteuses, recharger nos appareils \n          et bénéficier d'une connexion internet plus stable. », renchérit Moussa, riziculteur dans \n          la région de Matam.",
  "Le taux d'électrification rural a plus que doublé entre 2016 et 2023 (65,58%). \n          « Grâce à l'électricité, nous utilisons des moissonneuses, des batteuses, et avons \n          une connexion internet plus stable. », témoigne Moussa, riziculteur à Matam."),
])

patch("PrixRiz.js", [
 ("Fer de lance du combat pour la souveraineté alimentaire, la céréale à la base du \n          plat national sénégalais est devenue plus chère que le riz importé. \n          Depuis 2016, les prix au détail progressent en effet sur les trois \n          catégories, importées comme locales, sous l'effet de crises aussi bien internes \n          — inondations, sécheresse — qu'externes — Covid-19, guerre en Ukraine, escalade \n          au Moyen-Orient. Le riz parfumé importé reste le plus cher sur la période. Avant 2022, \n          le riz importé ordinaire était globalement plus cher que le riz local. Mais la tendance \n          s'inverse en 2022 : le kilogramme de riz local s'envole au-dessus de l'importé ordinaire. \n          Et même si le local reste moins cher que le parfumé, la préférence des consommateurs \n          pour ce dernier ne se dément pas.",
  "La céréale du plat national est devenue plus chère que le riz importé. \n          Depuis 2016, les prix progressent sur les trois catégories, sous l'effet de crises \n          internes — inondations, sécheresse — et externes — Covid-19, guerre en Ukraine, \n          Moyen-Orient. Avant 2022, l'importé ordinaire était plus cher que le local ; \n          la tendance s'inverse en 2022. Et même moins cher que le parfumé, le local \n          peine face à la préférence pour l'importé : « Le riz importé parfumé est \n          plus intéressant à cuisiner », confie Salamata Sy, banquière."),
])

patch("Conclusion.js", [
 ("Rappelons-nous : en 2023, la production locale ne couvrait que 52%\n            des besoins nationaux selon la DAPSA — 60,8% selon le calcul de\n            l&apos;ANSD en équivalent céréale entière. Entre les deux chiffres,\n            un même constat : près de la moitié du riz consommé vient encore\n            d&apos;ailleurs, alors que l&apos;État promet un taux de couverture\n            de 94,9% en 2027, puis 106,7% en 2029.",
  "En 2023, la production locale ne couvrait que 52% des besoins (DAPSA),\n            60,8% selon l&apos;ANSD — pour un objectif étatique de 94,9% en 2027\n            et 106,7% en 2029."),
 ("Les chapitres précédents montrent pourtant l&apos;ampleur du chemin.\n            Une croissance de la production tirée d&apos;abord par\n            l&apos;extension des superficies (+4,95% par an) plus que par les\n            rendements, qui progressent timidement. Une production concentrée\n            dans trois zones seulement, dont une vallée irriguée qui ne\n            représente qu&apos;une fraction du territoire. Une filière portée\n            par des chefs de ménage vieillissants, dont 62,8% sans éducation\n            formelle et 6,3% seulement formés en agriculture. Et un riz local\n            qui, depuis 2022, se vend plus cher que le riz importé ordinaire —\n            quand les consommateurs préfèrent le parfumé venu de l&apos;étranger.",
  "Le chemin est long : une croissance tirée par les superficies\n            (+4,95% par an) plus que par les rendements, une production\n            concentrée dans trois zones, des producteurs peu formés (62,8%\n            sans éducation formelle) et un riz local plus cher que l&apos;importé\n            ordinaire depuis 2022."),
 ("Les leviers existent : maîtrise de l&apos;eau, rendements,\n            formation, compétitivité du local. Mais au rythme actuel, la\n            trajectoire observée et la trajectoire promise ne se sont toujours\n            pas rejointes.",
  "Les leviers existent — eau, rendements, formation, compétitivité —\n            mais au rythme actuel, trajectoire observée et promesse ne se sont\n            pas rejointes."),
])

patch("CarteZones.js", [
 ("La riziculture sénégalaise, bien qu'hétérogène — en termes de quantité produite — \n          à l'échelle du territoire, se concentre dans trois principales zones agroécologiques : \n          la vallée du fleuve Sénégal, la Casamance et le bassin arachidier. Dans la première où la présence du fleuve Sénégal \n          réduit la dépendance à la pluviométrie, l'agriculture irriguée y est prépondérante. Alors \n          qu'en Casamance, zone la plus humide du pays, la riziculture se fait sur du pluvial. Les autres \n          zones demeurent minoritaire en terme de quantité produite, avec 1,84% de la production annuelle\n          pour le compte de l'année 2025.",
  "La production se concentre dans trois zones : la vallée du fleuve Sénégal, \n          où l'irrigation domine, la Casamance, plus humide, vouée au riz pluvial, \n          et le bassin arachidier. Les autres zones pèsent 1,84% de la production \n          en 2025."),
])

patch("Trajectoire.js", [
 ("Sur la période 2016 - 2023, le taux de couverture des besoins nationaux en\n          riz a connu beaucoup de fluctuations. Selon les données de l'Agence nationale de la \n          statistique et de la démographie (ANSD) du Sénégal, collectées à travers la plateforme \n          Open Data Sénégal, il culmine à 74% en 2017, chute à 52% en 2019, puis s'établit à 60,8% \n          en 2023. Pendant ce temps, la population ne cesse d'augmenter, alors que la production \n          connaît des hauts et des bas — notamment en 2018-2019, son plus bas niveau de la période. \n          Conséquence : le riz produit, même en hausse, n'arrive pas à nourrir toute la population.",
  "Selon l'ANSD, le taux de couverture culmine à 74% en 2017, chute à 52%\n          en 2019, puis remonte à 60,8% en 2023. La population, elle, ne cesse\n          d'augmenter : le riz produit, même en hausse, n'a pas suivi."),
])

patch("Constat.js", [
 ("Principale graminée entrant dans la composition du thiébou dieune, le riz \n          occupe une place de premier plan dans l'alimentation des Sénégalais. Avec une consommation \n          moyenne de 90 kilogrammes par habitant et par an selon la FAO, et une population qui croît \n          de 2,91% chaque année, l'approvisionnement en riz demeure un enjeu majeur pour tous les \n          acteurs économiques, des producteurs aux consommateurs en passant par les instances de régulation.",
  "Au cœur du thiébou dieune, le riz est central dans l'alimentation : 90 kg\n          par habitant et par an selon la FAO, pour une population qui croît de\n          2,91% chaque année. L'approvisionnement est un enjeu majeur, des champs\n          aux instances de régulation."),
 ("La production locale, fer de lance d'une économie qui se veut souveraine et prospère, \n          occupe une place importante dans ce dispositif d'approvisionnement. Mais au cours des derniers mois, \n          certains acteurs ont vu une partie de leur stock pourrir dans les entrepôts, le marché étant saturé \n          par le riz importé. C'est d'ailleurs l'une des raisons pour lesquelles l'État sénégalais a décidé, \n          en juillet 2026, de bloquer les importations de riz pour une durée d'un mois.",
  "Mais ces derniers temps, des stocks ont pourri dans les entrepôts, saturés\n          de riz importé — d'où le blocage des importations décidé en juillet 2026\n          pour un mois."),
])

patch("SuperficieRendement.js", [
 ("Selon les données de l'ANSD, la superficie des terres cultivées en riz a progressé de \n          4,95% par an en moyenne, passant de 283 894 hectares en 2016 à 398 151 en 2023. \n          La superficie mise en culture a donc nettement plus augmenté que les rendements : ces \n          derniers n'ont crû que timidement sur la période 2020-2023, signe d'une production encore \n          fortement dépendante du sol. Or, une population en forte croissance exige des techniques \n          plus innovantes, qui permettent de produire davantage sur une même superficie.",
  "Selon l'ANSD, la superficie cultivée progresse de 4,95% par an en moyenne\n          (283 894 ha en 2016, 398 151 en 2023), bien plus vite que les rendements,\n          restés timides : la production reste dépendante du sol, là où la\n          croissance démographique exige de produire davantage sur la même superficie."),
])

print("tout ok")
