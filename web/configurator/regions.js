/* Gruppiert die Messwerte anhand des zugehörigen Berichts von SuitProfile.inspect. */
(function () {
  'use strict';

  const groupIds = {
    Koerper: 'body', Kopf: 'head', Torso: 'torso',
    Arme: 'arms', Beine: 'legs', Schuhe: 'boots'
  };
  const counts = () => ({total: 0, valid: 0, missing: 0, invalid: 0});

  function displayLabel(label) {
    return label.replace(/^Koerpergroesse$/, 'Körpergröße')
      .replace(/^Kopfhoehe$/, 'Kopfhöhe')
      .replace(/^Hueft/, 'Hüft')
      .replace(/^Schuh-Aussen/, 'Schuh-Außen')
      .replace(/laenge\b/, 'länge');
  }

  function SuitRegions(profile, schema, report) {
    const errors = new Set(report.errors.map(error => error.field));
    const groups = {};
    for (const id of Object.values(groupIds)) groups[id] = {...counts(), fields: []};
    const result = {...counts(), groups};

    for (const [key, field] of Object.entries(schema.measurements)) {
      const group = groups[groupIds[field.group]];
      const value = profile?.measurements_mm?.[key];
      // Nur null ist ein offener Messwert. Fehlende Schlüssel sind Strukturfehler.
      const invalid = value === undefined || errors.has('measurements_mm.' + key);
      const state = value === null ? 'missing' : invalid ? 'invalid' : 'valid';
      group.fields.push({key, label: displayLabel(field.label), value, state});
      group.total++;
      group[state]++;
      result.total++;
      result[state]++;
    }
    return result;
  }

  SuitRegions.label = displayLabel;
  if (typeof module === 'object' && module.exports) module.exports = SuitRegions;
  else window.SuitRegions = SuitRegions;
}());
