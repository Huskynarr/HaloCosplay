/* Loaded only after a user has explicitly enabled browser storage. */
export function restore(schema, DATA_KEY, BACKUP_KEY, MAX_BYTES, message) {
  const CORE = window.SuitProfile, $ = id => document.getElementById(id);
  function keepBackup(raw) {
    try { localStorage.setItem(BACKUP_KEY, raw); return true; } catch (error) { return false; }
  }
  function backupControl() {
    let raw = null;
    try { raw = localStorage.getItem(BACKUP_KEY); } catch (error) { raw = null; }
    const existing = $('backup-download');
    if (!raw) { if (existing) existing.remove(); return; }
    if (existing) return;
    const button = document.createElement('button');
    button.type = 'button'; button.id = 'backup-download';
    button.textContent = 'Sicherung der frueheren Browserkopie herunterladen';
    button.addEventListener('click', () => {
      let stored = null;
      try { stored = localStorage.getItem(BACKUP_KEY); } catch (error) { stored = null; }
      if (!stored) { message('Keine Sicherung mehr vorhanden.', true); backupControl(); return; }
      const url = URL.createObjectURL(new Blob([stored], {type: 'application/json'})), link = document.createElement('a');
      link.href = url; link.download = 'mjolnir-browserkopie-sicherung.local.json';
      document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
      message('Download gestartet: ' + link.download + '. Die Datei enthaelt die damals gespeicherten Körpermaße.');
    });
    $('privacy').insertAdjacentElement('afterend', button);
  }
  let result;
  function read() {
    let raw = null;
    try {
      raw = localStorage.getItem(DATA_KEY);
      if (!raw || raw.length > MAX_BYTES) throw new Error('Browserkopie fehlt oder ist zu gross.');
      const saved = JSON.parse(raw);
      if (saved.schema_version !== 1 || !Array.isArray(saved.profiles) || !saved.profiles.length || saved.profiles.length > 100) throw new Error('Unbekanntes Speicherformat.');
      const ids = new Set();
      let added = 0, dropped = 0;
      const restored = saved.profiles.map(record => {
        if (!record || typeof record.id !== 'string' || !/^[A-Za-z0-9-]{1,80}$/.test(record.id) || ids.has(record.id)) throw new Error('Ungueltige Profil-ID.');
        ids.add(record.id);
        try { return {id: record.id, data: CORE.imported(record.data, schema), dirty: false}; }
        catch (strict) {
          // Written under an older schema: upgrade the structure, then validate again.
          const upgraded = CORE.migrate(record.data, schema);
          const data = CORE.imported(upgraded.profile, schema);
          added += upgraded.added.length; dropped += upgraded.dropped.length;
          return {id: record.id, data, dirty: true};
        }
      });
      result = {records: restored, active: ids.has(saved.active) ? saved.active : restored[0].id};
      $('persist').checked = true;
      $('privacy').textContent = 'Zuvor aktivierte Browser-Speicherung ist eingeschaltet. Gespeicherte Profile wurden geladen.';
      if (added || dropped) {
        const kept = keepBackup(raw);
        message('Gespeicherte Profile wurden an das aktuelle Formular angepasst: ' + added + ' Felder leer ergaenzt, ' + dropped + ' unbekannte Felder entfernt. ' +
          (kept ? 'Die unveraenderte fruehere Kopie bleibt als Sicherung im Browser.' : 'Eine Sicherung der frueheren Kopie konnte nicht angelegt werden; vor dem Weiterarbeiten exportieren.'), !kept);
      }
    } catch (error) {
      // Keep the unreadable copy: enabling storage again would otherwise replace it.
      const kept = raw ? keepBackup(raw) : false;
      message('Browserkopie konnte nicht geladen werden. ' + (kept ? 'Sie bleibt als Sicherung im Browser erhalten und kann unten heruntergeladen werden. ' : 'Sie wurde nicht ueberschrieben; Speicherung erst nach einem Export wieder einschalten. ') + error.message, true);
    }
  }
  read();
  backupControl();
  return result;
}
