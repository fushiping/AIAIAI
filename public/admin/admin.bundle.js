var B=class extends Error{constructor(e,a,s){super(e),this.name="ApiError",this.status=a,this.code=s}},D=(()=>{let t=new URL(import.meta.url).pathname,e=t.lastIndexOf("/assets/");return e>=0?`${t.slice(0,e)}/`:"/"})();function f(t){let e=String(t||"");return!e||/^(?:[a-z]+:)?\/\//i.test(e)||e.startsWith("data:")||e.startsWith("blob:")||D!=="/"&&e.startsWith(D)?e:`${D}${e.replace(/^\/+/,"")}`}async function C(t,e={}){let a={credentials:"same-origin",...e,headers:{...e.headers||{}}};e.body&&!(e.body instanceof FormData)&&typeof e.body!="string"&&(a.headers["Content-Type"]="application/json",a.body=JSON.stringify(e.body));let s=await fetch(f(t),a),i=null;try{i=await s.json()}catch{}if(!s.ok||i?.success===!1)throw new B(i?.error?.message||`\u8BF7\u6C42\u5931\u8D25\uFF08${s.status}\uFF09`,s.status,i?.error?.code||"REQUEST_FAILED");return i}function c(t){return String(t??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}function W(t){let e=Number(t||0);return e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/1024/1024).toFixed(1)} MB`}var J={dashboard:{title:"\u5DE5\u4F5C\u53F0",subtitle:"\u67E5\u770B\u7AD9\u70B9\u8FD0\u8425\u6570\u636E\u4E0E\u5F85\u5904\u7406\u4E8B\u9879",permission:"analytics"},analytics:{title:"\u6570\u636E\u7EDF\u8BA1",subtitle:"\u5206\u6790\u9879\u76EE\u8BBF\u95EE\u3001\u8F6F\u4EF6\u4E0B\u8F7D\u4E0E\u8D44\u6599\u4E0B\u8F7D\u8868\u73B0",permission:"analytics"},projects:{title:"\u9879\u76EE\u7BA1\u7406",subtitle:"\u7EF4\u62A4\u9879\u76EE\u5185\u5BB9\u3001\u4E0A\u4E0B\u67B6\u72B6\u6001\u4E0E\u53EF\u4E0B\u8F7D\u6587\u4EF6",permission:"projects"},categories:{title:"\u5206\u7C7B\u7BA1\u7406",subtitle:"\u914D\u7F6E\u524D\u53F0\u9879\u76EE\u5206\u7C7B\u4E0E\u5C55\u793A\u987A\u5E8F",permission:"categories"},inquiries:{title:"\u54A8\u8BE2\u7559\u8A00",subtitle:"\u67E5\u770B\u8BBF\u5BA2\u5408\u4F5C\u9700\u6C42\u5E76\u8BB0\u5F55\u8DDF\u8FDB\u7ED3\u679C",permission:"inquiries"},settings:{title:"\u5185\u5BB9\u4E0E\u8BBE\u7F6E",subtitle:"\u66F4\u65B0\u9996\u9875\u6587\u6848\u3001\u7AD9\u70B9\u4FE1\u606F\u4E0E\u4E0B\u8F7D\u89C4\u5219",permission:"settings"},admins:{title:"\u7BA1\u7406\u5458\u8D26\u53F7",subtitle:"\u521B\u5EFA\u5B50\u7BA1\u7406\u5458\u5E76\u5206\u914D\u540E\u53F0\u64CD\u4F5C\u6743\u9650",permission:"admins"}},re={projects:"\u9879\u76EE\u7BA1\u7406",categories:"\u5206\u7C7B\u7BA1\u7406",analytics:"\u6570\u636E\u7EDF\u8BA1",inquiries:"\u54A8\u8BE2\u7559\u8A00",settings:"\u5185\u5BB9\u8BBE\u7F6E",admins:"\u8D26\u53F7\u7BA1\u7406"},H={new:"\u65B0\u7559\u8A00",processing:"\u8DDF\u8FDB\u4E2D",done:"\u5DF2\u5904\u7406"},n={user:null,currentView:"",renderToken:0,overview:null,projects:[],categories:[],inquiries:[],settings:null,contentSchema:null,featuredProjectOptions:null,analyticsRange:"30",settingsTab:"content",fileProject:null,editingProjectId:null,projectCoverUrl:"",confirmCallback:null,promptCallback:null,inquiryId:null},g={projects:{search:"",categoryId:"",status:"",sort:"sort_desc"},inquiries:{search:"",status:"",read:""}};function l(t){return document.getElementById(t)}function S(t){return!!(n.user?.isSuper||n.user?.permissions?.includes(t))}function d(t,e="default",a=3600){let s=l("adminToastRegion");if(!s)return;let i=document.createElement("div");i.className=`admin-toast ${e}`,i.textContent=t,s.append(i),window.setTimeout(()=>{i.classList.add("leaving"),window.setTimeout(()=>i.remove(),220)},a)}async function m(t,e={}){try{return await C(t,e)}catch(a){throw a.status===401&&n.user&&O("\u767B\u5F55\u72B6\u6001\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55"),a}}function v(t,e){let a=l(t);a&&(a.textContent=String(e??""))}function le(t){if(!t)return"\u2014";let e=new Date(t);return Number.isNaN(e.getTime())?"\u2014":new Intl.DateTimeFormat("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1}).format(e)}function A(t){if(!t)return"\u2014";let e=new Date(t);return Number.isNaN(e.getTime())?"\u2014":new Intl.DateTimeFormat("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1}).format(e)}function b(t,e){let a=t.querySelector('button[type="submit"]');if(!a)return;a.disabled=e;let s=a.querySelector(".button-label"),i=a.querySelector(".button-loading");s&&(s.hidden=e),i&&(i.hidden=!e)}function E(){let t=[...document.querySelectorAll("dialog")].some(e=>e.open);document.body.classList.toggle("modal-open",t)}function k(t){let e=l(t);e?.open&&e.close()}function x({title:t,text:e,confirmLabel:a="\u786E\u8BA4\u5220\u9664",callback:s}){v("confirmDialogTitle",t),v("confirmDialogText",e),v("confirmActionButton",a),n.confirmCallback=s,l("confirmDialog").showModal(),E()}function U({title:t,label:e,value:a,confirmLabel:s="\u786E\u8BA4\u4FEE\u6539",maxLength:i=180,callback:r}){let o=l("promptForm");o.reset(),v("promptDialogTitle",t),v("promptDialogLabel",e),o.elements.value.maxLength=i,o.elements.value.value=a||"",o.querySelector('button[type="submit"]').textContent=s,n.promptCallback=r,l("promptDialog").showModal(),E(),window.setTimeout(()=>{o.elements.value.focus(),o.elements.value.select()},80)}async function oe(){ce(),ue();try{let t=await C("/api/admin/auth/me");K(t.data.user)}catch{O()}finally{window.setTimeout(()=>{l("pageLoader")?.classList.add("done"),window.setTimeout(()=>l("pageLoader")?.remove(),300)},120)}}function ce(){v("topbarDate",new Intl.DateTimeFormat("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit",weekday:"short"}).format(new Date))}function O(t=""){n.user=null,me(),l("adminApp").hidden=!0,l("loginScreen").hidden=!1,l("loginForm").reset();let e=l("loginError");e.hidden=!t,e.textContent=t,window.setTimeout(()=>l("loginForm").elements.username.focus(),100)}function K(t){n.user=t,l("loginScreen").hidden=!0,l("adminApp").hidden=!1,X(),de();let e=Y(),a=V(e)?e:Q();j(a,!1)}function X(){if(!n.user)return;let t=(n.user.displayName||n.user.username||"\u7BA1").slice(0,1);v("sidebarAvatar",t),v("sidebarUserName",n.user.displayName),v("sidebarUserRole",n.user.isSuper?"\u8D85\u7EA7\u7BA1\u7406\u5458":"\u5B50\u7BA1\u7406\u5458")}function de(){document.querySelectorAll(".admin-nav-item[data-permission]").forEach(t=>{let e=t.dataset.permission;t.hidden=e==="admins"?!n.user.isSuper:!S(e)})}function V(t){let e=J[t];return e?e.permission==="admins"?n.user.isSuper:S(e.permission):!1}function Q(){return["dashboard","projects","categories","inquiries","analytics","settings","admins"].find(V)||"dashboard"}function Y(){return window.location.hash.replace(/^#\/?/,"").split("/")[0]||"dashboard"}function j(t,e=!0){if(!n.user)return;V(t)||(t=Q()),n.currentView=t,e&&window.location.hash!==`#/${t}`&&history.replaceState(null,"",`#/${t}`);let a=J[t];v("viewTitle",a.title),v("viewSubtitle",a.subtitle),document.title=`${a.title}\uFF5C\u5085\u5148\u751FAI\u9879\u76EEVIP\u8FD0\u8425\u7BA1\u7406`,document.querySelectorAll(".admin-nav-item").forEach(s=>{s.classList.toggle("active",s.dataset.view===t)}),ee(),h()}async function h(t=!1){if(!n.currentView)return;let e=++n.renderToken,a=l("viewRoot"),s=l("refreshViewButton");s?.classList.add("spinning"),!t&&a&&(a.innerHTML='<div class="content-loading"><span></span>\u6B63\u5728\u52A0\u8F7D\u6570\u636E...</div>');try{switch(n.currentView){case"dashboard":await ve(e);break;case"analytics":await he(e);break;case"projects":await be(e);break;case"categories":await ke(e);break;case"inquiries":await xe(e);break;case"settings":await Ae(e);break;case"admins":await De(e);break;default:j(Q())}}catch(i){if(e!==n.renderToken)return;a.innerHTML=`
      <div class="data-panel">
        <div class="table-empty">
          <div>
            <p>${c(i.message||"\u9875\u9762\u52A0\u8F7D\u5931\u8D25")}</p>
            <button class="secondary-button" type="button" data-retry-view>\u91CD\u65B0\u52A0\u8F7D</button>
          </div>
        </div>
      </div>
    `,a.querySelector("[data-retry-view]")?.addEventListener("click",()=>h())}finally{e===n.renderToken&&s?.classList.remove("spinning")}}function ue(){l("loginForm").addEventListener("submit",async t=>{t.preventDefault();let e=t.currentTarget,a=l("loginError");a.hidden=!0,b(e,!0);try{let s=await C("/api/admin/auth/login",{method:"POST",body:{username:e.elements.username.value,password:e.elements.password.value}});K(s.data.user)}catch(s){a.textContent=s.message||"\u767B\u5F55\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8D26\u53F7\u548C\u5BC6\u7801",a.hidden=!1}finally{b(e,!1)}}),l("toggleLoginPassword").addEventListener("click",()=>{let t=l("loginForm").elements.password;t.type=t.type==="password"?"text":"password"}),l("adminNav").addEventListener("click",t=>{let e=t.target.closest("[data-view]");e&&!e.hidden&&j(e.dataset.view)}),window.addEventListener("hashchange",()=>{if(!n.user)return;let t=Y();t!==n.currentView&&j(t,!1)}),l("refreshViewButton").addEventListener("click",()=>h()),l("mobileSidebarButton").addEventListener("click",pe),l("sidebarOverlay").addEventListener("click",ee),l("userMenuButton").addEventListener("click",t=>{t.stopPropagation();let e=l("userPopover"),a=!e.hidden;e.hidden=a,l("userMenuButton").setAttribute("aria-expanded",String(!a))}),document.addEventListener("click",t=>{t.target.closest(".sidebar-user")||(l("userPopover").hidden=!0,l("userMenuButton").setAttribute("aria-expanded","false"))}),l("openPasswordButton").addEventListener("click",()=>{l("passwordForm").reset(),l("passwordDialog").showModal(),l("userPopover").hidden=!0,E()}),l("logoutButton").addEventListener("click",async()=>{l("userPopover").hidden=!0;try{await C("/api/admin/auth/logout",{method:"POST"})}catch{}O("\u5DF2\u5B89\u5168\u9000\u51FA\u7BA1\u7406\u540E\u53F0")}),document.querySelectorAll("[data-close-dialog]").forEach(t=>{t.addEventListener("click",()=>k(t.dataset.closeDialog))}),document.querySelectorAll("dialog").forEach(t=>{t.addEventListener("click",e=>{e.target===t&&t.close()}),t.addEventListener("close",E)}),l("confirmCancelButton").addEventListener("click",()=>{n.confirmCallback=null,k("confirmDialog")}),l("confirmActionButton").addEventListener("click",async()=>{let t=n.confirmCallback;n.confirmCallback=null,k("confirmDialog"),t&&await t()}),l("promptForm").addEventListener("submit",async t=>{t.preventDefault();let e=n.promptCallback,a=t.currentTarget.elements.value.value.trim();a&&(n.promptCallback=null,k("promptDialog"),e&&await e(a))}),$e(),Se(),Pe(),Ce(),Ue(),Fe()}function pe(){l("adminSidebar").classList.add("open"),l("sidebarOverlay").classList.add("open")}function ee(){l("adminSidebar").classList.remove("open"),l("sidebarOverlay").classList.remove("open")}function me(){document.querySelectorAll("dialog[open]").forEach(t=>t.close()),E()}async function ve(t){let e=await m("/api/admin/overview?range=30");if(t!==n.renderToken)return;let a=e.data;n.overview=a,M(a.summary.unreadInquiries);let s=l("viewRoot");s.innerHTML=`
    <section class="welcome-strip">
      <div class="welcome-copy">
        <span>OPERATIONS OVERVIEW</span>
        <h2>${ge()}\uFF0C${c(n.user.displayName)}</h2>
        <p>\u8FD9\u91CC\u662F\u7AD9\u70B9\u8FD1 30 \u5929\u7684\u8FD0\u8425\u6982\u51B5\uFF0C\u53CA\u65F6\u5904\u7406\u5408\u4F5C\u7EBF\u7D22\u4F1A\u8BA9\u9879\u76EE\u9635\u5730\u66F4\u6709\u6548\u3002</p>
      </div>
      <div class="welcome-actions">
        ${S("projects")?`
          <button type="button" data-dashboard-action="new-project">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
            \u65B0\u589E\u9879\u76EE
          </button>
        `:""}
        ${S("inquiries")?`
          <button type="button" data-dashboard-action="inquiries">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v12H9l-5 4V5Z"/></svg>
            \u5904\u7406\u7559\u8A00
          </button>
        `:""}
        <a href="../" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v7H4V6h7"/></svg>
          \u67E5\u770B\u524D\u53F0
        </a>
      </div>
    </section>

    <div class="stats-grid">
      ${L("\u7D2F\u8BA1\u8BBF\u95EE",a.summary.visits,"\u8FD1 30 \u5929\u7AD9\u70B9\u8BBF\u95EE\u6B21\u6570","eye","")}
      ${L("\u6587\u4EF6\u4E0B\u8F7D",a.summary.downloads,`\u8F6F\u4EF6 ${a.summary.softwareDownloads} \xB7 \u8D44\u6599 ${a.summary.documentDownloads}`,"download","gold")}
      ${L("\u5408\u4F5C\u54A8\u8BE2",a.summary.inquiries,`${a.summary.unreadInquiries} \u6761\u672A\u8BFB\u7559\u8A00`,"message","green")}
      ${L("\u5DF2\u4E0A\u67B6\u9879\u76EE",a.summary.publishedProjects,"\u5F53\u524D\u524D\u53F0\u53EF\u89C1\u9879\u76EE","folder","amber")}
    </div>

    <div class="overview-main-grid">
      <section class="data-panel chart-panel">
        <div class="panel-heading">
          <div><h3>\u8BBF\u95EE\u4E0E\u4E0B\u8F7D\u8D8B\u52BF</h3><p>\u8FD1 30 \u5929\u6570\u636E\u53D8\u5316</p></div>
          <div class="chart-legend"><span><i></i>\u8BBF\u95EE</span><span><i></i>\u4E0B\u8F7D</span></div>
        </div>
        ${te(a.trend)}
      </section>
      <section class="data-panel">
        <div class="panel-heading">
          <div><h3>\u9879\u76EE\u5173\u6CE8\u6392\u884C</h3><p>\u6309\u8BBF\u95EE\u91CF\u6392\u5E8F</p></div>
          ${S("analytics")?'<button class="panel-link" type="button" data-go-view="analytics">\u6570\u636E\u8BE6\u60C5 <svg viewBox="0 0 20 20"><path d="M4 10h11m-4-4 4 4-4 4"/></svg></button>':""}
        </div>
        <div class="top-projects-list">
          ${a.topProjects.length?a.topProjects.map((i,r)=>`
            <div class="top-project-item">
              <span class="top-project-index">${String(r+1).padStart(2,"0")}</span>
              <div><h4>${c(i.name)}</h4><p>${i.downloads} \u6B21\u6587\u4EF6\u4E0B\u8F7D</p></div>
              <span class="top-project-number">${i.views}</span>
            </div>
          `).join(""):'<div class="table-empty compact">\u6682\u65E0\u9879\u76EE\u8BBF\u95EE\u6570\u636E</div>'}
        </div>
      </section>
    </div>

    <section class="data-panel">
      <div class="panel-heading">
        <div><h3>\u6700\u65B0\u5408\u4F5C\u54A8\u8BE2</h3><p>\u4F18\u5148\u5904\u7406\u672A\u8BFB\u7559\u8A00</p></div>
        ${S("inquiries")?'<button class="panel-link" type="button" data-go-view="inquiries">\u5168\u90E8\u7559\u8A00 <svg viewBox="0 0 20 20"><path d="M4 10h11m-4-4 4 4-4 4"/></svg></button>':""}
      </div>
      ${S("inquiries")?`
        <div class="recent-table-wrap">
          ${a.recentInquiries.length?`
            <table class="admin-table">
              <thead><tr><th>\u8BBF\u5BA2</th><th>\u8054\u7CFB\u65B9\u5F0F</th><th>\u610F\u5411\u9879\u76EE</th><th>\u72B6\u6001</th><th>\u63D0\u4EA4\u65F6\u95F4</th><th></th></tr></thead>
              <tbody>
                ${a.recentInquiries.map(i=>`
                  <tr>
                    <td><div class="table-contact"><span class="table-avatar">${c(i.name.slice(0,1))}</span><div class="table-cell-stack"><strong>${c(i.name)}</strong><span>${c(i.company||"\u4E2A\u4EBA / \u672A\u586B\u5199\u516C\u53F8")}</span></div></div></td>
                    <td>${c(i.phone)}</td>
                    <td>${c(i.projectName||"\u672A\u6307\u5B9A\u9879\u76EE")}</td>
                    <td><span class="status-pill ${i.status}">${H[i.status]}</span></td>
                    <td>${A(i.createdAt)}</td>
                    <td><button class="action-link" type="button" data-open-inquiry="${i.id}">\u67E5\u770B</button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          `:'<div class="table-empty">\u6682\u65F6\u8FD8\u6CA1\u6709\u5408\u4F5C\u54A8\u8BE2</div>'}
        </div>
      `:'<div class="table-empty">\u5F53\u524D\u8D26\u53F7\u6CA1\u6709\u67E5\u770B\u54A8\u8BE2\u7559\u8A00\u7684\u6743\u9650</div>'}
    </section>
  `,s.querySelector('[data-dashboard-action="new-project"]')?.addEventListener("click",()=>z()),s.querySelector('[data-dashboard-action="inquiries"]')?.addEventListener("click",()=>j("inquiries")),s.querySelector('[data-go-view="analytics"]')?.addEventListener("click",()=>j("analytics")),s.querySelector('[data-go-view="inquiries"]')?.addEventListener("click",()=>j("inquiries")),s.querySelectorAll("[data-open-inquiry]").forEach(i=>{i.addEventListener("click",()=>ie(Number(i.dataset.openInquiry)))})}function ge(){let t=new Date().getHours();return t<6?"\u591C\u6DF1\u4E86":t<12?"\u65E9\u4E0A\u597D":t<18?"\u4E0B\u5348\u597D":"\u665A\u4E0A\u597D"}function L(t,e,a,s,i){let r={eye:'<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/>',download:'<path d="M12 3v12m-4-4 4 4 4-4"/><path d="M5 20h14"/>',message:'<path d="M4 5h16v12H9l-5 4V5Z"/><path d="M8 9h8M8 12.5h5"/>',folder:'<path d="M3 6h7l2 2h9v11H3V6Z"/>'};return`
    <article class="stat-card">
      <div class="stat-card-head">
        <span class="stat-card-label">${c(t)}</span>
        <span class="stat-icon ${i}"><svg viewBox="0 0 24 24" aria-hidden="true">${r[s]}</svg></span>
      </div>
      <div class="stat-card-value">${Number(e||0).toLocaleString("zh-CN")}</div>
      <div class="stat-card-foot"><span class="stat-detail">${c(a)}</span></div>
    </article>
  `}function te(t,e={}){let a=t||[],s=Math.max(1,...a.map(r=>Math.max(Number(r.visits||0),Number(r.downloads||0)))),i=a.length>20?5:a.length>10?2:1;return`
    <div class="chart-wrap">
      <div class="chart-grid"><i></i><i></i><i></i><i></i></div>
      <div class="chart-bars" role="img" aria-label="${c(e.label||"\u8BBF\u95EE\u4E0E\u4E0B\u8F7D\u8D8B\u52BF\u56FE")}">
        ${a.map((r,o)=>{let u=Math.max(1,Number(r.visits||0)/s*100),w=Math.max(1,Number(r.downloads||0)/s*100),$=String(r.day||"").slice(5).replace("-","/");return`
            <div class="chart-day" title="${c(r.day)}\uFF1A\u8BBF\u95EE ${r.visits}\uFF0C\u4E0B\u8F7D ${r.downloads}">
              <div class="chart-bar-group">
                <i class="chart-bar" style="height:${u.toFixed(2)}%"></i>
                <i class="chart-bar download" style="height:${w.toFixed(2)}%"></i>
              </div>
              <span>${o%i===0||o===a.length-1?$:""}</span>
            </div>
          `}).join("")}
      </div>
    </div>
  `}function M(t){let e=l("inquiryBadge");if(!e)return;let a=Number(t||0);e.hidden=a<=0||!S("inquiries"),e.textContent=a>99?"99+":String(a)}async function he(t){let e=n.analyticsRange,[a,s]=await Promise.all([m(`/api/admin/overview?range=${e}`),m(`/api/admin/analytics/projects?range=${e}`)]);if(t!==n.renderToken)return;let i=a.data,r=s.data;n.overview=i,M(i.summary.unreadInquiries);let o=l("viewRoot");o.innerHTML=`
    <div class="view-toolbar">
      <div class="view-toolbar-left">
        <div><h2>\u6570\u636E\u8868\u73B0</h2><p>\u6309\u65F6\u95F4\u8303\u56F4\u67E5\u770B\u7AD9\u70B9\u4E0E\u5355\u9879\u76EE\u8868\u73B0</p></div>
      </div>
      <div class="range-tabs">
        ${q("7","\u8FD1 7 \u5929")}
        ${q("30","\u8FD1 30 \u5929")}
        ${q("90","\u8FD1 90 \u5929")}
        ${q("all","\u5168\u90E8")}
      </div>
    </div>

    <div class="analytics-summary">
      ${N("\u7AD9\u70B9\u8BBF\u95EE",i.summary.visits,"eye")}
      ${N("\u8F6F\u4EF6\u4E0B\u8F7D",i.summary.softwareDownloads,"download")}
      ${N("\u8D44\u6599\u4E0B\u8F7D",i.summary.documentDownloads,"file")}
      ${N("\u5408\u4F5C\u54A8\u8BE2",i.summary.inquiries,"message")}
    </div>

    <div class="analytics-chart-grid">
      <section class="data-panel chart-panel">
        <div class="panel-heading">
          <div><h3>\u8BBF\u95EE\u4E0E\u4E0B\u8F7D\u8D8B\u52BF</h3><p>${e==="all"?"\u603B\u4F53\u6C47\u603B\uFF0C\u8D8B\u52BF\u5C55\u793A\u6700\u8FD1 30 \u5929":G(e)}</p></div>
          <div class="chart-legend"><span><i></i>\u8BBF\u95EE</span><span><i></i>\u4E0B\u8F7D</span></div>
        </div>
        ${te(i.trend,{label:"\u8BBF\u95EE\u4E0E\u4E0B\u8F7D\u8D8B\u52BF"})}
      </section>
      <section class="data-panel">
        <div class="panel-heading"><div><h3>\u8BBF\u95EE\u91CF Top 5</h3><p>\u9879\u76EE\u5173\u6CE8\u7A0B\u5EA6</p></div></div>
        <div class="top-projects-list">
          ${i.topProjects.length?i.topProjects.map((u,w)=>`
            <div class="top-project-item">
              <span class="top-project-index">${String(w+1).padStart(2,"0")}</span>
              <div><h4>${c(u.name)}</h4><p>${u.downloads} \u6B21\u4E0B\u8F7D</p></div>
              <span class="top-project-number">${u.views}</span>
            </div>
          `).join(""):'<div class="table-empty compact">\u6240\u9009\u65F6\u95F4\u8303\u56F4\u5185\u6682\u65E0\u8BBF\u95EE\u6570\u636E</div>'}
        </div>
      </section>
    </div>

    <section class="data-panel">
      <div class="panel-heading">
        <div><h3>\u5355\u9879\u76EE\u6570\u636E</h3><p>\u8BBF\u95EE\u6B21\u6570\u3001\u8F6F\u4EF6\u4E0B\u8F7D\u91CF\u4E0E\u8D44\u6599\u4E0B\u8F7D\u91CF</p></div>
        <span class="muted-text">${e==="all"?"\u5168\u90E8\u65F6\u95F4":`\u7EDF\u8BA1\u5468\u671F\uFF1A${G(e)}`}</span>
      </div>
      <div class="recent-table-wrap">
        ${r.length?`
          <table class="admin-table">
            <thead><tr><th>\u9879\u76EE\u540D\u79F0</th><th>\u72B6\u6001</th><th>\u8BBF\u95EE\u6B21\u6570</th><th>\u8F6F\u4EF6\u4E0B\u8F7D</th><th>\u8D44\u6599\u4E0B\u8F7D</th><th>\u4E0B\u8F7D\u5408\u8BA1</th></tr></thead>
            <tbody>
              ${r.map(u=>`
                <tr>
                  <td><strong>${c(u.name)}</strong></td>
                  <td><span class="status-pill ${u.published?"published":"hidden"}">${u.published?"\u5DF2\u4E0A\u67B6":"\u5DF2\u4E0B\u67B6"}</span></td>
                  <td>${u.views.toLocaleString("zh-CN")}</td>
                  <td>${u.softwareDownloads.toLocaleString("zh-CN")}</td>
                  <td>${u.documentDownloads.toLocaleString("zh-CN")}</td>
                  <td><strong>${u.totalDownloads.toLocaleString("zh-CN")}</strong></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        `:'<div class="table-empty">\u6682\u65E0\u9879\u76EE\u6570\u636E</div>'}
      </div>
    </section>
  `,o.querySelectorAll("[data-analytics-range]").forEach(u=>{u.addEventListener("click",()=>{n.analyticsRange=u.dataset.analyticsRange,h()})})}function q(t,e){return`<button class="${n.analyticsRange===t?"active":""}" type="button" data-analytics-range="${t}">${e}</button>`}function G(t){return`\u8FD1 ${t} \u5929`}function N(t,e,a){return`
    <div class="analytics-mini-card">
      <span><svg viewBox="0 0 24 24" aria-hidden="true">${{eye:'<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/>',download:'<path d="M12 3v12m-4-4 4 4 4-4"/><path d="M5 20h14"/>',file:'<path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v5h5"/>',message:'<path d="M4 5h16v12H9l-5 4V5Z"/>'}[a]}</svg></span>
      <div><strong>${Number(e||0).toLocaleString("zh-CN")}</strong><small>${t}</small></div>
    </div>
  `}async function be(t){let e=new URLSearchParams;for(let[r,o]of Object.entries(g.projects))o&&e.set(r,o);let[a,s]=await Promise.all([m(`/api/admin/projects?${e}`),m("/api/admin/categories").catch(()=>({data:[]}))]);if(t!==n.renderToken)return;n.projects=a.data,s.data?.length&&(n.categories=s.data);let i=l("viewRoot");i.innerHTML=`
    <div class="view-toolbar">
      <div class="view-toolbar-left">
        <div><h2>\u5168\u90E8\u9879\u76EE</h2><p>\u5171 ${n.projects.length} \u4E2A\u9879\u76EE\u7B26\u5408\u5F53\u524D\u7B5B\u9009</p></div>
      </div>
      <div class="view-toolbar-right">
        <button class="primary-button" type="button" id="newProjectButton">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
          \u65B0\u589E\u9879\u76EE
        </button>
      </div>
    </div>
    <section class="data-panel">
      <div class="filter-bar">
        <form id="projectFilterForm">
          <label class="filter-search">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/></svg>
            <input type="search" name="search" value="${c(g.projects.search)}" placeholder="\u641C\u7D22\u9879\u76EE\u540D\u79F0\u3001\u7B80\u4ECB\u6216\u6807\u7B7E">
          </label>
          <select class="filter-select" name="categoryId">
            <option value="">\u5168\u90E8\u5206\u7C7B</option>
            ${n.categories.map(r=>`<option value="${r.id}" ${String(g.projects.categoryId)===String(r.id)?"selected":""}>${c(r.name)}</option>`).join("")}
          </select>
          <select class="filter-select" name="status">
            ${y("","\u5168\u90E8\u72B6\u6001",g.projects.status)}
            ${y("published","\u5DF2\u4E0A\u67B6",g.projects.status)}
            ${y("hidden","\u5DF2\u4E0B\u67B6",g.projects.status)}
          </select>
          <select class="filter-select" name="sort">
            ${y("sort_desc","\u6392\u5E8F\u6743\u91CD",g.projects.sort)}
            ${y("views_desc","\u6D4F\u89C8\u91CF",g.projects.sort)}
            ${y("updated_desc","\u6700\u8FD1\u66F4\u65B0",g.projects.sort)}
            ${y("name_asc","\u9879\u76EE\u540D\u79F0",g.projects.sort)}
            ${y("oldest","\u521B\u5EFA\u6700\u65E9",g.projects.sort)}
          </select>
          <button class="filter-button" type="submit">\u7B5B\u9009</button>
          <button class="filter-button" type="button" data-clear-project-filter>\u91CD\u7F6E</button>
        </form>
        <span class="filter-result-text">\u66F4\u65B0\u540E\u524D\u53F0\u81EA\u52A8\u751F\u6548</span>
      </div>
      <div class="batch-bar" id="projectBatchBar" hidden>
        \u5DF2\u9009\u62E9 <strong id="projectSelectedCount">0</strong> \u4E2A\u9879\u76EE
        <div class="batch-actions">
          <button class="small-button" type="button" data-batch-action="publish">\u6279\u91CF\u4E0A\u67B6</button>
          <button class="small-button" type="button" data-batch-action="unpublish">\u6279\u91CF\u4E0B\u67B6</button>
          <button class="small-button" type="button" data-batch-action="delete">\u6279\u91CF\u5220\u9664</button>
        </div>
      </div>
      <div class="recent-table-wrap">
        ${n.projects.length?`
          <table class="admin-table projects-table">
            <thead>
              <tr>
                <th class="table-checkbox"><input class="checkbox" type="checkbox" id="projectSelectAll" aria-label="\u5168\u9009\u9879\u76EE"></th>
                <th>\u9879\u76EE</th><th>\u5206\u7C7B / \u6807\u7B7E</th><th>\u6587\u4EF6</th><th>\u6D4F\u89C8</th><th>\u6392\u5E8F</th><th>\u4E0A\u67B6</th><th>\u66F4\u65B0\u65F6\u95F4</th><th>\u64CD\u4F5C</th>
              </tr>
            </thead>
            <tbody>
              ${n.projects.map(r=>fe(r)).join("")}
            </tbody>
          </table>
        `:'<div class="table-empty">\u6CA1\u6709\u627E\u5230\u7B26\u5408\u7B5B\u9009\u6761\u4EF6\u7684\u9879\u76EE</div>'}
      </div>
    </section>
  `,l("newProjectButton")?.addEventListener("click",()=>z()),l("projectFilterForm")?.addEventListener("submit",r=>{r.preventDefault();let o=r.currentTarget;g.projects={search:o.elements.search.value.trim(),categoryId:o.elements.categoryId.value,status:o.elements.status.value,sort:o.elements.sort.value},h()}),i.querySelector("[data-clear-project-filter]")?.addEventListener("click",()=>{g.projects={search:"",categoryId:"",status:"",sort:"sort_desc"},h()}),ye(i)}function y(t,e,a){return`<option value="${t}" ${String(t)===String(a)?"selected":""}>${e}</option>`}function fe(t){return`
    <tr data-project-row="${t.id}">
      <td class="table-checkbox"><input class="checkbox project-row-checkbox" type="checkbox" value="${t.id}" aria-label="\u9009\u62E9 ${c(t.name)}"></td>
      <td>
        <div class="project-table-name">
          <span class="project-cover-thumb"><img src="${c(f(t.coverCardUrl||t.coverUrl||"/assets/favicon.svg"))}" alt="" loading="lazy" width="720" height="405" decoding="async"></span>
          <span class="table-cell-stack"><strong>${c(t.name)}</strong><span>${c(t.slogan)}</span></span>
        </div>
      </td>
      <td>
        <div class="table-cell-stack">
          <strong>${c(t.categoryName)}</strong>
          <div class="mini-tags">${(t.tags||[]).slice(0,3).map(e=>`<span>${c(e)}</span>`).join("")}</div>
        </div>
      </td>
      <td><div class="file-count-badge"><span>\u8F6F\u4EF6 ${t.softwareCount}</span><span>\u8D44\u6599 ${t.documentCount}</span><span>\u94FE\u63A5 ${t.linkCount||0}</span></div></td>
      <td><span class="project-view-count">${Number(t.viewCount||0).toLocaleString("zh-CN")}</span></td>
      <td>${t.sortWeight}</td>
      <td>
        <label class="switch-control" title="\u5207\u6362\u4E0A\u67B6\u72B6\u6001">
          <input type="checkbox" data-project-publish="${t.id}" ${t.published?"checked":""}>
          <i></i><span>${t.published?"\u5DF2\u4E0A\u67B6":"\u5DF2\u4E0B\u67B6"}</span>
        </label>
      </td>
      <td>${A(t.updatedAt)}</td>
      <td>
        <div class="row-actions">
          <button class="action-link" type="button" data-project-action="edit" data-project-id="${t.id}">\u7F16\u8F91</button>
          <button class="action-link" type="button" data-project-action="files" data-project-id="${t.id}">\u6587\u4EF6</button>
          <button class="action-link danger" type="button" data-project-action="delete" data-project-id="${t.id}">\u5220\u9664</button>
        </div>
      </td>
    </tr>
  `}function ye(t){t.querySelectorAll("[data-project-action]").forEach(i=>{i.addEventListener("click",async()=>{let r=Number(i.dataset.projectId),o=n.projects.find(u=>u.id===r);i.dataset.projectAction==="edit"&&z(r),i.dataset.projectAction==="files"&&Te(r),i.dataset.projectAction==="delete"&&o&&x({title:"\u5220\u9664\u9879\u76EE",text:`\u786E\u5B9A\u5220\u9664\u201C${o.name}\u201D\u5417\uFF1F\u9879\u76EE\u5185\u5BB9\u3001\u5173\u8054\u6587\u4EF6\u4E0E\u4E0B\u8F7D\u8BB0\u5F55\u4F1A\u4E00\u5E76\u5220\u9664\uFF0C\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002`,callback:async()=>{try{await m(`/api/admin/projects/${r}`,{method:"DELETE"}),d("\u9879\u76EE\u5DF2\u5220\u9664","success"),h()}catch(u){d(u.message||"\u5220\u9664\u5931\u8D25","error")}}})})}),t.querySelectorAll("[data-project-publish]").forEach(i=>{i.addEventListener("change",async()=>{let r=Number(i.dataset.projectPublish),o=i.checked;i.disabled=!0;try{await m(`/api/admin/projects/${r}`,{method:"PATCH",body:{published:o}});let u=n.projects.find($=>$.id===r);u&&(u.published=o);let w=i.parentElement.querySelector("span");w&&(w.textContent=o?"\u5DF2\u4E0A\u67B6":"\u5DF2\u4E0B\u67B6"),d(o?"\u9879\u76EE\u5DF2\u4E0A\u67B6":"\u9879\u76EE\u5DF2\u4E0B\u67B6","success")}catch(u){i.checked=!o,d(u.message||"\u72B6\u6001\u66F4\u65B0\u5931\u8D25","error")}finally{i.disabled=!1}})});let e=[...t.querySelectorAll(".project-row-checkbox")],a=l("projectSelectAll"),s=()=>{let i=e.filter(r=>r.checked);l("projectBatchBar").hidden=i.length===0,v("projectSelectedCount",i.length),a&&(a.checked=i.length>0&&i.length===e.length,a.indeterminate=i.length>0&&i.length<e.length)};a?.addEventListener("change",()=>{e.forEach(i=>{i.checked=a.checked}),s()}),e.forEach(i=>i.addEventListener("change",s)),t.querySelectorAll("[data-batch-action]").forEach(i=>{i.addEventListener("click",()=>{let r=e.filter(u=>u.checked).map(u=>Number(u.value)),o=i.dataset.batchAction;if(r.length!==0){if(o==="delete"){x({title:"\u6279\u91CF\u5220\u9664\u9879\u76EE",text:`\u786E\u5B9A\u5220\u9664\u5DF2\u9009\u62E9\u7684 ${r.length} \u4E2A\u9879\u76EE\u5417\uFF1F\u76F8\u5173\u6587\u4EF6\u4E5F\u4F1A\u4E00\u5E76\u5220\u9664\uFF0C\u4E14\u65E0\u6CD5\u6062\u590D\u3002`,callback:async()=>{try{await m("/api/admin/projects/batch",{method:"POST",body:{ids:r,action:o}}),d("\u6240\u9009\u9879\u76EE\u5DF2\u5220\u9664","success"),h()}catch(u){d(u.message||"\u6279\u91CF\u5220\u9664\u5931\u8D25","error")}}});return}we(r,o)}})})}async function we(t,e){try{let a=await m("/api/admin/projects/batch",{method:"POST",body:{ids:t,action:e}});d(`\u5DF2\u66F4\u65B0 ${a.data.affected} \u4E2A\u9879\u76EE`,"success"),h()}catch(a){d(a.message||"\u6279\u91CF\u64CD\u4F5C\u5931\u8D25","error")}}async function z(t=null){try{if(!n.categories.length)try{let s=await m("/api/admin/categories");n.categories=s.data}catch{n.categories=[]}let e=t?(await m(`/api/admin/projects/${t}`)).data:{name:"",slogan:"",description:"",highlights:[],tags:[],categoryId:null,coverUrl:"",sortWeight:0,viewCount:0,published:!0};n.editingProjectId=t,n.projectCoverUrl=e.coverUrl||"";let a=l("projectForm");a.reset(),a.elements.name.value=e.name||"",a.elements.slogan.value=e.slogan||"",a.elements.description.value=e.description||"",a.elements.highlights.value=(e.highlights||[]).join(`
`),a.elements.tags.value=(e.tags||[]).join("\uFF0C"),a.elements.sortWeight.value=e.sortWeight??0,a.elements.viewCount.value=e.viewCount??0,a.elements.published.checked=e.published!==!1,a.elements.coverUrl.value=n.projectCoverUrl,a.elements.categoryId.innerHTML=`
      <option value="">\u672A\u5206\u7C7B</option>
      ${n.categories.map(s=>`<option value="${s.id}">${c(s.name)}</option>`).join("")}
    `,a.elements.categoryId.value=e.categoryId?String(e.categoryId):"",v("projectEditorTitle",t?"\u7F16\u8F91\u9879\u76EE":"\u65B0\u589E\u9879\u76EE"),R(n.projectCoverUrl),l("coverUploadProgress").hidden=!0,l("projectEditorDialog").showModal(),E()}catch(e){d(e.message||"\u9879\u76EE\u5185\u5BB9\u52A0\u8F7D\u5931\u8D25","error")}}function R(t){n.projectCoverUrl=t||"";let e=l("projectCoverPreview");if(l("projectCoverUrl").value=n.projectCoverUrl,e.classList.toggle("has-image",!!n.projectCoverUrl),e.querySelector("img")?.remove(),n.projectCoverUrl){let a=document.createElement("img");a.src=n.projectCoverUrl,a.alt="\u9879\u76EE\u5C01\u9762\u9884\u89C8",a.addEventListener("error",()=>{a.remove(),e.classList.remove("has-image")}),e.prepend(a)}}function $e(){let t=l("projectForm");l("projectCoverInput").addEventListener("change",async e=>{let a=e.target.files?.[0];if(!a)return;if(!["image/jpeg","image/png","image/webp"].includes(a.type)){d("\u5C01\u9762\u4EC5\u652F\u6301 JPG\u3001PNG \u6216 WEBP \u56FE\u7247","error"),e.target.value="";return}if(a.size>5*1024*1024){d("\u5C01\u9762\u56FE\u7247\u4E0D\u80FD\u8D85\u8FC7 5MB","error"),e.target.value="";return}let s=l("coverUploadProgress");s.hidden=!1;let i=new FormData;i.append("file",a);try{let r=await m("/api/admin/upload/cover",{method:"POST",body:i});R(r.data.url),d("\u5C01\u9762\u5DF2\u4E0A\u4F20","success")}catch(r){d(r.message||"\u5C01\u9762\u4E0A\u4F20\u5931\u8D25","error")}finally{s.hidden=!0,e.target.value=""}}),l("removeProjectCover").addEventListener("click",()=>{R("")}),t.addEventListener("submit",async e=>{e.preventDefault();let a={name:t.elements.name.value.trim(),slogan:t.elements.slogan.value.trim(),description:t.elements.description.value.trim(),highlights:t.elements.highlights.value.split(/\n+/).map(i=>i.trim()).filter(Boolean),tags:t.elements.tags.value.split(/[,，]/).map(i=>i.trim()).filter(Boolean),categoryId:t.elements.categoryId.value?Number(t.elements.categoryId.value):null,coverUrl:n.projectCoverUrl,sortWeight:Number(t.elements.sortWeight.value||0),viewCount:Number(t.elements.viewCount.value||0),published:t.elements.published.checked};if(t.elements.name.setCustomValidity(a.name.length<2?"\u9879\u76EE\u540D\u79F0\u81F3\u5C11\u9700\u8981 2 \u4E2A\u5B57\u7B26":""),t.elements.tags.setCustomValidity(a.tags.length<2?"\u8BF7\u81F3\u5C11\u586B\u5199\u4E24\u4E2A\u9879\u76EE\u6807\u7B7E\uFF0C\u7528\u9017\u53F7\u5206\u9694":""),t.elements.highlights.setCustomValidity(a.highlights.length<1?"\u8BF7\u81F3\u5C11\u586B\u5199\u4E00\u4E2A\u529F\u80FD\u4EAE\u70B9":""),!t.checkValidity()){t.reportValidity();return}let s=l("projectSubmitError");s.hidden=!0,s.textContent="",b(t,!0);try{let i=n.editingProjectId?`/api/admin/projects/${n.editingProjectId}`:"/api/admin/projects";await m(i,{method:n.editingProjectId?"PATCH":"POST",body:a}),d(n.editingProjectId?"\u9879\u76EE\u5DF2\u66F4\u65B0":"\u9879\u76EE\u5DF2\u521B\u5EFA","success"),k("projectEditorDialog"),h()}catch(i){s.textContent=i.message||"\u9879\u76EE\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u586B\u5199\u5185\u5BB9\u540E\u91CD\u8BD5",s.hidden=!1,d(i.message||"\u9879\u76EE\u4FDD\u5B58\u5931\u8D25","error")}finally{b(t,!1)}}),["name","tags","highlights"].forEach(e=>{t.elements[e].addEventListener("input",()=>{t.elements[e].setCustomValidity(""),l("projectSubmitError").hidden=!0})})}async function ke(t){let e=await m("/api/admin/categories");if(t!==n.renderToken)return;n.categories=e.data;let a=l("viewRoot");a.innerHTML=`
    <div class="view-toolbar">
      <div class="view-toolbar-left"><div><h2>\u9879\u76EE\u5206\u7C7B</h2><p>\u5171 ${n.categories.length} \u4E2A\u5206\u7C7B\uFF0C\u70B9\u51FB\u6392\u5E8F\u6743\u91CD\u53EF\u63A7\u5236\u524D\u53F0\u987A\u5E8F</p></div></div>
      <button class="primary-button" type="button" id="newCategoryButton">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
        \u65B0\u589E\u5206\u7C7B
      </button>
    </div>
    ${n.categories.length?`
      <div class="category-card-grid">
        ${n.categories.map(s=>Ee(s)).join("")}
      </div>
    `:`
      <div class="data-panel">
        <div class="table-empty">
          <div><p>\u8FD8\u6CA1\u6709\u9879\u76EE\u5206\u7C7B\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u5206\u7C7B\u6765\u7EC4\u7EC7\u9879\u76EE\u5185\u5BB9\u3002</p><button class="primary-button" type="button" data-add-empty-category>\u65B0\u589E\u5206\u7C7B</button></div>
        </div>
      </div>
    `}
  `,l("newCategoryButton")?.addEventListener("click",()=>F()),a.querySelector("[data-add-empty-category]")?.addEventListener("click",()=>F()),a.querySelectorAll("[data-category-action]").forEach(s=>{s.addEventListener("click",()=>{let i=Number(s.dataset.categoryId),r=n.categories.find(o=>o.id===i);r&&(s.dataset.categoryAction==="edit"&&F(r),s.dataset.categoryAction==="delete"&&x({title:"\u5220\u9664\u5206\u7C7B",text:`\u786E\u5B9A\u5220\u9664\u201C${r.name}\u201D\u5417\uFF1F\u8BE5\u5206\u7C7B\u4E0B\u7684 ${r.projectCount} \u4E2A\u9879\u76EE\u4F1A\u53D8\u4E3A\u672A\u5206\u7C7B\uFF0C\u9879\u76EE\u672C\u8EAB\u4E0D\u4F1A\u88AB\u5220\u9664\u3002`,callback:async()=>{try{await m(`/api/admin/categories/${i}`,{method:"DELETE"}),d("\u5206\u7C7B\u5DF2\u5220\u9664","success"),h()}catch(o){d(o.message||"\u5206\u7C7B\u5220\u9664\u5931\u8D25","error")}}}))})}),a.querySelectorAll("[data-category-active]").forEach(s=>{s.addEventListener("change",async()=>{s.disabled=!0;try{await m(`/api/admin/categories/${s.dataset.categoryActive}`,{method:"PATCH",body:{active:s.checked}});let i=s.parentElement.querySelector("span");i&&(i.textContent=s.checked?"\u663E\u793A":"\u9690\u85CF"),d(s.checked?"\u5206\u7C7B\u5DF2\u663E\u793A":"\u5206\u7C7B\u5DF2\u9690\u85CF","success")}catch(i){s.checked=!s.checked,d(i.message||"\u72B6\u6001\u66F4\u65B0\u5931\u8D25","error")}finally{s.disabled=!1}})})}function Ee(t){return`
    <article class="category-admin-card">
      <div class="category-card-top">
        <span class="category-icon-box">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h6v6H4zM14 5h6v6h-6zM4 15h6v6H4zM14 15h6v6h-6z"/></svg>
        </span>
        <span class="category-order">ORDER ${t.sortOrder}</span>
      </div>
      <h3>${c(t.name)}</h3>
      <p>${c(t.description||"\u6682\u672A\u586B\u5199\u5206\u7C7B\u8BF4\u660E")}</p>
      <div class="category-card-footer">
        <span class="category-project-count"><b>${t.projectCount}</b> \u4E2A\u9879\u76EE</span>
        <div class="category-actions">
          <label class="switch-control">
            <input type="checkbox" data-category-active="${t.id}" ${t.active?"checked":""}>
            <i></i><span>${t.active?"\u663E\u793A":"\u9690\u85CF"}</span>
          </label>
          <button class="action-link" type="button" data-category-action="edit" data-category-id="${t.id}">\u7F16\u8F91</button>
          <button class="action-link danger" type="button" data-category-action="delete" data-category-id="${t.id}">\u5220\u9664</button>
        </div>
      </div>
    </article>
  `}function F(t=null){let e=l("categoryForm");e.reset(),e.elements.id.value=t?.id||"",e.elements.name.value=t?.name||"",e.elements.description.value=t?.description||"",e.elements.sortOrder.value=t?.sortOrder??0,e.elements.active.checked=t?.active!==!1,v("categoryDialogTitle",t?"\u7F16\u8F91\u5206\u7C7B":"\u65B0\u589E\u5206\u7C7B"),l("categoryDialog").showModal(),E()}function Pe(){let t=l("categoryForm");t.addEventListener("submit",async e=>{if(e.preventDefault(),!t.checkValidity()){t.reportValidity();return}b(t,!0);let a=t.elements.id.value,s={name:t.elements.name.value.trim(),description:t.elements.description.value.trim(),sortOrder:Number(t.elements.sortOrder.value||0),active:t.elements.active.checked};try{await m(a?`/api/admin/categories/${a}`:"/api/admin/categories",{method:a?"PATCH":"POST",body:s}),d(a?"\u5206\u7C7B\u5DF2\u66F4\u65B0":"\u5206\u7C7B\u5DF2\u521B\u5EFA","success"),k("categoryDialog"),h()}catch(i){d(i.message||"\u5206\u7C7B\u4FDD\u5B58\u5931\u8D25","error")}finally{b(t,!1)}})}async function Te(t){try{let e=await m(`/api/admin/projects/${t}`);n.fileProject=e.data,v("fileManagerTitle",e.data.name),v("fileManagerSubtitle","\u7BA1\u7406\u8F6F\u4EF6\u3001\u8D44\u6599\u4E0E\u5916\u90E8\u8DF3\u8F6C\u94FE\u63A5"),l("fileUploadForm").reset(),l("projectLinkForm").reset(),ae(),l("fileManagerDialog").showModal(),E()}catch(e){d(e.message||"\u9879\u76EE\u6587\u4EF6\u52A0\u8F7D\u5931\u8D25","error")}}function ae(){let t=n.fileProject;if(!t)return;let e=t.files||[],a=t.links||[];v("fileTotalText",`\u5171 ${e.length+a.length} \u4E2A\u8D44\u6E90\uFF08\u6587\u4EF6 ${e.length} \xB7 \u94FE\u63A5 ${a.length}\uFF09`);let s=l("adminFileList");if(e.length===0&&a.length===0){s.innerHTML='<div class="table-empty compact">\u8BE5\u9879\u76EE\u8FD8\u6CA1\u6709\u8D44\u6E90\u3002\u53EF\u4E0A\u4F20\u8F6F\u4EF6\u5B89\u88C5\u5305\u3001\u8D44\u6599\u6587\u6863\uFF0C\u6216\u6DFB\u52A0\u5916\u90E8\u8DF3\u8F6C\u94FE\u63A5\u3002</div>';return}let i=e.map(o=>`
    <div class="admin-file-row" data-file-row="${o.id}">
      <div class="admin-file-main">
        <span class="admin-file-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true">${o.type==="software"?'<path d="M12 3v12m-4-4 4 4 4-4"/><path d="M5 20h14"/>':'<path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v5h5"/>'}</svg>
        </span>
        <span class="table-cell-stack">
          <strong title="${c(o.displayName)}">${c(o.displayName)}</strong>
          <span>${W(o.size)} \xB7 ${A(o.createdAt)}</span>
        </span>
      </div>
      <span class="type-pill ${o.type}">${o.type==="software"?"\u8F6F\u4EF6\u5305":"\u9879\u76EE\u8D44\u6599"}</span>
      <span class="muted-text">${c(o.mimeType||"\u6587\u4EF6")}</span>
      <span class="status-pill published">\u53EF\u4E0B\u8F7D</span>
      <div class="file-row-actions">
        <button class="action-link" type="button" data-file-action="download" data-file-id="${o.id}">\u4E0B\u8F7D</button>
        <button class="action-link" type="button" data-file-action="rename" data-file-id="${o.id}">\u91CD\u547D\u540D</button>
        <button class="action-link" type="button" data-file-action="replace" data-file-id="${o.id}">\u66FF\u6362</button>
        <button class="action-link danger" type="button" data-file-action="delete" data-file-id="${o.id}">\u5220\u9664</button>
      </div>
    </div>
  `).join(""),r=a.map(o=>{let u="\u5916\u90E8\u94FE\u63A5";try{u=new URL(o.url).hostname}catch{}return`
      <div class="admin-file-row" data-link-row="${o.id}">
        <div class="admin-file-main">
          <span class="admin-file-icon link">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.2 1.2"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.2-1.2"/></svg>
          </span>
          <span class="table-cell-stack">
            <strong title="${c(o.displayName)}">${c(o.displayName)}</strong>
            <span title="${c(o.url)}">${c(o.url)}</span>
          </span>
        </div>
        <span class="type-pill link">\u5916\u90E8\u94FE\u63A5</span>
        <span class="muted-text">${c(u)}</span>
        <span class="status-pill published">\u53EF\u8DF3\u8F6C</span>
        <div class="file-row-actions">
          <a class="action-link" href="${c(o.url)}" target="_blank" rel="noopener noreferrer">\u8BBF\u95EE</a>
          <button class="action-link" type="button" data-link-action="rename" data-link-id="${o.id}">\u540D\u79F0</button>
          <button class="action-link" type="button" data-link-action="url" data-link-id="${o.id}">\u5730\u5740</button>
          <button class="action-link danger" type="button" data-link-action="delete" data-link-id="${o.id}">\u5220\u9664</button>
        </div>
      </div>
    `}).join("");s.innerHTML=i+r}async function T(){if(!n.fileProject)return;let t=await m(`/api/admin/projects/${n.fileProject.id}`);n.fileProject=t.data,ae()}function Se(){let t=l("fileUploadForm");t.addEventListener("submit",async a=>{if(a.preventDefault(),!n.fileProject)return;let s=t.elements.file.files?.[0];if(!s){d("\u8BF7\u9009\u62E9\u8981\u4E0A\u4F20\u7684\u6587\u4EF6","error");return}b(t,!0);let i=new FormData;i.append("file",s),i.append("type",t.elements.type.value),i.append("displayName",t.elements.displayName.value.trim()||s.name);try{await m(`/api/admin/projects/${n.fileProject.id}/files`,{method:"POST",body:i}),await T(),t.reset(),d("\u6587\u4EF6\u5DF2\u4E0A\u4F20\uFF0C\u524D\u53F0\u53EF\u7ACB\u5373\u4E0B\u8F7D","success")}catch(r){d(r.message||"\u6587\u4EF6\u4E0A\u4F20\u5931\u8D25","error")}finally{b(t,!1)}});let e=l("projectLinkForm");e.addEventListener("submit",async a=>{if(a.preventDefault(),!n.fileProject)return;let s=e.elements.displayName.value.trim(),i=e.elements.url.value.trim();if(!s){d("\u8BF7\u586B\u5199\u94FE\u63A5\u5728\u524D\u53F0\u663E\u793A\u7684\u540D\u79F0","error"),e.elements.displayName.focus();return}let r;try{r=new URL(i)}catch{d("\u8BF7\u586B\u5199\u5B8C\u6574\u7684 http:// \u6216 https:// \u94FE\u63A5","error"),e.elements.url.focus();return}if(!["http:","https:"].includes(r.protocol)){d("\u94FE\u63A5\u4EC5\u652F\u6301 HTTP \u6216 HTTPS \u5730\u5740","error");return}b(e,!0);try{await m(`/api/admin/projects/${n.fileProject.id}/links`,{method:"POST",body:{displayName:s,url:r.toString(),sortOrder:0}}),await T(),e.reset(),d("\u8DF3\u8F6C\u94FE\u63A5\u5DF2\u6DFB\u52A0\uFF0C\u524D\u53F0\u53EF\u7ACB\u5373\u8BBF\u95EE","success")}catch(o){d(o.message||"\u94FE\u63A5\u6DFB\u52A0\u5931\u8D25","error")}finally{b(e,!1)}}),l("adminFileList").addEventListener("click",a=>{let s=a.target.closest("[data-link-action]");if(s&&n.fileProject){let u=n.fileProject.links?.find($=>$.id===Number(s.dataset.linkId));if(!u)return;let w=s.dataset.linkAction;w==="rename"&&U({title:"\u4FEE\u6539\u94FE\u63A5\u5C55\u793A\u540D\u79F0",label:"\u524D\u53F0\u663E\u793A\u7684\u94FE\u63A5\u540D\u79F0",value:u.displayName,callback:async $=>{try{await m(`/api/admin/links/${u.id}`,{method:"PATCH",body:{displayName:$}}),await T(),d("\u94FE\u63A5\u540D\u79F0\u5DF2\u66F4\u65B0","success")}catch(I){d(I.message||"\u94FE\u63A5\u540D\u79F0\u66F4\u65B0\u5931\u8D25","error")}}}),w==="url"&&U({title:"\u4FEE\u6539\u8DF3\u8F6C\u5730\u5740",label:"\u5B8C\u6574\u7684 HTTP / HTTPS \u94FE\u63A5",value:u.url,maxLength:2e3,callback:async $=>{try{await m(`/api/admin/links/${u.id}`,{method:"PATCH",body:{url:$}}),await T(),d("\u8DF3\u8F6C\u5730\u5740\u5DF2\u66F4\u65B0","success")}catch(I){d(I.message||"\u8DF3\u8F6C\u5730\u5740\u66F4\u65B0\u5931\u8D25","error")}}}),w==="delete"&&x({title:"\u5220\u9664\u8DF3\u8F6C\u94FE\u63A5",text:`\u786E\u5B9A\u5220\u9664\u201C${u.displayName}\u201D\u5417\uFF1F\u8BBF\u5BA2\u7AEF\u5165\u53E3\u4F1A\u7ACB\u5373\u5931\u6548\u3002`,callback:async()=>{try{await m(`/api/admin/links/${u.id}`,{method:"DELETE"}),await T(),d("\u8DF3\u8F6C\u94FE\u63A5\u5DF2\u5220\u9664","success")}catch($){d($.message||"\u94FE\u63A5\u5220\u9664\u5931\u8D25","error")}}});return}let i=a.target.closest("[data-file-action]");if(!i||!n.fileProject)return;let r=n.fileProject.files.find(u=>u.id===Number(i.dataset.fileId));if(!r)return;let o=i.dataset.fileAction;if(o==="download"){let u=document.createElement("a");u.href=f(`/api/admin/files/${r.id}/download`),u.download=r.displayName,document.body.append(u),u.click(),u.remove()}o==="rename"&&U({title:"\u4FEE\u6539\u6587\u4EF6\u5C55\u793A\u540D\u79F0",label:"\u524D\u53F0\u663E\u793A\u7684\u6587\u4EF6\u540D",value:r.displayName,callback:async u=>{try{await m(`/api/admin/files/${r.id}`,{method:"PATCH",body:{displayName:u}}),await T(),d("\u6587\u4EF6\u540D\u5DF2\u66F4\u65B0","success")}catch(w){d(w.message||"\u6587\u4EF6\u540D\u66F4\u65B0\u5931\u8D25","error")}}}),o==="replace"&&je(r),o==="delete"&&x({title:"\u5220\u9664\u9879\u76EE\u6587\u4EF6",text:`\u786E\u5B9A\u5220\u9664\u201C${r.displayName}\u201D\u5417\uFF1F\u524D\u53F0\u4E0B\u8F7D\u5165\u53E3\u4F1A\u7ACB\u5373\u5931\u6548\uFF0C\u539F\u6587\u4EF6\u5C06\u4ECE\u5B58\u50A8\u76EE\u5F55\u79FB\u9664\u3002`,callback:async()=>{try{await m(`/api/admin/files/${r.id}`,{method:"DELETE"}),await T(),d("\u6587\u4EF6\u5DF2\u5220\u9664","success")}catch(u){d(u.message||"\u6587\u4EF6\u5220\u9664\u5931\u8D25","error")}}})})}function je(t){let e=document.createElement("input");e.type="file",e.accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.md,.csv,.zip,.rar,.7z,.exe,.msi,.dmg,.pkg",e.addEventListener("change",async()=>{let a=e.files?.[0];if(!a)return;if(a.size>200*1024*1024){d("\u66FF\u6362\u6587\u4EF6\u4E0D\u80FD\u8D85\u8FC7 200MB","error");return}let s=new FormData;s.append("file",a),s.append("displayName",t.displayName),d("\u6B63\u5728\u66FF\u6362\u6587\u4EF6...");try{await m(`/api/admin/files/${t.id}/replace`,{method:"PUT",body:s}),await T(),d("\u6587\u4EF6\u5DF2\u66FF\u6362\uFF0C\u539F\u4E0B\u8F7D\u94FE\u63A5\u5DF2\u5931\u6548","success")}catch(i){d(i.message||"\u6587\u4EF6\u66FF\u6362\u5931\u8D25","error")}}),e.click()}async function xe(t){let e=new URLSearchParams;for(let[i,r]of Object.entries(g.inquiries))r&&e.set(i,r);let a=await m(`/api/admin/inquiries?${e}`);if(t!==n.renderToken)return;n.inquiries=a.data,M(a.meta.unreadCount);let s=l("viewRoot");s.innerHTML=`
    <div class="view-toolbar">
      <div class="view-toolbar-left"><div><h2>\u5408\u4F5C\u7EBF\u7D22</h2><p>\u5171 ${n.inquiries.length} \u6761\u8BB0\u5F55\uFF0C${a.meta.unreadCount} \u6761\u672A\u8BFB</p></div></div>
    </div>
    <section class="data-panel">
      <div class="filter-bar">
        <form id="inquiryFilterForm">
          <label class="filter-search">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/></svg>
            <input type="search" name="search" value="${c(g.inquiries.search)}" placeholder="\u641C\u7D22\u59D3\u540D\u3001\u7535\u8BDD\u3001\u516C\u53F8\u6216\u9700\u6C42">
          </label>
          <select class="filter-select" name="status">
            ${y("","\u5168\u90E8\u72B6\u6001",g.inquiries.status)}
            ${y("new","\u65B0\u7559\u8A00",g.inquiries.status)}
            ${y("processing","\u8DDF\u8FDB\u4E2D",g.inquiries.status)}
            ${y("done","\u5DF2\u5904\u7406",g.inquiries.status)}
          </select>
          <select class="filter-select" name="read">
            ${y("","\u5168\u90E8\u9605\u8BFB\u72B6\u6001",g.inquiries.read)}
            ${y("unread","\u4EC5\u672A\u8BFB",g.inquiries.read)}
            ${y("read","\u4EC5\u5DF2\u8BFB",g.inquiries.read)}
          </select>
          <button class="filter-button" type="submit">\u7B5B\u9009</button>
          <button class="filter-button" type="button" data-clear-inquiry-filter>\u91CD\u7F6E</button>
        </form>
        <span class="filter-result-text">\u7EBF\u7D22\u4EC5\u7528\u4E8E\u4E1A\u52A1\u8DDF\u8FDB</span>
      </div>
      <div class="recent-table-wrap">
        ${n.inquiries.length?`
          <table class="admin-table">
            <thead><tr><th>\u8BBF\u5BA2</th><th>\u8054\u7CFB\u65B9\u5F0F</th><th>\u610F\u5411\u9879\u76EE</th><th>\u9700\u6C42\u6458\u8981</th><th>\u72B6\u6001</th><th>\u63D0\u4EA4\u65F6\u95F4</th><th>\u64CD\u4F5C</th></tr></thead>
            <tbody>
              ${n.inquiries.map(i=>`
                <tr>
                  <td>
                    <div class="table-contact">
                      <span class="table-avatar">${c(i.name.slice(0,1))}</span>
                      <div class="table-cell-stack"><strong>${i.isRead?"":'<i class="unread-dot" style="display:inline-block;margin-right:5px"></i>'}${c(i.name)}</strong><span>${c(i.company||"\u4E2A\u4EBA / \u672A\u586B\u5199\u516C\u53F8")}</span></div>
                    </div>
                  </td>
                  <td><div class="table-cell-stack"><strong>${c(i.phone)}</strong><span>${c(i.wechat||"\u672A\u586B\u5199\u5FAE\u4FE1")}</span></div></td>
                  <td>${c(i.projectName||"\u672A\u6307\u5B9A")}</td>
                  <td><span class="muted-text">${c(i.message.slice(0,30))}${i.message.length>30?"\u2026":""}</span></td>
                  <td><span class="status-pill ${i.status}">${H[i.status]}</span></td>
                  <td>${A(i.createdAt)}</td>
                  <td><button class="action-link" type="button" data-inquiry-action="open" data-inquiry-id="${i.id}">\u67E5\u770B\u8BE6\u60C5</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        `:'<div class="table-empty">\u6682\u65E0\u7B26\u5408\u6761\u4EF6\u7684\u54A8\u8BE2\u7559\u8A00</div>'}
      </div>
    </section>
  `,l("inquiryFilterForm").addEventListener("submit",i=>{i.preventDefault();let r=i.currentTarget;g.inquiries={search:r.elements.search.value.trim(),status:r.elements.status.value,read:r.elements.read.value},h()}),s.querySelector("[data-clear-inquiry-filter]").addEventListener("click",()=>{g.inquiries={search:"",status:"",read:""},h()}),s.querySelectorAll('[data-inquiry-action="open"]').forEach(i=>{i.addEventListener("click",()=>ie(Number(i.dataset.inquiryId)))})}async function ie(t){try{let a=(await m(`/api/admin/inquiries/${t}`)).data;n.inquiryId=t,v("inquiryTime",`\u63D0\u4EA4\u4E8E ${le(a.createdAt)}`),v("inquiryAvatar",a.name.slice(0,1)),v("inquiryName",a.name),v("inquiryCompany",a.company||"\u4E2A\u4EBA / \u672A\u586B\u5199\u516C\u53F8"),v("inquiryPhone",a.phone),v("inquiryWechat",a.wechat||"\u672A\u586B\u5199"),v("inquiryProject",a.projectName||"\u672A\u6307\u5B9A\u9879\u76EE"),v("inquiryFile",a.sourceFileName||"\u672A\u6307\u5B9A\u6587\u4EF6"),v("inquiryMessage",a.message);let s=l("inquiryStatusBadge");s.className=`status-pill ${a.status}`,s.textContent=H[a.status];let i=l("inquiryForm");if(i.elements.id.value=t,i.elements.status.value=a.status,i.elements.isRead.value=a.isRead?"1":"0",i.elements.adminNote.value=a.adminNote||"",l("inquiryDialog").showModal(),E(),!a.isRead)try{await m(`/api/admin/inquiries/${t}`,{method:"PATCH",body:{isRead:!0}}),i.elements.isRead.value="1";let r=l("inquiryBadge"),o=Number.parseInt(r.textContent||"0",10)||0;M(Math.max(0,o-1))}catch{}}catch(e){d(e.message||"\u54A8\u8BE2\u8BE6\u60C5\u52A0\u8F7D\u5931\u8D25","error")}}function Ce(){let t=l("inquiryForm");t.addEventListener("submit",async e=>{e.preventDefault(),b(t,!0);try{await m(`/api/admin/inquiries/${n.inquiryId}`,{method:"PATCH",body:{status:t.elements.status.value,isRead:t.elements.isRead.value==="1",adminNote:t.elements.adminNote.value.trim()}}),d("\u54A8\u8BE2\u5904\u7406\u72B6\u6001\u5DF2\u4FDD\u5B58","success"),k("inquiryDialog"),(n.currentView==="inquiries"||n.currentView==="dashboard")&&h()}catch(a){d(a.message||"\u4FDD\u5B58\u5931\u8D25","error")}finally{b(t,!1)}}),l("deleteInquiryButton").addEventListener("click",()=>{x({title:"\u5220\u9664\u54A8\u8BE2\u8BB0\u5F55",text:"\u786E\u5B9A\u5220\u9664\u8FD9\u6761\u5408\u4F5C\u54A8\u8BE2\u5417\uFF1F\u8BBF\u5BA2\u8054\u7CFB\u65B9\u5F0F\u4E0E\u8DDF\u8FDB\u5907\u6CE8\u5C06\u6C38\u4E45\u79FB\u9664\u3002",callback:async()=>{try{await m(`/api/admin/inquiries/${n.inquiryId}`,{method:"DELETE"}),k("inquiryDialog"),d("\u54A8\u8BE2\u8BB0\u5F55\u5DF2\u5220\u9664","success"),h()}catch(e){d(e.message||"\u5220\u9664\u5931\u8D25","error")}}})})}async function Ae(t){if(!n.settings){let s=await m("/api/admin/settings");n.settings=s.data}if(n.settingsTab==="text"&&!n.contentSchema){let s=await m("/api/admin/content-schema");n.contentSchema=s.data}if(n.settingsTab==="content"){let s=await m("/api/admin/project-options");n.featuredProjectOptions=s.data}if(t!==n.renderToken)return;let e=l("viewRoot"),a=n.settingsTab;e.innerHTML=`
    <div class="view-toolbar">
      <div class="view-toolbar-left"><div><h2>\u7AD9\u70B9\u914D\u7F6E</h2><p>\u4FDD\u5B58\u540E\u524D\u53F0\u63A5\u53E3\u7ACB\u5373\u8FD4\u56DE\u65B0\u5185\u5BB9\uFF0C\u65E0\u9700\u4FEE\u6539\u4EE3\u7801</p></div></div>
      <a class="secondary-button" href="../" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v7H4V6h7"/></svg>
        \u9884\u89C8\u524D\u53F0
      </a>
    </div>
    <div class="settings-tabs">
      <button class="${a==="content"?"active":""}" type="button" data-settings-tab="content">\u9996\u9875\u6587\u6848</button>
      <button class="${a==="site"?"active":""}" type="button" data-settings-tab="site">\u7AD9\u70B9\u4FE1\u606F</button>
      <button class="${a==="claim"?"active":""}" type="button" data-settings-tab="claim">\u8D44\u6599\u9886\u53D6</button>
      <button class="${a==="widget"?"active":""}" type="button" data-settings-tab="widget">\u60AC\u6D6E\u8054\u7CFB</button>
      <button class="${a==="text"?"active":""}" type="button" data-settings-tab="text">\u5168\u7AD9\u6587\u5B57</button>
      <button class="${a==="download"?"active":""}" type="button" data-settings-tab="download">\u4E0B\u8F7D\u89C4\u5219</button>
    </div>
    <div class="settings-layout">
      <section class="data-panel settings-form-panel">
        ${Le(a)}
      </section>
      <aside class="settings-aside-card">
        ${qe(a)}
      </aside>
    </div>
  `,e.querySelectorAll("[data-settings-tab]").forEach(s=>{s.addEventListener("click",()=>{n.settingsTab=s.dataset.settingsTab,h()})}),Ne(a)}function Le(t){let e=n.settings;if(t==="site")return`
      <form id="settingsForm">
        <div class="settings-section-title"><b>01</b><div><h3>\u7AD9\u70B9\u57FA\u7840\u4FE1\u606F</h3><p>\u54C1\u724C\u540D\u79F0\u3001\u6D4F\u89C8\u5668\u6807\u9898\u4E0E\u9875\u811A\u5C55\u793A\u5185\u5BB9</p></div></div>
        <div class="form-grid two">
          ${p("\u7AD9\u70B9\u540D\u79F0","siteName",e.siteName,"\u4F8B\u5982\uFF1A\u5085\u5148\u751FAI\u9879\u76EEVIP")}
          ${p("\u54C1\u724C\u7B80\u79F0","brandShort",e.brandShort,"\u4F8B\u5982\uFF1A\u5085\u5148\u751F AI")}
        </div>
        ${p("\u6D4F\u89C8\u5668\u9875\u9762\u6807\u9898","documentTitle",e.documentTitle)}
        <div class="settings-section-title" style="margin-top:28px"><b>02</b><div><h3>\u8054\u7CFB\u4E0E\u54A8\u8BE2\u4FE1\u606F</h3><p>\u8BBF\u5BA2\u5728\u5408\u4F5C\u54A8\u8BE2\u533A\u770B\u5230\u7684\u8054\u7CFB\u65B9\u5F0F</p></div></div>
        <div class="form-grid two">
          ${p("QQ \u54A8\u8BE2\u53F7\u7801","contactPhone",e.contactPhone)}
          ${p("\u54A8\u8BE2\u5FAE\u4FE1","contactWechat",e.contactWechat)}
          ${p("\u54CD\u5E94\u65F6\u95F4","contactHours",e.contactHours)}
          ${p("\u54A8\u8BE2\u5C0F\u6807\u9898","contactEyebrow",e.contactEyebrow)}
          ${p("\u54A8\u8BE2\u533A\u5757\u5E8F\u53F7","contactSectionIndex",e.contactSectionIndex,"\u4F8B\u5982\uFF1A03")}
          ${p("\u54A8\u8BE2\u533A\u5757\u82F1\u6587\u6807\u9898","contactSectionLabel",e.contactSectionLabel,"\u4F8B\u5982\uFF1ASTART A CONVERSATION")}
        </div>
        ${p("\u54A8\u8BE2\u6807\u9898","contactTitle",e.contactTitle,"",!0)}
        ${p("\u54A8\u8BE2\u533A\u8BF4\u660E","contactSubtitle",e.contactSubtitle,"",!0)}
        ${p("\u8868\u5355\u4FE1\u606F\u8BF4\u660E","contactNotice",e.contactNotice,"",!0)}
        <div class="settings-section-title" style="margin-top:28px"><b>03</b><div><h3>\u9875\u811A\u4FE1\u606F</h3><p>\u7248\u6743\u6587\u5B57\u4E0E\u5907\u6848\u53F7\u9884\u7559\u4F4D</p></div></div>
        <div class="form-grid two">
          ${p("\u7248\u6743\u6587\u5B57","footerCopyright",e.footerCopyright)}
          ${p("\u5907\u6848\u53F7\u9884\u7559\u4F4D","icpNumber",e.icpNumber,"\u4F8B\u5982\uFF1A\u4EACICP\u5907xxxxxxxx\u53F7")}
        </div>
        <div class="settings-form-actions">
          <button class="primary-button" type="submit"><span class="button-label">\u4FDD\u5B58\u7AD9\u70B9\u4FE1\u606F</span><span class="button-loading" hidden>\u6B63\u5728\u4FDD\u5B58...</span></button>
        </div>
      </form>
    `;if(t==="download")return`
      <form id="settingsForm">
        <div class="settings-section-title"><b>01</b><div><h3>\u6587\u4EF6\u4E0B\u8F7D\u63A7\u5236</h3><p>\u4E0B\u8F7D\u89C4\u5219\u5BF9\u6240\u6709\u5DF2\u4E0A\u67B6\u9879\u76EE\u6587\u4EF6\u751F\u6548</p></div></div>
        <div class="download-rule-card">
          <label class="switch-row">
            <input type="checkbox" name="downloadRequireLead" ${e.downloadRequireLead?"checked":""}>
            <i></i>
            <span><strong>\u4E0B\u8F7D\u524D\u9700\u7559\u8D44</strong><small>\u5F00\u542F\u540E\uFF0C\u8BBF\u5BA2\u9700\u63D0\u4EA4\u59D3\u540D\u548C\u8054\u7CFB\u7535\u8BDD\u624D\u80FD\u83B7\u53D6\u6587\u4EF6</small></span>
          </label>
          <div class="form-grid two">
            <label class="admin-field">
              <span>\u5355 IP \u6BCF\u65E5\u4E0B\u8F7D\u6B21\u6570</span>
              <input type="number" name="downloadDailyLimit" min="0" max="1000" value="${Number(e.downloadDailyLimit||0)}">
              <small>\u586B\u5199 0 \u8868\u793A\u4E0D\u9650\u5236\uFF1B\u8F6F\u4EF6\u4E0E\u8D44\u6599\u4E0B\u8F7D\u5747\u8BA1\u5165\u6B21\u6570</small>
            </label>
          </div>
        </div>
        <div class="settings-form-actions">
          <button class="primary-button" type="submit"><span class="button-label">\u4FDD\u5B58\u4E0B\u8F7D\u89C4\u5219</span><span class="button-loading" hidden>\u6B63\u5728\u4FDD\u5B58...</span></button>
        </div>
      </form>
    `;if(t==="claim")return`
      <form id="settingsForm">
        <div class="settings-section-title"><b>\u793C</b><div><h3>\u8D44\u6599\u9886\u53D6\u4E2D\u5FC3</h3><p>\u8BBF\u5BA2\u7AEF\u72EC\u7ACB\u9886\u53D6\u4E13\u533A\u3001\u5BFC\u822A\u5165\u53E3\u3001\u4E8C\u7EF4\u7801\u4E0E\u5B8C\u6574\u957F\u6D77\u62A5</p></div></div>
        <label class="switch-field padded widget-switch">
          <span>\u524D\u53F0\u663E\u793A\u72B6\u6001</span>
          <span class="switch-row">
            <input type="checkbox" name="claimEnabled" ${e.claimEnabled?"checked":""}>
            <i></i>
            <span><strong>\u663E\u793A\u8D44\u6599\u9886\u53D6\u5165\u53E3</strong><small>\u5173\u95ED\u540E\u5BFC\u822A\u3001\u9996\u9875\u9886\u53D6\u4E13\u533A\u4E0E\u6D77\u62A5\u5F39\u5C42\u5168\u90E8\u9690\u85CF</small></span>
          </span>
        </label>

        <div class="claim-image-grid">
          <div class="widget-image-card">
            <div class="widget-image-card-head"><div><strong>\u9886\u53D6\u4E8C\u7EF4\u7801</strong><small>\u5EFA\u8BAE\u6E05\u6670\u6B63\u65B9\u5F62\u56FE\u7247\uFF0C\u4E0D\u8D85\u8FC7 5MB</small></div><span>QR CODE</span></div>
            <input type="hidden" name="claimQrUrl" id="claimQrUrl" value="${c(e.claimQrUrl||"")}">
            <div class="widget-image-preview qr">
              <img id="claimQrPreview" src="${c(f(e.claimQrUrl||"/assets/contact-qr-placeholder.svg"))}" alt="\u9886\u53D6\u4E8C\u7EF4\u7801\u9884\u89C8">
            </div>
            <div class="widget-image-actions">
              <label class="small-button primary">
                <input type="file" id="claimQrInput" accept=".jpg,.jpeg,.png,.webp" hidden>
                <span>\u4E0A\u4F20 / \u66FF\u6362</span>
              </label>
              <button class="small-button" type="button" data-remove-claim-image="qr">\u6E05\u9664</button>
            </div>
          </div>
          <div class="widget-image-card">
            <div class="widget-image-card-head"><div><strong>\u8D26\u53F7\u5934\u50CF</strong><small>\u663E\u793A\u5728\u9886\u53D6\u4E13\u533A\u54C1\u724C\u884C\uFF0C\u4E3A\u7A7A\u65F6\u663E\u793A\u540D\u79F0\u9996\u5B57</small></div><span>AVATAR</span></div>
            <input type="hidden" name="claimAvatarUrl" id="claimAvatarUrl" value="${c(e.claimAvatarUrl||"")}">
            <div class="widget-image-preview admin">
              <img id="claimAvatarPreview" src="${c(f(e.claimAvatarUrl||"/assets/admin-emblem.svg"))}" alt="\u9886\u53D6\u8D26\u53F7\u5934\u50CF\u9884\u89C8">
            </div>
            <div class="widget-image-actions">
              <label class="small-button primary">
                <input type="file" id="claimAvatarInput" accept=".jpg,.jpeg,.png,.webp" hidden>
                <span>\u4E0A\u4F20 / \u66FF\u6362</span>
              </label>
              <button class="small-button" type="button" data-remove-claim-image="avatar">\u6E05\u9664</button>
            </div>
          </div>
          <div class="widget-image-card">
            <div class="widget-image-card-head"><div><strong>\u8D44\u6599\u9886\u53D6\u957F\u6D77\u62A5</strong><small>\u70B9\u51FB\u201C\u67E5\u770B\u5B8C\u6574\u9886\u53D6\u6D77\u62A5\u201D\u540E\u6309\u9700\u52A0\u8F7D\uFF0C\u652F\u6301 JPG / PNG / WEBP</small></div><span>POSTER</span></div>
            <input type="hidden" name="claimPosterUrl" id="claimPosterUrl" value="${c(e.claimPosterUrl||"")}">
            <input type="hidden" name="claimPosterDownloadUrl" id="claimPosterDownloadUrl" value="${c(e.claimPosterDownloadUrl||e.claimPosterUrl||"")}">
            <input type="hidden" name="claimPosterPreviewUrl" id="claimPosterPreviewUrl" value="${c(e.claimPosterPreviewUrl||e.claimPosterUrl||"")}">
            <div class="widget-image-preview poster">
              <img id="claimPosterPreview" src="${c(f(e.claimPosterPreviewUrl||e.claimPosterUrl||"/assets/favicon.svg"))}" alt="\u8D44\u6599\u9886\u53D6\u957F\u6D77\u62A5\u9884\u89C8">
            </div>
            <div class="widget-image-actions">
              <label class="small-button primary">
                <input type="file" id="claimPosterInput" accept=".jpg,.jpeg,.png,.webp" hidden>
                <span>\u4E0A\u4F20 / \u66FF\u6362</span>
              </label>
            </div>
          </div>
        </div>

        <div class="site-text-note">
          \u6587\u6848\u4E2D\u7684 <code>{account}</code> \u4F1A\u81EA\u52A8\u66FF\u6362\u4E3A\u4E0B\u65B9\u586B\u5199\u7684\u201C\u516C\u4F17\u53F7\u540D\u79F0\u201D\uFF0C\u4FBF\u4E8E\u7EDF\u4E00\u4FEE\u6539\u540D\u79F0\u4E0E\u63D0\u793A\u8BED\u3002
        </div>

        <div class="widget-copy-section">
          <div class="settings-section-title"><b>01</b><div><h3>\u6807\u9898\u4E0E\u8D44\u6599\u6E05\u5355</h3><p>\u9886\u53D6\u4E13\u533A\u9996\u5C4F\u6807\u9898\u3001\u4ECB\u7ECD\u4E0E\u8D44\u6599\u660E\u7EC6</p></div></div>
          <div class="form-grid two">
            ${p("\u4E13\u533A\u7709\u9898","claimEyebrow",e.claimEyebrow,"\u4F8B\u5982\uFF1A\u4E13\u5C5E\u8D44\u6599 \xB7 \u514D\u8D39\u9886\u53D6")}
            ${p("\u514D\u8D39\u9886\u53D6\u5FBD\u6807","claimBadge",e.claimBadge,"\u4F8B\u5982\uFF1A\u514D\u8D39\u9886\u53D6\u540C\u6B3E\u8D44\u6599")}
          </div>
          ${p("\u54C1\u724C\u884C\u8BF4\u660E","claimBrandLine",e.claimBrandLine,"\u4F8B\u5982\uFF1A\u5085\u666F\u73E9\u4E92\u8054\u7F51\uFF5C\u5DE5\u5177\u7C7B\u8F6F\u4EF6 / \u5B9E\u7528\u5DE5\u5177 / \u6548\u7387\u8F6F\u4EF6")}
          ${P("\u4E3B\u6807\u9898","claimTitle",e.claimTitle,"\u53EF\u4F7F\u7528\u6362\u884C\u63A7\u5236\u4E24\u884C\u4E3B\u6807\u9898")}
          ${P("\u5F15\u5BFC\u4ECB\u7ECD","claimSubtitle",e.claimSubtitle,"\u7B80\u8981\u8BF4\u660E\u8D44\u6599\u5185\u5BB9\u4E0E\u9886\u53D6\u65B9\u5F0F")}
          <div class="form-grid two">
            ${p("\u8D44\u6599\u6E05\u5355\u5E8F\u53F7","claimResourcesIndex",e.claimResourcesIndex,"\u4F8B\u5982\uFF1A01")}
            ${p("\u8D44\u6599\u6E05\u5355\u6807\u9898","claimResourcesTitle",e.claimResourcesTitle,"\u4F8B\u5982\uFF1A\u8D44\u6599\u5185\u5BB9")}
          </div>
          <label class="admin-field">
            <span>\u8D44\u6599\u6E05\u5355</span>
            <textarea name="claimResources" rows="5">${c((e.claimResources||[]).join(`
`))}</textarea>
            <small>\u6BCF\u884C\u4E00\u9879\uFF0C\u6700\u591A 8 \u9879\uFF1B\u6BCF\u4E00\u9879\u4F1A\u6309 01\u300102\u2026\u81EA\u52A8\u7F16\u53F7</small>
          </label>
        </div>

        <div class="widget-copy-section">
          <div class="settings-section-title"><b>02</b><div><h3>\u8D44\u6599\u7EC4\u5408\u4E0E\u9886\u53D6\u65B9\u5F0F</h3><p>\u7EC4\u5408\u8BF4\u660E\u3001\u4E8C\u7EF4\u7801\u63D0\u793A\u3001\u516C\u4F17\u53F7\u540D\u79F0\u53CA\u5F39\u7A97\u7D20\u6750\u8BF4\u660E</p></div></div>
          <div class="form-grid two">
            ${p("\u8D44\u6599\u7EC4\u5408\u7709\u9898","claimSplitEyebrow",e.claimSplitEyebrow,"\u4F8B\u5982\uFF1A\u8D44\u6599\u7EC4\u5408")}
            ${p("\u7EC4\u5408\u4E00\u6807\u9898","claimSplitTitleOne",e.claimSplitTitleOne,"\u4F8B\u5982\uFF1A\u540C\u6B3E\u8D44\u6599")}
            ${p("\u7EC4\u5408\u4E8C\u6807\u9898","claimSplitTitleTwo",e.claimSplitTitleTwo,"\u4F8B\u5982\uFF1A\u5BF9\u6807\u6587\u6863")}
          </div>
          <div class="form-grid two">
            ${P("\u7EC4\u5408\u4E00\u8BF4\u660E","claimSplitTextOne",e.claimSplitTextOne,"\u53EF\u4F7F\u7528\u6362\u884C\u5206\u6210\u4E24\u884C")}
            ${P("\u7EC4\u5408\u4E8C\u8BF4\u660E","claimSplitTextTwo",e.claimSplitTextTwo,"\u53EF\u4F7F\u7528\u6362\u884C\u5206\u6210\u4E24\u884C")}
          </div>
          <div class="form-grid two">
            ${p("\u9886\u53D6\u65B9\u5F0F\u7709\u9898","claimMethodEyebrow",e.claimMethodEyebrow,"\u4F8B\u5982\uFF1A\u9886\u53D6\u65B9\u5F0F")}
            ${p("\u9886\u53D6\u52A8\u4F5C\u6807\u9898","claimMethodTitle",e.claimMethodTitle,"\u4F8B\u5982\uFF1A\u4E09\u8FDE+\u8BC4\u8BBA")}
            ${p("\u516C\u4F17\u53F7\u6807\u7B7E","claimAccountLabel",e.claimAccountLabel,"\u4F8B\u5982\uFF1A\u5B98\u65B9\u516C\u4F17\u53F7")}
            ${p("\u516C\u4F17\u53F7\u540D\u79F0","claimAccountName",e.claimAccountName,"\u4F8B\u5982\uFF1A\u5085\u666F\u73E9")}
          </div>
          ${P("\u9886\u53D6\u52A8\u4F5C\u8BF4\u660E","claimMethodDescription",e.claimMethodDescription,"\u652F\u6301 {account} \u52A8\u6001\u66FF\u6362\u516C\u4F17\u53F7\u540D\u79F0")}
          <div class="form-grid two">
            ${p("\u4E8C\u7EF4\u7801\u4E0B\u65B9\u63D0\u793A","claimQrHint",e.claimQrHint,"\u4F8B\u5982\uFF1A\u5FAE\u4FE1\u626B\u7801\u6DFB\u52A0")}
            ${p("\u590D\u5236\u6309\u94AE\u6587\u5B57","claimCopyAccount",e.claimCopyAccount,"\u4F8B\u5982\uFF1A\u590D\u5236\u540D\u79F0")}
          </div>
          ${p("\u516C\u4F17\u53F7\u5F15\u5BFC\u6587\u5B57","claimAccountHint",e.claimAccountHint,"\u652F\u6301 {account} \u52A8\u6001\u66FF\u6362\u516C\u4F17\u53F7\u540D\u79F0")}
          ${p("\u6DFB\u52A0\u9891\u7E41\u63D0\u793A","claimBackupNote",e.claimBackupNote)}
          ${P("\u7279\u522B\u6CE8\u610F","claimNote",e.claimNote,"\u652F\u6301 {account} \u52A8\u6001\u66FF\u6362\u516C\u4F17\u53F7\u540D\u79F0")}
          ${p("\u957F\u6D77\u62A5\u7709\u9898","claimPosterTitle",e.claimPosterTitle)}
          ${P("\u957F\u6D77\u62A5\u5F39\u5C42\u63D0\u793A","claimPosterHint",e.claimPosterHint)}
        </div>

        <div class="widget-copy-section">
          <div class="settings-section-title"><b>03</b><div><h3>\u9886\u53D6\u4EBA\u7FA4\u4E0E\u64CD\u4F5C\u6587\u6848</h3><p>\u4E13\u533A\u5E95\u90E8\u7684\u4EBA\u7FA4\u6E05\u5355\u3001\u6B22\u8FCE\u8BED\u548C\u6D77\u62A5\u6309\u94AE\u6587\u5B57</p></div></div>
          <div class="form-grid two">
            ${p("\u4EBA\u7FA4\u533A\u7709\u9898","claimAudienceEyebrow",e.claimAudienceEyebrow,"\u4F8B\u5982\uFF1A\u540C\u9891\u4F19\u4F34 \xB7 \u6B22\u8FCE\u9886\u53D6")}
            ${p("\u4EBA\u7FA4\u533A\u6807\u9898","claimAudienceTitle",e.claimAudienceTitle,"\u4F8B\u5982\uFF1A\u6B22\u8FCE\u4EE5\u4E0B\u4EBA\u7FA4\u9886\u53D6")}
          </div>
          <label class="admin-field">
            <span>\u9886\u53D6\u4EBA\u7FA4\u6E05\u5355</span>
            <textarea name="claimAudience" rows="7">${c((e.claimAudience||[]).join(`
`))}</textarea>
            <small>\u6BCF\u884C\u4E00\u9879\uFF0C\u6700\u591A 10 \u9879\uFF1B\u524D\u53F0\u4F1A\u81EA\u52A8\u6DFB\u52A0\u52FE\u9009\u56FE\u6807</small>
          </label>
          <div class="form-grid two">
            ${p("\u5E95\u90E8\u5BC4\u8BED","claimFooterNote",e.claimFooterNote)}
            ${p("\u5E95\u90E8\u6B22\u8FCE\u8BED","claimFooterBrand",e.claimFooterBrand,"\u652F\u6301 {account} \u52A8\u6001\u66FF\u6362\u516C\u4F17\u53F7\u540D\u79F0")}
            ${p("\u67E5\u770B\u6D77\u62A5\u6309\u94AE","claimPosterOpen",e.claimPosterOpen,"\u4F8B\u5982\uFF1A\u67E5\u770B\u5B8C\u6574\u9886\u53D6\u6D77\u62A5")}
            ${p("\u4FDD\u5B58\u6D77\u62A5\u6309\u94AE","claimPosterDownload",e.claimPosterDownload,"\u4F8B\u5982\uFF1A\u4FDD\u5B58\u9886\u53D6\u6D77\u62A5")}
          </div>
        </div>

        <div class="settings-form-actions">
          <button class="primary-button" type="submit"><span class="button-label">\u4FDD\u5B58\u8D44\u6599\u9886\u53D6\u8BBE\u7F6E</span><span class="button-loading" hidden>\u6B63\u5728\u4FDD\u5B58...</span></button>
        </div>
      </form>
    `;if(t==="widget")return`
      <form id="settingsForm">
        <div class="settings-section-title"><b>\u6D6E</b><div><h3>\u53F3\u4FA7\u60AC\u6D6E\u8054\u7CFB</h3><p>\u56FA\u5B9A\u8DDF\u968F\u9875\u9762\u6EDA\u52A8\uFF0C\u70B9\u51FB\u540E\u5C55\u793A\u4E8C\u7EF4\u7801\u548C\u7BA1\u7406\u5458\u4FE1\u606F</p></div></div>
        <label class="switch-field padded widget-switch">
          <span>\u524D\u53F0\u663E\u793A\u72B6\u6001</span>
          <span class="switch-row">
            <input type="checkbox" name="floatingContactEnabled" ${e.floatingContactEnabled?"checked":""}>
            <i></i>
            <span><strong>\u663E\u793A\u8054\u7CFB\u6D6E\u6807</strong><small>\u5173\u95ED\u540E\u8BBF\u5BA2\u7AEF\u4E0D\u518D\u663E\u793A\u6D6E\u52A8\u8054\u7CFB\u5165\u53E3</small></span>
          </span>
        </label>

        <div class="widget-image-grid">
          <div class="widget-image-card">
            <div class="widget-image-card-head"><div><strong>\u8054\u7CFB\u4E8C\u7EF4\u7801</strong><small>\u5EFA\u8BAE\u6B63\u65B9\u5F62\u9AD8\u6E05\u56FE\u7247\uFF0C\u4E0D\u8D85\u8FC7 5MB</small></div><span>QR CODE</span></div>
            <input type="hidden" name="floatingContactQrUrl" id="floatingContactQrUrl" value="${c(e.floatingContactQrUrl||"")}">
            <div class="widget-image-preview qr">
              <img id="widgetQrPreview" src="${c(f(e.floatingContactQrUrl||"/assets/contact-qr-placeholder.svg"))}" alt="\u8054\u7CFB\u4E8C\u7EF4\u7801\u9884\u89C8">
            </div>
            <div class="widget-image-actions">
              <label class="small-button primary">
                <input type="file" id="widgetQrInput" accept=".jpg,.jpeg,.png,.webp" hidden>
                <span>\u4E0A\u4F20 / \u66FF\u6362</span>
              </label>
              <button class="small-button" type="button" data-remove-widget-image="qr">\u6E05\u9664</button>
            </div>
          </div>
          <div class="widget-image-card">
            <div class="widget-image-card-head"><div><strong>\u7BA1\u7406\u5458\u6807\u8BC6</strong><small>\u5934\u50CF\u3001Logo \u6216\u8BA4\u8BC1\u6807\u8BC6\u56FE\u7247</small></div><span>ADMIN MARK</span></div>
            <input type="hidden" name="floatingContactAdminImageUrl" id="floatingContactAdminImageUrl" value="${c(e.floatingContactAdminImageUrl||"")}">
            <div class="widget-image-preview admin">
              <img id="widgetAdminPreview" src="${c(f(e.floatingContactAdminImageUrl||"/assets/admin-emblem.svg"))}" alt="\u7BA1\u7406\u5458\u6807\u8BC6\u9884\u89C8">
            </div>
            <div class="widget-image-actions">
              <label class="small-button primary">
                <input type="file" id="widgetAdminInput" accept=".jpg,.jpeg,.png,.webp" hidden>
                <span>\u4E0A\u4F20 / \u66FF\u6362</span>
              </label>
              <button class="small-button" type="button" data-remove-widget-image="admin">\u6E05\u9664</button>
            </div>
          </div>
        </div>

        <div class="widget-copy-section">
          <div class="form-grid two">
            ${p("\u6D6E\u6807\u6587\u5B57","floatingContactLabel",e.floatingContactLabel,"\u4F8B\u5982\uFF1A\u8054\u7CFB\u987E\u95EE")}
            ${p("\u5F39\u7A97\u7709\u9898","floatingContactEyebrow",e.floatingContactEyebrow,"\u4F8B\u5982\uFF1ADIRECT CONTACT")}
          </div>
          ${p("\u5F39\u7A97\u6807\u9898","floatingContactTitle",e.floatingContactTitle)}
          ${p("\u5F39\u7A97\u8BF4\u660E","floatingContactDescription",e.floatingContactDescription,"",!0)}
          <div class="form-grid two">
            ${p("\u7BA1\u7406\u5458\u540D\u79F0","floatingContactAdminName",e.floatingContactAdminName)}
            ${p("\u7BA1\u7406\u5458\u8EAB\u4EFD","floatingContactAdminTitle",e.floatingContactAdminTitle)}
            ${p("\u8BA4\u8BC1\u6807\u8BC6\u6587\u5B57","floatingContactBadge",e.floatingContactBadge)}
            ${p("\u626B\u7801\u63D0\u793A","floatingContactQrHint",e.floatingContactQrHint)}
          </div>
          ${p("\u5F39\u7A97\u5E95\u90E8\u8BF4\u660E","floatingContactNote",e.floatingContactNote,"",!0)}
        </div>
        <div class="settings-form-actions">
          <button class="primary-button" type="submit"><span class="button-label">\u4FDD\u5B58\u60AC\u6D6E\u8054\u7CFB</span><span class="button-loading" hidden>\u6B63\u5728\u4FDD\u5B58...</span></button>
        </div>
      </form>
    `;if(t==="text"){let a=e.uiText||{};return`
      <form id="settingsForm">
        <div class="settings-section-title"><b>\u6587</b><div><h3>\u524D\u53F0\u6240\u6709\u516C\u5171\u6587\u5B57</h3><p>\u9879\u76EE\u540D\u79F0\u3001\u9879\u76EE\u4ECB\u7ECD\u548C\u5206\u7C7B\u4ECB\u7ECD\u5206\u522B\u5728\u5BF9\u5E94\u7BA1\u7406\u6A21\u5757\u7EF4\u62A4</p></div></div>
        <div class="site-text-note">
          \u63D0\u793A\u6587\u6848\u4E2D\u7684 <code>{file}</code>\u3001<code>{limit}</code> \u662F\u52A8\u6001\u53D8\u91CF\uFF0C\u4FDD\u5B58\u65F6\u8BF7\u4FDD\u7559\u5360\u4F4D\u7B26\u3002
        </div>
        <div class="site-text-groups">
          ${(n.contentSchema?.groups||[]).map((i,r)=>`
            <details class="site-text-group" ${r<2?"open":""}>
              <summary>
                <span><strong>${c(i.title)}</strong><small>${c(i.description)}</small></span>
                <b>${i.fields.length} \u9879</b>
              </summary>
              <div class="site-text-fields">
                ${i.fields.map(o=>{let u=a[o.key]??"";return o.type==="textarea"?`
                      <label class="admin-field">
                        <span>${c(o.label)}</span>
                        <textarea rows="3" maxlength="${o.max}" data-ui-key="${c(o.key)}">${c(u)}</textarea>
                        <small>${c(o.key)} \xB7 \u6700\u591A ${o.max} \u5B57</small>
                      </label>
                    `:`
                    <label class="admin-field">
                      <span>${c(o.label)}</span>
                      <input type="text" maxlength="${o.max}" value="${c(u)}" data-ui-key="${c(o.key)}">
                      <small>${c(o.key)} \xB7 \u6700\u591A ${o.max} \u5B57</small>
                    </label>
                  `}).join("")}
              </div>
            </details>
          `).join("")}
        </div>
        <div class="settings-form-actions">
          <button class="primary-button" type="submit"><span class="button-label">\u4FDD\u5B58\u5168\u7AD9\u6587\u5B57</span><span class="button-loading" hidden>\u6B63\u5728\u4FDD\u5B58...</span></button>
        </div>
      </form>
    `}return`
    <form id="settingsForm">
      <div class="settings-section-title"><b>01</b><div><h3>\u9996\u5C4F\u5185\u5BB9</h3><p>\u8BBF\u5BA2\u6253\u5F00\u7AD9\u70B9\u540E\u7B2C\u4E00\u773C\u770B\u5230\u7684\u6838\u5FC3\u4FE1\u606F</p></div></div>
      <label class="admin-field">
        <span>\u9996\u5C4F\u7CBE\u9009\u9879\u76EE</span>
        <select name="featuredProjectId">
          <option value="">\u81EA\u52A8\u9009\u62E9\u6392\u5E8F\u7B2C\u4E00\u7684\u5DF2\u4E0A\u67B6\u9879\u76EE</option>
          ${(n.featuredProjectOptions||[]).map(a=>`
            <option value="${a.id}" ${Number(e.featuredProjectId)===a.id?"selected":""}>${c(a.name)}</option>
          `).join("")}
        </select>
        <small>\u53EA\u663E\u793A\u5F53\u524D\u5DF2\u4E0A\u67B6\u9879\u76EE\uFF1B\u6240\u9009\u9879\u76EE\u4E0B\u67B6\u540E\u5C06\u81EA\u52A8\u56DE\u9000\u5230\u6392\u5E8F\u7B2C\u4E00\u7684\u9879\u76EE</small>
      </label>
      ${p("\u9996\u5C4F\u7709\u9898","heroEyebrow",e.heroEyebrow)}
      ${p("\u4E3B\u6807\u9898","heroTitle",e.heroTitle,"\u4F7F\u7528\u6362\u884C\u63A7\u5236\u4E24\u884C\u6807\u9898",!0)}
      ${p("\u526F\u6807\u9898","heroSubtitle",e.heroSubtitle,"",!0)}
      ${p("\u4FE1\u4EFB\u80CC\u4E66","heroTrust",e.heroTrust,"",!0)}
      ${P("\u9996\u5C4F\u7279\u70B9\u6807\u7B7E","heroHighlights",(e.heroHighlights||[]).join(`
`),"\u6BCF\u884C\u4E00\u4E2A\uFF0C\u5EFA\u8BAE 3-6 \u9879")}
      ${p("\u4EF7\u503C\u4E3B\u5F20\u91D1\u53E5","serviceStatement",e.serviceStatement,"",!0)}

      <div class="settings-section-title" style="margin-top:28px"><b>02</b><div><h3>\u4FE1\u4EFB\u4FDD\u969C\u533A</h3><p>\u8BF4\u660E\u670D\u52A1\u4F18\u52BF\u3001\u843D\u5730\u652F\u6301\u4E0E\u66F4\u65B0\u627F\u8BFA</p></div></div>
      ${p("\u4FDD\u969C\u533A\u6807\u9898","trustHeading",e.trustHeading,"\u53EF\u4F7F\u7528\u6362\u884C\u63A7\u5236\u5C55\u793A",!0)}
      ${p("\u4FDD\u969C\u533A\u8BF4\u660E","trustSubtitle",e.trustSubtitle,"",!0)}
      <div class="admin-field">
        <span>\u4FDD\u969C\u8981\u70B9</span>
        <div class="repeater-list" id="trustPointRepeater">
          ${(e.trustPoints||[]).map(a=>se(a)).join("")}
        </div>
        <button class="add-repeater" type="button" id="addTrustPoint">+ \u6DFB\u52A0\u4FDD\u969C\u8981\u70B9</button>
      </div>

      <div class="settings-section-title" style="margin-top:28px"><b>03</b><div><h3>\u5408\u4F5C\u6D41\u7A0B</h3><p>\u8BA9\u8BBF\u5BA2\u4E86\u89E3\u4ECE\u54A8\u8BE2\u5230\u4EA4\u4ED8\u7684\u5B8C\u6574\u8DEF\u5F84</p></div></div>
      ${p("\u6D41\u7A0B\u6807\u9898","processTitle",e.processTitle)}
      <div class="admin-field">
        <span>\u6D41\u7A0B\u6B65\u9AA4</span>
        <div class="repeater-list" id="processStepRepeater">
          ${(e.processSteps||[]).map(a=>ne(a)).join("")}
        </div>
        <button class="add-repeater" type="button" id="addProcessStep">+ \u6DFB\u52A0\u6D41\u7A0B\u6B65\u9AA4</button>
      </div>
      <div class="settings-form-actions">
        <button class="primary-button" type="submit"><span class="button-label">\u4FDD\u5B58\u9996\u9875\u5185\u5BB9</span><span class="button-loading" hidden>\u6B63\u5728\u4FDD\u5B58...</span></button>
      </div>
    </form>
  `}function p(t,e,a,s="",i=!1){return i?`
      <label class="admin-field">
        <span>${c(t)}</span>
        <textarea name="${e}" rows="3">${c(a||"")}</textarea>
      </label>
    `:`
    <label class="admin-field">
      <span>${c(t)}</span>
      <input type="text" name="${e}" value="${c(a||"")}" placeholder="${c(s)}">
    </label>
  `}function P(t,e,a,s=""){return`
    <label class="admin-field">
      <span>${c(t)}</span>
      <textarea name="${e}" rows="3">${c(a||"")}</textarea>
      ${s?`<small>${c(s)}</small>`:""}
    </label>
  `}function se(t={}){return`
    <div class="repeater-item" data-repeater-item="trust">
      <label class="admin-field"><span>\u5E8F\u53F7</span><input data-key="index" value="${c(t.index||"")}" maxlength="8" placeholder="01"></label>
      <label class="admin-field"><span>\u6807\u9898</span><input data-key="title" value="${c(t.title||"")}" maxlength="80" placeholder="\u4FDD\u969C\u8981\u70B9\u6807\u9898"></label>
      <label class="admin-field"><span>\u8BF4\u660E</span><input data-key="description" value="${c(t.description||"")}" maxlength="400" placeholder="\u8BF4\u660E\u670D\u52A1\u4F18\u52BF\u6216\u843D\u5730\u652F\u6301"></label>
      <button class="remove-repeater" type="button" data-remove-repeater aria-label="\u5220\u9664\u6B64\u9879"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
  `}function ne(t={}){return`
    <div class="repeater-item process" data-repeater-item="process">
      <label class="admin-field"><span>\u6B65\u9AA4\u6807\u9898</span><input data-key="title" value="${c(t.title||"")}" maxlength="80" placeholder="\u4F8B\u5982\uFF1A\u8BC4\u4F30\u4E0E\u6F14\u793A"></label>
      <label class="admin-field"><span>\u6B65\u9AA4\u8BF4\u660E</span><input data-key="description" value="${c(t.description||"")}" maxlength="300" placeholder="\u7B80\u8981\u8BF4\u660E\u8FD9\u4E00\u6B65\u4F1A\u53D1\u751F\u4EC0\u4E48"></label>
      <button class="remove-repeater" type="button" data-remove-repeater aria-label="\u5220\u9664\u6B64\u9879"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
  `}function qe(t){let e={content:{kicker:"CONTENT TIPS",title:"\u8BA9\u9879\u76EE\u770B\u8D77\u6765\u53EF\u4FE1\uFF0C\u4E5F\u8BF4\u6E05\u695A\u8FB9\u754C",text:"\u9996\u5C4F\u4F18\u5148\u63CF\u8FF0\u4E1A\u52A1\u4EF7\u503C\uFF0C\u4E0D\u4F7F\u7528\u65E0\u6CD5\u9A8C\u8BC1\u7684\u5938\u5F20\u6570\u5B57\u3002\u8BE6\u7EC6\u4ECB\u7ECD\u4E0E\u6587\u4EF6\u5185\u5BB9\u4FDD\u6301\u4E00\u81F4\uFF0C\u5408\u4F5C\u627F\u8BFA\u4EE5\u6700\u7EC8\u65B9\u6848\u4E3A\u51C6\u3002",tips:["\u6807\u9898\u5C3D\u91CF\u63A7\u5236\u5728\u4E24\u884C\u4EE5\u5185","\u4FE1\u4EFB\u80CC\u4E66\u8BF4\u660E\u5B9E\u9645\u670D\u52A1\u65B9\u5F0F","\u9879\u76EE\u5185\u5BB9\u5728\u9879\u76EE\u7BA1\u7406\u4E2D\u5355\u72EC\u7EF4\u62A4"]},site:{kicker:"SITE INFO",title:"\u5EFA\u7ACB\u6E05\u6670\u3001\u53EF\u6838\u9A8C\u7684\u8054\u7CFB\u65B9\u5F0F",text:"\u5EFA\u8BAE\u586B\u5199\u771F\u5B9E\u53EF\u7528\u7684\u5408\u4F5C\u7535\u8BDD\u548C\u5FAE\u4FE1\uFF0C\u5907\u6848\u53F7\u9700\u5728\u4E0A\u7EBF\u524D\u66FF\u6362\u4E3A\u5B9E\u9645\u5907\u6848\u4FE1\u606F\u3002",tips:["\u7AD9\u70B9\u540D\u79F0\u4F1A\u540C\u6B65\u7528\u4E8E\u524D\u53F0\u54C1\u724C","\u8054\u7CFB\u65B9\u5F0F\u65C1\u53EF\u8865\u5145\u54CD\u5E94\u65F6\u95F4","\u5907\u6848\u53F7\u4E0A\u7EBF\u524D\u5FC5\u987B\u6838\u5BF9"]},widget:{kicker:"CONTACT WIDGET",title:"\u8BA9\u8BBF\u5BA2\u968F\u65F6\u627E\u5230\u9879\u76EE\u987E\u95EE",text:"\u6D6E\u6807\u56FA\u5B9A\u5728\u9875\u9762\u53F3\u4FA7\uFF0C\u4E0D\u5F71\u54CD\u6B63\u6587\u9605\u8BFB\u3002\u4E8C\u7EF4\u7801\u548C\u7BA1\u7406\u5458\u6807\u8BC6\u5EFA\u8BAE\u4F7F\u7528\u6E05\u6670\u6B63\u65B9\u5F62\u56FE\u7247\uFF0C\u4E0A\u4F20\u540E\u70B9\u51FB\u4FDD\u5B58\u5373\u53EF\u63A8\u9001\u524D\u53F0\u3002",tips:["\u4E8C\u7EF4\u7801\u652F\u6301 JPG\u3001PNG\u3001WEBP","\u7BA1\u7406\u5458\u56FE\u7247\u4E3A\u7A7A\u65F6\u663E\u793A\u540D\u79F0\u9996\u5B57","\u5173\u95ED\u5F00\u5173\u53EF\u5B8C\u5168\u9690\u85CF\u6D6E\u6807"]},claim:{kicker:"RESOURCE CLAIM",title:"\u628A\u514D\u8D39\u8D44\u6599\u53D8\u6210\u53EF\u6301\u7EED\u7684\u8BBF\u5BA2\u5165\u53E3",text:"\u9886\u53D6\u4E13\u533A\u4E0E\u9876\u90E8\u5BFC\u822A\u3001\u9875\u811A\u5165\u53E3\u540C\u6B65\u66F4\u65B0\u3002\u4E8C\u7EF4\u7801\u3001\u5934\u50CF\u548C\u957F\u6D77\u62A5\u4E0A\u4F20\u540E\u7ACB\u5373\u540C\u6B65\u524D\u53F0\uFF0C\u6587\u672C\u4FDD\u5B58\u540E\u901A\u8FC7\u5B9E\u65F6\u8FDE\u63A5\u63A8\u9001\u3002",tips:["\u957F\u6D77\u62A5\u53EA\u5728\u8BBF\u5BA2\u4E3B\u52A8\u67E5\u770B\u65F6\u52A0\u8F7D","\u516C\u4F17\u53F7\u540D\u79F0\u652F\u6301 {account} \u52A8\u6001\u5F15\u7528","\u5173\u95ED\u5F00\u5173\u53EF\u9690\u85CF\u6240\u6709\u9886\u53D6\u5165\u53E3"]},download:{kicker:"DOWNLOAD RULES",title:"\u5728\u83B7\u53D6\u7EBF\u7D22\u4E0E\u4E0B\u8F7D\u4F53\u9A8C\u4E4B\u95F4\u53D6\u5E73\u8861",text:"\u9700\u8981\u9AD8\u8D28\u91CF\u7EBF\u7D22\u65F6\uFF0C\u53EF\u5F00\u542F\u4E0B\u8F7D\u524D\u7559\u8D44\uFF1B\u5982\u679C\u66F4\u91CD\u89C6\u8D44\u6599\u4F20\u64AD\uFF0C\u53EF\u4FDD\u6301\u76F4\u63A5\u4E0B\u8F7D\u5E76\u8BBE\u7F6E\u5408\u7406\u7684 IP \u9650\u5236\u3002",tips:["\u8F6F\u4EF6\u4E0E\u8D44\u6599\u6587\u4EF6\u5206\u522B\u7EDF\u8BA1\u4E0B\u8F7D\u91CF","\u4E0B\u8F7D\u94FE\u63A5\u4E3A\u4E00\u6B21\u6027\u77ED\u6548\u94FE\u63A5","\u6587\u4EF6\u66FF\u6362\u540E\u65E7\u94FE\u63A5\u81EA\u52A8\u5931\u6548"]},text:{kicker:"GLOBAL TEXT",title:"\u6240\u6709\u516C\u5171\u754C\u9762\u6587\u5B57\u96C6\u4E2D\u7BA1\u7406",text:"\u9879\u76EE\u540D\u79F0\u3001\u9879\u76EE\u4ECB\u7ECD\u3001\u5206\u7C7B\u540D\u79F0\u4E0E\u9996\u9875\u957F\u6587\u6848\u5728\u5176\u4ED6\u4E13\u7528\u6A21\u5757\u4E2D\u7EF4\u62A4\uFF1B\u672C\u9875\u8986\u76D6\u5BFC\u822A\u3001\u6309\u94AE\u3001\u8868\u5355\u3001\u5F39\u5C42\u3001\u9875\u811A\u548C\u64CD\u4F5C\u63D0\u793A\u3002",tips:["\u4FDD\u5B58\u540E\u901A\u8FC7 SSE \u5373\u65F6\u540C\u6B65","\u975E\u6D4F\u89C8\u5668\u9650\u5236\u7684\u9519\u8BEF\u63D0\u793A\u7531\u7CFB\u7EDF\u5B89\u5168\u6821\u9A8C\u8FD4\u56DE","\u52A8\u6001\u53D8\u91CF\u5360\u4F4D\u7B26\u9700\u8981\u4FDD\u7559"]}}[t];return`
    <span>${e.kicker}</span>
    <h3>${e.title}</h3>
    <p>${e.text}</p>
    <div class="settings-tip-list">${e.tips.map(a=>`<span><i></i>${a}</span>`).join("")}</div>
  `}function _(t){return[...document.querySelectorAll(`${t} [data-repeater-item]`)].map(e=>({...Object.fromEntries([...e.querySelectorAll("[data-key]")].map(a=>[a.dataset.key,a.value.trim()])),index:e.querySelector('[data-key="index"]')?.value.trim()||""})).filter(e=>e.title||e.description)}function Ne(t){let e=l("settingsForm");e&&(document.querySelectorAll("[data-remove-repeater]").forEach(a=>{a.addEventListener("click",()=>a.closest("[data-repeater-item]")?.remove())}),l("addTrustPoint")?.addEventListener("click",()=>{let a=l("trustPointRepeater");if(a.children.length>=6){d("\u4FE1\u4EFB\u4FDD\u969C\u8981\u70B9\u6700\u591A 6 \u9879","error");return}let s=String(a.children.length+1).padStart(2,"0");a.insertAdjacentHTML("beforeend",se({index:s})),a.lastElementChild.querySelector("[data-remove-repeater]").addEventListener("click",i=>{i.currentTarget.closest("[data-repeater-item]")?.remove()})}),l("addProcessStep")?.addEventListener("click",()=>{let a=l("processStepRepeater");if(a.children.length>=8){d("\u5408\u4F5C\u6D41\u7A0B\u6700\u591A 8 \u6B65","error");return}a.insertAdjacentHTML("beforeend",ne()),a.lastElementChild.querySelector("[data-remove-repeater]").addEventListener("click",s=>{s.currentTarget.closest("[data-repeater-item]")?.remove()})}),t==="widget"&&Me(e),t==="claim"&&Ie(e),e.addEventListener("submit",async a=>{a.preventDefault(),b(e,!0);let s={};t==="site"?["siteName","brandShort","documentTitle","contactPhone","contactWechat","contactHours","contactEyebrow","contactSectionIndex","contactSectionLabel","contactTitle","contactSubtitle","contactNotice","footerCopyright","icpNumber"].forEach(i=>{s[i]=e.elements[i].value.trim()}):t==="download"?s={downloadRequireLead:e.elements.downloadRequireLead.checked,downloadDailyLimit:Number(e.elements.downloadDailyLimit.value||0)}:t==="text"?s.uiText=Object.fromEntries([...e.querySelectorAll("[data-ui-key]")].map(i=>[i.dataset.uiKey,i.value])):t==="claim"?(["claimBrandLine","claimEyebrow","claimTitle","claimSubtitle","claimBadge","claimResourcesIndex","claimResourcesTitle","claimSplitEyebrow","claimSplitTitleOne","claimSplitTextOne","claimSplitTitleTwo","claimSplitTextTwo","claimMethodEyebrow","claimMethodTitle","claimMethodDescription","claimQrHint","claimAccountLabel","claimAccountName","claimAccountHint","claimCopyAccount","claimBackupNote","claimNote","claimAudienceEyebrow","claimAudienceTitle","claimFooterNote","claimFooterBrand","claimPosterOpen","claimPosterTitle","claimPosterHint","claimPosterDownload"].forEach(i=>{s[i]=e.elements[i].value.trim()}),s.claimEnabled=e.elements.claimEnabled.checked,s.claimQrUrl=e.elements.claimQrUrl.value,s.claimAvatarUrl=e.elements.claimAvatarUrl.value,s.claimPosterUrl=e.elements.claimPosterUrl.value,s.claimPosterDownloadUrl=e.elements.claimPosterDownloadUrl.value,s.claimPosterPreviewUrl=e.elements.claimPosterPreviewUrl.value,s.claimResources=e.elements.claimResources.value.split(/\r?\n/).map(i=>i.trim()).filter(Boolean),s.claimAudience=e.elements.claimAudience.value.split(/\r?\n/).map(i=>i.trim()).filter(Boolean)):t==="widget"?(["floatingContactLabel","floatingContactTitle","floatingContactDescription","floatingContactEyebrow","floatingContactAdminName","floatingContactAdminTitle","floatingContactBadge","floatingContactQrHint","floatingContactNote"].forEach(i=>{s[i]=e.elements[i].value.trim()}),s.floatingContactEnabled=e.elements.floatingContactEnabled.checked,s.floatingContactQrUrl=e.elements.floatingContactQrUrl.value,s.floatingContactAdminImageUrl=e.elements.floatingContactAdminImageUrl.value):(["heroEyebrow","heroTitle","heroSubtitle","heroTrust","serviceStatement","trustHeading","trustSubtitle","processTitle"].forEach(i=>{s[i]=e.elements[i].value.trim()}),s.heroHighlights=e.elements.heroHighlights.value.split(/\n+/).map(i=>i.trim()).filter(Boolean),s.trustPoints=_("#trustPointRepeater"),s.processSteps=_("#processStepRepeater"),s.featuredProjectId=e.elements.featuredProjectId.value?Number(e.elements.featuredProjectId.value):null);try{let i=await m("/api/admin/settings",{method:"PATCH",body:s});n.settings=i.data,d("\u914D\u7F6E\u5DF2\u4FDD\u5B58\uFF0C\u524D\u53F0\u5DF2\u540C\u6B65\u751F\u6548","success")}catch(i){d(i.message||"\u4FDD\u5B58\u5931\u8D25","error")}finally{b(e,!1)}}))}function Me(t){let e={qr:{input:l("widgetQrInput"),preview:l("widgetQrPreview"),field:"floatingContactQrUrl",fallback:f("/assets/contact-qr-placeholder.svg"),label:"\u8054\u7CFB\u4E8C\u7EF4\u7801"},admin:{input:l("widgetAdminInput"),preview:l("widgetAdminPreview"),field:"floatingContactAdminImageUrl",fallback:f("/assets/admin-emblem.svg"),label:"\u7BA1\u7406\u5458\u6807\u8BC6"}};for(let a of Object.values(e))a.input&&a.input.addEventListener("change",async()=>{let s=a.input.files?.[0];if(!s)return;if(!["image/jpeg","image/png","image/webp"].includes(s.type)){d("\u4EC5\u652F\u6301 JPG\u3001PNG \u6216 WEBP \u56FE\u7247","error"),a.input.value="";return}if(s.size>5*1024*1024){d("\u56FE\u7247\u4E0D\u80FD\u8D85\u8FC7 5MB","error"),a.input.value="";return}let i=new FormData;i.append("file",s),d(`\u6B63\u5728\u4E0A\u4F20${a.label}...`);try{let r=await m("/api/admin/upload/widget-image",{method:"POST",body:i});await m("/api/admin/settings",{method:"PATCH",body:{[a.field]:r.data.url}}),n.settings={...n.settings,[a.field]:r.data.url},t.elements[a.field].value=r.data.url,a.preview.src=f(r.data.url),d(`${a.label}\u5DF2\u66F4\u65B0\uFF0C\u524D\u53F0\u5DF2\u540C\u6B65`,"success")}catch(r){d(r.message||`${a.label}\u4E0A\u4F20\u5931\u8D25`,"error")}finally{a.input.value=""}});document.querySelectorAll("[data-remove-widget-image]").forEach(a=>{a.addEventListener("click",async()=>{let s=a.dataset.removeWidgetImage,i=e[s];if(i)try{await m("/api/admin/settings",{method:"PATCH",body:{[i.field]:""}}),n.settings={...n.settings,[i.field]:""},t.elements[i.field].value="",i.preview.src=i.fallback,d(`${i.label}\u5DF2\u6E05\u9664\uFF0C\u524D\u53F0\u5DF2\u540C\u6B65`,"success")}catch(r){d(r.message||"\u6E05\u9664\u5931\u8D25","error")}})})}function Ie(t){let e={qr:{input:l("claimQrInput"),preview:l("claimQrPreview"),field:"claimQrUrl",fallback:f("/assets/contact-qr-placeholder.svg"),label:"\u9886\u53D6\u4E8C\u7EF4\u7801"},avatar:{input:l("claimAvatarInput"),preview:l("claimAvatarPreview"),field:"claimAvatarUrl",fallback:f("/assets/admin-emblem.svg"),label:"\u8D26\u53F7\u5934\u50CF"},poster:{input:l("claimPosterInput"),preview:l("claimPosterPreview"),field:"claimPosterUrl",previewField:"claimPosterPreviewUrl",downloadField:"claimPosterDownloadUrl",fallback:f("/assets/favicon.svg"),label:"\u8D44\u6599\u9886\u53D6\u957F\u6D77\u62A5"}};for(let a of Object.values(e))a.input&&a.input.addEventListener("change",async()=>{let s=a.input.files?.[0];if(!s)return;if(!["image/jpeg","image/png","image/webp"].includes(s.type)){d("\u4EC5\u652F\u6301 JPG\u3001PNG \u6216 WEBP \u56FE\u7247","error"),a.input.value="";return}if(s.size>5*1024*1024){d("\u56FE\u7247\u4E0D\u80FD\u8D85\u8FC7 5MB","error"),a.input.value="";return}let i=new FormData;i.append("file",s),d(`\u6B63\u5728\u4E0A\u4F20${a.label}...`);try{let r=await m("/api/admin/upload/widget-image",{method:"POST",body:i}),o={[a.field]:r.data.url};a.previewField&&(o[a.previewField]=r.data.url),a.downloadField&&(o[a.downloadField]=r.data.url),await m("/api/admin/settings",{method:"PATCH",body:o}),n.settings={...n.settings,...o},Object.entries(o).forEach(([u,w])=>{t.elements[u].value=w}),a.preview.src=f(r.data.url),d(`${a.label}\u5DF2\u66F4\u65B0\uFF0C\u524D\u53F0\u5DF2\u540C\u6B65`,"success")}catch(r){d(r.message||`${a.label}\u4E0A\u4F20\u5931\u8D25`,"error")}finally{a.input.value=""}});document.querySelectorAll("[data-remove-claim-image]").forEach(a=>{a.addEventListener("click",async()=>{let s=e[a.dataset.removeClaimImage];if(s)try{await m("/api/admin/settings",{method:"PATCH",body:{[s.field]:""}}),n.settings={...n.settings,[s.field]:""},t.elements[s.field].value="",s.preview.src=s.fallback,d(`${s.label}\u5DF2\u6E05\u9664\uFF0C\u524D\u53F0\u5DF2\u540C\u6B65`,"success")}catch(i){d(i.message||"\u6E05\u9664\u5931\u8D25","error")}})})}async function De(t){let e=await m("/api/admin/admins");if(t!==n.renderToken)return;let a=e.data,s=l("viewRoot");s.innerHTML=`
    <div class="view-toolbar">
      <div class="view-toolbar-left"><div><h2>\u540E\u53F0\u8D26\u53F7</h2><p>\u5171 ${a.length} \u4E2A\u7BA1\u7406\u5458\uFF0C\u6309\u6700\u5C0F\u6743\u9650\u539F\u5219\u5206\u914D\u529F\u80FD</p></div></div>
      <button class="primary-button" type="button" id="newAdminButton">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
        \u65B0\u589E\u5B50\u7BA1\u7406\u5458
      </button>
    </div>
    <div class="admin-account-grid">
      ${a.map(i=>Be(i)).join("")}
    </div>
  `,l("newAdminButton").addEventListener("click",()=>Z()),s.querySelectorAll("[data-admin-action]").forEach(i=>{i.addEventListener("click",()=>{let r=Number(i.dataset.adminId),o=a.find(u=>u.id===r);o&&(i.dataset.adminAction==="edit"&&Z(o),i.dataset.adminAction==="delete"&&x({title:"\u5220\u9664\u7BA1\u7406\u5458\u8D26\u53F7",text:`\u786E\u5B9A\u5220\u9664\u201C${o.displayName}\uFF08${o.username}\uFF09\u201D\u5417\uFF1F\u8BE5\u8D26\u53F7\u5C06\u7ACB\u5373\u65E0\u6CD5\u767B\u5F55\u540E\u53F0\u3002`,callback:async()=>{try{await m(`/api/admin/admins/${r}`,{method:"DELETE"}),d("\u7BA1\u7406\u5458\u8D26\u53F7\u5DF2\u5220\u9664","success"),h()}catch(u){d(u.message||"\u8D26\u53F7\u5220\u9664\u5931\u8D25","error")}}}))})})}function Be(t){let e=n.user.id===t.id;return`
    <article class="admin-account-card">
      <div class="admin-account-head">
        <span class="admin-account-avatar">${c((t.displayName||t.username).slice(0,1))}</span>
        <div><h3>${c(t.displayName)} ${e?'<small class="muted-text">\uFF08\u5F53\u524D\u8D26\u53F7\uFF09</small>':""}</h3><p>@${c(t.username)}</p></div>
        <span class="admin-role-badge">${t.isSuper?"\u8D85\u7EA7\u7BA1\u7406\u5458":"\u5B50\u7BA1\u7406\u5458"}</span>
      </div>
      <div class="admin-account-meta">
        <span>${t.active?'<span class="status-pill published">\u8D26\u53F7\u542F\u7528</span>':'<span class="status-pill hidden">\u8D26\u53F7\u505C\u7528</span>'}</span>
        <span>\u6700\u8FD1\u767B\u5F55\uFF1A${t.lastLoginAt?A(t.lastLoginAt):"\u5C1A\u672A\u767B\u5F55"}</span>
      </div>
      <div class="admin-permission-tags">
        ${t.isSuper?"<span>\u5168\u90E8\u8FD0\u8425\u6743\u9650</span><span>\u8D26\u53F7\u7BA1\u7406</span>":t.permissions.map(a=>`<span>${re[a]||a}</span>`).join("")}
      </div>
      <div class="admin-card-actions">
        <button class="action-link" type="button" data-admin-action="edit" data-admin-id="${t.id}">\u7F16\u8F91\u8D26\u53F7</button>
        ${t.isSuper?"":`<button class="action-link danger" type="button" data-admin-action="delete" data-admin-id="${t.id}">\u5220\u9664</button>`}
      </div>
    </article>
  `}function Z(t=null){let e=l("adminForm");e.reset(),e.elements.id.value=t?.id||"",e.elements.username.value=t?.username||"",e.elements.username.disabled=!!t,e.elements.displayName.value=t?.displayName||"",e.elements.password.value="",e.elements.password.required=!t,e.elements.active.checked=t?.active!==!1,e.elements.active.disabled=!!t?.isSuper,[...e.querySelectorAll('input[name="permissions"]')].forEach(s=>{s.checked=!!t?.permissions?.includes(s.value),s.disabled=!!t?.isSuper});let a=e.querySelector(".permissions-field");a.hidden=!!t?.isSuper,v("adminDialogTitle",t?"\u7F16\u8F91\u7BA1\u7406\u5458\u8D26\u53F7":"\u65B0\u589E\u5B50\u7BA1\u7406\u5458"),v("adminPasswordLabel",t?"\u91CD\u7F6E\u5BC6\u7801\uFF08\u9009\u586B\uFF09":"\u521D\u59CB\u5BC6\u7801"),v("adminPasswordHint",t?"\u7559\u7A7A\u8868\u793A\u4E0D\u4FEE\u6539\u5F53\u524D\u5BC6\u7801":"\u5B50\u7BA1\u7406\u5458\u9996\u6B21\u767B\u5F55\u540E\u5E94\u4FEE\u6539\u5BC6\u7801"),e.elements.password.placeholder=t?"\u7559\u7A7A\u5219\u4E0D\u4FEE\u6539\u5BC6\u7801":"\u81F3\u5C11 8 \u4F4D\uFF0C\u9700\u5305\u542B\u5B57\u6BCD\u548C\u6570\u5B57",l("adminDialog").showModal(),E()}function Ue(){let t=l("adminForm");t.addEventListener("submit",async e=>{if(e.preventDefault(),!t.checkValidity()){t.reportValidity();return}let a=[...t.querySelectorAll('input[name="permissions"]:checked')].map(r=>r.value);if(!t.elements.id.value&&a.length===0){d("\u8BF7\u81F3\u5C11\u5206\u914D\u4E00\u9879\u64CD\u4F5C\u6743\u9650","error");return}b(t,!0);let s=t.elements.id.value,i={displayName:t.elements.displayName.value.trim(),permissions:a,active:t.elements.active.checked};s||(i.username=t.elements.username.value.trim()),t.elements.password.value&&(i.password=t.elements.password.value);try{if(await m(s?`/api/admin/admins/${s}`:"/api/admin/admins",{method:s?"PATCH":"POST",body:i}),d(s?"\u7BA1\u7406\u5458\u8D26\u53F7\u5DF2\u66F4\u65B0":"\u5B50\u7BA1\u7406\u5458\u8D26\u53F7\u5DF2\u521B\u5EFA","success"),k("adminDialog"),s&&Number(s)===n.user.id){let r=await m("/api/admin/auth/me");n.user=r.data.user,X()}h()}catch(r){d(r.message||"\u8D26\u53F7\u4FDD\u5B58\u5931\u8D25","error")}finally{b(t,!1)}})}function Fe(){let t=l("passwordForm");t.addEventListener("submit",async e=>{if(e.preventDefault(),!t.checkValidity()){t.reportValidity();return}if(t.elements.newPassword.value!==t.elements.confirmPassword.value){d("\u4E24\u6B21\u8F93\u5165\u7684\u65B0\u5BC6\u7801\u4E0D\u4E00\u81F4","error");return}b(t,!0);try{await m("/api/admin/auth/change-password",{method:"POST",body:{currentPassword:t.elements.currentPassword.value,newPassword:t.elements.newPassword.value}}),t.reset(),k("passwordDialog"),d("\u767B\u5F55\u5BC6\u7801\u5DF2\u4FEE\u6539","success")}catch(a){d(a.message||"\u5BC6\u7801\u4FEE\u6539\u5931\u8D25","error")}finally{b(t,!1)}})}oe();
