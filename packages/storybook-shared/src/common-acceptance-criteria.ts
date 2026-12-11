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
];

export default data;
