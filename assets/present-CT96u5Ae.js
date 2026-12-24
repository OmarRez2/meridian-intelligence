/* empty css            */import{D as e,Dt as t,G as n,K as r,L as i,X as a,_t as o,ct as s,dt as c,ft as l,gt as u,h as d,it as f,lt as p,ot as m,pt as h,rt as g,ut as _,wt as v,xt as y}from"./index-CDe-WMz_.js";import{t as b}from"./analysis-BVyueTt4.js";import{t as x}from"./journey-C8CNjXd1.js";import{t as S}from"./findings-DufFlwtD.js";import{n as C,t as w}from"./datastate-CXsIqBp6.js";import{a as T,r as E,t as D}from"./kit-B2a4mebU.js";import{a as O,s as k,t as A}from"./lab-BXdEjpxJ.js";import{a as j,c as M,d as N,i as P,l as F,s as I,u as L}from"./lab-CV81mxiX.js";import{a as R,c as z,g as B,t as V}from"./sim-maO3IBTu.js";var H=`/meridian-intelligence/`,U=()=>_.rtl?-1:1,W=e=>({draw:1,lines:1,warp:0,fade:1,shiftY:0,stars:1,focus:0,...e,plateX:(e.plateX??0)*U()});function G(t,i,f,g,_){let v=a.find(e=>e.leader),b=(e,t,n=``)=>`<div class="pk"><p class="pk-v num">${e}</p><p class="pk-l">${t}</p>${n?`<p class="pk-n">${n}</p>`:``}</div>`,C=e=>()=>i&&f?e():g;return[{id:`title`,kicker:()=>m(`DEPI Graduation Project`,`مشروع تخرج DEPI`),rig:W({p:0,dist:25,elev:.42,azim:0,lookY:1.2,plateX:6.2}),html:()=>`
        <h1 class="display ps-title" dir="ltr">WWI Supply Chain<br/><em>Intelligence</em></h1>
        <p class="ps-lede">${m(`Reconciling the sales, purchasing and inventory records of a wholesale business into one analytical model, a Power BI report and evidence-backed recommendations.`,`توحيد سجلات المبيعات والمشتريات والمخزون لشركة جملة في نموذج تحليلي واحد، وتقرير Power BI، وتوصيات مدعومة بالأدلة.`)}</p>
        <p class="ps-meta">${m(`Professional Data Analyst track`,`مسار محلل البيانات المحترف`)} · ${m(`Team leader`,`قائد الفريق`)}: ${r(y(v.name))}</p>`},{id:`problem`,kicker:()=>m(`The business problem`,`مشكلة العمل`),rig:W({p:0,dist:21.5,elev:.3,azim:-.22,lookY:4.2,plateX:8.6}),html:()=>`
        <h2 class="display ps-h">${m(`One company, three ledgers that do not line up.`,`شركة واحدة، وثلاثة سجلات لا تتطابق.`)}</h2>
        <ul class="ps-points">
          <li><b>${m(`Different grains`,`مستويات تفصيل مختلفة`)}</b> ${m(`order line, invoice line, purchase-order line, stock transaction`,`سطر الطلب، وسطر الفاتورة، وسطر أمر الشراء، ومعاملة المخزون`)}</li>
          <li><b>${m(`Different units`,`وحدات مختلفة`)}</b> ${m(`single items for sales, outer packs for purchasing`,`قطع مفردة للمبيعات، وعبوات خارجية للمشتريات`)}</li>
          <li><b>${m(`Different dates`,`تواريخ مختلفة`)}</b> ${m(`ordered, invoiced, expected, received`,`الطلب، والفوترة، والتوقع، والاستلام`)}</li>
        </ul>
        <p class="ps-lede">${m(`Management could not follow demand from order to pick to invoice, or see the products, suppliers and stock behind the results.`,`لم تستطع الإدارة تتبّع الطلب من الطلبية إلى التجهيز إلى الفاتورة، ولا رؤية المنتجات والموردين والمخزون وراء النتائج.`)}</p>`},{id:`data`,kicker:()=>m(`The data`,`البيانات`),rig:W({p:1,dist:23.5,elev:.8,azim:-.42,lookY:.4,plateX:7.2}),html:C(()=>`
        <h2 class="display ps-h">${m(`${i.months.length} months of a wholesale business.`,`${i.months.length} شهرًا من عمل شركة جملة.`)}</h2>
        <div class="pk-grid">
          ${b(c(f.totals.customers),m(`customers in five segments`,`عميلًا في خمس شرائح`))}
          ${b(c(f.totals.items),m(`stock items`,`صنفًا في المخزون`))}
          ${b(c(f.totals.orders),m(`customer orders`,`طلبًا من العملاء`))}
          ${b(c(i.purchaseOrders.length),m(`purchase orders`,`أمر شراء`))}
        </div>
        <p class="ps-note">${w(t)} ${p(i.provenance.coverage.from)} – ${p(i.provenance.coverage.to)}</p>`)},{id:`method`,kicker:()=>m(`Method`,`المنهجية`),rig:W({p:2,dist:27,elev:.1,azim:.18,lookY:3.6,plateX:7.4}),html:()=>`
        <h2 class="display ps-h">${m(`Seven stages, source to recommendation.`,`سبع مراحل، من المصدر إلى التوصية.`)}</h2>
        <ol class="ps-stages">${x.map((e,t)=>`<li><span class="num">${t+1}</span><b>${y(e.title)}</b>${n(e.state)}</li>`).join(``)}</ol>`},{id:`engineering`,kicker:()=>m(`Engineering`,`الهندسة`),rig:W({p:2,dist:17,elev:1.2,azim:.4,lookY:8.4,plateX:7.4,focus:1}),html:()=>`
        <h2 class="display ps-h">${m(`Layers, a star schema, and proof.`,`طبقات، ومخطط نجمي، وإثبات.`)}</h2>
        <ol class="ps-layers">
          <li><span class="num">48</span>${m(`Bronze tables`,`جدولًا برونزيًا`)}</li>
          <li><span class="num">31</span>${m(`Silver tables, 14 Python cleaners`,`جدولًا فضيًا، 14 مكوّن تنظيف`)}</li>
          <li><span class="num">18</span>${m(`Gold views`,`عرضًا ذهبيًا`)}</li>
          <li><span class="num">71</span>${m(`DAX measures on 6 fact tables`,`مقياس DAX على 6 جداول حقائق`)}</li>
        </ol>
        <div class="pk-grid pk-tests">
          ${b(`213/213`,m(`measure checks`,`فحصًا للمقاييس`))}
          ${b(`7/7`,m(`measures match the source files`,`مقاييس تطابق ملفات المصدر`))}
          ${b(`4/4`,m(`integrity tests`,`اختبارات سلامة`))}
          ${b(`12`,m(`source reconciliations`,`مطابقة مع المصدر`))}
        </div>
        <p class="ps-note">${n(`pending`,m(`From project files; team approval pending`,`من ملفات المشروع؛ الاعتماد بانتظار الفريق`))}</p>`},{id:`kpis`,kicker:()=>m(`The numbers`,`الأرقام`),rig:W({p:3,dist:26,elev:.55,azim:.55,lookY:2,plateX:7.4}),html:C(()=>`
        <h2 class="display ps-h">${m(`Reconciled to the cent.`,`مطابقة حتى آخر سنت.`)}</h2>
        <div class="pk-grid">
          ${b(l(f.totals.revenue),m(`net revenue`,`صافي الإيرادات`))}
          ${b(u(f.totals.margin),m(`recorded gross margin`,`الهامش الإجمالي المسجَّل`))}
          ${b(u(f.totals.fill,2),m(`unit fill rate`,`معدل تلبية الوحدات`))}
          ${b(u(f.totals.onTime,2),m(`on-time delivery`,`التسليم في الموعد`))}
        </div>
        <div class="ps-chart" data-chart="rev"></div>
        <p class="ps-note">${m(`Every figure is recomputed from the source exports and matches the team’s 13 SQL benchmarks exactly.`,`كل رقم مُعاد حسابه من مستخرجات المصدر ومطابق تمامًا لمعايير الفريق الثلاثة عشر المحسوبة بـ SQL.`)}</p>`),after:t=>{let n=t.querySelector(`[data-chart=rev]`);if(!n||!i)return;let r=new E(n);_.push(r);let a=i,o=e=>a.months.map(t=>e(a.facts.filter(e=>e.mi===t.i)));r.update({labels:i.months.map(e=>h(e.y,e.m)),ticks:i.months.filter(e=>e.m===0).map(e=>({i:e.i,text:String(e.y)})),format:l,series:[{key:`r`,name:m(`Net revenue`,`صافي الإيرادات`),color:`var(--glacier)`,fill:!0,values:o(e)},{key:`p`,name:m(`Recorded gross profit`,`الربح الإجمالي المسجَّل`),color:`var(--brass)`,values:o(d)}]})}},{id:`explore`,kicker:()=>m(`Live analytics`,`تحليلات حية`),rig:W({p:3,dist:38,elev:1.02,azim:.9,lookY:0,plateX:7,lines:.45}),html:C(()=>`
        <h2 class="display ps-h">${m(`Ask the data directly.`,`اسأل البيانات مباشرة.`)}</h2>
        <p class="ps-lede">${m(`Select a segment to redraw its monthly revenue. The same engine drives the Observatory.`,`اختر شريحة لإعادة رسم إيراداتها الشهرية. وهو المحرك نفسه الذي يشغّل المرصد.`)}</p>
        <div class="ps-explore"><div class="ps-bars"></div><div class="ps-chart" data-chart="seg"></div></div>`),after:t=>{if(!i||!f)return;let n=t.querySelector(`[data-chart=seg]`),r=t.querySelector(`.ps-bars`),a=new E(n);_.push(a);let s=null,c=i.months.filter(e=>e.m===0).map(e=>({i:e.i,text:String(e.y)})),u=()=>{let t=i.facts.filter(e=>s===null||e.t===s);a.update({labels:i.months.map(e=>h(e.y,e.m)),ticks:c,format:l,series:[{key:`s`,name:s===null?m(`All segments`,`كل الشرائح`):o(i.territories[s]),color:`var(--glacier)`,fill:!0,values:i.months.map(n=>e(t.filter(e=>e.mi===n.i)))}]}),d.update(f.segments.map(e=>({key:e.t,label:o(e.label),value:e.revenue})),s)},d=new D(r,{color:`var(--glacier)`,format:l,onPick:e=>{s=s===e?null:e,u()}});u()}},{id:`team-findings`,kicker:()=>m(`The team’s findings`,`نتائج الفريق`),rig:W({p:3,dist:26,elev:.55,azim:.2,lookY:2,plateX:7.4}),html:()=>`
        <h2 class="display ps-h">${m(`Four decisions the data supports.`,`أربعة قرارات تدعمها البيانات.`)}</h2>
        <ol class="ps-findings">${S.slice(0,4).map(e=>{let t=f&&i?.provenance.status!==`synthetic`?e.recheck(f):null,n=t?Math.abs(t.got-t.expected)<=(t.unit===`pct`?5e-5:t.unit===`money`?.005:0):null;return`<li><span class="num">${e.rank}</span><div><b>${y(e.question)}</b><p>${y(e.finding)}</p>${n===null?``:`<span class="tf-check ${n?`is-ok`:`is-off`}">${n?`✓`:`≠`} ${n?m(`Website recheck matches`,`إعادة التحقق في الموقع مطابقة`):m(`Website recheck differs`,`إعادة التحقق في الموقع مختلفة`)}</span>`}</div></li>`}).join(``)}</ol>
        <p class="ps-note">${n(`pending`,m(`Team finding · approval pending`,`نتيجة الفريق · بانتظار الاعتماد`))}</p>`},{id:`web-findings`,kicker:()=>m(`Beyond the brief`,`أبعد من الموجز`),rig:W({p:1,dist:30,elev:.9,azim:-.3,lookY:.4,plateX:7.2}),html:C(()=>{let e=f.demand,t=f.inventory,r=f.purchasing,a=e.families[0],o=e.families[1];return`
        <h2 class="display ps-h">${m(`Stock sits where demand is already met.`,`المخزون يتكدس حيث يُلبّى الطلب أصلًا.`)}</h2>
        <div class="pk-grid">
          ${a?b(u(a.share+(o?.share??0),0),m(`of unpicked units are in ${s(i.categories[a.c])}${o?` and ${s(i.categories[o.c])}`:``}`,`من الوحدات غير المجهَّزة في ${s(i.categories[a.c])}${o?` و${s(i.categories[o.c])}`:``}`)):``}
          ${t.shortest?b(m(`${c(t.shortest.cover)} mo`,`${c(t.shortest.cover)} شهرًا`),m(`median cover in ${s(i.categories[t.shortest.c])}, the family that runs short`,`وسيط التغطية في ${s(i.categories[t.shortest.c])}، العائلة التي تعاني النقص`)):``}
          ${t.longest?b(m(`${c(t.longest.cover)} mo`,`${c(t.longest.cover)} شهرًا`),m(`median cover in ${s(i.categories[t.longest.c])}`,`وسيط التغطية في ${s(i.categories[t.longest.c])}`)):``}
          ${r.growth?b(`${r.growth.toFixed(1)}×`,m(`growth in purchase-order value, ${r.years[0].year}–${r.years[r.years.length-1].year}`,`نمو قيمة أوامر الشراء، ${r.years[0].year}–${r.years[r.years.length-1].year}`)):``}
        </div>
        <p class="ps-note">${i.provenance.status===`synthetic`?n(`synthetic`):n(`unverified`,m(`Website analysis · not reviewed by the team`,`تحليل الموقع · لم يراجعه الفريق`))}</p>`})},{id:`lab-profit`,kicker:()=>m(`Analytics Lab · Profit`,`مختبر التحليلات · الربحية`),rig:W({p:3,dist:40,elev:1.1,azim:-.6,lookY:1.4,plateX:7.2,lines:.5}),html:C(()=>{let e=j(i,`revenue`),t=F(i),[r]=t.patterns,a=e.rows.filter(e=>e.cls===`A`&&!e.highMargin).length,o=e.rows.filter(e=>e.cls===`A`).length;return`
        <h2 class="display ps-h">${m(`Profit is concentrated, and the losses are not random.`,`الربح متركّز، والخسائر ليست عشوائية.`)}</h2>
        <div class="pk-grid">
          ${b(u(e.pareto.share),m(`of revenue from the top 20% of items (${c(e.pareto.items)} of ${c(e.rows.length)})`,`من الإيرادات من أعلى 20٪ من الأصناف (${c(e.pareto.items)} من ${c(e.rows.length)})`))}
          ${b(`${c(a)}/${c(o)}`,m(`class-A items earn below the median margin`,`من أصناف الفئة A هامشها دون الوسيط`))}
          ${b(u(r.lineShare),m(`of the ${c(t.total.lines)} loss-making lines are on ${c(r.items)} items priced below cost`,`من ${c(t.total.lines)} سطرًا خاسرًا تقع على ${c(r.items)} أصناف سعرها دون التكلفة`),t.k80Structural?m(`They are also the fewest items that pass 80% of loss lines.`,`وهي أيضًا أقل عدد من الأصناف يتجاوز 80٪ من الأسطر الخاسرة.`):``)}
          ${b(`${c(t.activeMonths)}/${c(t.months)}`,m(`months with loss-making lines`,`شهرًا فيها أسطر خاسرة`))}
        </div>
        <div class="ps-lab-chart" data-chart="pulse"></div>
        <p class="ps-note">${n(`unverified`,m(`Website analysis · not reviewed by the team`,`تحليل الموقع · لم يراجعه الفريق`))} <a class="text-link" href="#/lab">${m(`Open the Analytics Lab`,`افتح مختبر التحليلات`)}</a></p>`}),after:e=>{if(!i)return;let t=F(i),n=new O(e.querySelector(`[data-chart=pulse]`),l);_.push(n),n.update(t.byMonth.map(e=>({y:i.months[e.mi].y,m:i.months[e.mi].m,lines:e.lines,loss:e.loss})))}},{id:`lab-supply`,kicker:()=>m(`Analytics Lab · Supply and stock`,`مختبر التحليلات · التوريد والمخزون`),rig:W({p:0,dist:40,elev:.95,azim:-.5,lookY:3,plateX:7,lines:.5}),html:C(()=>{let e=N(i),t=M(i),r=L(i,12);return`
        <h2 class="display ps-h">${m(`Manage dependence and stock, not punctuality.`,`أدِر الاعتماد والمخزون، لا الالتزام بالمواعيد.`)}</h2>
        <div class="ps-explore">
          <div class="ps-lab-ring" data-chart="ring"></div>
          <div class="pk-grid ps-lab-k">
            ${b(`${c(e.singleSourced.length)}/${c(e.families.length)}`,m(`product families with a single supplier`,`عائلات منتجات لها مورد واحد`))}
            ${b(e.hhi.spend.toFixed(2),m(`spend concentration (HHI), descriptive only`,`تركّز الإنفاق (HHI)، وصفي فقط`),m(`Lead times ${c(e.lead.min)}–${c(e.lead.max)} days, all on time: nothing to rank.`,`مدد التوريد ${c(e.lead.min)}–${c(e.lead.max)} أيام، وكلها في موعدها: لا شيء للترتيب.`))}
            ${b(u(t.rate),m(`of ordered units never picked, rising each complete year`,`من الوحدات المطلوبة لم تُجهَّز، وتزداد كل سنة كاملة`))}
            ${b(m(`${c(r.cover.median)} mo`,`${c(r.cover.median)} شهرًا`),m(`median stock cover per item`,`وسيط تغطية المخزون للصنف`),m(`${u(r.excessShare)} of stock value sits beyond 12 months.`,`${u(r.excessShare)} من قيمة المخزون تتجاوز 12 شهرًا.`))}
          </div>
        </div>
        <p class="ps-note">${n(`unverified`,m(`Website analysis · not reviewed by the team`,`تحليل الموقع · لم يراجعه الفريق`))} <a class="text-link" href="#/lab">${m(`Open the Analytics Lab`,`افتح مختبر التحليلات`)}</a></p>`}),after:e=>{if(!i)return;let t=N(i);k(e.querySelector(`[data-chart=ring]`),t.rows.filter(e=>e.spend>0).map(e=>({label:e.label,share:e.spendShare,pos:e.pos,group:e.group})),t.hhi.spend,P)}},{id:`lab-forecast`,kicker:()=>m(`Analytics Lab · Forecast check`,`مختبر التحليلات · فحص التوقّع`),rig:W({p:3,dist:44,elev:1.15,azim:.2,lookY:1,plateX:7,lines:.4}),html:C(()=>{let e=I(i),[t,r]=e.horizons;if(!t.n||!t.best)return g;let a=e=>e.models.find(e=>e.model===`naive`);return`
        <h2 class="display ps-h">${e.skilful?m(`One simple rule beat “last month” at every horizon.`,`قاعدة بسيطة واحدة تفوّقت على «الشهر السابق» في كل أفق.`):m(`No simple rule beat “last month” at every horizon.`,`لم تتفوّق أي قاعدة بسيطة على «الشهر السابق» في كل أفق.`)}</h2>
        <div class="pk-grid">
          ${b(u(t.best.mape),m(`average miss one month ahead (best rule), against ${u(a(t).mape)} for “last month”`,`متوسط الفارق لشهر واحد (أفضل قاعدة)، مقابل ${u(a(t).mape)} لـ«الشهر السابق»`))}
          ${b(u((r.best??a(r)).mape),r.beatsNaive?m(`average miss three months ahead (best rule)`,`متوسط الفارق لثلاثة أشهر (أفضل قاعدة)`):m(`average miss three months ahead; nothing beat “last month”`,`متوسط الفارق لثلاثة أشهر؛ لم يتفوّق شيء على «الشهر السابق»`))}
          ${b(`<bdi dir="ltr">${c(r.n)}–${c(t.n)}</bdi>`,m(`past months scored, each forecast from earlier data only`,`شهرًا سابقًا مُقيَّمًا، كل توقّع من بيانات أسبق فقط`))}
          ${b(m(`None`,`لا يوجد`),m(`forward forecast published`,`توقّع مستقبلي منشور`),m(`A historical miss is not a prediction interval.`,`الفارق التاريخي ليس فترة تنبؤ.`))}
        </div>
        <div class="ps-lab-chart" data-chart="backtest"></div>
        <p class="ps-note">${n(`unverified`,m(`Methodology demo · historical backtest, not a forecast`,`عرض منهجي · اختبار رجعي تاريخي، لا توقّع`))} <a class="text-link" href="#/lab">${m(`Open the Analytics Lab`,`افتح مختبر التحليلات`)}</a></p>`}),after:e=>{if(!i)return;let t=I(i),n=t.horizons[0].best,r=e.querySelector(`[data-chart=backtest]`);if(!r||!n)return;let a={naive:m(`Last month`,`الشهر السابق`),seasonal:m(`Same month last year`,`الشهر نفسه من العام السابق`),avg3:m(`3-month average`,`متوسط 3 أشهر`),avg12:m(`12-month average`,`متوسط 12 شهرًا`)},o=new A(r,!0);_.push(o),o.update({months:i.months,actual:t.series.map(e=>e.value),warmup:t.warmup,points:n.points,model:a[n.model],h:1,fmt:l})}},{id:`sim-price`,kicker:()=>m(`Decision Simulator · Price`,`محاكي القرار · السعر`),rig:W({p:3,dist:38,elev:.85,azim:-1.4,lookY:1.5,plateX:7,lines:.5}),html:C(()=>{let e=.05,t={kind:`all`},r=z(i,t,e);if(r.kind!==`floor`)return g;let a=B(i,{...R,price:{scope:t,change:e}});return`
        <h2 class="display ps-h">${m(`A ${u(e,0)} price rise pays, unless volume falls by more than ${u(-r.volumeChange)}.`,`رفع الأسعار ${u(e,0)} مُجدٍ، ما لم تنخفض الكمية بأكثر من ${u(-r.volumeChange)}.`)}</h2>
        <div class="pk-grid">
          ${b(`+${l(a.delta)}`,m(`gross profit at recorded volume: arithmetic, no assumption`,`إجمالي الربح عند الكمية المسجّلة: حساب بلا افتراض`))}
          ${b(u(-r.volumeChange),m(`volume it could lose before profit falls below recorded`,`الكمية التي يمكن فقدها قبل أن ينخفض الربح عن المسجَّل`))}
          ${b(`<bdi dir="ltr">${(r.elasticity??0).toFixed(2).replace(`-`,`−`)}</bdi>`,m(`break-even elasticity: customers would have to be more price-sensitive than this`,`مرونة التعادل: يجب أن يكون العملاء أشد حساسية للسعر من ذلك`))}
          <div class="pk ps-sim-pick">
            <p class="pk-l" id="ps-sim-lab">${m(`Assume a volume response`,`افترض استجابة للكمية`)}</p>
            <div class="ps-sim-opts" role="radiogroup" aria-labelledby="ps-sim-lab">
              ${[0,-1,-2,-3].map(e=>`<label><input type="radio" name="ps-sim-e" value="${e}"${e===0?` checked`:``}><span class="num" dir="ltr">${e===0?`0`:`−${-e}`}</span></label>`).join(``)}
            </div>
            <p class="pk-n" data-ps-sim-out aria-live="polite"></p>
          </div>
        </div>
        <div class="ps-lab-chart ps-sim-bridge" data-chart="bridge"></div>
        <p class="ps-note">${n(`unverified`,m(`Scenario arithmetic · not a forecast, not a causal estimate`,`حساب سيناريو · لا توقّع ولا تقدير سببي`))} <a class="text-link" href="#/simulator?p=0.05&amp;ps=a" data-ps-sim-link>${m(`Open this scenario in the Simulator`,`افتح هذا السيناريو في المحاكي`)}</a></p>`}),after:e=>{if(!i)return;let t=e.querySelector(`[data-chart=bridge]`);if(!t)return;let n=new V(t);_.push(n);let a=t=>{let a=B(i,{...R,price:{scope:{kind:`all`},change:.05},elasticity:t}),o=e=>a.steps.find(t=>t.key===e).delta;n.update(a.baseline.profit,[{key:`price`,label:m(`Price +5%`,`السعر ‎+5%`),short:m(`Price`,`السعر`),basis:`decision`,delta:o(`price`)},{key:`volume`,label:m(`Volume response`,`استجابة الكمية`),short:m(`Volume`,`الكمية`),basis:`assumed`,delta:o(`volume`)},{key:`end`,label:m(`Scenario`,`السيناريو`),basis:`total`,delta:0}]);let s=e.querySelector(`[data-ps-sim-out]`),c=a.delta,d=c>=0?`+`:`−⁠`,f=`<bdi dir="ltr">−${-t}</bdi>`,p=`<bdi>${r(d+l(Math.abs(c)))}</bdi>`;s.innerHTML=t===0?m(`Volume unchanged (an assumption): ${p}. Nothing here says customers would behave this way.`,`الكمية ثابتة (افتراض): ${p}. ولا شيء هنا يقول إن العملاء سيتصرفون هكذا.`):m(`At an assumed elasticity of ${f}: ${p} vs recorded; ${u(a.load.share,0)} of the movement rests on the assumption.`,`عند مرونة مفترضة ${f}: ${p} مقابل المسجَّل؛ و${u(a.load.share,0)} من الحركة يستند إلى الافتراض.`),e.querySelector(`[data-ps-sim-link]`).href=`#/simulator?p=0.05&ps=a${t?`&e=${t}`:``}`};e.querySelector(`.ps-sim-opts`).addEventListener(`change`,e=>a(Number(e.target.value))),a(0)}},{id:`recs`,kicker:()=>m(`Recommendations`,`التوصيات`),rig:W({p:0,dist:30,elev:.5,azim:.4,lookY:3,plateX:7}),html:()=>`
        <h2 class="display ps-h">${m(`What to do on Monday.`,`ما يجب فعله صباح الاثنين.`)}</h2>
        <ol class="ps-recs">
          <li><b>${m(`Sales`,`المبيعات`)}</b> ${m(`Verify cost and price on the four loss-making zombie-mask sizes; reprice or delist.`,`التحقق من تكلفة وسعر مقاسات قناع الزومبي الأربعة الخاسرة؛ ثم إعادة التسعير أو السحب.`)}</li>
          <li><b>${m(`Inventory`,`المخزون`)}</b> ${m(`Review replenishment for the short apparel sizes and packaging consumables first.`,`مراجعة إعادة التموين لمقاسات الملابس الناقصة ومستهلكات التغليف أولًا.`)}</li>
          <li><b>${m(`Purchasing`,`المشتريات`)}</b> ${m(`Reconcile purchase-order value with supplier invoices, and close the 25,949 open outers with Fabrikam and Litware.`,`مطابقة قيمة أوامر الشراء مع فواتير الموردين، وإغلاق 25,949 عبوة مفتوحة مع Fabrikam وLitware.`)}</li>
          <li><b>${m(`Operations`,`العمليات`)}</b> ${m(`Track the backorder rate monthly as a service KPI.`,`متابعة معدل التأجيل شهريًا مؤشرًا للخدمة.`)}</li>
        </ol>
        <p class="ps-note">${n(`pending`,m(`For the team’s review`,`لمراجعة الفريق`))}</p>`},{id:`team`,kicker:()=>m(`The team`,`الفريق`),rig:W({p:0,dist:34,elev:.75,azim:.6,lookY:4,plateX:6}),html:()=>`
        <h2 class="display ps-h">${m(`One team, one instrument.`,`فريق واحد، آلة واحدة.`)}</h2>
        <ul class="ps-team">${a.map(e=>`<li class="${e.leader?`is-lead`:``}">${e.portrait?`<img src="${H}team/${e.portrait}.webp" alt="" width="96" height="96" loading="lazy">`:`<span class="ps-mono" aria-hidden="true">${r(y(e.name).split(/\s+/).slice(0,2).map(e=>[...e][0]).join(m(``,` `)))}</span>`}<b>${r(y(e.name))}</b><span>${e.leader?`${m(`Team leader`,`قائد الفريق`)} · `:``}${y(e.role)}</span></li>`).join(``)}</ul>`},{id:`close`,kicker:()=>m(`Thank you`,`شكرًا لكم`),rig:W({p:0,dist:44,elev:1.05,azim:.3,lookY:0,plateX:0,stars:1}),html:()=>`
        <h2 class="display ps-title ps-close">${m(`Questions?`,`أسئلتكم؟`)}</h2>
        <div class="ps-status">
          <p>${n(`completed`)} ${m(`Warehouse, model, report and reconciliation built and tested.`,`المستودع والنموذج والتقرير والمطابقة: بُنيت واختُبرت.`)}</p>
          <p>${n(`progress`)} ${m(`A recorded test of every navigation button; team approval of scope and model.`,`اختبار مسجَّل لكل زر تنقل؛ واعتماد الفريق للنطاق والنموذج.`)}</p>
        </div>
        <p class="ps-meta">WWI Supply Chain Intelligence · ${m(`DEPI Graduation Project`,`مشروع تخرج DEPI`)}</p>`}]}var K={cleanup:[],async mount(e){let n=await i(),r=n.state===`ready`?n.dataset:null,a=r?b(r):null,o=[],s=G(n,r,a,n.state===`ready`?``:C(n,`/present`,{compact:!0,headingId:`ps-ds`}),o),c=new URLSearchParams(location.hash.split(`?`)[1]??``),l=Math.min(s.length-1,Math.max(0,Number(c.get(`s`)??1)-1||0));document.body.classList.add(`presenting`),e.innerHTML=`
    <div class="present" role="region" aria-roledescription="${m(`presentation`,`عرض تقديمي`)}" aria-label="${m(`Presentation mode`,`وضع العرض التقديمي`)}">
      <div class="ps-stage">
        <section class="ps-slide" aria-roledescription="${m(`slide`,`شريحة`)}" aria-live="polite"></section>
      </div>
      <nav class="ps-bar" aria-label="${m(`Presentation controls`,`أدوات التحكم في العرض`)}">
        <a class="ps-exit" href="#/">${m(`Exit`,`خروج`)}</a>
        <div class="ps-progress" aria-hidden="true"><span></span></div>
        <p class="ps-count num" aria-live="off"></p>
        <button class="ps-btn ps-prev" type="button">${m(`Previous`,`السابق`)}</button>
        <button class="ps-btn ps-next" type="button">${m(`Next`,`التالي`)}</button>
        <button class="ps-btn ps-lang" type="button" lang="${_.rtl?`en`:`ar`}">${_.rtl?`English`:`العربية`}</button>
        <button class="ps-btn ps-full" type="button" aria-pressed="false">${m(`Full screen`,`ملء الشاشة`)}</button>
      </nav>
      <p class="sr-only">${m(`Use the arrow keys or Space to move between slides, F for full screen, and Escape to leave.`,`استخدم مفاتيح الأسهم أو المسافة للتنقل بين الشرائح، وF لملء الشاشة، وEscape للخروج.`)}</p>
    </div>`;let u=e.querySelector(`.ps-slide`),d=e.querySelector(`.ps-count`),p=e.querySelector(`.ps-progress span`),h=e.querySelector(`.ps-prev`),y=e.querySelector(`.ps-next`),x=()=>v.still,S=e=>{o.splice(0).forEach(e=>e.destroy()),T(null);let t=s[e];u.dataset.slide=t.id,u.setAttribute(`aria-label`,m(`Slide ${e+1} of ${s.length}: ${t.kicker()}`,`الشريحة ${e+1} من ${s.length}: ${t.kicker()}`)),u.innerHTML=`<p class="ps-kicker"><span class="num">${String(e+1).padStart(2,`0`)}</span> ${t.kicker()}</p>${t.html()}`,t.after?.(u),d.textContent=`${e+1} / ${s.length}`,p.style.transform=`scaleX(${(e+1)/s.length})`,h.disabled=e===0,y.disabled=e===s.length-1,history.replaceState(null,``,`#/present?${new URLSearchParams({...Object.fromEntries(new URLSearchParams(location.hash.split(`?`)[1]??``)),s:String(e+1)}).toString()}`)},w=async(e,n=!1)=>{if(e=Math.max(0,Math.min(s.length-1,e)),e===l&&!n)return;let r=e>l?1:-1;l=e;let i=f.sky;i&&(i.ambient=!1,g(s[e].rig,n||x())),n||x()?S(e):(await t.to(u,{opacity:0,x:-24*r*U(),duration:.28,ease:`power2.in`}),S(e),t.fromTo(u,{opacity:0,x:24*r*U()},{opacity:1,x:0,duration:.6,ease:`expo.out`,clearProps:`transform`}),t.fromTo(u.querySelectorAll(`.ps-h, .ps-title, .pk, .ps-points li, .ps-stages li, .ps-layers li, .ps-findings li, .ps-recs li, .ps-team li`),{opacity:0,y:12},{opacity:1,y:0,duration:.7,stagger:.05,ease:`expo.out`,delay:.1,clearProps:`transform`}))},E=()=>_.rtl?`ArrowLeft`:`ArrowRight`,D=()=>_.rtl?`ArrowRight`:`ArrowLeft`,O=e=>{let t=e.target;t.closest(`input, select, textarea, .barlist, svg.trend, .bridge-svg`)||(e.key===E()||e.key===`PageDown`||e.key===` `&&t.tagName!==`BUTTON`&&t.tagName!==`A`?(e.preventDefault(),w(l+1)):e.key===D()||e.key===`PageUp`?(e.preventDefault(),w(l-1)):e.key===`Home`?(e.preventDefault(),w(0)):e.key===`End`?(e.preventDefault(),w(s.length-1)):e.key===`f`||e.key===`F`?A():e.key===`Escape`&&!document.fullscreenElement&&(location.hash=`#/`))},k=e.querySelector(`.ps-full`),A=()=>{document.fullscreenElement?document.exitFullscreen?.().catch(()=>void 0):document.documentElement.requestFullscreen?.().catch(()=>void 0)},j=()=>k.setAttribute(`aria-pressed`,String(!!document.fullscreenElement)),M=()=>{let e=Number(new URLSearchParams(location.hash.split(`?`)[1]??``).get(`s`));e>=1&&e-1!==l&&w(e-1)};window.addEventListener(`hashchange`,M),document.addEventListener(`keydown`,O),document.addEventListener(`fullscreenchange`,j),h.addEventListener(`click`,()=>w(l-1)),y.addEventListener(`click`,()=>w(l+1)),k.addEventListener(`click`,A),e.querySelector(`.ps-lang`).addEventListener(`click`,()=>document.querySelector(`.lang-toggle`)?.click()),u.addEventListener(`click`,e=>{e.target.closest(`a, button, input, label, select, svg, .barlist, .ps-chart, .ps-sim-pick`)||w(l+1)}),requestAnimationFrame(()=>w(l,!0)),this.cleanup.push(()=>{window.removeEventListener(`hashchange`,M),document.removeEventListener(`keydown`,O),document.removeEventListener(`fullscreenchange`,j),document.body.classList.remove(`presenting`),document.fullscreenElement&&document.exitFullscreen?.().catch(()=>void 0),o.forEach(e=>e.destroy()),T(null),f.sky&&(f.sky.ambient=!0)})},unmount(){this.cleanup.forEach(e=>e()),this.cleanup=[]}};export{K as default};