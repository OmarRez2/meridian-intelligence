import{$ as e,G as t,H as n,K as r,U as i,V as a,W as o,X as s,Z as c,et as l,ot as u,xt as d}from"./index-CDe-WMz_.js";import{t as f}from"./tabs-CCYbcGZq.js";var p=`/meridian-intelligence/`,m=[500,56],h=[[110,214],[305,236],[500,246],[695,236],[890,214]],g=e=>d(e.name).split(/\s+/).slice(0,2).map(e=>[...e][0]).join(u(``,` `));function _(e,t){if(!e.portrait)return`<div class="pt pt-${t} pt-mono" role="img" aria-label="${r(d(e.name))}"><span>${r(g(e))}</span></div>`;let n=t===`lg`?320:200;return`<div class="pt pt-${t}"><picture><source srcset="${p}team/${e.portrait}.webp" type="image/webp"><img src="${p}team/${e.portrait}.jpg" alt="${u(`Portrait of ${r(e.name.en)}`,`صورة ${r(e.name.ar)}`)}" width="${n}" height="${n}" loading="lazy" decoding="async"></picture></div>`}function v(e){if(!e.links.length)return``;let t={linkedin:`LinkedIn`,github:`GitHub`};return`<p class="m-links">${e.links.map(n=>`<a href="${r(n.href)}" rel="noopener noreferrer" target="_blank" aria-label="${r(d(e.name))}: ${t[n.kind]} ${u(`(opens in a new tab)`,`(يُفتح في علامة تبويب جديدة)`)}"><span class="ml-k">${t[n.kind]}</span><span class="ml-arrow" aria-hidden="true">↗</span></a>`).join(``)}</p>`}function y(e){return`
    <p class="m-role">${d(e.role)}</p>
    <p class="m-summary">${d(e.summary)}</p>
    <ul class="m-high">${e.highlights.map(e=>`<li>${d(e)}</li>`).join(``)}</ul>
    <ul class="m-skills" aria-label="${u(`Skills`,`المهارات`)}">${e.skills.map(e=>`<li>${r(d(e))}</li>`).join(``)}</ul>
    ${v(e)}`}var b={cleanup:[],mount(v){let b=s.find(e=>e.leader),x=s.filter(e=>!e.leader);v.innerHTML=`
    <div class="team-page page-pad">
      ${n(`team`,u(`One team, one instrument.`,`فريق واحد، آلة واحدة.`),u(`The people behind our DEPI graduation project, each owning one part of the journey from raw source data to a business recommendation.`,`الفريق وراء مشروع تخرجنا في DEPI، يتولّى كل عضو جزءًا من الرحلة، من بيانات المصدر الخام حتى التوصية للأعمال.`))}

      <section class="section" aria-labelledby="tm-chart">
        <h2 class="sr-only" id="tm-chart">${u(`Team structure`,`هيكل الفريق`)}</h2>
        <svg class="hierarchy" viewBox="0 0 1000 290" role="img" aria-label="${u(`${b.name.en}, team leader, at the top; the workstream leads beneath, each reporting to the team leader.`,`${b.name.ar}، قائد الفريق، في الأعلى؛ وتحته قادة مسارات العمل، ويرفع كلٌّ منهم إلى قائد الفريق.`)}">
          ${h.map(([e,t],n)=>`<path class="h-line" data-m="${n+1}" d="M${m[0]} ${m[1]+22} C ${m[0]} ${(m[1]+t)/2+10}, ${e} ${(m[1]+t)/2-10}, ${e} ${t-16}"/>`).join(``)}
          <g class="h-node h-leader" data-m="0" transform="translate(${m[0]} ${m[1]})"><circle class="halo" r="34"/><circle class="ring" r="20"/><circle class="ring2" r="27"/><circle class="core" r="6"/></g>
          ${h.map(([e,t],n)=>`<g class="h-node" data-m="${n+1}" transform="translate(${e} ${t})"><circle class="halo" r="26"/><circle class="ring" r="14"/><circle class="core" r="4.5"/><text y="40" text-anchor="middle">${r(d(x[n].first))}</text></g>`).join(``)}
        </svg>

        <article class="leader" data-m="0" tabindex="0" aria-labelledby="ld-name">
          ${_(b,`lg`)}
          <div class="ld-text">
            <p class="ld-kicker">${u(`Team leader`,`قائد الفريق`)}</p>
            <h3 class="display" id="ld-name">${r(d(b.name))}</h3>
            ${y(b)}
          </div>
        </article>

        <ul class="members">
          ${x.map((e,t)=>`
          <li class="member" data-m="${t+1}" tabindex="0" aria-labelledby="mb-${e.id}">
            <div class="m-head">
              ${_(e,`md`)}
              <h3 id="mb-${e.id}">${r(d(e.name))}</h3>
            </div>
            <div class="m-text">${y(e)}</div>
          </li>`).join(``)}
        </ul>
      </section>

      <section class="section sec-grid" aria-labelledby="tm-work">
        <div class="sec-aside">
          <h2 class="sec-title" id="tm-work">${u(`Who led what`,`من قاد ماذا`)}</h2>
          <p class="sec-note">${u(`Each workstream had one lead; the team leader tied them into a single delivery.`,`لكل مسار عمل قائد واحد، وربطها قائد الفريق في مُخرَج واحد.`)}</p>
        </div>
        <ul class="workstreams" data-reveal>
          ${l.map(e=>{let t=s.find(t=>t.id===e.lead);return`<li><span class="ws-work">${d(e.work)}</span><span class="ws-lead">${t.portrait?`<img src="${p}team/${t.portrait}.webp" alt="" width="32" height="32" loading="lazy">`:`<span class="ws-mono" aria-hidden="true">${r(g(t))}</span>`}${r(d(t.name))}</span></li>`}).join(``)}
        </ul>
      </section>

      <section class="section sec-grid" aria-labelledby="tm-tech">
        <div class="sec-aside">
          <h2 class="sec-title" id="tm-tech">${u(`Technologies`,`التقنيات`)}</h2>
          <p class="sec-note">${u(`The tools the project uses, and what each one is for.`,`الأدوات التي يستخدمها المشروع، ووظيفة كل منها.`)}</p>
        </div>
        <dl class="tech" data-reveal>
          ${e.map(e=>`<div><dt dir="ltr">${e.label}</dt><dd>${d(e.use)}</dd></div>`).join(``)}
        </dl>
      </section>

      <section class="section sec-grid" aria-labelledby="tm-res">
        <div class="sec-aside">
          <h2 class="sec-title" id="tm-res">${u(`Deliverables`,`المخرجات`)}</h2>
          <p class="sec-note">${u(`Linked files open on GitHub. The Power BI report is the team’s deliverable; this website is a separate application.`,`تُفتح الملفات المرتبطة على GitHub. تقرير Power BI هو مُخرَج الفريق، وهذا الموقع تطبيق مستقل عنه.`)}</p>
        </div>
        <ul class="resources" data-reveal>
          ${c.map(e=>`<li><div><span class="r-kind">${d(e.kind)}</span><span class="r-label">${i(e)}</span><span class="r-note">${d(e.note)}</span><span class="r-state">${t(e.status)}</span></div></li>`).join(``)}
        </ul>
      </section>

      ${a(`team`,u(`Return to the beginning and read the network again.`,`عُد إلى البداية واقرأ الشبكة من جديد.`))}
      ${o()}
    </div>`;let S=[...v.querySelectorAll(`.h-node`)],C=[...v.querySelectorAll(`.h-line`)],w=[...v.querySelectorAll(`[data-m].leader, .member`)],T=e=>{S.forEach(t=>t.classList.toggle(`lit`,e!==null&&Number(t.dataset.m)===e)),C.forEach(t=>t.classList.toggle(`lit`,e!==null&&(e===0||Number(t.dataset.m)===e))),w.forEach(t=>t.classList.toggle(`lit`,Number(t.dataset.m)===e))};w.forEach(e=>{let t=Number(e.dataset.m);e.addEventListener(`pointerenter`,()=>T(t)),e.addEventListener(`pointerleave`,()=>T(null)),e.addEventListener(`focus`,()=>T(t)),e.addEventListener(`blur`,()=>T(null))});let E=v.querySelector(`.hierarchy`),D=new IntersectionObserver(([e])=>{e.isIntersecting&&(E.classList.add(`seen`),D.disconnect())},{threshold:.3});D.observe(E),this.cleanup.push(()=>D.disconnect(),f(v))},unmount(){this.cleanup.forEach(e=>e()),this.cleanup=[]}};export{b as default};