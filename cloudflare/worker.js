// Mirrors Vercel static behaviour: /es/* rewrites to /*, dirs serve index.html without slash redirects.
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    let p = url.pathname;
    if (p === "/es") p = "/";
    else if (p.startsWith("/es/")) p = p.slice(3);
    if (p.endsWith("/")) p += "index.html";
    url.pathname = p;
    let res = await env.ASSETS.fetch(new Request(url, req));
    if (res.status !== 200 && !p.split("/").pop().includes(".")) {
      url.pathname = p + "/index.html";
      const r2 = await env.ASSETS.fetch(new Request(url, req));
      if (r2.status === 200) res = r2;
    }
    return res;
  }
};
