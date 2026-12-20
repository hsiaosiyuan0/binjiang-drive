// One-time v34 upgrade only. Unpack previously cached text off the main
// thread. Missing pieces are ordinary cache misses; never fetch old URLs
// from the network, or evaluate any script found in the browser cache.
const packs=new Map()
async function read([file,offset,length]){
 if(!packs.has(file)){
  packs.set(file,fetch(file,{cache:'only-if-cached',mode:'same-origin',redirect:'error'})
   .then(r=>r.ok?r.text():'').catch(()=>''))
 }
 const text=await packs.get(file)
 return text.slice(offset,offset+length)
}
self.onmessage=async({data:{name,ranges}})=>{
 let bytes
 try{
  const pieces=await Promise.all(ranges.map(read))
  if(pieces.every((part,i)=>part.length===ranges[i][2])){
   const raw=pieces.join('')
   bytes=Uint8Array.fromBase64?Uint8Array.fromBase64(raw):Uint8Array.from(atob(raw),c=>c.charCodeAt(0))
  }
 }catch{}
 self.postMessage({name,bytes},bytes?[bytes.buffer]:[])
}
