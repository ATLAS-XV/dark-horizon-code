/*! Dark Horizon Code. Created by ATLAS-XV. (c) 2026 ATLAS-XV. All rights reserved. */
var c=(t,e=4)=>t.replace(/^(?=.)/gm," ".repeat(e)),w={iostream:/\b(cout|cin|cerr|endl)\b/,string:/\b(string|to_string|stoi|stod|getline)\b/,vector:/\bvector\b/,map:/\bmap\b/,unordered_map:/\bunordered_map\b/,set:/\bset\b/,unordered_set:/\bunordered_set\b/,algorithm:/\b(sort|find|find_if|count|count_if|max|min|transform|copy|copy_if|for_each|any_of|all_of|none_of|reverse|remove|remove_if|unique|max_element|min_element|binary_search|lower_bound|upper_bound|swap|clamp|stable_sort|fill)\b/,memory:/\b(\w+_ptr|make_unique|make_shared)\b/,numeric:/\b(accumulate|iota|reduce)\b/,functional:/\b(function|greater|less|plus|bind|hash)\b/,optional:/\b(optional|nullopt)\b/,utility:/\b(pair|move|forward|make_pair|exchange)\b/,cmath:/\b(sqrt|pow|abs|floor|ceil|round|sin|cos)\b/,cstdint:/\bu?int\d+_t\b/,stdexcept:/\b(\w+_error|out_of_range|invalid_argument|exception)\b/,ranges:/\b(ranges|views)\b/,sstream:/\bstringstream\b|stream\b/,array:/\barray\b/,variant:/\b(variant|visit)\b/,tuple:/\b(tuple|tie)\b/,string_view:/\bstring_view\b/,queue:/\b(queue|priority_queue)\b/,stack:/\bstack\b/,concepts:/\b(concept|integral|same_as|convertible_to|floating_point|requires)\b/,thread:/\bj?thread\b/,mutex:/\b(mutex|lock_guard|scoped_lock)\b/,atomic:/\batomic\b/,future:/\b(async|future|promise)\b/,type_traits:/\bis_\w+_v\b|enable_if/,iomanip:/\b(setw|setprecision|setfill|fixed)\b/,list:/\blist\b/,deque:/\bdeque\b/,chrono:/\bchrono\b/,compare:/<=>/,iterator:/\b(back_inserter|ostream_iterator|distance|next|prev)\b/,span:/\bspan\b/,fstream:/\b[io]?fstream\b/,format:/\bformat\b/,any:/\bany\b/},g={fmt:"fmt",strings:"strings",strconv:"strconv",sort:"sort",slices:"slices",maps:"maps",errors:"errors",os:"os",time:"time",sync:"sync",math:"math",context:"context",bufio:"bufio",json:"encoding/json",io:"io",atomic:"sync/atomic",unicode:"unicode",bytes:"bytes"},x=/^(\s|(else|if|for|while|switch|do|return|case|try|catch|throw|new|delete|await|yield)\b)/;function u(t,e){let n=[],i=[],r=t.split(`
`);for(let s=0;s<r.length;s++)if(!x.test(r[s])&&e.test(r[s])){let o=0,l=!1;for(;s<r.length;s++){n.push(r[s]);for(let a of r[s].replace(/"(\\.|[^"\\])*"|'(\\.|[^'\\])'|\/\/.*$/g,""))(a==="{"||a==="(")&&(o++,a==="{"&&(l=!0)),(a==="}"||a===")")&&o--;if(!(o>0)&&(l||/;\s*(\/\/.*)?$/.test(r[s])||!/([,(=&|]|\bwhere)\s*$/.test(r[s])&&!/^\s*(\{|where\b)/.test(r[s+1]||"")))break}}else i.push(r[s]);return[n.join(`
`),i.join(`
`).replace(/^\n+|\n+$/g,"")]}var h={c(t){let e=["stdio.h","stdlib.h","string.h","stdbool.h","stdint.h","math.h","ctype.h"].filter(r=>!t.includes(`<${r}>`)).map(r=>`#include <${r}>`).join(`
`);if(/\bmain\s*\(/.test(t))return t.includes("#include")?t:`${e}
#line 1
${t}`;let[n,i]=u(t,/^(#\s*(include|define|undef|pragma)\b|typedef|struct\s+\w+\s*\{|enum\b.*\{|union\b.*\{|static\b.*\)\s*\{|(?:const\s+|unsigned\s+|struct\s+|enum\s+|union\s+)*\w+[\s*]+\w+\s*\([^;]*\)\s*\{)/);return`${e}
${n?`#line 1
`:""}${n}

int main(void) {
${n?"":`#line 1
`}${c(i)}
    return 0;
}`},cpp(t){let e=Object.keys(w).filter(r=>w[r].test(t)&&!t.includes(`<${r}>`)).map(r=>`#include <${r}>`).join(`
`);if(/\bmain\s*\(/.test(t))return t.includes("#include")?t:`${e}

${t}`;let[n,i]=u(t,/^(#\s*(include|define|undef|pragma)\b|using\b|template\b|namespace\b|typedef|(struct|class|enum|union|concept)\b|constexpr\b.*\)\s*\{|(?!.*\[[&=\w, ]*\]\s*[({])(?:const\s+|static\s+|inline\s+|unsigned\s+|\[\[\w+\]\]\s*)*[\w:<>,\s]+[\s*&]+(?:[\w:~]+|operator\s*[^\s\w(]+)\s*\([^;]*\)[^;=]*\{\s*(.*\})?$)/);return`${e}
${n}

int main() {
${c(i)}
}`},go(t){if(/^package\s/m.test(t))return t;let e=t.replace(/"(\\.|[^"\\])*"/g,'""'),n=Object.keys(g).filter(o=>new RegExp(`(^|[^\\w.])${o}\\.[A-Z]`,"m").test(e)),i=/^import\s/m.test(t)?"":n.map(o=>`import "${g[o]}"`).join(`
`);if(/^func main\s*\(/m.test(t))return`package main

${i}

${t}`;let[r,s]=u(t,/^(import|func|type|const\s*\(|var\s*\()/);return`package main

${i}

${r}

func main() {
${c(s)}
}`},java(t){let e=["java.util","java.util.function","java.util.stream","java.util.concurrent","java.io","java.nio.file","java.time"].map(o=>`import ${o}.*;`).join(`
`);if(/\bvoid main\s*\(/.test(t))return/^import\s/m.test(t)?t:`${e}

${t}`;let[n,i]=u(t,/^(import\b|@FunctionalInterface|(public |abstract |final |sealed |non-sealed )*(class|interface|enum|record)\b)/),[r,s]=u(i,/^((public|private|static|final|synchronized)\s+)*(<[^>]+>\s*)?[\w<>[\],.? ]+\s+\w+\s*\([^;]*\)[^;=]*\{/);return`${e}

${n}

public class Main {
${c(r.replace(/^(?!\s|\}|static|public|private|@)(?=.*\)[^;]*\{)/gm,"static "))}
    public static void main(String[] args) throws Exception {
${c(s,8)}
    }
}`},rust(t){if(/\bfn main\s*\(/.test(t))return t;let[e,n]=u(t,/^(use|(pub\s+)?(fn|struct|enum|trait|impl|mod|const|static|type|async fn)\b|impl<|#\[|macro_rules!)/);return`#![allow(dead_code, unused)]
${e}

fn main() {
${c(n)}
}`},kotlin(t){if(/\bfun main\s*\(/.test(t))return t;let[e,n]=u(t,/^(import|((private|internal|public|data|sealed|enum|abstract|open|inline|suspend|infix|operator|tailrec|value|annotation)\s+)*(fun|class|interface|object|typealias)\b)/);return`${e}

fun main() {
${c(n)}
}`},dart(t){if(/\bmain\s*\(/.test(t))return t;let[e,n]=u(t,/^(import|((abstract|sealed|final|base|interface|mixin)\s+)*(class|enum|mixin|extension|typedef)\b|[\w<>?, ]+\s+\w+\s*\([^;]*\)\s*(async\*?|sync\*)?\s*(\{|=>))/);return`${e}

Future<void> main() async {
${c(n,2)}
}`},scala:t=>/@main|def main|extends App/.test(t)?t:`@main def run(): Unit =
${c(t,2)}
`,zig(t){let e=/@import\("std"\)/.test(t)?"":`const std = @import("std");
`;if(/\bfn main\s*\(/.test(t))return e+t;let[n,i]=u(t,/^((pub\s+)?(fn|inline fn)\b|test\b|const \w+ = (struct|enum|union|error|packed|extern))/);return`${e}${n}

pub fn main() !void {
${c(i)}
}`},d(t){let e=/^import\s/m.test(t)?"":`import std.stdio, std.algorithm, std.range, std.array, std.conv, std.string;
`;if(/\bmain\s*\(/.test(t))return e+t;let[n,i]=u(t,/^(import|struct|class|interface|enum\b.*\{|template|alias|(?:pure\s+|@safe\s+|auto\s+)*[\w[\]!()]+\s+\w+\s*\([^;]*\)[^;=]*\{)/);return`${e}${n}

void main() {
${c(i)}
}`},objc:t=>/\bmain\s*\(/.test(t)?t:`#import <Foundation/Foundation.h>

${t.includes("@implementation"),""}int main(void) {
    @autoreleasepool {
${c(t,8)}
    }
    return 0;
}`,gdscript(t){if(/^extends\s/m.test(t))return t;let e=t.split(`
`),n=[],i=[],r=!1;for(let o of e)/^\S/.test(o)&&(r=/^(func|class|enum|signal|static|const|@)\b/.test(o)),(r?n:i).push(o);let s=/^\t/m.test(t)?"	":"    ";return`extends SceneTree

${n.join(`
`)}

func _init():
${i.join(`
`).trim().replace(/^(?=.)/gm,s)}
${s}quit()
`}};function $(t,e){return h[t]?h[t](e):e}var k=new Set(["js","ts","coffee","c","go","python","sql","lua","php","ruby","prolog","scheme","clojure","wat","forth","glossa","bf","r","html"]),j={js:"js",ts:"ts",html:"html",sql:"sql",python:"python"},O=(t,e)=>t.runtime==="mixed"?{...t,runtime:j[e]||"text"}:t,S=new Set(["js","ts","coffee","php","clojure","go"]),q=new Set(["python","ts","go","php","ruby"]),E=new Set,b=new Map,L=0;function R(t){let e=b.get(t);return e||(e=new Worker(new URL("worker.js",document.baseURI),{type:"module"}),b.set(t,e)),e}var d=t=>{b.get(t)?.terminate(),b.delete(t)};function T(t,e,n,i){return new Promise(r=>{let s=R(t),o=++L,l=m=>{clearTimeout(v),s.removeEventListener("message",a),s.removeEventListener("error",f),S.has(t)&&d(t),r(m)},a=m=>{let p=m.data;p?.id===o&&l({ok:p.ok===!0,out:String(p.out??""),err:String(p.err??""),ms:Number(p.ms)||0})},f=m=>{d(t),l({ok:!1,out:"",err:m.message||"worker error",ms:0})},v=setTimeout(()=>{d(t),l({ok:!1,out:"",err:"",timeout:!0,ms:i})},i);s.addEventListener("message",a),s.addEventListener("error",f),s.postMessage({id:o,runtime:t,code:e,stdin:n})})}var y;async function P(t){let e=performance.now();y??=(async()=>{let{WebR:n,ChannelType:i}=await import("./chunk-IJBTND7E.js"),r=new n({baseUrl:new URL("rt/webr/",document.baseURI).href,channelType:i.PostMessage,interactive:!1});return await r.init(),r})();try{let n=await y,i=await new n.Shelter;try{await n.evalRVoid("rm(list = ls(all.names = TRUE)); options(width = 80)");let r=await i.captureR(t,{withAutoprint:!0,captureStreams:!0,captureConditions:!1,captureGraphics:!1,throwJsException:!1}),s=l=>r.output.filter(a=>a.type===l).map(a=>a.data).join(`
`),o=s("stderr");return{ok:!/^Error/m.test(o),out:s("stdout")+`
`,err:o,ms:Math.round(performance.now()-e)}}finally{i.purge()}}catch(n){return{ok:!1,out:"",err:String(n.message||n).replace(/^Error: /,""),ms:0}}}function U(t,e){let{runtime:n,prelude:i}=t;return $(n,i?`${i}
${e}`:e)}async function W(t,e,n="",i=q.has(t.runtime)?25e3:8e3){let{runtime:r}=t,s=U(t,e);return r==="r"?P(s):k.has(r)&&!E.has(r)?T(r,s,n,i):window.kodix?.runLocal?window.kodix.runLocal(r,s,n):{ok:!1,out:"",err:"",missing:!0,ms:0}}var _=t=>String(t??"").replace(/\r/g,"").split(`
`).map(e=>e.replace(/[ \t]+/g," ").trim()).join(`
`).trim(),F=(t,e)=>_(t)===_(e);export{k as a,O as b,E as c,W as d,F as e};
