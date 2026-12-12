// Search helper for Tanzil Simple Clean. Never modifies the displayed source text.
function parseReference(text){
 const rows=text.replace(/^\uFEFF/,'').split(/\r?\n/).filter(l=>/^\d+\|\d+\|/.test(l)).map(l=>{const [s,a,...parts]=l.split('|');return {surah:Number(s),ayah:Number(a),text:parts.join('|')}});
 if(rows.length!==6236||new Set(rows.map(r=>r.surah+':'+r.ayah)).size!==6236)throw Error('Invalid reference structure');
 return rows;
}
function searchReference(rows,query){
 const q=query.trim().replace(/[\u064B-\u065F\u0670]/g,'');
 if(q.length<2)return [];
 return rows.filter(r=>r.text.includes(q)).slice(0,100);
}
if(typeof module!=='undefined')module.exports={parseReference,searchReference};
