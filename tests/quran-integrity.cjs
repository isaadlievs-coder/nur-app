// Compare an official Tanzil Uthmani numbered text file with the live API.
const fs=require('node:fs');
const assert=require('node:assert/strict');
(async()=>{
 const lines=fs.readFileSync(process.argv[2],'utf8').replace(/^\uFEFF/,'').split(/\r?\n/).filter(x=>x.trim()&&!x.startsWith('#'));
 const ref=lines.map(x=>{const m=x.match(/^(\d+)\|(\d+)\|(.+)$/u);assert(m,'Expected numbered Tanzil text');return [+m[1],+m[2],m[3]]});
 assert.equal(ref.length,6236);
 const res=await fetch('https://api.alquran.cloud/v1/quran/quran-uthmani',{signal:AbortSignal.timeout(60000)});
 assert(res.ok);const j=await res.json();assert.equal(j.code,200);assert.equal(j.data.edition.identifier,'quran-uthmani');assert.equal(j.data.surahs.length,114);
 let i=0,diffs=[];
 for(const [s,surah] of j.data.surahs.entries()){assert.equal(surah.number,s+1);for(const [a,ayah] of surah.ayahs.entries()){const expected=ref[i];assert(expected);assert.equal(expected[0],s+1);assert.equal(expected[1],a+1);assert.equal(ayah.number,++i);assert.equal(ayah.numberInSurah,a+1);if(ayah.text!==expected[2])diffs.push((s+1)+':'+(a+1));}}
 assert.equal(i,6236);console.log(JSON.stringify({compared:i,exactMatches:i-diffs.length,differences:diffs},null,2));if(diffs.length)process.exitCode=1;
})().catch(e=>{console.error(e.message);process.exitCode=1});
