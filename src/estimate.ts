import { readFileSync } from "node:fs";
import { stripGutenberg,buildSaveMessages,checkSaveSize,parsePrices,estimateSaveCost } from "./lib/save-plan.js";
import { countTokens } from "./lib/tokens.js";
const docs=["a-christmas-carol","the-cricket-on-the-hearth"].map(n=>stripGutenberg(readFileSync("samples/"+n+".txt","utf8")));
const prices=JSON.parse(readFileSync("prices.json","utf8"));
for(const files of [[docs[0]],[docs[1]],docs]){
 const {totalTokens,parts}=buildSaveMessages([],files,countTokens);
 console.log(JSON.stringify({totalTokens,parts,check:checkSaveSize(totalTokens),dated:prices.checked,estimate:estimateSaveCost(totalTokens,parsePrices(prices)),list:estimateSaveCost(totalTokens,parsePrices(prices.listPrices))}));
}
