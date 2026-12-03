import{h as e,l as t,m as n,o as r,p as i,s as a,u as o,v as s}from"./index-DPtF7TIa.js";import{t as c}from"./calculator-DKrhwuMi.js";var l={name:`chart-no-axes-column`,size:24,node:[[`path`,{d:`M5 21v-6`,key:`1hz6c0`}],[`path`,{d:`M12 21V3`,key:`1lcnhd`}],[`path`,{d:`M19 21V9`,key:`unv183`}]],aliases:[`bar-chart-2`]};l.node;var u=n(l),d=s(e(),1),f=r(),p=()=>{let[e,n]=(0,d.useState)(`basic`),[r,s]=(0,d.useState)(``),[l,p]=(0,d.useState)(``),[m,h]=(0,d.useState)(``),[g,_]=(0,d.useState)(!1),v=e=>e.split(/[\s,;]+/).map(e=>e.trim()).filter(e=>e!==``).map(e=>parseFloat(e)).filter(e=>!isNaN(e)),y=()=>{h(``),p(``);let e=v(r);if(e.length===0)h(`Digite pelo menos um número válido.`);else try{let t=e.length,n=e.reduce((e,t)=>e+t,0),r=n/t,i=[...e].sort((e,t)=>e-t),a=t%2==0?(i[t/2-1]+i[t/2])/2:i[Math.floor(t/2)],o={};e.forEach(e=>{o[e]=(o[e]||0)+1});let s=Math.max(...Object.values(o)),c=Object.entries(o).filter(([,e])=>e===s).map(([e])=>parseFloat(e)),l=s===1?`Nenhuma (todos únicos)`:c.join(`, `),u=i[0],d=i[t-1],f=d-u,m=e.reduce((e,t)=>e+(t-r)**2,0)/t,h=Math.sqrt(m),g=t>1?e.reduce((e,t)=>e+(t-r)**2,0)/(t-1):0,v=Math.sqrt(g),y=Math.floor((t+1)/4),b=Math.floor(3*(t+1)/4),x=i[y-1]??i[0],S=i[b-1]??i[t-1],C=S-x,w=r===0?0:h/Math.abs(r)*100,T=t>2?t/((t-1)*(t-2))*e.reduce((e,t)=>e+((t-r)/h)**3,0):0,E=``;E=l===`basic`?`📊 ESTATÍSTICAS BÁSICAS
━━━━━━━━━━━━━━━━━━━━━━━
Quantidade (n): ${t}
Soma: ${n.toLocaleString(`pt-BR`,{minimumFractionDigits:2})}
Média: ${r.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
Mediana: ${a.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
Moda: ${l}
Mínimo: ${u.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
Máximo: ${d.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
Amplitude: ${f.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}

📈 DISPERSÃO
━━━━━━━━━━━━━━━━━━━━━━━
Variância Populacional: ${m.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
Desvio Padrão Pop.: ${h.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
Variância Amostral: ${g.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
Desvio Padrão Amostral: ${v.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
Coef. Variação: ${w.toFixed(2)}%`:`📊 ESTATÍSTICAS COMPLETAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Quantidade (n): ${t}
Soma: ${n.toLocaleString(`pt-BR`,{minimumFractionDigits:2})}

📍 TENDÊNCIA CENTRAL
Média: ${r.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
Mediana: ${a.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
Moda: ${l}

📏 POSIÇÃO
Mínimo: ${u.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
Máximo: ${d.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
Amplitude: ${f.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
Q1 (25%): ${x.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
Q3 (75%): ${S.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
IQR: ${C.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}

📈 DISPERSÃO
Variância Pop: ${m.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
DP Pop: ${h.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
Variância Amostral: ${g.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
DP Amostral: ${v.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}
Coef. Variação: ${w.toFixed(2)}%

📐 FORMA
Assimetria: ${T.toLocaleString(`pt-BR`,{minimumFractionDigits:4})}

💡 FÓRMULAS
Média = Σx / n
Mediana = valor central (ordenado)
DP Pop = √(Σ(x-μ)² / n)
DP Amostral = √(Σ(x-x̄)² / (n-1))
CV = (DP / |Média|) × 100%`,p(E),_(!1)}catch{h(`Erro no cálculo. Verifique os dados.`),p(``)}},b=()=>{l&&(navigator.clipboard.writeText(l),_(!0),setTimeout(()=>_(!1),2e3))},x=()=>{if(!l)return;let e=new Blob([l],{type:`text/plain;charset=utf-8`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`estatisticas.txt`,n.click(),URL.revokeObjectURL(t)},S=()=>{s(``),p(``),h(``)};return(0,f.jsxs)(`div`,{className:`max-w-3xl mx-auto p-6 space-y-6`,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsxs)(`h1`,{className:`text-2xl font-bold mb-2 flex items-center gap-2`,children:[(0,f.jsx)(u,{size:28}),` Calculadora de Estatísticas`]}),(0,f.jsx)(`p`,{className:`text-gray-600 dark:text-gray-400`,children:`Média, mediana, moda, desvio padrão, variância, quartis e mais.`})]}),(0,f.jsxs)(`div`,{className:`card p-6 space-y-6`,children:[(0,f.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,f.jsxs)(`button`,{onClick:()=>{n(`basic`),S()},className:`px-4 py-2 rounded-lg font-medium transition-colors ${e===`basic`?`bg-primary-500 text-white`:`bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700`}`,children:[(0,f.jsx)(c,{className:`mr-2 inline`,size:16}),` Básico`]}),(0,f.jsxs)(`button`,{onClick:()=>{n(`advanced`),S()},className:`px-4 py-2 rounded-lg font-medium transition-colors ${e===`advanced`?`bg-primary-500 text-white`:`bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700`}`,children:[(0,f.jsx)(u,{className:`mr-2 inline`,size:16}),` Avançado`]})]}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`label`,{className:`block text-sm font-medium mb-2`,children:`Números (separados por espaço, vírgula ou linha)`}),(0,f.jsx)(`textarea`,{value:r,onChange:e=>s(e.target.value),placeholder:`Ex: 10, 20, 30, 40, 50 ou 10 20 30 40 50`,rows:4,className:`input font-mono text-sm`}),(0,f.jsx)(`p`,{className:`text-xs text-gray-500 dark:text-gray-400 mt-1`,children:`Mínimo 1 número. Modo avançado requer 3+ para assimetria.`})]}),(0,f.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,f.jsxs)(`button`,{onClick:y,className:`btn-primary`,children:[(0,f.jsx)(u,{className:`mr-2`,size:16}),` Calcular`]}),(0,f.jsxs)(`button`,{onClick:S,className:`btn-outline`,children:[(0,f.jsx)(a,{className:`mr-2`,size:16}),` Limpar`]})]}),m&&(0,f.jsx)(`div`,{className:`p-3 bg-red-100 text-red-800 rounded text-sm`,children:m}),l&&(0,f.jsxs)(`div`,{className:`space-y-4`,children:[(0,f.jsx)(`label`,{className:`block text-sm font-medium mb-2`,children:`Resultado`}),(0,f.jsxs)(`div`,{className:`relative`,children:[(0,f.jsx)(`textarea`,{value:l,readOnly:!0,rows:e===`basic`?14:22,className:`input text-sm font-mono pr-12`}),(0,f.jsx)(`button`,{onClick:b,className:`absolute right-3 top-3 text-gray-500 hover:text-primary-500`,children:g?(0,f.jsx)(i,{className:`w-5 h-5`}):(0,f.jsx)(o,{className:`w-5 h-5`})})]}),(0,f.jsx)(`div`,{className:`flex gap-2`,children:(0,f.jsxs)(`button`,{onClick:x,className:`btn-outline`,children:[(0,f.jsx)(t,{className:`mr-2`,size:16}),` Baixar .txt`]})})]}),(0,f.jsxs)(`div`,{className:`p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-sm text-gray-600 dark:text-gray-400`,children:[(0,f.jsx)(`strong`,{children:`Exemplo básico:`}),` 10 20 30 40 50 → Média: 30 | Mediana: 30 | DP Pop: 14.14`,(0,f.jsx)(`br`,{}),(0,f.jsx)(`strong`,{children:`Exemplo avançado:`}),` 2 4 4 4 5 5 7 9 → Moda: 4 | Assimetria: 0.45`]})]})]})};export{p as CalculatorStatistics,p as default};
//# sourceMappingURL=CalculatorStatistics-Cs-afWe-.js.map