import{h as e,l as t,o as n,p as r,s as i,u as a,v as o}from"./index-DPtF7TIa.js";import{t as s}from"./calculator-DKrhwuMi.js";var c=o(e(),1),l=n(),u=()=>{let[e,n]=(0,c.useState)(`simple`),[o,u]=(0,c.useState)({principal:``,rate:``,years:``,years2:``,years3:``,taxRate:``,taxAmount:``,rate2:``,years2b:``}),[d,f]=(0,c.useState)(``),[p,m]=(0,c.useState)(``),[h,g]=(0,c.useState)(!1),_=e=>{try{return(parseFloat(e)||0).toLocaleString(`pt-BR`,{minimumFractionDigits:2,maximumFractionDigits:2})}catch{return`0,00`}},v=()=>{m(``),f(``);try{let t=``;switch(e){case`simple`:{let e=parseFloat(o.principal)||0,n=parseFloat(o.rate)/100,r=parseInt(o.years)||0,i=e*n*r,a=e+i;t=`💰 CÁLCULO SIMPLES
━━━━━━━━━━━━━━━━━━━━━
Principal: ${_(o.principal)}
Taxa: ${o.rate}% ao ano
Anos: ${r}
Juros: ${_(i.toString())}
Total: ${_(a.toString())}
`;break}case`compound`:{let e=parseFloat(o.principal)||0,n=parseFloat(o.rate)/100,r=parseInt(o.years)||0,i=parseInt(o.years2)||1,a=e*(1+n/i)**+(i*r),s=a-e;t=`📈 JUROS COMPOSTOS
━━━━━━━━━━━━━━━━━━━━━
Principal: ${_(o.principal)}
Taxa: ${o.rate}% ao ano (capitalização ${i} vezes/ano)
Anos: ${r}
Capitalização: ${i} vezes/ano
Total: ${_(a.toString())}
Juros: ${_(s.toString())}
`;break}case`loan`:{let e=parseFloat(o.principal)||0,n=parseFloat(o.rate)/100,r=parseInt(o.years)||0,i=r*12,a=n/100/12,s=e*a/(1-(1+a)**+-i),c=s*i-e;t=`🏦 CÁLCULO DE EMPRÉSTIMO
━━━━━━━━━━━━━━━━━━━━━
Principal: ${_(o.principal)}
Taxa: ${o.rate}% ao ano
Anos: ${r}
Meses: ${i}
Pagamento Mensal: ${_(s.toString())}
Juros Totais: ${_(c.toString())}
Total Pago: ${_((e+c).toString())}
`;break}case`interest`:{let e=parseFloat(o.principal)||0,n=parseFloat(o.rate)/100,r=parseInt(o.years)||0,i=e*n*r,a=e+i;t=`📊 JUROS SIMPLES
━━━━━━━━━━━━━━━━━━━━
Principal: ${_(o.principal)}
Taxa: ${o.rate}% ao ano
Anos: ${r}
Juros: ${_(i.toString())}
Total: ${_(a.toString())}
`;break}case`tax`:{let e=parseFloat(o.principal)||0,n=e*(parseFloat(o.taxRate)/100),r=e-n;t=`💸 CÁLCULO DE IMPOSTO
━━━━━━━━━━━━━━━━━━━━
Renda Tributável: ${_(o.principal)}
Alíquota: ${o.taxRate}%
Imposto: ${_(n.toString())}
Renda Líquida: ${_(r.toString())}
`;break}}f(t),g(!1)}catch{m(`Erro no cálculo. Verifique os dados.`),f(``)}},y=()=>{d&&(navigator.clipboard.writeText(d),g(!0),setTimeout(()=>g(!1),2e3))},b=()=>{if(!d)return;let e=new Blob([d],{type:`text/plain;charset=utf-8`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`financas.txt`,n.click(),URL.revokeObjectURL(t)},x=()=>{u({principal:``,rate:``,years:``,years2:``,years3:``,taxRate:``,taxAmount:``,rate2:``,years2b:``}),f(``),m(``)};return(0,l.jsxs)(`div`,{className:`max-w-3xl mx-auto p-6 space-y-6`,children:[(0,l.jsxs)(`div`,{children:[(0,l.jsxs)(`h1`,{className:`text-2xl font-bold mb-2 flex items-center gap-2`,children:[(0,l.jsx)(s,{size:28}),` Calculadora Financeira`]}),(0,l.jsx)(`p`,{className:`text-gray-600 dark:text-gray-400`,children:`Cálculos de juros, empréstimos, impostos e investimentos.`})]}),(0,l.jsxs)(`div`,{className:`card p-6 space-y-6`,children:[(0,l.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:[{id:`simple`,label:`Simples`,class:`btn-primary`},{id:`compound`,label:`Composto`,class:`btn-outline`},{id:`loan`,label:`Empréstimo`,class:`btn-outline`},{id:`interest`,label:`Juros`,class:`btn-outline`},{id:`tax`,label:`Imposto`,class:`btn-outline`}].map(t=>(0,l.jsx)(`button`,{onClick:()=>{n(t.id),x()},className:`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${e===t.id?`bg-primary-500 text-white`:`bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700`}`,children:t.label},t.id))}),(0,l.jsx)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4`,children:[{id:`principal`,label:`Valor Principal`,type:`text`,placeholder:`Ex: 1000`},{id:`rate`,label:`Taxa (%)`,type:`number`,placeholder:`Ex: 5`},{id:`years`,label:`Anos`,type:`number`,placeholder:`Ex: 3`},{id:`years2`,label:`Capitalizações/ano`,type:`number`,placeholder:`Ex: 12`},{id:`years3`,label:`Anos (2)`,type:`number`,placeholder:`Ex: 5`},{id:`taxRate`,label:`Alíquota (%)`,type:`number`,placeholder:`Ex: 15`},{id:`taxAmount`,label:`Imposto`,type:`text`,placeholder:`Preenchido automaticamente`},{id:`rate2`,label:`Taxa (%)`,type:`number`,placeholder:`Ex: 7`},{id:`years2`,label:`Anos (2)`,type:`number`,placeholder:`Ex: 5`}].map(e=>(0,l.jsxs)(`div`,{className:`mb-4`,children:[(0,l.jsx)(`label`,{className:`block text-sm font-medium mb-1`,children:e.label}),(0,l.jsx)(`input`,{type:e.type===`number`?`number`:`text`,value:o[e.id],onChange:t=>{let n=t.target.value===``?``:e.type===`number`?Math.max(0,parseFloat(t.target.value)):t.target.value;u(t=>({...t,[e.id]:n}))},placeholder:e.placeholder,className:`input border rounded px-3 py-1 text-sm w-full`}),e.id===`taxAmount`&&(0,l.jsx)(`p`,{className:`text-xs text-gray-500 dark:text-gray-400 mt-1`,children:`Calculado automaticamente com base em renda e alíquota`})]},e.id))}),(0,l.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,l.jsxs)(`button`,{onClick:v,className:`btn-primary`,children:[(0,l.jsx)(s,{className:`mr-2`,size:16}),` Calcular`]}),(0,l.jsxs)(`button`,{onClick:x,className:`btn-outline`,children:[(0,l.jsx)(i,{className:`mr-2`,size:16}),` Limpar`]})]}),p&&(0,l.jsx)(`div`,{className:`p-3 bg-red-100 text-red-800 rounded text-sm`,children:p}),d&&(0,l.jsxs)(`div`,{className:`space-y-4`,children:[(0,l.jsx)(`label`,{className:`block text-sm font-medium mb-2`,children:`Resultado`}),(0,l.jsxs)(`div`,{className:`relative`,children:[(0,l.jsx)(`textarea`,{value:d,readOnly:!0,rows:e===`simple`?12:24,className:`input text-sm font-mono pr-12`}),(0,l.jsx)(`button`,{onClick:y,className:`absolute right-3 top-3 text-gray-500 hover:text-primary-500`,children:h?(0,l.jsx)(r,{className:`w-5 h-5`}):(0,l.jsx)(a,{className:`w-5 h-5`})})]}),(0,l.jsx)(`div`,{className:`flex gap-2`,children:(0,l.jsxs)(`button`,{onClick:b,className:`btn-outline`,children:[(0,l.jsx)(t,{className:`mr-2`,size:16}),` Baixar .txt`]})})]}),(0,l.jsxs)(`div`,{className:`p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-sm text-gray-600 dark:text-gray-400`,children:[(0,l.jsx)(`strong`,{children:`Exemplos:`}),(0,l.jsx)(`br`,{}),`Simples: 1000 + 5% por 3 anos → Juros: R$ 150,00 | Total: R$ 1150,00`,(0,l.jsx)(`br`,{}),`Composto: 1000 + 5% ao ano, capitalizado mensalmente por 3 anos → Total: R$ 1161,61`,(0,l.jsx)(`br`,{}),`Empréstimo: 5000 + 12% por 4 anos → Pagamento: R$ 1305,38/mês | Juros: R$ 2882,40`,(0,l.jsx)(`br`,{}),`Imposto: 5000 + 15% → Imposto: R$ 750,00 | Líquida: R$ 4250,00`]})]})]})};export{u as CalculatorFinancial,u as default};
//# sourceMappingURL=CalculatorFinancial-DM8FLWiv.js.map