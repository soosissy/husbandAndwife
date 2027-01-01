import { readdir, readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";
const root = path.resolve("dist/static");
await stat(path.join(root,"index.html"));
const entries = [];
async function walk(dir) {
  for (const e of await readdir(dir,{withFileTypes:true})) {
    const p=path.join(dir,e.name);
    if(e.isDirectory()) await walk(p);
    else if(e.isFile()) entries.push(p);
  }
}
await walk(root);
entries.sort();
function crc32(data) {
  let crc=0xffffffff;
  for(const b of data) {
    crc ^= b;
    for(let i=0;i<8;i++) crc=(crc>>>1)^((crc&1)?0xedb88320:0);
  }
  return (crc^0xffffffff)>>>0;
}
const local=[], central=[];
let offset=0;
for(const file of entries) {
  const name=Buffer.from(path.relative(root,file).split(path.sep).join("/"));
  const data=await readFile(file);
  if(data.length>0xffffffff || offset>0xffffffff) throw new Error("ZIP64 not supported");
  const crc=crc32(data);
  const h=Buffer.alloc(30);
  h.writeUInt32LE(0x04034b50); h.writeUInt16LE(20,4); h.writeUInt16LE(0x800,6);
  h.writeUInt16LE(33,12); h.writeUInt32LE(crc,14);
  h.writeUInt32LE(data.length,18); h.writeUInt32LE(data.length,22); h.writeUInt16LE(name.length,26);
  const c=Buffer.alloc(46);
  c.writeUInt32LE(0x02014b50); c.writeUInt16LE(20,4); c.writeUInt16LE(20,6); c.writeUInt16LE(0x800,8);
  c.writeUInt16LE(33,14); c.writeUInt32LE(crc,16); c.writeUInt32LE(data.length,20); c.writeUInt32LE(data.length,24);
  c.writeUInt16LE(name.length,28); c.writeUInt32LE(offset,42);
  local.push(h,name,data); central.push(c,name);
  offset+=h.length+name.length+data.length;
}
const size=central.reduce((n,b)=>n+b.length,0);
if(entries.length>65535 || offset+size>0xffffffff) throw new Error("ZIP64 not supported");
const end=Buffer.alloc(22);
end.writeUInt32LE(0x06054b50); end.writeUInt16LE(entries.length,8); end.writeUInt16LE(entries.length,10);
end.writeUInt32LE(size,12); end.writeUInt32LE(offset,16);
await writeFile("dist/hotseat-html5.zip",Buffer.concat([...local,...central,end]));
console.log("Created dist/hotseat-html5.zip with "+entries.length+" files");
