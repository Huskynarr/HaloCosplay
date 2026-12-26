# Requisiten

Fuer das [Energieschwert mit zwei Gabelarmen](../../web/modelle/#schwert)
gibt es eine A4-Schablone und ein geteiltes Ausstellungsmodell. Die
[CAD-Werkstatt](../Workshop/README.md) enthaelt ausserdem Needler, MA5,
MA40, SMG und die Unterarmblende. Die starren Modelle sind funktionslos.
Fuer die Kostuemprobe verwende die Papiervorlagen und weichen EVA-Foam.

Pruefe vor dem Bau die Hinweise zu Transport und Veranstaltung im
[Requisiten-Guide](../../Documentation/Guides/Waffen-Prop.md).

## Archiv mit Einzelklinge

Die Dateien `EnergySword.scad`, `EnergySword.blend` und `energy_sword.stl`
zeigen die fruehere Form. Sie sind keine Freigabe fuer eine Veranstaltung.

## Export

```bash
~/tools/squashfs-root/usr/bin/openscad -o Design/Props/energy_sword.stl Design/Props/EnergySword.scad
```

## Offene Punkte

- Kabelkanal fuer LED-Beleuchtung vorhanden, Elektronik noch nicht integriert.
- Griff-Textur (Rillen) ist konstruktiv, nicht graviert.
- Material: PETG oder PLA+; Klinge in transparentem oder fluoreszierendem Filament.
