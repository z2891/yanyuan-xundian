// 课程版可选服务。只提供本站文件和腾讯云校园问答，不读取或保存任何密钥。
import {createServer} from 'node:http';
import {request as httpsRequest} from 'node:https';
import {readFileSync,createReadStream,statSync,realpathSync} from 'node:fs';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {dirname,extname,resolve,relative,sep,isAbsolute} from 'node:path';
const root=realpathSync(dirname(fileURLToPath(import.meta.url)));
const cloud='https://1.15.222.64';
const types={'.js':'text/javascript; charset=utf-8','.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.mp4':'video/mp4','.wav':'audio/wav','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8','.csv':'text/csv; charset=utf-8'};
const entry=readFileSync(resolve(root,'index.html'),'utf8').replace('</head>','  <meta name="campus-api" content="same-origin">\n</head>');
function cloudRequest(method,headers,body,signal){
  return new Promise((ok,fail)=>{
    const req=httpsRequest(cloud+'/yanyuan/api/campus',{method,headers,signal},r=>{
      const parts=[];let bytes=0;
      r.on('data',c=>{bytes+=c.length;if(bytes>65536)r.destroy(new Error());else parts.push(c)});
      r.on('error',fail);
      r.on('end',()=>{
        if(![200,400,401,403,413,415,429,503].includes(r.statusCode)||!/^application\/json\b/i.test(r.headers['content-type']||''))return fail(new Error());
        try{ok([r.statusCode,JSON.parse(Buffer.concat(parts).toString('utf8'))])}catch{fail(new Error())}
      });
    });
    req.on('error',fail);
    req.end(body);
  });
}
export function courseServer({origin='',forward=cloudRequest}={}){
  if(origin && (new URL(origin).origin!==origin||!origin.startsWith('https://')))throw Error('PUBLIC_ORIGIN 须是完整的 HTTPS 站点来源，末尾不加斜杠');
  return createServer({requestTimeout:15000,headersTimeout:10000},async(req,res)=>{
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Referrer-Policy','no-referrer');
    res.setHeader('Cache-Control','no-store');
    const json=(status,obj)=>{if(!res.destroyed&&!res.headersSent){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(obj))}};
    const fail=n=>json(n,{reason:'unavailable'});
    const h=req.headers,host=h.host,port=req.socket.localPort;
    const allowed=origin?[new URL(origin).host]:['127.0.0.1:'+port,'localhost:'+port];
    if(!allowed.includes(host))return fail(403);
    const base=origin||('http://'+host);
    if(!req.url.startsWith('/')||req.url.startsWith('//')||req.url.includes('\\'))return fail(400);
    const api=req.url==='/api/campus';
    if(api){
      const post=req.method==='POST';
      if(!post&&req.method!=='GET')return fail(405);
      if((h.origin&&h.origin!==base)||(h['sec-fetch-site']&&h['sec-fetch-site']!=='same-origin'))return fail(403);
      if(h['x-yanyuan']!=='1'||(post&&h.origin!==base))return fail(403);
      const pass=h['x-campus-pass']||'';
      if(pass&&!/^[!-~]{1,128}$/.test(pass))return fail(400);
      if(post&&!pass)return json(401,{reason:'locked'});
      if(h['transfer-encoding']||Number(h['content-length']||0)>(post?4096:0))return fail(413);
      if(post&&!/^application\/json(?:\s*;|$)/i.test(h['content-type']||''))return fail(415);
      if(post&&!h['content-length'])return fail(400);
      const ctrl=new AbortController();
      const timer=setTimeout(()=>ctrl.abort(),post?41000:5200);
      res.on('close',()=>{if(!res.writableEnded)ctrl.abort()});
      try{
        let body;
        // 只转发校园助手所需的字段。浏览器 Cookie 和其他请求头均不转发。
        const headers={'X-Yanyuan':'1','Accept':'application/json'};
        if(pass)headers['X-Campus-Pass']=pass;
        if(post){
          const chunks=[];for await(const chunk of req)chunks.push(chunk);
          body=Buffer.concat(chunks);
          if(body.length>4096)return fail(413);
          try{const msg=JSON.parse(body.toString('utf8'));if(typeof msg?.question!=='string')return fail(400)}catch{return fail(400)}
          headers['Content-Type']='application/json';headers['Content-Length']=body.length;
          // 这是本站后端向固定云端入口发起的请求，访问者来源已在上面独立验证。
          headers.Origin=cloud;
        }
        const [code,data]=await forward(req.method,headers,body,ctrl.signal);
        if(!post&&code===200)return json(200,{online:data.online===true,authorized:Boolean(pass)&&data.authorized===true});
        return json(code,data);
      }catch{return fail(503)}finally{clearTimeout(timer)}
    }
    if(!['GET','HEAD'].includes(req.method))return fail(405);
    try{
      const name=decodeURIComponent(req.url.split('?')[0].slice(1))||'index.html';
      if(!/^(?:[\w.-]+|(?:assets|downloads)\/[^\\:]+)$/.test(name)||name.split('/').some(s=>!s||s.startsWith('.')))return fail(404);
      const mime=types[extname(name)];
      if(!mime||(name.includes('/')&&!/^(assets|downloads)\//.test(name)))return fail(404);
      const path=realpathSync(resolve(root,name)),rel=relative(root,path);
      if(!rel||isAbsolute(rel)||rel.split(sep).some(s=>s.startsWith('.'))||path!==resolve(root,name))return fail(404);
      const stat=statSync(path);
      if(!stat.isFile())return fail(404);
      res.setHeader('Content-Type',mime);
      if(name==='index.html'){res.setHeader('Content-Length',Buffer.byteLength(entry));return res.end(req.method==='HEAD'?undefined:entry)}
      const range=/^bytes=(\d+)-(\d*)$/.exec(h.range||'');
      const start=range?Number(range[1]):0,end=range?.[2]?Math.min(Number(range[2]),stat.size-1):stat.size-1;
      if(start>end||end<0){res.setHeader('Content-Range','bytes */'+stat.size);return res.writeHead(416).end()}
      res.setHeader('Accept-Ranges','bytes');
      if(range){res.statusCode=206;res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+stat.size)}
      res.setHeader('Content-Length',end-start+1);
      if(req.method==='HEAD')return res.end();
      createReadStream(path,{start,end}).on('error',()=>res.destroy()).pipe(res);
    }catch{return fail(404)}
  });
}
if(process.argv[1]&&import.meta.url===pathToFileURL(realpathSync(process.argv[1])).href){
  const port=Number(process.env.PORT||8765),origin=process.env.PUBLIC_ORIGIN||'';
  const host=origin&&process.env.COURSE_BIND==='0.0.0.0'?'0.0.0.0':'127.0.0.1';
  const server=courseServer({origin});
  server.on('error',e=>{console.error(e.code==='EADDRINUSE'?'端口已占用，请关闭之前的预览或修改 PORT。':'服务没有启动，请核对端口和运行环境。');process.exitCode=1});
  server.listen(port,host,()=>console.log('燕园寻点 · 请在浏览器打开 '+(origin||'http://127.0.0.1:'+server.address().port)+'/#assistant\n请保持此窗口打开。按 Ctrl+C 停止服务。'));
}
