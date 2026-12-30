// Synthetic release decisions only. Never reads chat history or user files.
export const ledger = [
  {id:"D01", date:"2026-12-01", topic:"storage", choice:"SQLite", why:"Offline demo on one laptop", replaces:null},
  {id:"D02", date:"2026-12-04", topic:"export", choice:"CSV", why:"First prototype targeted spreadsheets", replaces:null},
  {id:"D03", date:"2026-12-11", topic:"export", choice:"JSONL", why:"Preserve nested evidence and multilingual notes", replaces:"D02"},
  {id:"D04", date:"2026-12-15", topic:"privacy", choice:"Opt-in sync", why:"No remote writes without review", replaces:null}
] as const;

export const lookupTool = {
  type:"function" as const, function:{
    name:"lookup_decisions", description:"Read the synthetic release ledger. Cite IDs and distinguish current from superseded choices.",
    parameters:{type:"object",properties:{query:{type:"string",minLength:1,maxLength:64,description:"ID, topic or keyword, e.g. export, privacy, SQLite"}},required:["query"],additionalProperties:false}
  }
};

export function lookup(raw:string) {
  const fail=(error:string)=>({ok:false as const,error});
  if(raw.length>512) return fail("Input too long");
  let args;
  try { args=JSON.parse(raw); } catch { return fail("Malformed JSON"); }
  if(!args || Object.keys(args).length!==1 || typeof args.query!=="string") return fail("Expected query only");
  const term=args.query.trim().normalize("NFKC").toLowerCase();
  if(!term || term.length>64 || /[\x00-\x1f]/.test(term)) return fail("Invalid query");
  const rows=ledger.filter(r=>[r.id,r.topic,r.choice,r.why].some(v=>v.toLowerCase().includes(term)))
    .map(r=>({...r,supersededBy:ledger.find(x=>x.replaces===r.id)?.id??null})).reverse();
  return rows.length ? {ok:true as const,rows} : fail("No matching decision");
}
export const search=(query:string)=>lookup(JSON.stringify({query}));
