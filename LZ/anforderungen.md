# Lernpfadkarte – Anforderungen und Projektstand

Stand: 4. Dezember 2026. Diese Datei hält die bisherigen Entscheidungen aus
dem Gespräch fest und soll einen späteren Wiedereinstieg erleichtern. Die
Anwendung ist noch nicht umgesetzt.

## Ziel

Für das Leistungszentrum Informatik, Klasse 8, soll eine interaktive
Abenteuerkarte individuelle Lernpfade und Lernstände für etwa zwölf
Schülerinnen und Schüler sichtbar machen. Die Karte greift die Geschichte um
Nellia auf. Themen erscheinen als Orte, ihre Abhängigkeiten als Wege.

Die gesamte Karte soll sichtbar sein. Zunächst wird **Rekursion (visuell)**
als Pilot vollständig mit Lernmaterial und Fortschritt umgesetzt; die übrigen
Themen werden als noch nicht verfügbar gekennzeichnet.

## Lernmaterial

- Die Rekursionsseite wird vollständig in die Anwendung übertragen, samt
  Erklärungen, Aufgaben, Code, Bildern und einzeln aufklappbaren Hinweisen.
- Antworten werden nicht auf der Webseite gespeichert. Einzelne Aufgaben
  können jedoch als bearbeitet markiert werden.
- Die Inhalte werden nach der Migration in der Webseite bzw. deren Dateien
  gepflegt. Eine automatische Synchronisierung mit Logseq ist nicht geplant.
- Quelle des Piloten auf diesem Rechner:
  `/home/cmos/_Schule/_Logseq_git/logseq/08/08 LZ/pages/Rekursion (visuell).md`.
  Zugehörige Bilder liegen im Assets-Ordner des Logseq-Graphen.
- Die Aussage auf der Quellseite, dass die nächste Stufe erst nach der
  vorherigen bearbeitet werden darf, muss bei der Übertragung an die unten
  vereinbarte Rangregel angepasst werden.

## Fortschritt und Ränge

- Pro Thema gibt es Rang I, II und III. Ein erreichter Rang wird von der
  Lehrkraft bestätigt.
- Der Bearbeitungsstatus bezieht sich jeweils auf die Kombination aus Thema
  und Rangstufe: nicht begonnen, in Arbeit, pausiert oder abgeschlossen.
  Schülerinnen und Schüler setzen den Bearbeitungsstatus selbst; als
  abgeschlossen gilt eine Rangstufe erst nach Bestätigung durch die Lehrkraft.
- Schülerinnen und Schüler beantragen einen Rang. Bis zur Bestätigung bleibt
  der bisher erreichte Rang gültig. Offene Anträge können zurückgezogen und
  von der Lehrkraft bestätigt oder abgelehnt werden.
- Höhere Ränge dürfen direkt beantragt werden. Wird ein höherer Rang
  bestätigt, gelten die niedrigeren Ränge desselben Themas ebenfalls als
  erreicht.
- Ob die Aufgaben einer Stufe ausreichend bearbeitet wurden, wird im
  persönlichen Gespräch geklärt. Die Regel „zwei von drei Aufgaben“ wird
  nicht automatisch zur Bedingung für einen Antrag gemacht. Ein hochgeladener
  Nachweis oder eine Notiz ist nicht erforderlich.
- Die Lehrkraft kann bestätigte Ränge korrigieren. Entfallen dadurch
  Voraussetzungen, bleiben vorhandene Fortschritte erhalten; neu gesperrte
  Stufen können nicht weiterbearbeitet werden.
- Erreichte Ränge und der Status der jeweiligen Stufen sollen auf der Karte
  beziehungsweise in den zugehörigen Details erkennbar sein.

## Abhängigkeiten

Die fachliche Grundlage ist der [Abhängigkeitsgraph](assets/abhaengigkeiten.dot);
eine [SVG-Version](assets/abhaengigkeiten.svg) und eine
[PNG-Version](assets/abhaengigkeiten.png) liegen ebenfalls vor.

- Durchgezogene Kanten bezeichnen notwendige Voraussetzungen; betroffene
  Themen beziehungsweise Stufen bleiben gesperrt, bis alle notwendigen
  Voraussetzungen erfüllt sind.
- Gestrichelte Kanten sind Empfehlungen und sperren nicht.
- Die Rangangabe an einer Kante bezeichnet den erforderlichen Rang im
  Ausgangsthema. Wo eine Angabe fehlt oder die Zuordnung unklar ist, muss
  einzeln bei der Lehrkraft nachgefragt werden.
- Blaue Kanten können erst höhere Stufen des Zielthemas sperren; das Thema
  selbst kann vorher zugänglich sein.
- Gesperrte Themen und ihre Voraussetzungen bleiben sichtbar; die Bearbeitung
  beziehungsweise Rangbeantragung ist gesperrt.
- Die Grundlagen aus dem Regelunterricht markieren Schülerinnen und Schüler
  selbst als erfüllt.
- **Castle Turing:** Zugang bei mindestens Rang II in vier Themen und Rang III
  in einem Thema. Das Thema mit Rang III zählt zugleich zu den vier Themen
  mit mindestens Rang II. Der Graph enthält noch die ältere Bedingung und
  muss bei der Umsetzung entsprechend aktualisiert werden.

## Ansichten und Konten

- Schülerinnen und Schüler registrieren sich mit jeweils einem einmalig
  verwendbaren Einladungscode und einem pseudonymen Konto.
- Sie sehen Pseudonyme, Ränge, Bearbeitungsstatus und Aufgabenmarkierungen der
  anderen. Offene Rang-Anträge sehen nur die jeweilige Person und die
  Lehrkraft.
- Die Lehrkraft benötigt eine Gesamtübersicht in Tabellenform und die Karte
  für ein ausgewähltes Pseudonym. Nur eine Lehrkraft benötigt zunächst Zugang
  zur Lehrkraftansicht.
- Die Lehrkraft kann Passwörter zurücksetzen. Eine Zuordnung zwischen
  Pseudonymen und Namen wird offline geführt und nicht in der Anwendung
  gespeichert.
- Die schulische Freigabe für die vorgesehene Datenverarbeitung und
  Sichtbarkeit ist laut Lehrkraft geklärt. Die Pseudonyme sind aufgrund der
  vorhandenen Zuordnung nicht anonym.
- Berechtigungen müssen serverseitig durchgesetzt werden. Anwendungen und
  Konten sind auch im Schulnetz gegen unbefugten Zugriff zu schützen.

## Technischer Rahmen

- Zugriff nur im Schulnetz; Nutzung an Schul-PCs mit Firefox, Chrome oder Edge.
- Ein Raspberry Pi 2 aus dem Bestand ist als Server vorgesehen, vorbehaltlich
  der Zustimmung der Schulleitung. Schul-IT und Lehrkraft betreuen ihn
  gemeinsam.
- Vorgesehen ist eine schlanke Python-Anwendung, voraussichtlich Flask mit
  SQLite. Die Eignung und unterstützten Versionen sind mit der Schul-IT zu
  prüfen. Die Karte kann als SVG mit HTML, CSS und JavaScript umgesetzt
  werden.
- Empfohlen wurde Raspberry Pi OS Lite (32-bit), basierend auf Debian 13
  „Trixie“, sofern es auf dem konkreten Gerät und mit der benötigten Software
  unterstützt wird.
- Sicherheitsupdates, HTTPS, Netzwerkzugang, stabile Stromversorgung,
  Datensicherung auf einem anderen Speichermedium und Wiederherstellung sind
  mit der Schul-IT zu klären. Der verfügbare Sicherungsspeicher ist noch offen.
- Als Ziel für den Pilot wurden am 3. Dezember 2026 ungefähr zwei Wochen
  genannt.

## Nächster Schritt

Den Pilot zunächst lokal entwickeln und testen: Anmeldung, Rekursionsmaterial,
Aufgabenmarkierung, Rang-Antrag und Bestätigung sowie Speicherung. Die übrige
Karte und die Lehrkraftübersicht schrittweise ergänzen. Parallel Hardware,
Serverumgebung und Betrieb mit Schulleitung und Schul-IT abstimmen.
