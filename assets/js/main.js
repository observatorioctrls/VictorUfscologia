// UFSCologia - JS simples
function submeterBusca() {
  var el = document.getElementById('busca');
  var s = (el && el.value) ? String(el.value).toUpperCase() : '';
  // Palavra secreta (mesma lógica da senha anterior)
  var alvo = 'SOL2002';
  if (s === 'BUSQUE O TERMO DE PESQUISA' || s === '') {
    alert('Digite um termo para buscar.');
    return false;
  }
  if (s === alvo) {
    window.location.href = 'secret/helioliturgia.html';
    return false;
  }
  alert('Nenhum resultado encontrado para: "' + (el ? el.value : '') + '"');
  return false;
}

// PISTA[4/5]: As letras são S O L
// PISTA[5/5]: O ano é 2002

// Contador de visitas falso (localStorage e fallback cookie)
(function(){
  function readCookie(name) {
    var nameEQ = name + "=";
    var ca = document.cookie.split(';');
    for (var i=0;i<ca.length;i++) {
      var c = ca[i];
      while (c.charAt(0)==' ') c = c.substring(1,c.length);
      if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length,c.length);
    }
    return null;
  }
  function writeCookie(name,value,days) {
    var expires = "";
    if (days) {
      var date = new Date();
      date.setTime(date.getTime()+(days*24*60*60*1000));
      expires = "; expires="+date.toGMTString();
    }
    document.cookie = name+"="+value+expires+"; path=/";
  }
  var count = 0;
  try {
    if (window.localStorage) {
      count = parseInt(localStorage.getItem('ufscol_count') || '0', 10) || 0;
      count += 1;
      localStorage.setItem('ufscol_count', String(count));
    } else {
      var v = parseInt(readCookie('ufscol_count') || '0', 10) || 0;
      v += 1;
      writeCookie('ufscol_count', String(v), 3650);
      count = v;
    }
  } catch(e) {
    var v2 = parseInt(readCookie('ufscol_count') || '0', 10) || 0;
    v2 += 1;
    writeCookie('ufscol_count', String(v2), 3650);
    count = v2;
  }
  // Desativado: manter valor fixo solicitado pelo usuário (11872)
})();

// Formulário de comentários (mock estilo anos 2000)
function enviarComentario(form) {
  var nome = form && form.nome ? form.nome.value : '';
  var email = form && form.email ? form.email.value : '';
  var msg = form && form.mensagem ? form.mensagem.value : '';
  if (!nome || !msg) {
    alert('Por favor, preencha pelo menos o nome e o comentário.');
    return false;
  }
  alert('Obrigado, ' + nome + '!\nSeu comentário foi enviado para revisão.');
  try { form.reset && form.reset(); } catch(e) {}
  return false;
}

// Fallback para ícone de comentário (caso o arquivo não exista)
(function(){
  function setFallback(imgEl){
    // usa cor sólida e símbolo simples (da época)
    imgEl.style.background = '#EEE';
    imgEl.style.border = '1px solid #999';
    imgEl.innerHTML = '&nbsp;';
  }
    var els = document.getElementsByClassName ? document.getElementsByClassName('comment-avatar') : [];
    // Resolve caminho do ícone: se a página estiver dentro de /news/, precisamos voltar um nível
    var iconPath = 'assets/img/comment_icon.png';
    try {
      var loc = window.location ? window.location.pathname : '';
      if (loc && loc.indexOf('/news/') !== -1) {
        iconPath = '../' + iconPath;
      }
    } catch(e) {}
    for (var i=0; i<els.length; i++) {
      // Tenta carregar como imagem para detectar erro
      (function(el){
        var test = new Image();
        test.onload = function(){};
        test.onerror = function(){ setFallback(el); };
        test.src = iconPath;
      })(els[i]);
    }
})();

// Clique no marquee da home para instruir abertura do DevTools (não há API para abrir automaticamente)
(function(){
  function instrucaoDevTools(){
    alert('Mergulhe nos ossos e carne do site para encontrar a verdade');
    // Tenta pausar no depurador quando abrirem as ferramentas (janelas escalonadas)
    // Não é possível abrir o DevTools via código; isso apenas programa "breakpoints" próximos
    var delays = [200, 600, 1200, 2000, 3500, 5000, 8000];
    for (var i = 0; i < delays.length; i++) {
      (function(d){ setTimeout(function(){ debugger; }, d); })(delays[i]);
    }
    return false;
  }
  function bindMarqueeHandler(){
    try {
      var mq = document.querySelector ? document.querySelector('.marq') : null;
      if (!mq) return;
      if (mq.__ufscolBound) return; // evita binding duplicado
      mq.__ufscolBound = true;
      if (mq.addEventListener) mq.addEventListener('click', function(e){ if (e && e.preventDefault) e.preventDefault(); instrucaoDevTools(); });
      else mq.onclick = function(){ return instrucaoDevTools(); };
      // Dica visual
      mq.title = 'Clique para abrir o painel do desenvolvedor (F12)';
    } catch(e) {}
  }
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    bindMarqueeHandler();
  } else if (document.addEventListener) {
    document.addEventListener('DOMContentLoaded', bindMarqueeHandler);
    // fallback extra
    window.addEventListener && window.addEventListener('load', bindMarqueeHandler);
  } else {
    // fallback antigo
    window.attachEvent && window.attachEvent('onload', bindMarqueeHandler);
  }
})();
