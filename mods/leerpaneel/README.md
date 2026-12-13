# Leerpaneel

Een Claude-mod met een paneel "Les van de dag" naast de chat. Het bevat 48 lessen over filosofie, lichaamstaal, cognitief gedrag en geloof, opgebouwd van MBO via HBO en WO naar Master. Elke les heeft een kern en een praktische oefening.

## Gebruik
- **Vorige / Volgende**: blader door de lessen.
- **Verdiep met Claude**: zet een verdiepingsvraag klaar in het invoerveld.
- **`/les`**: ga naar de volgende les en open het paneel.

## Installeren
Laad de map als plugin, bijvoorbeeld met `claude --plugin-dir mods/leerpaneel`, of kopieer hem naar je mods-map.

Nieuwe lessen voeg je toe in de lijst `LESSEN` in `hooks/register.tsx`.
