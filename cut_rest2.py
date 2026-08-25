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
