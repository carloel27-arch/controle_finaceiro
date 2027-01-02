/* Grupo Cabral — service worker do aplicativo instalado (PWA).
   Subir este arquivo junto com o index.html, na mesma pasta.
   Estratégia: rede primeiro. Com internet, o aplicativo sempre busca a
   versão nova; o cache é só reserva para abrir sem internet.
   Os dados do usuário ficam no localStorage e não são tocados aqui.
   Ao mudar este arquivo, troque a versão abaixo. */
"use strict";

var SW_VERSION = "2027-01-02-2";
var CACHE_NAME = "grupo-cabral-" + SW_VERSION;

self.addEventListener("install", function (event) {
  event.waitUntil(
    (async function () {
      try {
        var cache = await caches.open(CACHE_NAME);
        var arquivos = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];
        await Promise.allSettled(
          arquivos.map(async function (url) {
            var resposta = await fetch(url, { cache: "no-store", credentials: "same-origin" });
            if (resposta && resposta.ok) await cache.put(url, resposta);
          })
        );
      } catch (e) {
        /* Sem cache inicial o aplicativo ainda funciona pela rede. */
      }
      /* A versão nova assume na hora, sem esperar fechar o aplicativo. */
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    (async function () {
      /* Limpa os caches das versões antigas. */
      var nomes = await caches.keys();
      await Promise.all(
        nomes
          .filter(function (nome) { return nome !== CACHE_NAME; })
          .map(function (nome) { return caches.delete(nome); })
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

async function redePrimeiro(request, ehPagina) {
  try {
    /* cache: "no-store" ignora também a memória HTTP do navegador,
       que era o que segurava a versão antiga no aplicativo instalado. */
    var resposta = await fetch(request.url, { cache: "no-store", credentials: "same-origin" });
    if (resposta && resposta.ok) {
      var cache = await caches.open(CACHE_NAME);
      await cache.put(ehPagina ? "./index.html" : request, resposta.clone());
    }
    return resposta;
  } catch (e) {
    /* Sem internet: abre a última versão guardada. */
    var cacheOffline = await caches.open(CACHE_NAME);
    var guardado = await cacheOffline.match(ehPagina ? "./index.html" : request, { ignoreSearch: true });
    if (guardado) return guardado;
    if (ehPagina) {
      var raiz = await cacheOffline.match("./", { ignoreSearch: true });
      if (raiz) return raiz;
    }
    throw e;
  }
}

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;

  var url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;
  /* O próprio sw.js quem atualiza é o navegador, nunca o cache. */
  if (url.pathname.endsWith("/sw.js")) return;

  var ehPagina =
    request.mode === "navigate" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith("/index.html");

  event.respondWith(redePrimeiro(request, ehPagina));
});
