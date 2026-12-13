// Textes des pages dans la langue du téléphone (français par défaut, comme l'app).
// Chaque élément data-t="clé" reçoit le texte ; « doc » devient le titre de l'onglet.
function covyoTexts(texts) {
  var langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'fr'])
    .map(function (l) { return String(l).slice(0, 2).toLowerCase(); });
  var lang = 'fr';
  for (var i = 0; i < langs.length; i++) {
    if (texts[langs[i]]) { lang = langs[i]; break; }
  }
  var dict = texts[lang];
  document.documentElement.lang = lang;
  if (dict.doc) document.title = dict.doc;
  var nodes = document.querySelectorAll('[data-t]');
  for (var j = 0; j < nodes.length; j++) {
    var key = nodes[j].getAttribute('data-t');
    if (dict[key] != null) nodes[j].innerHTML = dict[key];
  }
  return dict;
}
