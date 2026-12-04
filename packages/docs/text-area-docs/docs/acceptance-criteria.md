<!-- @license CC0-1.0 -->

# Acceptatiecriteria voor het maken van de Text Area component

## Varianten

### Deze varianten worden ondersteund

- Varianten die standaard in HTML beschikbaar zijn, worden in TypeScript gedefinieerd door de attributen van het standaard HTMLElement te gebruiken.
- Varianten die niet standaard in HTML beschikbaar zijn, worden als uitbreiding toegevoegd.
- Deze varianten worden gedocumenteerd op de website, in de README en in de standaard Storybook.
- Deze varianten worden beschikbaar gemaakt in Figma.

#### Rows

Number (code) / Enum (design)

- 2
- 4 (default)
- 8

#### Show Value

Boolean (design)

- False (default)
- True

#### Value

String (code) / Text - string (design)

#### Show Placeholder

Boolean (design)

- False (default)
- True

#### Placeholder

String (code) / Text - string (design)

#### State

Enum (design)

- Default (default)
- Hover
- Focus-visible

#### Disabled

Boolean

- False (default)
- True

#### Invalid

Boolean

- False (default)
- True

#### Read-only

Boolean

- False (default)
- True

#### Required

Boolean (code)

- False (default)
- True

## Acceptatiecriteria toegankelijkheid van de component

- Teksten blijven leesbaar wanneer de tekstafstand vergroot wordt.
- Als je de tekst van placeholders vergroot tot 200% blijft deze in zijn geheel zichtbaar.
- Je kunt de Text Area bereiken en bedienen met het toetsenbord.
- Als de Text Area de toetsenbordfocus krijgt is de focus zichtbaar.
- Het is mogelijk de Text Area een toegankelijke naam en de juiste rol te geven en de inhoud en rol zijn beschikbaar voor hulpsoftware.

[Meer informatie over deze acceptatiecriteria lees je op de componentpagina op de website van NL Design System.](https://nldesignsystem.nl/text-area/)
