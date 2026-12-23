/* ===== Hier kann die Lehrkraft Einstellungen ändern ===== */
const CONFIG = {
  completeAt: 70,        // ab so viel Prozent gelöster Übungsaufgaben meldet das Paket „abgeschlossen“
  examMinutes: 45,       // Richtzeit der Probe-Schulaufgabe (nur Anzeige, kein Abbruch)
  toleranz: 0.03,        // erlaubte relative Abweichung bei Zahleneingaben (3 %)
  // Aufbau der Probe-Schulaufgabe: je Zeile wird eine der genannten Aufgaben ausgelost
  probe: [
    { teil: 'Grundwissen', aus: ['B4'] },
    { teil: 'Grundwissen', aus: ['B6'] },
    { teil: 'Kreisbewegung', aus: ['K4', 'K2'] },
    { teil: 'Kreisbewegung', aus: ['K7', 'K8', 'K10'] },
    { teil: 'Gravitation', aus: ['G4', 'G7'] },
    { teil: 'Weltbilder und Kepler', aus: ['W4', 'W5'] },
    { teil: 'Weltbilder und Kepler', aus: ['W7', 'W11'] }
  ]
};
