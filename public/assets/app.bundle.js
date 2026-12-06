var C=class extends Error{constructor(t,n,a){super(t),this.name="ApiError",this.status=n,this.code=a}},S=(()=>{let e=new URL(import.meta.url).pathname,t=e.lastIndexOf("/assets/");return t>=0?`${e.slice(0,t)}/`:"/"})();function h(e){let t=String(e||"");return!t||/^(?:[a-z]+:)?\/\//i.test(t)||t.startsWith("data:")||t.startsWith("blob:")||S!=="/"&&t.startsWith(S)?t:`${S}${t.replace(/^\/+/,"")}`}async function f(e,t={}){let n={credentials:"same-origin",...t,headers:{...t.headers||{}}};t.body&&!(t.body instanceof FormData)&&typeof t.body!="string"&&(n.headers["Content-Type"]="application/json",n.body=JSON.stringify(t.body));let a=await fetch(h(e),n),o=null;try{o=await a.json()}catch{}if(!a.ok||o?.success===!1)throw new C(o?.error?.message||`\u8BF7\u6C42\u5931\u8D25\uFF08${a.status}\uFF09`,a.status,o?.error?.code||"REQUEST_FAILED");return o}function l(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}function T(e){let t=Number(e||0);return t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KB`:`${(t/1024/1024).toFixed(1)} MB`}function g(e,t="default",n=3600){let a=document.querySelector("#toastRegion");if(!a)return;let o=document.createElement("div");o.className=`toast ${t}`,o.textContent=e,a.append(o),window.setTimeout(()=>{o.classList.add("leaving"),window.setTimeout(()=>o.remove(),220)},n)}var s={settings:{},categories:[],projects:[],metrics:{},activeCategory:"all",currentProject:null,pendingFile:null,filePickerType:null},L="",j=0,E=null,y={software:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-4-4 4 4 4-4"/><path d="M5 19h14"/></svg>',document:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',link:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.2 1.2"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.2-1.2"/></svg>'};function i(e){return document.getElementById(e)}function u(e,t){let n=i(e);n&&(n.textContent=String(t??""))}function $(e,t){if(!e)return;let n=String(t??"").split(/\n+/);e.replaceChildren(),n.forEach((a,o)=>{o>0&&e.append(document.createElement("br")),e.append(document.createTextNode(a))})}function v(e){let t=String(e||"");return t.startsWith("/")&&!t.startsWith("//")?h(t):h("/assets/favicon.svg")}function D(e){try{let t=new URL(String(e||""));return["http:","https:"].includes(t.protocol)?t.href:""}catch{return""}}function r(e,t=""){let n=s.settings.uiText?.[e];return typeof n=="string"?n:t}function V(e,t={}){return String(e).replace(/\{(\w+)\}/g,(n,a)=>t[a]===void 0?n:String(t[a]))}function O(){document.querySelectorAll("[data-content-key]").forEach(e=>{if(e.id==="leadFileName"&&s.pendingFile?.file)return;let t=r(e.dataset.contentKey);e.textContent=t}),document.querySelectorAll("[data-content-placeholder]").forEach(e=>{let t=r(e.dataset.contentPlaceholder);e.placeholder=t}),document.querySelectorAll("[data-content-default]").forEach(e=>{let t=r(e.dataset.contentDefault),n=e.defaultValue;e.defaultValue=t,(!e.value||e.value===n)&&(e.value=t)}),s.currentProject&&i("projectDialog")?.open&&U(s.currentProject),i("fileDialog")?.open&&s.filePickerType&&u("fileDialogTitle",s.filePickerType==="software"?r("detail.softwarePickerTitle"):s.filePickerType==="document"?r("detail.documentPickerTitle"):r("detail.linkPickerTitle"))}function Q(e,t=1200){if("requestIdleCallback"in window){window.requestIdleCallback(e,{timeout:t});return}window.setTimeout(e,Math.min(t,900))}async function R(){ne(),oe();try{let e=W();e?await A(e):await M(),Q(()=>{ie(),z()}),window.setInterval(()=>w(),6e4),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&Date.now()-j>3e4&&w()})}catch(e){re(e)}}function W(){let t=i("initialSiteData")?.textContent?.trim()||"";if(!t||t.includes("__INITIAL_SITE_DATA__"))return null;try{return JSON.parse(t)}catch{return null}}async function M(){let e=await f("/api/public/bootstrap");return A(e.data)}async function A(e){let t=JSON.stringify({settings:e.settings,categories:e.categories,projects:e.projects,metrics:e.metrics}),n=t!==L;if(L=t,j=Date.now(),n){s.settings=e.settings||{},s.categories=e.categories||[],s.projects=e.projects||[],s.metrics=e.metrics||{};let a=s.projects.filter(o=>String(o.categoryId)===String(s.activeCategory)).length;s.activeCategory!=="all"&&(!s.categories.some(o=>String(o.id)===String(s.activeCategory))||a===0)&&(s.activeCategory="all"),G(),J(),I(),N()}return i("projectDialog")?.open&&s.currentProject&&await Z(),n}async function w(){if(document.visibilityState==="visible")try{await M()}catch{}}function z(){if(!("EventSource"in window))return;let e=new EventSource(h("/api/public/events"));e.addEventListener("connected",()=>{document.documentElement.dataset.liveStatus="connected",Date.now()-j>3e4&&w()}),e.addEventListener("site-update",()=>{window.clearTimeout(E),E=window.setTimeout(()=>w(),120)}),e.addEventListener("error",()=>{document.documentElement.dataset.liveStatus="reconnecting"})}function G(){let e=s.settings;document.title=e.documentTitle||e.siteName||"\u5085\u5148\u751FAI\u9879\u76EEVIP",document.querySelectorAll(".brand-text").forEach(c=>{c.textContent=e.siteName||"\u5085\u5148\u751FAI\u9879\u76EEVIP"});let t=document.querySelector('meta[name="description"]');t&&e.heroSubtitle&&(t.content=e.heroSubtitle),u("heroEyebrow",e.heroEyebrow),$(i("heroTitle"),e.heroTitle),u("heroSubtitle",e.heroSubtitle),u("heroTrust",e.heroTrust),u("serviceStatement",e.serviceStatement),u("trustHeading",e.trustHeading),u("trustSubtitle",e.trustSubtitle),$(i("trustHeading"),e.trustHeading),u("processTitle",e.processTitle),u("contactEyebrow",e.contactEyebrow),u("contactSectionIndex",e.contactSectionIndex),u("contactSectionLabel",e.contactSectionLabel),$(i("contactTitle"),e.contactTitle),u("contactSubtitle",e.contactSubtitle),u("contactPhone",e.contactPhone),u("contactWechat",e.contactWechat),u("contactHours",e.contactHours),u("contactNotice",e.contactNotice),u("footerCopyright",e.footerCopyright),u("icpNumber",e.icpNumber),O(),K();let n=i("heroHighlights");n&&(n.replaceChildren(),(e.heroHighlights||[]).forEach(c=>{let d=document.createElement("li");d.textContent=c,n.append(d)}));let a=i("trustPoints");if(a){a.replaceChildren();for(let[c,d]of(e.trustPoints||[]).entries()){let p=document.createElement("article");p.className="trust-card";let m=c%3===0?'<path d="M4 19V5h16v14H4Z"/><path d="M8 9h8M8 13h5"/>':c%3===1?'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>':'<path d="M20 7h-9M14 17H5M17 4l3 3-3 3M7 14l-3 3 3 3"/>';p.innerHTML=`
        <span class="trust-number">${l(d.index||String(c+1).padStart(2,"0"))}</span>
        <div class="trust-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${m}</svg></div>
        <h3>${l(d.title)}</h3>
        <p>${l(d.description)}</p>
      `,a.append(p)}}let o=i("processSteps");o&&(o.replaceChildren(),(e.processSteps||[]).forEach((c,d)=>{let p=document.createElement("div");p.className="process-item",p.innerHTML=`
        <b>${String(d+1).padStart(2,"0")}</b>
        <h4>${l(c.title)}</h4>
        <p>${l(c.description)}</p>
      `,o.append(p)})),u("metricProjects",s.metrics.publishedProjects??s.projects.length),u("metricCategories",s.metrics.categories??s.categories.length)}function J(){let e=Number(s.settings.featuredProjectId||0),t=s.projects.find(d=>Number(d.id)===e)||s.projects[0],n=i("heroFeatured");if(!n)return;if(n.onclick=null,n.onkeydown=null,n.removeAttribute("role"),n.removeAttribute("tabindex"),n.removeAttribute("aria-label"),!t){n.innerHTML=`
      <div class="panel-topline"><span>${l(r("hero.featuredLabel"))}</span><span class="live-state"><i aria-hidden="true"></i> ${l(r("hero.featuredStatus"))}</span></div>
      <div class="panel-project-info panel-empty-state">
        <span class="panel-category">${l(r("hero.featuredCategory"))}</span>
        <h2>${l(r("hero.featuredLoadingTitle"))}</h2>
        <p>${l(r("hero.featuredLoadingDesc"))}</p>
      </div>
    `,n.onclick=()=>_("contact");return}let a=[[t.softwareCount,r("projects.softwareUnit")],[t.documentCount,r("projects.documentUnit")],[t.linkCount,r("projects.linkUnit")]].filter(([d])=>Number(d)>0),o=a.length?`<div class="panel-resource-meta" role="group" aria-label="\u9879\u76EE\u53EF\u7528\u8D44\u6E90">${a.map(([d,p])=>`
        <span><b>${l(d)}</b>${l(p)}</span>
      `).join("")}</div>`:"";n.innerHTML=`
    <div class="panel-topline">
      <span>${l(r("hero.featuredLabel"))}</span>
      <span class="live-state"><i aria-hidden="true"></i> ${l(r("hero.featuredStatus"))}</span>
    </div>
    <div class="panel-cover">
      <img src="${l(v(t.coverCardUrl||t.coverUrl))}" alt="${l(t.name)} \u9879\u76EE\u5C01\u9762" width="720" height="405" loading="eager" fetchpriority="high" decoding="async">
    </div>
    <div class="panel-project-info">
      <span class="panel-category">${l(t.categoryName)}</span>
      <h2>${l(t.name)}</h2>
      <p>${l(t.slogan)}</p>
      ${o}
    </div>
    <div class="panel-footer">
      <span>${l(r("hero.featuredFooter"))}</span>
      <span class="panel-arrow">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4"/></svg>
      </span>
    </div>
  `,n.setAttribute("role","button"),n.setAttribute("tabindex","0"),n.setAttribute("aria-label",`\u67E5\u770B\u9879\u76EE\uFF1A${t.name}`);let c=()=>F(t.id);n.onclick=c,n.onkeydown=d=>{(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),c())}}function K(){let e=s.settings,t=i("floatingContactButton"),n=i("contactQrDialog");if(!t)return;let a=!!e.floatingContactEnabled;if(t.hidden=!a,!a&&n?.open&&n.close(),!a)return;let o=e.floatingContactLabel||"\u8054\u7CFB\u987E\u95EE";u("floatingContactLabel",o),t.setAttribute("aria-label",o),u("floatingContactEyebrow",e.floatingContactEyebrow),u("floatingContactTitle",e.floatingContactTitle),u("floatingContactDescription",e.floatingContactDescription),u("floatingContactQrHint",e.floatingContactQrHint),u("floatingContactAdminName",e.floatingContactAdminName),u("floatingContactAdminTitle",e.floatingContactAdminTitle),u("floatingContactBadge",e.floatingContactBadge),u("floatingContactNote",e.floatingContactNote);let c=i("floatingContactQr");c&&(c.src=e.floatingContactQrUrl?v(e.floatingContactQrUrl):"/assets/contact-qr-placeholder.svg");let d=i("floatingContactAdminImage"),p=i("floatingContactAdminFallback"),m=e.floatingContactAdminName||"F";p&&(p.textContent=m.slice(0,1)),d&&(e.floatingContactAdminImageUrl?(d.src=v(e.floatingContactAdminImageUrl),d.hidden=!1,p&&(p.hidden=!0)):(d.removeAttribute("src"),d.hidden=!0,p&&(p.hidden=!1)))}function I(){let e=i("categoryFilter");if(!e)return;let t=new Map;for(let a of s.projects)t.set(a.categoryId,(t.get(a.categoryId)||0)+1);let n=[`<button class="category-button ${s.activeCategory==="all"?"active":""}" type="button" data-category="all">
      <span>${l(r("projects.allFilter"))}</span><b>${s.projects.length}</b>
    </button>`,...s.categories.filter(a=>(t.get(a.id)||0)>0).map(a=>`
      <button class="category-button ${String(s.activeCategory)===String(a.id)?"active":""}" type="button" data-category="${a.id}">
        <span>${l(a.name)}</span><b>${t.get(a.id)||0}</b>
      </button>
    `)];e.innerHTML=n.join(""),e.querySelectorAll(".category-button").forEach(a=>{a.setAttribute("aria-pressed",String(a.classList.contains("active")))}),u("allProjectCount",s.projects.length)}function N(){let e=i("projectGrid");if(!e)return;let t=s.activeCategory==="all"?s.projects:s.projects.filter(c=>String(c.categoryId)===String(s.activeCategory)),n=s.categories.find(c=>String(c.id)===String(s.activeCategory));if(u("projectResultCount",t.length),e.dataset.count=String(t.length),u("categoryDescription",n?.description||r("projects.defaultCategoryDesc")),t.length===0){e.innerHTML=`
      <div class="empty-projects">
        <div>
          <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 12h32v28H8zM8 20h32M17 7v10M31 7v10"/></svg>
          <h3>${l(r("projects.emptyTitle"))}</h3>
          <p>${l(r("projects.emptyDesc"))}</p>
        </div>
      </div>
    `;return}let a=t.map((c,d)=>{let p=(c.tags||[]).slice(0,3).map(m=>`<span>${l(m)}</span>`).join("");return`
      <article class="project-card" data-project-card="${c.id}" style="--card-order:${d}">
        <div class="card-topline">
          <span class="card-category">${l(c.categoryName)}</span>
          <span class="card-index">${l(r("projects.cardPrefix"))} / ${String(d+1).padStart(2,"0")}</span>
        </div>
        <div class="card-cover">
          <img src="${l(v(c.coverCardUrl||c.coverUrl))}" alt="${l(c.name)} \u9879\u76EE\u5C01\u9762" width="720" height="405" loading="lazy" fetchpriority="low" decoding="async">
        </div>
        <div class="card-body">
          <h3>${l(c.name)}</h3>
          <p class="card-slogan">${l(c.slogan)}</p>
          <div class="card-tags">${p}</div>
          <div class="card-divider"></div>
          <div class="card-footer">
            <div class="card-file-stats">
              <span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-4-4 4 4 4-4"/><path d="M5 19h14"/></svg>
                ${c.softwareCount||0} ${l(r("projects.softwareUnit"))}
              </span>
              <span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v5h5"/></svg>
                ${c.documentCount||0} ${l(r("projects.documentUnit"))}
              </span>
              ${c.linkCount>0?`
                <span>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.2 1.2"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.2-1.2"/></svg>
                  ${c.linkCount} ${l(r("projects.linkUnit"))}
                </span>
              `:""}
            </div>
            <button class="card-view-button" type="button" data-open-project="${c.id}">
              <span>${l(r("projects.cardAction"))}</span>
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4"/></svg>
            </button>
          </div>
        </div>
      </article>
    `}).join(""),o=t.length===1?`
    <aside class="project-sparse-card">
      <span class="project-sparse-kicker">${l(r("projects.sparseKicker"))}</span>
      <h3>${l(r("projects.sparseTitle"))}</h3>
      <p>${l(r("projects.sparseDesc"))}</p>
      <a href="#contact" class="project-sparse-action">
        <span>${l(r("projects.sparseAction"))}</span>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4"/></svg>
      </a>
    </aside>
  `:"";e.innerHTML=a+o}async function F(e){try{let t=await f(`/api/public/projects/${e}`),n=B(t.data),a=i("projectDialog");a.open||a.showModal(),document.body.classList.add("dialog-open"),f("/api/public/track",{method:"POST",body:{type:"project_view",projectId:n.id,path:`/#project-${n.id}`}}).catch(()=>{})}catch(t){g(t.message||r("messages.detailLoadFailed"),"error")}}function B(e){s.currentProject=e,u("detailCategory",e.categoryName),u("detailTitle",e.name),u("detailSlogan",e.slogan),u("detailDescription",e.description);let t=i("detailCover");t.src=v(e.coverMediumUrl||e.coverUrl),t.alt=`${e.name}\u9879\u76EE\u5C01\u9762`;let n=i("detailTags");n.replaceChildren(),(e.tags||[]).forEach(o=>{let c=document.createElement("span");c.textContent=o,n.append(c)});let a=i("detailHighlights");return a.replaceChildren(),(e.highlights||[]).forEach(o=>{let c=document.createElement("li");c.textContent=o,a.append(c)}),Y(e),U(e),e}async function Z(){if(s.currentProject)try{let e=await f(`/api/public/projects/${s.currentProject.id}`);B(e.data)}catch{i("projectDialog")?.close(),s.currentProject=null}}function Y(e){let t=i("detailFileList"),n=e.files||[],a=e.links||[];if(u("detailFileCount",`${n.length} ${r("detail.fileCountSuffix")} \xB7 ${a.length} ${r("detail.linkCountSuffix")}`),n.length===0&&a.length===0){t.innerHTML=`<div class="file-empty">${l(r("detail.noFiles"))}</div>`;return}t.innerHTML=n.map(o=>q(o)).join("")+a.map(o=>H(o)).join("")}function q(e){return`
    <div class="file-row">
      <span class="file-icon">${y[e.type]||y.document}</span>
      <span class="file-info">
        <strong title="${l(e.displayName)}">${l(e.displayName)}</strong>
        <span>${l(e.type==="software"?r("detail.fileTypeSoftware"):r("detail.fileTypeDocument"))} \xB7 ${T(e.size)}</span>
      </span>
      <button class="file-download" type="button" data-download-file="${e.id}">
        <span>${l(r("detail.downloadAction"))}</span>
        ${y.software}
      </button>
    </div>
  `}function H(e){let t=D(e.url);if(!t)return"";let n=t;try{n=new URL(t).hostname}catch{}return`
    <div class="file-row">
      <span class="file-icon">${y.link}</span>
      <span class="file-info">
        <strong title="${l(e.displayName)}">${l(e.displayName)}</strong>
        <span>${l(r("detail.linkType"))} \xB7 ${l(n)}</span>
      </span>
      <a class="file-download" href="${l(t)}" target="_blank" rel="noopener noreferrer">
        <span>${l(r("detail.linkAction"))}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v7H4V6h7"/></svg>
      </a>
    </div>
  `}function U(e){let t=(e.files||[]).filter(p=>p.type==="software"),n=(e.files||[]).filter(p=>p.type==="document"),a=e.links||[],o=i("detailSoftwareButton"),c=i("detailDocumentButton"),d=i("detailLinkButton");o.disabled=t.length===0,c.disabled=n.length===0,d.disabled=a.length===0,o.querySelector("span").textContent=t.length>1?`${r("detail.softwareAction")} (${t.length})`:r("detail.softwareAction"),c.querySelector("span").textContent=n.length>1?`${r("detail.documentAction")} (${n.length})`:r("detail.documentAction"),d.querySelector("span").textContent=a.length>1?`${r("detail.linkAction")} (${a.length})`:r("detail.linkAction")}function x(e){let t=s.currentProject;if(!t)return;let n=(t.files||[]).filter(o=>o.type===e);if(n.length===0){g(r(e==="software"?"messages.softwareUnavailable":"messages.documentUnavailable"));return}if(n.length===1){b(n[0],t);return}let a=i("fileDialog");s.filePickerType=e,u("fileDialogTitle",r(e==="software"?"detail.softwarePickerTitle":"detail.documentPickerTitle")),i("filePickerList").innerHTML=n.map(o=>q(o)).join(""),a.open||a.showModal(),document.body.classList.add("dialog-open")}function X(){let e=s.currentProject;if(!e)return;let t=e.links||[];if(t.length===0)return;if(t.length>1){let o=i("fileDialog");s.filePickerType="link",u("fileDialogTitle",r("detail.linkPickerTitle")),i("filePickerList").innerHTML=t.map(c=>H(c)).join(""),o.open||o.showModal(),document.body.classList.add("dialog-open");return}let n=D(t[0].url);if(!n){g(r("messages.downloadUnavailable"),"error");return}let a=document.createElement("a");a.href=n,a.target="_blank",a.rel="noopener noreferrer",a.style.display="none",document.body.append(a),a.click(),a.remove()}async function b(e,t=s.currentProject){try{g(r("messages.downloadChecking"));let a=(await f(`/api/public/downloads/${e.id}/prepare`,{method:"POST"})).data;if(!a.allowed){a.reason==="lead_required"?ee(e,t):a.reason==="limit_reached"?g(a.message||r("messages.downloadLimitFallback"),"error",5e3):g(r("messages.downloadUnavailable"),"error");return}let o=document.createElement("a");o.href=a.downloadUrl,o.download=e.displayName||"",o.style.display="none",document.body.append(o),o.click(),o.remove(),g(V(r("messages.downloadStarted"),{file:e.displayName}),"success")}catch(n){g(n.message||r("messages.downloadFailed"),"error")}}function ee(e,t){s.pendingFile={file:e,project:t};let n=i("leadForm");n.reset(),i("leadFileName").textContent=e.displayName,i("leadProjectId").value=t?.id||"",i("leadSourceFileId").value=e.id;let a=i("leadDialog");a.open||a.showModal(),document.body.classList.add("dialog-open"),window.setTimeout(()=>n.elements.name?.focus(),100)}function k(e){let t=i("contactIntent");if(!e){t.hidden=!0,i("contactIntentText").textContent="",i("contactProjectId").value="";return}t.hidden=!1,i("contactIntentText").textContent=e.name,i("contactProjectId").value=e.id}function te(e){[e.elements.name,e.elements.phone,e.elements.message,e.elements.privacyConsent].filter(Boolean).forEach(o=>o.setCustomValidity(""));let a=[[e.elements.name,e.elements.name?.value.trim().length>=2,r("validation.name")],[e.elements.phone,/^[0-9+\-()\s]{6,30}$/.test(e.elements.phone?.value.trim()||""),r("validation.phone")],[e.elements.message,e.elements.message?.value.trim().length>=5,r("validation.message")],[e.elements.privacyConsent,!!e.elements.privacyConsent?.checked,r("validation.consent")]].find(([o,c])=>o&&!c);if(a){let[o,,c]=a;return o.setCustomValidity(c),o.reportValidity(),!1}return e.checkValidity()}async function P(e,t={}){if(!te(e))return null;let n=e.querySelector('button[type="submit"]'),a=n?.querySelector(".button-label"),o=n?.querySelector(".button-loading");n&&(n.disabled=!0),a&&(a.hidden=!0),o&&(o.hidden=!1);let c=new FormData(e),d=Object.fromEntries(c.entries());d.privacyConsent=c.get("privacyConsent")==="on",d.projectId&&(d.projectId=Number(d.projectId)),d.sourceFileId&&(d.sourceFileId=Number(d.sourceFileId));try{return(await f("/api/public/inquiries",{method:"POST",body:d})).data}catch(p){return g(p.message||r("messages.contactFailed"),"error"),null}finally{n&&(n.disabled=!1),a&&(a.hidden=!1),o&&(o.hidden=!0)}}function ne(){i("projectGrid")?.addEventListener("click",t=>{let n=t.target.closest("[data-open-project]");n&&F(Number(n.dataset.openProject))}),i("categoryFilter")?.addEventListener("click",t=>{let n=t.target.closest("[data-category]");n&&(s.activeCategory=n.dataset.category==="all"?"all":Number(n.dataset.category),I(),N())}),document.querySelectorAll("[data-close-project]").forEach(t=>{t.addEventListener("click",()=>i("projectDialog").close())}),document.querySelectorAll("[data-close-files]").forEach(t=>{t.addEventListener("click",()=>i("fileDialog").close())}),document.querySelectorAll("[data-close-lead]").forEach(t=>{t.addEventListener("click",()=>i("leadDialog").close())}),document.querySelectorAll("[data-close-contact-qr]").forEach(t=>{t.addEventListener("click",()=>i("contactQrDialog").close())});for(let t of document.querySelectorAll("dialog"))t.addEventListener("click",n=>{n.target===t&&t.close()}),t.addEventListener("close",ae);i("detailContactButton")?.addEventListener("click",()=>{let t=s.currentProject;i("projectDialog").close(),k(t),window.setTimeout(()=>_("contact"),80)}),i("detailSoftwareButton")?.addEventListener("click",()=>x("software")),i("detailDocumentButton")?.addEventListener("click",()=>x("document")),i("detailLinkButton")?.addEventListener("click",X),i("detailFileList")?.addEventListener("click",t=>{let n=t.target.closest("[data-download-file]");if(!n||!s.currentProject)return;let a=s.currentProject.files.find(o=>Number(o.id)===Number(n.dataset.downloadFile));a&&b(a)}),i("filePickerList")?.addEventListener("click",t=>{let n=t.target.closest("[data-download-file]");if(!n||!s.currentProject)return;let a=s.currentProject.files.find(o=>Number(o.id)===Number(n.dataset.downloadFile));a&&(i("fileDialog").close(),b(a))}),i("clearIntent")?.addEventListener("click",()=>k(null)),i("floatingContactButton")?.addEventListener("click",()=>{let t=i("contactQrDialog");t.open||t.showModal(),document.body.classList.add("dialog-open")}),i("contactForm")?.addEventListener("submit",async t=>{t.preventDefault();let n=t.currentTarget,a=await P(n);a&&(g(a.message||r("messages.contactSubmitted"),"success",5e3),n.reset(),k(null),u("messageCount","0"))});let e=i("contactForm")?.elements.message;e?.addEventListener("input",()=>u("messageCount",e.value.length)),i("leadForm")?.addEventListener("submit",async t=>{t.preventDefault();let n=t.currentTarget,a=await P(n);if(!a)return;let o=s.pendingFile;i("leadDialog").close(),g(a.message||r("messages.leadSubmitted"),"success",5e3),n.reset(),o?.file&&window.setTimeout(()=>b(o.file,o.project),120)})}function ae(){let e=[...document.querySelectorAll("dialog")].some(t=>t.open);document.body.classList.toggle("dialog-open",e)}function oe(){let e=i("siteHeader"),t=i("mobileMenuButton"),n=i("mobileNav"),a=()=>e?.classList.toggle("scrolled",window.scrollY>24);a(),window.addEventListener("scroll",a,{passive:!0}),t?.addEventListener("click",()=>{let d=t.getAttribute("aria-expanded")==="true";t.setAttribute("aria-expanded",String(!d)),t.setAttribute("aria-label",d?"\u6253\u5F00\u5BFC\u822A\u83DC\u5355":"\u5173\u95ED\u5BFC\u822A\u83DC\u5355"),n?.classList.toggle("open",!d)}),n?.querySelectorAll("a").forEach(d=>{d.addEventListener("click",()=>{t?.setAttribute("aria-expanded","false"),n?.classList.remove("open")})});let o=new Map([["projects",document.querySelector('.desktop-nav a[href="#projects"]')],["owner",document.querySelector('.desktop-nav a[href="#owner"]')],["trust",document.querySelector('.desktop-nav a[href="#trust"]')],["contact",document.querySelector('.desktop-nav a[href="#contact"]')]]),c=new IntersectionObserver(d=>{for(let p of d)p.isIntersecting&&(document.querySelectorAll(".desktop-nav a").forEach(m=>m.classList.remove("active")),o.get(p.target.id)?.classList.add("active"))},{rootMargin:"-30% 0px -60% 0px"});for(let d of o.keys()){let p=i(d);p&&c.observe(p)}}function _(e){let t=i(e);t&&t.scrollIntoView({behavior:"smooth",block:"start"})}function ie(){try{if(sessionStorage.getItem("fushi_visit_tracked"))return;sessionStorage.setItem("fushi_visit_tracked","1")}catch{}f("/api/public/track",{method:"POST",body:{type:"visit",path:`${window.location.pathname}${window.location.hash}`}}).catch(()=>{})}function re(e){let t=i("projectGrid");t&&(t.innerHTML=`
      <div class="empty-projects">
        <div>
          <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="18"/><path d="M24 14v12M24 32h.01"/></svg>
          <h3>${l(r("messages.projectDataError"))}</h3>
          <p>${l(e.message||r("messages.networkHint"))}</p>
        </div>
      </div>
    `),g(e.message||r("messages.dataLoadFailed"),"error",6e3)}R();
