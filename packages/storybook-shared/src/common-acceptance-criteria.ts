import { type AcceptanceCriterium } from './AcceptanceCriteriaChecklist';

const data: AcceptanceCriterium[] = [
  {
    /* TODO: Deze op een manier opnemen in de lijst van officiele acceptaticriteria,
     * zonder dat dit verwarring oplevert. Bijvoorbeeld door 'm op de website standaard niet te tonen.
     *
     * Dit acceptatiecriteria staat niet in de lijst van nldesignsystem.nl,
     * omdat we liever Level AAA willen, dus 44x44px.
     * Maar deze eis geldt nog steeds als absoluut minimum.
     */
    id: 'a897be30-519a-4df5-8541-f95d714a5721',
    context: ['component'],
    sc: '2.5.8',
    status: '',
    tags: ['designer', 'developer'],
    title: 'De interactieve component heeft een minimale grootte van 24 bij 24 pixels.',
  },
  {
    // TODO: Uitzoeken: hoe gaan we om met acceptatiecriteria uit de Definition of Done?
    id: 'a32bdb00-7770-4407-95cc-bf3d88e24e36',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    // TODO: Dit is nog geen goede titel
    title: 'De component werkt met korte tekst.',
  },
  {
    // TODO: Uitzoeken: hoe gaan we om met acceptatiecriteria uit de Definition of Done?
    id: '982229f0-d889-472b-acb4-4e61961405ba',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    // TODO: Dit is nog geen goede titel
    title: 'De component werkt met lange tekst.',
  },
  {
    // TODO: Uitzoeken: hoe gaan we om met acceptatiecriteria uit de Definition of Done?
    id: '7d0711b9-e418-4580-bac0-38c672da6bc1',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    // TODO: Dit is nog geen goede titel
    title: 'De component werkt met een grote hoeveelheid content.',
  },
  {
    // TODO: Uitzoeken: hoe gaan we om met acceptatiecriteria uit de Definition of Done?
    id: '09025312-2f1a-4f30-8f06-8a8ff8d3dc86',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    // TODO: Dit is nog geen goede titel
    title: 'De component werkt met lange tekst die niet op 1 regel past.',
  },
  {
    // TODO: Uitzoeken: hoe gaan we om met acceptatiecriteria uit de Definition of Done?
    id: 'e7c5e770-08ab-4882-a3ce-6b5da83e0c5f',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    // TODO: Dit is nog geen goede titel
    title: 'De component werkt met left-to-right tekst.',
  },
  {
    // TODO: Uitzoeken: hoe gaan we om met acceptatiecriteria uit de Definition of Done?
    id: 'db46b84e-c927-4fe4-9129-6581d369aceb',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    // TODO: Dit is nog geen goede titel
    title: 'De component werkt met right-to-left tekst.',
  },
  {
    // TODO: Uitzoeken: hoe gaan we om met acceptatiecriteria uit de Definition of Done?
    id: 'ef625a00-8dd7-402d-bedd-acfad6311a8e',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    // TODO: Dit is nog geen goede titel
    title: 'De component werkt met vertical writing mode.',
  },
  {
    // TODO: Uitzoeken: hoe gaan we om met acceptatiecriteria uit de Definition of Done?
    id: 'd0f97da6-9c70-45fb-b825-b71d651942da',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    // TODO: Dit is nog geen goede titel
    title: 'De component gebruikt in forced colors mode de juiste systeemkleuren.',
  },
  {
    id: '24816483-9b70-4879-bb41-dbcf2cdb2f69',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    // TODO: Dit is nog geen goede titel
    title:
      'Alle varianten die een eigen design hebben in forced colors mode, zijn vastgelegd in acceptatiecriteria van de component.',
  },
  {
    id: '45f03083-f93f-4c0c-a915-3b8ec0b84c4a',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    // TODO: Dit is nog geen goede titel
    title: 'Alle forced colors mode varianten worden getest met visuele regressietests.',
  },
  {
    // TODO: Uitzoeken: hoe gaan we om met acceptatiecriteria uit de Definition of Done?
    id: '333cbdb6-d00b-4355-a941-2562a0a4d421',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    // TODO: Dit is nog geen goede titel
    title: 'De component is ook functioneel wanneer er geen CSS is ingeladen.',
  },
  {
    // TODO: Uitzoeken: hoe gaan we om met acceptatiecriteria uit de Definition of Done?
    id: '010391a6-90e2-4ebb-90a8-3f6b2ac1c599',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    // TODO: Dit is nog geen goede titel
    title: 'De component is ook functioneel wanneer er geen CSS variables zijn ingeladen.',
  },
  {
    // TODO: Uitzoeken: hoe gaan we om met acceptatiecriteria uit de Definition of Done?
    id: '7eb4a112-4a17-45d1-a178-7ab973cb3a5d',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    // TODO: Dit is nog geen goede titel
    title:
      'De component klopt visueel wanneer alternatieve HTML-elementen worden gebruikt, zoals `div`, `span` en custom elements.',
    description:
      'Stel `display` expliciet in. Bijvoorbeeld: wanneer je semantische HTML-elementen gebruikt zoals `input` en `button`, dan gaat dit automatisch goed. Maar voor Custom Elements (bijvoorbeeld in Web Components via de CSS selector `:host`), of wanneer je met een `div` of `span` rendert gaat dit niet goed. Test daarom ook met `span` in visuele regressietests.',
  },
  {
    id: 'b459074a-2b78-4f0a-9c7f-dad68f1afafa',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'De component werkt ook met een Content-Security-Policy waar inline CSS niet is toegestaan.',
  },
  {
    id: 'b5dc4cd8-3461-471d-8d70-37f4da0ab55e',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'De component werkt ook zonder JavaScript.',
  },
  {
    id: '1f655eaf-ddd4-4fea-9652-2d95155370ae',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'De component kan met dezelfde slots ook gemaakt worden als Web Component.',
  },
  {
    id: 'fa9cd3f7-17e1-4cfb-8593-315a080af636',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'De component heeft API namen die niet conflicteren met globale HTML attributen.',
  },
  {
    id: '936ca0fa-5c08-4aaa-a30a-ab8056c12404',
    sc: '',
    context: ['component'],
    status: '',
    tags: ['developer'],
    title: 'De design tokens van het Voorbeeld thema voldoen aan alle eisen.',
  },
  {
    id: 'c94c4733-5390-4412-8e68-64d4500f0a07',
    sc: '',
    context: ['component'],
    status: '',
    tags: ['developer'],
    title: 'Het globale HTML-attribuut "hidden" werkt op alle onderdelen van de component.',
  },
  {
    id: 'ff8df8c2-e4d2-44b2-a2c2-a29ff9c02c50',
    sc: '',
    context: ['component'],
    status: '',
    tags: ['developer'],
    title: 'De design tokens hebben metadata in `tokens.json`',
  },
  {
    id: 'fa9cd3f7-17e1-4cfb-8593-315a080af636',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'De component ondersteunt relevante semantische HTML-elementen en de gebruikelijke HTML-attributen.',
  },
  {
    id: 'b306c549-a18d-4ab6-85a2-c4bbebbb9fab',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'Relevante componenten kunnen genest worden binnen de component.',
  },
  {
    id: '4af2479c-0ad2-477e-a3cd-60fa4b48e008',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title:
      'CSS-componenten hebben geen side effects op andere HTML-elementen op de pagina, tenzij een uitzondering van toepassing is.',
  },
  {
    id: '31fb2885-01a7-429f-9f58-8dda9750b508',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'CSS met side-effects wordt gepubliceerd in een apart, optioneel bestand.',
  },
  {
    id: 'e91b529b-2b28-4257-89ec-769d01ac5e5e',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title:
      'Gebruikersinstellingen voor line-height worden niet geblokkeerd door hoe in CSS de line-height is ingesteld.',
  },
  {
    id: 'ac43a265-fb69-4802-94a1-b8349e5e5c4c',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'Gebruikersinstellingen voor font-size worden niet geblokkeerd door hoe in CSS de font-size is ingesteld.',
  },
  {
    id: 'fccd71d2-a1db-4a6f-aaa0-504ba1cf6f18',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title:
      'Gebruikersinstellingen voor letter-spacing worden niet geblokkeerd door hoe in CSS de letter-spacing is ingesteld.',
  },
  {
    id: '5be82def-ff0c-4ab2-91b3-f98809b708e5',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title:
      'Gebruikersinstellingen voor word-spacing worden niet geblokkeerd door hoe in CSS de word-spacing is ingesteld.',
  },
  {
    id: 'ece8f667-c222-47ee-acb2-a1e85a19df90',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title:
      'De component heeft een goede gebruikerservaring met screenreaders, en gebruikelijke concepten werken op de gebruikelijke manier.',
  },
  {
    id: 'cdc56d2b-e708-40b1-b3ca-0e676db8c2a5',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'De CSS selectors van de component hebben een zo laag mogelijke specificity en complexiteit.',
  },
  {
    id: '44075c06-7d42-45d9-a0a1-12cb9404bc7f',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'De CSS selectors van de component gebruiken BEM naamgeving.',
  },
  {
    id: '9acadab4-e8bc-46c5-a7b7-1006760ea01c',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'De SCSS mixins van de component gebruiken BEM naamgeving.',
  },
  {
    id: '09041bca-80bd-45a2-bba5-513c84c37c67',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'De CSS implementatie voor BEM class names gebruikt mixins, en bevat zelf geen implementatie-details.',
  },
  {
    id: '9de777b2-8bb2-4d1d-b6f7-6547ec797a4c',
    context: ['component', 'usage'],
    sc: '',
    status: '',
    tags: ['developer'],
    title:
      'Componenten zijn alleen beschikbaar in de normale de focusvolgorde wanneer het interactieve componenten zijn, focus nodig is om te scrollen, of wanneer het inactieve interactieve componenten zijn.',
  },
  {
    id: '8cf7f96f-b3d8-4fb5-afe8-9940f94dc3f5',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'De tekstinhoud van de component kan vertaald worden door hulpsoftware.',
  },
  {
    id: '1bd1ec87-fe8b-4e95-9809-793ea35ce96d',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'De tekstinhoud die niet vertaald moet worden door hulpsoftware is in HTML gemarkeerd met `translate="no"`.',
  },
  {
    id: '464e7e8f-81a4-4571-9aa9-b42c4268ed7c',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title:
      'CSS class names van onofficiële uitbreidingen gebruiken een CSS prefix, waarmee conflicten met toekomstige officiële uitbreidingen worden voorkomen.',
  },
  {
    id: 'e7c1c1b8-f6b2-41bb-83ce-998a54d78963',
    context: ['usage'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'In documentatie wordt `example` gebruikt als API prefix in codevoorbeelden.',
  },
  {
    id: '0094333d-ba14-4a9f-97ed-8fbb4e444707',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'CSS of components must not rely on a `reset.css`. Define properties such as `box-sizing` explicitly.',
  },
  {
    id: '9795e029-e479-43a5-9302-c62f4d4984fb',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title:
      'CSS van component gebruikt CSS logical properties, dus `inset-inline-start` in plaats van `left`, enzovoorts. Er zijn enkele uitzonderingen, die kunnen bij nieuwe ontwikkelingen gedocumenteerd worden.',
  },
  {
    id: '9795e029-e479-43a5-9302-c62f4d4984fb',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title:
      'CSS van component gebruikt CSS logical values, dus `text-align: start` in plaats van `text-align: left`. Er zijn enkele uitzonderingen, die kunnen bij nieuwe ontwikkelingen gedocumenteerd worden.',
  },
  {
    id: '158f5731-7e63-412c-b880-b9ba3f0ecf94',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'CSS selectors houden rekening met case-insensitive en case-sensitive attributen',
  },
  {
    id: 'bd2aa3bb-1f09-4790-b540-5388244100c4',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title:
      'De minimale pointer target size van interactieve componenten is standaard hardcoded 44x44px, tenzij via CSS variables een andere keuze is gemaakt.',
  },
  {
    id: '644d031a-d2c5-4450-8350-c02aad1b95d9',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'Elke design token wordt getest in visuele regressietests.',
  },
  {
    id: '1bcd2cb3-be9d-45e6-95da-a44a86dc2aa2',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'De component zonder ingestelde design tokens wordt getest in visuele regressietests.',
  },
  {
    id: '4b567514-c42f-4aca-bdcf-e36b1b36d836',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'De vanilla HTML component wordt getest in visuele regressietests.',
  },
  {
    id: 'b090f39b-2477-4f3b-af97-09a3e73007a7',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title:
      'Elke CSS selector wordt getest in visuele regressietests. Voor CSS selectors waarvoor dit niet mogelijk is, zoals `:hover`, voor animaties of bepaalde `@media` queries, is een handmatige test opgenomen in het testplan.',
  },
  {
    id: 'b090f39b-2477-4f3b-af97-09a3e73007a7',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title:
      'Voor alle CSS implementaties zijn visuele regressietests. Voor bepaalde implementaties is dat alleen mogelijk door simulatie via een `test`-class name, zoals `.example-component--test-hover` en `.example-component--test-forced-colors`.',
  },
  {
    id: '7eadb29f-370c-422f-9023-b1fc84c6d4ea',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title:
      'Componenten die een variant zijn op een HTML-element, zoals `button` en `input`, worden ontworpen om een goede drop-in replacement te zijn voor het vanilla HTML-element.',
  },
  {
    id: '22c373be-655e-4496-9f15-a3f682b64887',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title:
      'De Design Tokens van componenten bevatten platform-onafhankelijke waarden, geen CSS-specifieke keywords zoals bijvoorbeeld `none` of `fit-content`.',
  },
  {
    id: '97e41aeb-de58-4d5e-adf2-dfc09c0cc168',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title:
      'Gebruik geen vaste of minimale afmetingen die niet passen bij 400% zoom. Houdt ook rekening met witruimte om de component heen die gebruikelijk is. Dus geen `min-inline-size: 400px` of `inline-size: 400px`.',
  },
  {
    id: '9509f6f4-5718-41d2-b43a-98d5f2451bd2',
    context: ['usage'],
    sc: '',
    status: '',
    tags: ['developer'],
    title:
      'Houdt voldoende ruimte rondom een focusable component, zodat de focus ring zichtbaar is, of gebruik een inset-focus-ring als alternatief.',
  },
  {
    id: '595e805c-f1b4-4cb0-954d-86f52526ae5e',
    context: ['usage'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'Er is geen layout shift bij de active state',
  },
  {
    id: '0b3ac415-1bd4-45cd-ab83-7f1336b61aa6',
    context: ['usage'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'Er is geen layout shift bij de focus state',
  },
  {
    id: '5bae71f8-1832-41f8-ac8c-6bc22c9923a9',
    context: ['usage'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'Er is geen layout shift bij de hover state',
  },
  {
    id: 'fe166d80-113d-4fb5-ae87-abca4d21c992',
    context: ['usage'],
    sc: '',
    status: '',
    tags: ['developer'],
    title: 'Er is geen layout shift bij de current state',
  },
  {
    id: '64bca077-1e6d-4e5d-bd6b-1f4e5a8b866d',
    context: ['component'],
    sc: '',
    status: '',
    tags: ['developer'],
    title:
      'Interactieve componenten gebruiken de standaard `-webkit-tap-highlight-color`, tenzij de active state een duidelijk ontwerp heeft.',
  },
];

export default data;
