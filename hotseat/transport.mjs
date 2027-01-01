// Local transport for existing UI adapters. No network fallback.
export function createLocalTransport(routes) {
  const entries = routes.map(({method,path,handle}) => ({
    method: method.toUpperCase(), parts:path.split("/"), handle
  }));
  return async function request(url, options = {}) {
    const parsed = new URL(url, "https://local.invalid");
    const method = (options.method || "GET").toUpperCase();
    const parts = parsed.pathname.split("/");
    for (const route of entries) {
      if (route.method !== method || route.parts.length !== parts.length) continue;
      const params = {};
      let match = true;
      for (let i=0;i<parts.length;i++) {
        const segment=route.parts[i];
        if (segment.startsWith(":")) params[segment.slice(1)]=decodeURIComponent(parts[i]);
        else if(segment!==parts[i]) {match=false;break;}
      }
      if(!match) continue;
      try {
        const body = options.body == null ? undefined : JSON.parse(options.body);
        const data = await route.handle({params,body,query:parsed.searchParams});
        return Response.json(data);
      } catch(error) {
        return Response.json({message:error instanceof Error?error.message:"Local request failed"},{status:400});
      }
    }
    return Response.json({message:"Local route not implemented: "+method+" "+parsed.pathname},{status:501});
  };
}
