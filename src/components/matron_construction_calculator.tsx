import { SavingsCalculator } from "@/components/savings_calculator";
import { formatChf, formatDeadline, formatIsoDate } from "@/lib/savings/format";
import { flatRateDeduction, taxReadings } from "@/lib/savings/tax_saving";

const defaultBudget = 344000;
const deductibleAtDefaultBudget = 100000;
const subsidisedSurface = 150;
const bonusAmount = 2500;
const deadline = "2029-01-01";

const federalCourtRuling =
  "https://search.bger.ch/ext/eurospider/live/de/php/aza/http/index.php?highlight_docid=aza%3A%2F%2F11-03-2026-9C_442-2025&lang=de&zoom=&type=show_document";
const federalCourtPracticeChange =
  "https://search.bger.ch/ext/eurospider/live/fr/php/clir/http/index.php?highlight_docid=atf%3A%2F%2F149-II-27%3Afr&lang=fr&type=show_document";
const federalTaxDocumentation =
  "https://www.estv2.admin.ch/stp/ds/f-besteuerung-eigenmietwerte-fr.pdf";
const federalCouncilDecision =
  "https://www.estv.admin.ch/fr/newnsb/yGTqBPowRqyVh0zPokW-q";
const federalCalculator =
  "https://swisstaxcalculator.estv.admin.ch/#/calculator/income-wealth-tax";
const federalTaxRates =
  "https://swisstaxcalculator.estv.admin.ch/#/taxdata/tax-rates";
const buildingProgrammeChange =
  "https://endk.ch/fr/lendk-pose-des-jalons-importants-pour-le-nouveau-programme-batiments/";
const federalLawArticle =
  "https://www.fedlex.admin.ch/eli/cc/1991/1184_1184_1184/fr#art_32";
const federalSheetGeneva = "https://www.estv2.admin.ch/stp/kb/ge-fr.pdf";

const vaudInstructions =
  "https://www.vd.ch/fileadmin/user_upload/organisation/dfin/aci/fichiers_pdf/21004_2025.pdf";
const vaudRegulation =
  "https://www.vd.ch/fileadmin/user_upload/themes/environnement/energie/fichiers_pdf/R%C3%A8glement_concernant_la_d%C3%A9duction_des_frais_relatifs_aux_immeubles_priv%C3%A9s.pdf";
const vaudBuildingProgramme =
  "https://www.vd.ch/fileadmin/user_upload/themes/environnement/energie/fichiers_pdf/conditions.PB2026.v.1.1.pdf";
const vaudInterpellation =
  "https://www.vd.ch/gc/depute-e-s/detail-objet/objet/26_INT_21/membre/280187";
const vaudHouseholdBudget =
  "https://www.vd.ch/fileadmin/user_upload/organisation/dfin/statvd/Dom_20/Tableaux/T20.02.02.xlsx";
const vaudFamilies =
  "https://vd.ch/fileadmin/user_upload/organisation/dfin/statvd/Publications/Numerus/Numerus-07-2024_Familles-generations.pdf";
const vaudHousing =
  "https://www.vd.ch/fileadmin/user_upload/organisation/dfin/statvd/Dom_09/Publications/Numerus-06-2015_logements-taille.pdf";

const medianLignum =
  "https://www.lignum.ch/files/images/Downloads_francais/Shop/22_surelevations_en_bois.pdf";
const medianHilo = "https://www.hilo-architectes.ch/architecte/lausanne";
const medianBern =
  "https://entscheidsuche.ch/docs/BE_Verwaltungsgericht/BE_VG_001_100-2020-43_2022-08-15.pdf";
const medianStGallen =
  "https://entscheidsuche.ch/docs/SG_Gerichte/SG_VWEK_001_I-1-2023-233--234_2024-05-31.pdf";
const medianSolothurn =
  "https://entscheidsuche.ch/docs/SO_Omni/SO_STG_001_SGSTA-2010-24_2011-01-31.html";
const medianImmobilienHub =
  "https://immobilienhub.ch/haus-aufstocken-kosten-rechner/";
const medianBeobachter =
  "https://beobachter.ch/sites/default/files/fileadmin/dateien/pdf/artikel/Infografik_Hausbau_Renovation.pdf";

const genevaNotice = "https://www.ge.ch/document/27481/telecharger";
const genevaInformation = "https://www.ge.ch/document/23670/telecharger";
const genevaScale = "https://www.ge.ch/document/35933/telecharger";
const genevaAnnouncement =
  "https://www.ge.ch/actualite/abolition-imposition-valeur-locative-entrera-vigueur-1er-janvier-2029-7-04-2026";
const genevaTribunal =
  "https://justice.ge.ch/apps/decis/fr/dccr/file//2021/0012/JTAPI_001269_2021_A_1039_2021.pdf";
const genevaCouncilAnswer = "https://ge.ch/grandconseil/data/texte/Q04058A.pdf";
const genevaRentalInformation = "https://www.ge.ch/document/415/telecharger";
const genevaRentalIndex =
  "https://www.ge.ch/taux-donnees-fiscales/taux-adaptation-valeur-locative";

const cecbPriceRomandeEnergie =
  "https://www.romande-energie.ch/images/files/particuliers/economies-energies/re_fiche_cecb.pdf";
const cecbPriceGland =
  "https://www.gland.ch/fileadmin/documents/user_upload/18571_Presentation_CECB-CECB_Plus.pdf";

const Proofs = () => {
  const readOn = formatIsoDate(taxReadings.readOn);
  const vaud = flatRateDeduction("VD");
  const geneva = flatRateDeduction("GE");
  const { VD: vaudCommune, GE: genevaCommune } = taxReadings.communes;
  return (
    <>
      <h3>Les chiffres utilisés</h3>
      <p>
        Part déductible : un toit refait avec gain de volume garde une part
        déductible si le bâtiment reste debout. Ce qui rétablit l'état antérieur
        se déduit, chaque travail s'examine séparément, le reste est une
        plus-value. La règle vaut aussi pour l'impôt cantonal et communal.{" "}
        <a href={federalCourtRuling}>
          Tribunal fédéral, 9C_442/2025, 11.03.2026, consid. 3.5, 3.6 et 4
        </a>
        , lu le 30.10.2026.
      </p>
      <p>
        À Genève, une dépense mixte se ventile sur l'estimation de chaque
        composante. <a href={genevaTribunal}>TAPI Genève, JTAPI/1269/2021</a>,
        lu le 30.10.2026. L'échafaudage et les honoraires suivent le prorata des
        travaux déductibles.{" "}
        <a href={genevaNotice}>Genève, notice 1/2022, p. 2 et 12</a>, lu le
        30.10.2026.
      </p>
      <p>
        Part déductible, {formatChf(deductibleAtDefaultBudget)} pour un budget
        de {formatChf(defaultBudget)}, puis la même proportion du budget saisi :
        le coût du même toit refait sans rehausse ni changement de pente, retenu
        par le tribunal cantonal et que le Tribunal fédéral ne remet pas en
        cause. <a href={federalCourtRuling}>9C_442/2025, consid. 3.4 et 3.6</a>,
        lu le 30.10.2026. {formatChf(deductibleAtDefaultBudget)} sur{" "}
        {subsidisedSurface} m² est le chiffre de l'entreprise, et non un chiffre
        officiel.
      </p>
      <p>
        Aucune source officielle ne donne de pourcentage : la part se lit sur le
        devis, travail par travail.{" "}
        <a href={federalTaxDocumentation}>
          AFC, documentation fiscale, février 2026, p. 31
        </a>
        , lu le 30.10.2026.
      </p>
      <p>
        Le principe vient du changement de pratique de 2023.{" "}
        <a href={federalCourtPracticeChange}>ATF 149 II 27</a>, lu le
        30.10.2026.
      </p>
      <p>
        Part non déductible : ce qui ajoute du volume ou de la valeur est une
        plus-value. <a href={vaudInstructions}>Vaud, instructions 2025, p. 7</a>{" "}
        et <a href={genevaNotice}>Genève, notice 1/2022, p. 3</a>, lu le
        30.10.2026.
      </p>
      <p>
        Entretien : déductible, pour un remplacement à qualité équivalente.{" "}
        <a href={vaudInstructions}>Vaud, instructions 2025, p. 7-8</a> et{" "}
        <a href={genevaNotice}>Genève, notice 1/2022, p. 1 et 3</a>, lu le
        30.10.2026.
      </p>
      <p>
        Économie d'énergie : déductible à 100 %, sous déduction de la
        subvention. <a href={vaudRegulation}>Vaud, règlement RDFIP, art. 4</a>{" "}
        et <a href={genevaNotice}>Genève, notice 1/2022, p. 3</a>, lu le
        30.10.2026.
      </p>
      <p>
        Forfait d'entretien : les frais effectifs remplacent le forfait de
        l'année, donc seul ce qui le dépasse économise de l'impôt. Pour ce
        bâtiment, le forfait vaut 30 % de la valeur locative à l'impôt cantonal
        vaudois, <a href={vaudInstructions}>Vaud, instructions 2025, p. 9</a>,
        25 % à l'impôt cantonal genevois,{" "}
        <a href={federalSheetGeneva}>AFC, feuille Genève</a>, et 20 % à l'impôt
        fédéral,{" "}
        <a href={federalTaxDocumentation}>
          AFC, documentation fiscale, février 2026, p. 35
        </a>{" "}
        et <a href={genevaInformation}>Genève, information 1/2021, p. 4</a>, lu
        le 30.10.2026.
      </p>
      <p>
        Fin de la déduction d'entretien aux niveaux fédéral, cantonal et
        communal, et de la déduction énergie à l'impôt fédéral : 01.01.2029.{" "}
        <a href={federalCouncilDecision}>Conseil fédéral, 01.04.2026</a> et{" "}
        <a href={genevaAnnouncement}>Genève, 07.04.2026</a>, lu le 30.10.2026.
      </p>
      <p>
        La date de facturation est « en principe déterminante », d'où le
        31.12.2028. <a href={vaudInstructions}>Vaud, instructions 2025, p. 7</a>{" "}
        et <a href={genevaInformation}>Genève, information 1/2021, p. 5</a>, lu
        le 30.10.2026.
      </p>
      <p>
        Une facture par année : la date de la facture fixe en principe l'année
        de déduction, et chaque année perd son propre forfait d'entretien. La
        page retient le montant le plus haut entre une seule facture et une
        facture par année.{" "}
        <a href={vaudInstructions}>Vaud, instructions 2025, p. 7</a> et{" "}
        <a href={genevaInformation}>Genève, information 1/2021, p. 5</a>, lu le
        30.10.2026.
      </p>
      <p>
        Subvention : {subsidisedSurface} m² à CHF 40/m² en Vaud et à CHF 140/m²
        à Genève.{" "}
        <a href={vaudBuildingProgramme}>
          Vaud, Programme Bâtiments 2026, p. 13
        </a>{" "}
        et <a href={genevaScale}>Genève, barème 2026, p. 10</a>, lu le
        30.10.2026.
      </p>
      <p>
        Seuls les m² sur des parties déjà chauffées comptent, et un toit
        rehaussé n'ouvre aucun droit ; en Vaud, un préavis favorable de la
        Direction de l'énergie peut l'ouvrir. Autres conditions : bâtiment
        d'avant 2000, valeur U de 0.20 W/m²K, gain de valeur U de 0.07 W/m²K au
        moins.{" "}
        <a href={vaudBuildingProgramme}>
          Vaud, Programme Bâtiments 2026, p. 13 et 14
        </a>{" "}
        et <a href={genevaScale}>Genève, barème 2026, p. 10</a>, lu le
        30.10.2026.
      </p>
      <p>
        Plafond : 50 % des travaux, compté ici sur la part déductible.{" "}
        <a href={vaudBuildingProgramme}>Vaud, Programme Bâtiments 2026, p. 4</a>{" "}
        et <a href={genevaScale}>Genève, barème 2026, p. 4</a>, lu le
        30.10.2026.
      </p>
      <p>
        Subvention et déduction se cumulent, mais seul le coût resté à charge se
        déduit.{" "}
        <a href={vaudBuildingProgramme}>Vaud, Programme Bâtiments 2026, p. 4</a>{" "}
        et <a href={genevaInformation}>Genève, information 1/2021, p. 4</a>, lu
        le 30.10.2026.
      </p>
      <p>
        CECB Plus : obligatoire dès CHF 10'000 de subvention de la mesure M-01.{" "}
        <a href={vaudBuildingProgramme}>
          Vaud, Programme Bâtiments 2026, p. 13
        </a>{" "}
        et <a href={genevaScale}>Genève, barème 2026, PDF p. 10</a>, lu le
        02.11.2026.
      </p>
      <p>
        Valeur du CECB Plus, {formatChf(bonusAmount)} : un ordre de grandeur,
        CHF 2'200 TTC chez{" "}
        <a href={cecbPriceRomandeEnergie}>
          Romande Energie, novembre 2022, p. 3
        </a>{" "}
        et CHF 3'000 à 4'000 HT chez{" "}
        <a href={cecbPriceGland}>Gland, 21.09.2024, PDF p. 17-18</a>, lu le
        02.11.2026. Aucun prix officiel trouvé.
      </p>
      <p>
        Après le {formatDeadline(deadline)}, le montant reprend la subvention au
        barème 2026, le dernier publié : les subventions ne s'arrêtent pas en
        2028, mais le Programme Bâtiments change de bases.{" "}
        <a href={buildingProgrammeChange}>EnDK, 28.08.2026</a>, lu le
        30.10.2026.
      </p>
      <p>
        Impôts et revenus imposables : lus au{" "}
        <a href={federalCalculator}>
          calculateur de l'Administration fédérale des contributions
        </a>
        , année fiscale {taxReadings.taxYear}, sans fortune et sans impôt
        d'Église, lu le {readOn}.
      </p>

      <h3>La base de calcul</h3>
      <p>
        Ce que le visiteur ne donne pas est une moyenne vaudoise, et genevoise
        pour la commune. Sans moyenne officielle, la page prend une hypothèse,
        le dit, et choisit la valeur qui abaisse l'économie.
      </p>
      <p>
        Revenu prérempli, CHF 118'700 : le revenu brut moyen d'un ménage de la
        région lémanique, soit CHF 9'890.58 par mois en 2020-2021, multiplié par
        12. Aucune moyenne n'est publiée pour le seul canton de Vaud.{" "}
        <a href={vaudHouseholdBudget}>
          OFS, Enquête sur le budget des ménages, tableau T20.02.02 de
          Statistique Vaud
        </a>
        , lu le 30.10.2026.
      </p>
      <p>
        Personnes dans le foyer : 1, une personne seule ; 2, un couple marié
        sans enfant ; 3, un couple marié avec 1 enfant ; 4, avec 2 enfants ; 5
        et plus, avec 3 enfants.
      </p>
      <p>
        Ménage prérempli, couple marié avec 1 enfant : en Vaud, 26 % des ménages
        sont des couples avec enfants et un quart des couples sans enfant, et
        les ménages familiaux comptent un enfant dans 45 % des cas, deux dans 42
        %, trois ou plus dans 13 %. Cela donne 0.86 enfant par couple, arrondi à
        1. L'âge de {taxReadings.childAge} ans de chaque enfant est une
        hypothèse.{" "}
        <a href={vaudFamilies}>Statistique Vaud, Numerus 07-2024, p. 1</a>, lu
        le 30.10.2026.
      </p>
      <p>
        Second salaire : le revenu d'un couple se partage à 60 % et 40 %.
        Hypothèse tirée du modèle le plus répandu en Vaud, l'un à 90-100 %,
        l'autre à 50-89 %.{" "}
        <a href={vaudFamilies}>Statistique Vaud, Numerus 07-2024, p. 2</a>, lu
        le 30.10.2026.
      </p>
      <p>
        Âge, {taxReadings.ownerAge} ans : aucune moyenne officielle de l'âge des
        propriétaires n'a été trouvée. Cet âge abaisse l'économie, car les
        cotisations de prévoyance y sont les plus hautes avant la retraite.
      </p>
      <p>
        Commune : en Vaud, {vaudCommune.name}, taux {vaudCommune.rate}, pour une
        moyenne de {vaudCommune.meanRate} sur {vaudCommune.communeCount}{" "}
        communes ; à Genève, {genevaCommune.name}, taux {genevaCommune.rate},
        pour une moyenne de {genevaCommune.meanRate} sur{" "}
        {genevaCommune.communeCount} communes. Moyenne simple des taux 2026, lue
        aux{" "}
        <a href={federalTaxRates}>
          données fiscales de l'Administration fédérale des contributions
        </a>
        , lu le {readOn}. Elle n'est pas pondérée par la population : Lausanne a
        un taux de 78.5.
      </p>
      <p>
        Logement : une maison individuelle de 180 m² habitables, hypothèse de 3
        personnes à 60 m² par habitant, le chiffre vaudois de 2013 pour une
        maison individuelle.{" "}
        <a href={vaudHousing}>Statistique Vaud, Numerus 06-2015, p. 1</a>, lu le
        30.10.2026.
      </p>
      <p>
        Valeur locative en Vaud : CHF 29'170 pour 180 m², 0.91 pour un bâtiment
        de 1943-1967, 1.02 pour Penthaz, 1.00 pour une maison individuelle, 130
        % d'indexation, le dernier taux publié, celui de 2025. Cela donne{" "}
        {formatChf(vaud.rentalValueFederal)} au fédéral et{" "}
        {formatChf(vaud.rentalValueCantonal)} au cantonal, soit un forfait de{" "}
        {formatChf(vaud.federal)} au fédéral et de {formatChf(vaud.cantonal)} au
        cantonal.{" "}
        <a href={vaudInstructions}>
          Vaud, instructions 2025, p. 13-15, 18, 19 et 20
        </a>
        , lu le 30.10.2026.
      </p>
      <p>
        Valeur locative à Genève : CHF 36'343 au barème officiel, 125.3 %
        d'indexation, celle de 2025, sans abattement ni taux d'effort, ce qui
        abaisse l'économie. Cela donne {formatChf(geneva.rentalValueFederal)},
        soit un forfait de {formatChf(geneva.federal)} au fédéral et de{" "}
        {formatChf(geneva.cantonal)} au cantonal.{" "}
        <a href={genevaRentalInformation}>
          Genève, information 5/2007, p. 6 du PDF
        </a>
        , <a href={genevaRentalIndex}>taux d'adaptation</a> et{" "}
        <a href={federalTaxDocumentation}>AFC, février 2026, p. 28 du PDF</a>,
        lu le 30.10.2026.
      </p>
      <p>
        Budget prérempli, {formatChf(defaultBudget)} : médiane de 11 prix
        suisses, tirés de 8 sources : <a href={medianLignum}>Lignum</a>,{" "}
        <a href={medianHilo}>HILO</a>,{" "}
        <a href={medianBern}>Tribunal administratif bernois, 100.2020.43</a>,{" "}
        <a href={medianStGallen}>
          commission de recours saint-galloise, I/1-2023/233
        </a>
        , <a href={medianSolothurn}>Tribunal fiscal soleurois, SGSTA.2010.24</a>
        , <a href={federalCourtRuling}>Tribunal fédéral, 9C_442/2025</a>,{" "}
        <a href={medianImmobilienHub}>ImmobilienHub</a> et{" "}
        <a href={medianBeobachter}>Beobachter</a>, lu le 02.11.2026. À remplacer
        par le budget du projet.
      </p>
      <p>
        Surface subventionnée, {subsidisedSurface} m² : la surface du chiffre de
        l'entreprise, hypothèse sans source officielle.
      </p>

      <h3>Les tests contre le calculateur fédéral</h3>
      <p>
        Vaud : 900 cas, lus le 30.10.2026 : revenus de CHF 25'000 à CHF
        1'200'000, parts déductibles de CHF 18'300 à CHF 237'000. Écart maximal
        : CHF 179.
      </p>
      <p>
        Genève : 800 cas, lus le 02.11.2026 : revenus de CHF 25'000 à CHF
        1'200'000, parts déductibles de CHF 18'000 à CHF 239'700. Écart maximal
        : CHF 70.
      </p>
      <p>
        Chaque cas : une part déductible, une seule facture finale au plus tard
        le 31.12.2028. Le résultat fédéral est la différence d'impôt, au
        calculateur, entre le revenu imposable lu pour ce revenu brut exact et
        ce même revenu moins ce que la part déductible ajoute au forfait. Il est
        comparé au montant calculé par la fonction de cette page, sur des
        valeurs exactes, avant arrondi. Tolérance : CHF 300 par cas. Une facture
        par année reprend ce calcul sur la part de chaque année, multiplié par
        le nombre d'années.
      </p>

      <h3>Ce qui n'est pas prouvé et peut changer un montant</h3>
      <p>
        La part déductible : aucune clé officielle ne la fixe et aucune notice
        vaudoise n'applique encore l'arrêt à un toit rehaussé. Une part qui ne
        peut pas être établie n'est pas déduite, le contribuable en supporte le
        risque. <a href={federalCourtRuling}>9C_442/2025, consid. 3.6</a>, lu le
        30.10.2026.
      </p>
      <p>
        La démolition complète du bâtiment suivie d'une reconstruction reste
        exclue. <a href={federalCourtRuling}>9C_442/2025, consid. 3.2</a>, lu le
        30.10.2026.
      </p>
      <p>
        La qualité : un remplacement de meilleure qualité que l'existant
        contient une part de plus-value, que le devis établit.
      </p>
      <p>
        La base : un autre ménage, une autre commune, un autre âge, un autre
        partage des salaires ou une autre valeur locative changent le revenu
        imposable, le forfait et l'impôt.
      </p>
      <p>
        Le revenu net du logement : la valeur locative moins le forfait et les
        intérêts hypothécaires n'est pas ajoutée au revenu imposable, faute
        d'une moyenne officielle de la dette hypothécaire. Quand ce solde est
        positif, l'économie réelle est plus haute.
      </p>
      <p>
        Les barèmes d'impôt 2027 et 2028 ne sont pas publiés. Les montants
        reprennent l'année fiscale 2026. Les barèmes de subvention dès 2027 non
        plus : les montants reprennent 2026.
      </p>
      <p>
        Le budget prérempli : les prix de la médiane n'ont pas le même
        périmètre, et ils ne sont pas indexés.
      </p>
      <p>
        Facturer un même chantier sur deux années : aucune source officielle ne
        le confirme, seule la règle de la date de facture est publiée, et Vaud
        écrit « en principe ».
      </p>
      <p>
        La déduction énergie cantonale après 2028 : Vaud n'a publié aucune
        décision trouvée. La ligne dès le 01.01.2029 ne la compte pas.{" "}
        <a href={vaudInterpellation}>
          Interpellation du 24.02.2026, sans réponse trouvée
        </a>
        , lu le 30.10.2026. Genève « envisage » de la maintenir, sans loi
        trouvée.{" "}
        <a href={genevaCouncilAnswer}>Réponse du Conseil d'Etat, 26.03.2025</a>,
        lu le 30.10.2026.
      </p>
      <p>
        Le report de la part énergie sur les périodes suivantes n'est pas
        compté. Une déduction supérieure au revenu de l'année n'est comptée qu'à
        hauteur de l'impôt de cette année.{" "}
        <a href={federalLawArticle}>LIFD, art. 32</a>, lu le 30.10.2026.
      </p>
      <p>
        La surface ajoutée, le surcoût d'un changement de pente et l'effet du
        volume gagné sur la valeur locative ne sont pas comptés.
      </p>
      <p>Les aides communales ne sont pas comptées.</p>
    </>
  );
};

export const MatronConstructionCalculator = () => (
  <SavingsCalculator
    defaultBudget={defaultBudget}
    deductibleShare={deductibleAtDefaultBudget / defaultBudget}
    subsidisedSurface={subsidisedSurface}
    invoiceYears={[2027, 2028]}
    bonusAmount={bonusAmount}
    installmentCount={5}
    deadline={deadline}
    cantons={[
      { code: "VD", label: "Vaud" },
      { code: "GE", label: "Genève" },
    ]}
    defaultIncome={118700}
    defaultPeople="3"
    text={{
      incomeLabel: "Revenu annuel du foyer",
      budgetLabel: "Budget",
      amountUnit: "CHF",
      peopleLabel: "Personnes dans le foyer",
      cantonGroupLabel: "Canton",
      resultGroups: [
        {
          heading: "Avant le {deadline}",
          cash: {
            label: "Économies cash : jusqu'à",
            amount: "{cashBeforeDeadline}",
          },
          deductible: {
            label: "Défiscalisable : jusqu'à",
            amount: "{deductibleCost}",
          },
        },
        {
          heading: "Après le {deadline}",
          cash: {
            label: "Économies cash : jusqu'à",
            amount: "{cashAfterDeadline}",
          },
          deductible: { label: "Défiscalisable :", amount: "CHF 0" },
        },
      ],
      sum: {
        rows: [
          { label: "Impôt économisé", amount: "{taxSaved}" },
          {
            label:
              "Subvention, si vos combles sont déjà chauffés et que le toit n'est pas rehaussé",
            amount: "{subsidy}",
          },
          {
            label:
              "CECB Plus offert (obligatoire dès CHF 10'000 de subvention)",
            amount: "{bonus}",
          },
        ],
        total: { label: "Économies cash", amount: "{cashBeforeDeadline}" },
      },
      offer: [
        "3 ans d'entretien de la toiture offerts.",
        "Paiement : {installmentCount} versements de {installment}.",
      ],
      missingAmounts:
        "Indiquez le revenu et le budget pour obtenir le résultat.",
      invoiceSplits: {
        oneInvoice:
          "L'impôt économisé vient d'une seule facture finale, datée au plus tard le 31.12.2028.",
        perYear:
          "L'impôt économisé vient d'une facture par année, en {invoiceYears}.",
      },
      detail: [
        "Part déductible, subvention déduite : {deductibleCost}, le coût du même toit refait sans rehausse ni changement de pente. Elle se lit sur le devis, travail par travail.",
        "Part non déductible : {plusValue}.",
        "Reste à payer, impôt économisé et subvention déduits : {remaining}.",
        "{invoiceSplit}",
        "Le même chantier, facturé dès le {deadline} : aucune économie d'impôt. Montant perdu : {taxSaved}.",
      ],
      estimate:
        "Estimation arrondie à la centaine inférieure : le montant dépend de votre déclaration d'impôt.",
      proofsTitle: "Preuves et sources",
      taxTables: {
        summary: "{canton}, {household}",
        householdLabels: {
          "1": "personne seule",
          "2": "couple marié, sans enfant",
          "3": "couple marié, 1 enfant",
          "4": "couple marié, 2 enfants",
          "5+": "couple marié, 3 enfants",
        },
        interpolation: "Entre deux lignes, la page interpole.",
        taxableIncomeTitle: "Revenus imposables",
        taxableIncomeHeaders: ["Revenu brut", "Fédéral", "Cantonal"],
        taxTitle: "Impôts par revenu imposable",
        taxHeaders: ["Revenu", "Fédéral", "Cantonal et communal"],
      },
    }}
    proofs={<Proofs />}
  />
);
