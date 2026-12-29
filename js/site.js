/* ============================================================
   Marea Creciente · scripts compartidos
   ============================================================ */

var WHATSAPP = "528129171483";

(function () {
  var root = document.body.getAttribute("data-root") || "";
  var allPosts = (window.POSTS || []).slice().sort(function (a, b) {
    return a.fecha < b.fecha ? 1 : -1;
  });
  var posts = allPosts.filter(function (p) { return !p.borrador; });

  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function fechaBonita(f) {
    var d = new Date(f + "T12:00:00");
    if (isNaN(d)) return f;
    return d.toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });
  }
  function nombreArchivo(path) {
    return String(path).split("/").pop().replace(/\.html$/, "");
  }

  function plano(t) {
    return String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  /* ---------- barra, dibujos y pie de las páginas del blog ----------
     Si cambias la barra, los dibujos o el pie en index.html, cámbialos también aquí. */
  if (!document.getElementById("inicio")) {
    document.body.classList.add("b");
    document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="mano" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter>
<symbol id="wa" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.86 9.86 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.25 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.17-.48-.29Z"/></symbol>
<symbol id="nuez" viewBox="0 0 100 100"><path d="M50 10C74 9 88 28 87 50C86 74 70 91 50 91C29 91 13 74 13 50C13 27 27 11 50 10ZM51 10C44 30 58 62 49 91M29 25C37 32 31 42 38 48M22 51C31 54 28 64 36 70M71 24C63 32 70 41 62 47M79 53C69 56 73 66 64 72"/></symbol>
</defs></svg>
<header class="barra">
  <a class="marca" href="${root}index.html#inicio"><svg class="d" aria-hidden="true"><use href="#nuez"/></svg><span class="brand-text"><span>Marea Creciente</span><small>Asesorías de matemáticas en línea.</small></span></a>
  <nav aria-label="Principal">
    <a href="${root}index.html#idea" style="--c:var(--sol)">La idea</a><a href="${root}index.html#niveles" style="--c:var(--cielo)">Niveles</a><a href="${root}index.html#como" style="--c:var(--alga)">Cómo funciona</a><a href="${root}index.html#quienes" style="--c:var(--coral)">Nosotros</a><a class="aqui" href="${root}blog/" style="--c:var(--lila)">Blog</a>
  </nav>
  <a class="btn js-wa" aria-label="Escríbenos por WhatsApp" href="https://wa.me/528129171483" data-msg="Hola, vi Marea Creciente y quiero info sobre las asesorías."><svg aria-hidden="true"><use href="#wa"/></svg><span>WhatsApp</span></a>
</header>`);
    document.body.insertAdjacentHTML("beforeend", `<footer class="final">
  <svg class="orilla" viewBox="0 0 1600 90" preserveAspectRatio="none" aria-hidden="true"><path fill="#1c78a6" d="M0 44C180 -6 330 74 560 36S960 6 1160 52S1460 60 1600 18V90H0Z"/><path fill="#dfeaf2" d="M0 58C180 12 330 86 560 50S960 22 1160 66S1460 74 1600 32V90H0Z"/><path fill="#050a16" d="M0 68C180 24 330 94 560 60S960 32 1160 76S1460 82 1600 42V91H0Z"/></svg>
  <div class="ancho blanco">
    <h2>Queremos llevar las matemáticas a tu alcance.</h2>
    <p>Escríbenos, cuéntanos qué se te complica o qué te interesa y vemos cómo ayudarte. Sin compromiso.</p>
    <div class="fila"><a class="btn js-wa" href="https://wa.me/528129171483" data-msg="Hola, vi Marea Creciente y me interesa una asesoría de ____ (nivel: ____)."><svg aria-hidden="true"><use href="#wa"/></svg>Escríbenos por WhatsApp</a><span id="numtext"></span></div>
    <small>Marea Creciente · Asesorías de matemáticas en línea<br>© 2026</small>
  </div>
</footer>`);
    var barra = document.querySelector(".barra nav");
    barra.scrollLeft = barra.scrollWidth;
  }

  /* ---------- la marea: el agua sube y la nuez se abre sola al final ---------- */
  var $ = function (id) { return document.getElementById(id); };
  const nivel = $('nivel');
  const marea = () => {
    const v = +nivel.value, a = Math.max(0, (v - 55) / 45);
    $('agua').setAttribute('transform', `translate(0 ${300 - v * 2.35})`);
    $('izq').setAttribute('transform', `translate(${-46 * a} ${4 * a}) rotate(${-20 * a} 200 292)`);
    $('der').setAttribute('transform', `translate(${46 * a} ${4 * a}) rotate(${20 * a} 200 292)`);
    $('dice').textContent = v < 15 ? 'la nuez, cerrada' : v < 40 ? 'el agua llega despacio' : v < 62 ? 'la cáscara se ablanda' : v < 92 ? 'empieza a ceder' : 'y se abre sola';
  };
  if (nivel) {
    nivel.addEventListener('input', marea);
    marea();
  }

  // Separador de la sección en la que vas
  const tabs = [...document.querySelectorAll('.barra nav a')];
  const vista = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) tabs.forEach(t => t.classList.toggle('aqui', (e.target.id === 'blog' ? /blog\/$/.test(t.pathname) && !t.hash : t.hash === '#' + e.target.id)));
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('section[id]').forEach(s => vista.observe(s));

  /* ---------- portada: últimos 3 artículos ---------- */
  var latest = $("latest");
  if (latest && posts.length) {
    latest.innerHTML = posts.slice(0, 3).map(function (p) {
      return '<article><small>' + esc(fechaBonita(p.fecha)) + '</small><h3><a href="' + esc(root + "blog/" + p.archivo) + '">' + esc(p.titulo) + "</a></h3><p>" +
        esc(p.resumen) + '</p><span class="maq">' + esc((p.etiquetas || []).join(", ")) + "</span></article>";
    }).join("");
    $("blog").hidden = false;
  }

  /* ---------- índice del blog: buscador, etiquetas y lista por año ---------- */
  var lista = $("lista");
  if (lista) {
    var tag = "";
    var etiquetas = posts.reduce(function (a, p) { return a.concat(p.etiquetas || []); }, [])
      .filter(function (e, i, a) { return a.indexOf(e) === i; })
      .sort(function (a, b) { return a.localeCompare(b, "es"); });
    document.querySelector(".filtros").hidden = !posts.length;
    $("etq").innerHTML = [""].concat(etiquetas).map(function (e) {
      return '<button type="button" data-t="' + esc(e) + '" aria-pressed="' + (e === tag) + '">' + esc(e || "Todos") + "</button>";
    }).join("");
    var pinta = function () {
      var q = plano($("busca").value.trim()), anio = "";
      lista.innerHTML = posts.filter(function (p) {
        return (!tag || (p.etiquetas || []).indexOf(tag) >= 0) && plano([p.titulo, p.resumen, p.autor].join(" ")).indexOf(q) >= 0;
      }).map(function (p) {
        var a = p.fecha.slice(0, 4), cab = a === anio ? "" : '<h2 class="anio">' + esc(a) + "</h2>";
        anio = a;
        var f = new Date(p.fecha + "T12:00:00").toLocaleDateString("es-MX", { day: "numeric", month: "short" });
        return cab + '<article class="art"><time datetime="' + esc(p.fecha) + '">' + esc(f) + '</time><h3><a href="' + esc(p.archivo) + '">' + esc(p.titulo) + "</a></h3><p>" +
          esc(p.resumen) + "</p><small>" + esc([p.autor, (p.etiquetas || []).join(", ")].filter(Boolean).join(" · ")) + "</small></article>";
      }).join("") || '<p class="nada">' + (posts.length ? "No encontramos artículos con eso. Prueba con otra palabra o etiqueta." : "Todavía no hay artículos. Pronto subimos el primero.") + "</p>";
    };
    $("busca").addEventListener("input", pinta);
    $("etq").addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      tag = b.dataset.t;
      document.querySelectorAll("#etq button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      pinta();
    });
    pinta();
  }

  /* ---------- página de un artículo ---------- */
  var art = document.querySelector("article.post");
  if (art) {
    var actual = nombreArchivo(location.pathname);
    var p = allPosts.filter(function (x) { return nombreArchivo(x.archivo) === actual; })[0];
    var h1 = art.querySelector("h1");
    var meta = art.querySelector(".meta");
    var chipsBox = art.querySelector(".chips");
    if (p) {
      document.title = p.titulo + " · Marea Creciente";
      h1.textContent = p.titulo;
      var palabras = (art.querySelector(".body").textContent || "").trim().split(/\s+/).length;
      var min = Math.max(1, Math.round(palabras / 200));
      meta.textContent = (p.autor ? p.autor + " · " : "") + fechaBonita(p.fecha) + " · " + min + " min de lectura";
      chipsBox.innerHTML = (p.etiquetas || [])
        .map(function (e) { return '<span class="chip">' + esc(e) + "</span>"; })
        .join("");
    } else {
      h1.textContent = "Falta registrar este artículo";
      meta.textContent = "Agrega una entrada con archivo: \"posts/" + actual + ".html\" en blog/posts.js.";
    }
    art.insertAdjacentHTML(
      "afterend",
      '<div class="post-cta"><div class="box"><h3>¿Te quedó una duda, o quieres ir más a fondo?</h3>' +
        "<p>Damos asesorías en línea de matemáticas, de primaria a universidad.</p>" +
        '<a class="btn js-wa" href="#" data-msg="Hola, leí \'' + (p ? esc(p.titulo).replace(/'/g, "") : "un artículo") + '\' en el blog y me interesa una asesoría.">' +
        '<svg aria-hidden="true"><use href="#wa"/></svg>Escríbenos por WhatsApp</a></div></div>' +
        '<div class="post-wrap" style="max-width:40em;margin:0 auto"><a class="back" href="' + root + 'blog/">← Todos los artículos</a></div>'
    );
  }

  /* ---------- WhatsApp ---------- */
  var listo = /^\d{11,14}$/.test(WHATSAPP);
  document.querySelectorAll(".js-wa").forEach(function (a) {
    var msg = a.getAttribute("data-msg") || "";
    a.href = "https://wa.me/" + (listo ? WHATSAPP : "") + "?text=" + encodeURIComponent(msg);
    a.target = "_blank";
    a.rel = "noopener";
  });
  var n = document.getElementById("numtext");
  if (n && listo) {
    var d = WHATSAPP.slice(2);
    n.textContent = "WhatsApp: " + d.slice(0, 2) + " " + d.slice(2, 6) + " " + d.slice(6);
  }
})();
