var D=class extends Error{constructor(t,a,s){super(t),this.name="ApiError",this.status=a,this.code=s}},I=(()=>{let e=new URL(import.meta.url).pathname,t=e.lastIndexOf("/assets/");return t>=0?`${e.slice(0,t)}/`:"/"})();function E(e){let t=String(e||"");return!t||/^(?:[a-z]+:)?\/\//i.test(t)||t.startsWith("data:")||t.startsWith("blob:")||I!=="/"&&t.startsWith(I)?t:`${I}${t.replace(/^\/+/,"")}`}async function C(e,t={}){let a={credentials:"same-origin",...t,headers:{...t.headers||{}}};t.body&&!(t.body instanceof FormData)&&typeof t.body!="string"&&(a.headers["Content-Type"]="application/json",a.body=JSON.stringify(t.body));let s=await fetch(E(e),a),i=null;try{i=await s.json()}catch{}if(!s.ok||i?.success===!1)throw new D(i?.error?.message||`\u8BF7\u6C42\u5931\u8D25\uFF08${s.status}\uFF09`,s.status,i?.error?.code||"REQUEST_FAILED");return i}function c(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}function W(e){let t=Number(e||0);return t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KB`:`${(t/1024/1024).toFixed(1)} MB`}var Z={dashboard:{title:"\u5DE5\u4F5C\u53F0",subtitle:"\u67E5\u770B\u7AD9\u70B9\u8FD0\u8425\u6570\u636E\u4E0E\u5F85\u5904\u7406\u4E8B\u9879",permission:"analytics"},analytics:{title:"\u6570\u636E\u7EDF\u8BA1",subtitle:"\u5206\u6790\u9879\u76EE\u8BBF\u95EE\u3001\u8F6F\u4EF6\u4E0B\u8F7D\u4E0E\u8D44\u6599\u4E0B\u8F7D\u8868\u73B0",permission:"analytics"},projects:{title:"\u9879\u76EE\u7BA1\u7406",subtitle:"\u7EF4\u62A4\u9879\u76EE\u5185\u5BB9\u3001\u4E0A\u4E0B\u67B6\u72B6\u6001\u4E0E\u53EF\u4E0B\u8F7D\u6587\u4EF6",permission:"projects"},categories:{title:"\u5206\u7C7B\u7BA1\u7406",subtitle:"\u914D\u7F6E\u524D\u53F0\u9879\u76EE\u5206\u7C7B\u4E0E\u5C55\u793A\u987A\u5E8F",permission:"categories"},inquiries:{title:"\u54A8\u8BE2\u7559\u8A00",subtitle:"\u67E5\u770B\u8BBF\u5BA2\u5408\u4F5C\u9700\u6C42\u5E76\u8BB0\u5F55\u8DDF\u8FDB\u7ED3\u679C",permission:"inquiries"},settings:{title:"\u5185\u5BB9\u4E0E\u8BBE\u7F6E",subtitle:"\u66F4\u65B0\u9996\u9875\u6587\u6848\u3001\u7AD9\u70B9\u4FE1\u606F\u4E0E\u4E0B\u8F7D\u89C4\u5219",permission:"settings"},admins:{title:"\u7BA1\u7406\u5458\u8D26\u53F7",subtitle:"\u521B\u5EFA\u5B50\u7BA1\u7406\u5458\u5E76\u5206\u914D\u540E\u53F0\u64CD\u4F5C\u6743\u9650",permission:"admins"}},ne={projects:"\u9879\u76EE\u7BA1\u7406",categories:"\u5206\u7C7B\u7BA1\u7406",analytics:"\u6570\u636E\u7EDF\u8BA1",inquiries:"\u54A8\u8BE2\u7559\u8A00",settings:"\u5185\u5BB9\u8BBE\u7F6E",admins:"\u8D26\u53F7\u7BA1\u7406"},R={new:"\u65B0\u7559\u8A00",processing:"\u8DDF\u8FDB\u4E2D",done:"\u5DF2\u5904\u7406"},n={user:null,currentView:"",renderToken:0,overview:null,projects:[],categories:[],inquiries:[],settings:null,contentSchema:null,featuredProjectOptions:null,analyticsRange:"30",settingsTab:"content",fileProject:null,editingProjectId:null,projectCoverUrl:"",confirmCallback:null,promptCallback:null,inquiryId:null},h={projects:{search:"",categoryId:"",status:"",sort:"sort_desc"},inquiries:{search:"",status:"",read:""}};function o(e){return document.getElementById(e)}function x(e){return!!(n.user?.isSuper||n.user?.permissions?.includes(e))}function d(e,t="default",a=3600){let s=o("adminToastRegion");if(!s)return;let i=document.createElement("div");i.className=`admin-toast ${t}`,i.textContent=e,s.append(i),window.setTimeout(()=>{i.classList.add("leaving"),window.setTimeout(()=>i.remove(),220)},a)}async function p(e,t={}){try{return await C(e,t)}catch(a){throw a.status===401&&n.user&&U("\u767B\u5F55\u72B6\u6001\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55"),a}}function v(e,t){let a=o(e);a&&(a.textContent=String(t??""))}function re(e){if(!e)return"\u2014";let t=new Date(e);return Number.isNaN(t.getTime())?"\u2014":new Intl.DateTimeFormat("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1}).format(t)}function L(e){if(!e)return"\u2014";let t=new Date(e);return Number.isNaN(t.getTime())?"\u2014":new Intl.DateTimeFormat("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1}).format(t)}function b(e,t){let a=e.querySelector('button[type="submit"]');if(!a)return;a.disabled=t;let s=a.querySelector(".button-label"),i=a.querySelector(".button-loading");s&&(s.hidden=t),i&&(i.hidden=!t)}function k(){let e=[...document.querySelectorAll("dialog")].some(t=>t.open);document.body.classList.toggle("modal-open",e)}function $(e){let t=o(e);t?.open&&t.close()}function T({title:e,text:t,confirmLabel:a="\u786E\u8BA4\u5220\u9664",callback:s}){v("confirmDialogTitle",e),v("confirmDialogText",t),v("confirmActionButton",a),n.confirmCallback=s,o("confirmDialog").showModal(),k()}function B({title:e,label:t,value:a,confirmLabel:s="\u786E\u8BA4\u4FEE\u6539",maxLength:i=180,callback:r}){let l=o("promptForm");l.reset(),v("promptDialogTitle",e),v("promptDialogLabel",t),l.elements.value.maxLength=i,l.elements.value.value=a||"",l.querySelector('button[type="submit"]').textContent=s,n.promptCallback=r,o("promptDialog").showModal(),k(),window.setTimeout(()=>{l.elements.value.focus(),l.elements.value.select()},80)}async function oe(){le(),de();try{let e=await C("/api/admin/auth/me");J(e.data.user)}catch{U()}finally{window.setTimeout(()=>{o("pageLoader")?.classList.add("done"),window.setTimeout(()=>o("pageLoader")?.remove(),300)},120)}}function le(){v("topbarDate",new Intl.DateTimeFormat("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit",weekday:"short"}).format(new Date))}function U(e=""){n.user=null,pe(),o("adminApp").hidden=!0,o("loginScreen").hidden=!1,o("loginForm").reset();let t=o("loginError");t.hidden=!e,t.textContent=e,window.setTimeout(()=>o("loginForm").elements.username.focus(),100)}function J(e){n.user=e,o("loginScreen").hidden=!0,o("adminApp").hidden=!1,K(),ce();let t=X(),a=O(t)?t:V();S(a,!1)}function K(){if(!n.user)return;let e=(n.user.displayName||n.user.username||"\u7BA1").slice(0,1);v("sidebarAvatar",e),v("sidebarUserName",n.user.displayName),v("sidebarUserRole",n.user.isSuper?"\u8D85\u7EA7\u7BA1\u7406\u5458":"\u5B50\u7BA1\u7406\u5458")}function ce(){document.querySelectorAll(".admin-nav-item[data-permission]").forEach(e=>{let t=e.dataset.permission;e.hidden=t==="admins"?!n.user.isSuper:!x(t)})}function O(e){let t=Z[e];return t?t.permission==="admins"?n.user.isSuper:x(t.permission):!1}function V(){return["dashboard","projects","categories","inquiries","analytics","settings","admins"].find(O)||"dashboard"}function X(){return window.location.hash.replace(/^#\/?/,"").split("/")[0]||"dashboard"}function S(e,t=!0){if(!n.user)return;O(e)||(e=V()),n.currentView=e,t&&window.location.hash!==`#/${e}`&&history.replaceState(null,"",`#/${e}`);let a=Z[e];v("viewTitle",a.title),v("viewSubtitle",a.subtitle),document.title=`${a.title}\uFF5C\u5085\u5148\u751FAI\u9879\u76EEVIP\u8FD0\u8425\u7BA1\u7406`,document.querySelectorAll(".admin-nav-item").forEach(s=>{s.classList.toggle("active",s.dataset.view===e)}),Y(),g()}async function g(e=!1){if(!n.currentView)return;let t=++n.renderToken,a=o("viewRoot"),s=o("refreshViewButton");s?.classList.add("spinning"),!e&&a&&(a.innerHTML='<div class="content-loading"><span></span>\u6B63\u5728\u52A0\u8F7D\u6570\u636E...</div>');try{switch(n.currentView){case"dashboard":await me(t);break;case"analytics":await he(t);break;case"projects":await ge(t);break;case"categories":await $e(t);break;case"inquiries":await Te(t);break;case"settings":await Le(t);break;case"admins":await Ie(t);break;default:S(V())}}catch(i){if(t!==n.renderToken)return;a.innerHTML=`
      <div class="data-panel">
        <div class="table-empty">
          <div>
            <p>${c(i.message||"\u9875\u9762\u52A0\u8F7D\u5931\u8D25")}</p>
            <button class="secondary-button" type="button" data-retry-view>\u91CD\u65B0\u52A0\u8F7D</button>
          </div>
        </div>
      </div>
    `,a.querySelector("[data-retry-view]")?.addEventListener("click",()=>g())}finally{t===n.renderToken&&s?.classList.remove("spinning")}}function de(){o("loginForm").addEventListener("submit",async e=>{e.preventDefault();let t=e.currentTarget,a=o("loginError");a.hidden=!0,b(t,!0);try{let s=await C("/api/admin/auth/login",{method:"POST",body:{username:t.elements.username.value,password:t.elements.password.value}});J(s.data.user)}catch(s){a.textContent=s.message||"\u767B\u5F55\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8D26\u53F7\u548C\u5BC6\u7801",a.hidden=!1}finally{b(t,!1)}}),o("toggleLoginPassword").addEventListener("click",()=>{let e=o("loginForm").elements.password;e.type=e.type==="password"?"text":"password"}),o("adminNav").addEventListener("click",e=>{let t=e.target.closest("[data-view]");t&&!t.hidden&&S(t.dataset.view)}),window.addEventListener("hashchange",()=>{if(!n.user)return;let e=X();e!==n.currentView&&S(e,!1)}),o("refreshViewButton").addEventListener("click",()=>g()),o("mobileSidebarButton").addEventListener("click",ue),o("sidebarOverlay").addEventListener("click",Y),o("userMenuButton").addEventListener("click",e=>{e.stopPropagation();let t=o("userPopover"),a=!t.hidden;t.hidden=a,o("userMenuButton").setAttribute("aria-expanded",String(!a))}),document.addEventListener("click",e=>{e.target.closest(".sidebar-user")||(o("userPopover").hidden=!0,o("userMenuButton").setAttribute("aria-expanded","false"))}),o("openPasswordButton").addEventListener("click",()=>{o("passwordForm").reset(),o("passwordDialog").showModal(),o("userPopover").hidden=!0,k()}),o("logoutButton").addEventListener("click",async()=>{o("userPopover").hidden=!0;try{await C("/api/admin/auth/logout",{method:"POST"})}catch{}U("\u5DF2\u5B89\u5168\u9000\u51FA\u7BA1\u7406\u540E\u53F0")}),document.querySelectorAll("[data-close-dialog]").forEach(e=>{e.addEventListener("click",()=>$(e.dataset.closeDialog))}),document.querySelectorAll("dialog").forEach(e=>{e.addEventListener("click",t=>{t.target===e&&e.close()}),e.addEventListener("close",k)}),o("confirmCancelButton").addEventListener("click",()=>{n.confirmCallback=null,$("confirmDialog")}),o("confirmActionButton").addEventListener("click",async()=>{let e=n.confirmCallback;n.confirmCallback=null,$("confirmDialog"),e&&await e()}),o("promptForm").addEventListener("submit",async e=>{e.preventDefault();let t=n.promptCallback,a=e.currentTarget.elements.value.value.trim();a&&(n.promptCallback=null,$("promptDialog"),t&&await t(a))}),we(),xe(),Ee(),Ce(),Be(),Fe()}function ue(){o("adminSidebar").classList.add("open"),o("sidebarOverlay").classList.add("open")}function Y(){o("adminSidebar").classList.remove("open"),o("sidebarOverlay").classList.remove("open")}function pe(){document.querySelectorAll("dialog[open]").forEach(e=>e.close()),k()}async function me(e){let t=await p("/api/admin/overview?range=30");if(e!==n.renderToken)return;let a=t.data;n.overview=a,N(a.summary.unreadInquiries);let s=o("viewRoot");s.innerHTML=`
    <section class="welcome-strip">
      <div class="welcome-copy">
        <span>OPERATIONS OVERVIEW</span>
        <h2>${ve()}\uFF0C${c(n.user.displayName)}</h2>
        <p>\u8FD9\u91CC\u662F\u7AD9\u70B9\u8FD1 30 \u5929\u7684\u8FD0\u8425\u6982\u51B5\uFF0C\u53CA\u65F6\u5904\u7406\u5408\u4F5C\u7EBF\u7D22\u4F1A\u8BA9\u9879\u76EE\u9635\u5730\u66F4\u6709\u6548\u3002</p>
      </div>
      <div class="welcome-actions">
        ${x("projects")?`
          <button type="button" data-dashboard-action="new-project">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
            \u65B0\u589E\u9879\u76EE
          </button>
        `:""}
        ${x("inquiries")?`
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
      ${q("\u7D2F\u8BA1\u8BBF\u95EE",a.summary.visits,"\u8FD1 30 \u5929\u7AD9\u70B9\u8BBF\u95EE\u6B21\u6570","eye","")}
      ${q("\u6587\u4EF6\u4E0B\u8F7D",a.summary.downloads,`\u8F6F\u4EF6 ${a.summary.softwareDownloads} \xB7 \u8D44\u6599 ${a.summary.documentDownloads}`,"download","gold")}
      ${q("\u5408\u4F5C\u54A8\u8BE2",a.summary.inquiries,`${a.summary.unreadInquiries} \u6761\u672A\u8BFB\u7559\u8A00`,"message","green")}
      ${q("\u5DF2\u4E0A\u67B6\u9879\u76EE",a.summary.publishedProjects,"\u5F53\u524D\u524D\u53F0\u53EF\u89C1\u9879\u76EE","folder","amber")}
    </div>

    <div class="overview-main-grid">
      <section class="data-panel chart-panel">
        <div class="panel-heading">
          <div><h3>\u8BBF\u95EE\u4E0E\u4E0B\u8F7D\u8D8B\u52BF</h3><p>\u8FD1 30 \u5929\u6570\u636E\u53D8\u5316</p></div>
          <div class="chart-legend"><span><i></i>\u8BBF\u95EE</span><span><i></i>\u4E0B\u8F7D</span></div>
        </div>
        ${ee(a.trend)}
      </section>
      <section class="data-panel">
        <div class="panel-heading">
          <div><h3>\u9879\u76EE\u5173\u6CE8\u6392\u884C</h3><p>\u6309\u8BBF\u95EE\u91CF\u6392\u5E8F</p></div>
          ${x("analytics")?'<button class="panel-link" type="button" data-go-view="analytics">\u6570\u636E\u8BE6\u60C5 <svg viewBox="0 0 20 20"><path d="M4 10h11m-4-4 4 4-4 4"/></svg></button>':""}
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
        ${x("inquiries")?'<button class="panel-link" type="button" data-go-view="inquiries">\u5168\u90E8\u7559\u8A00 <svg viewBox="0 0 20 20"><path d="M4 10h11m-4-4 4 4-4 4"/></svg></button>':""}
      </div>
      ${x("inquiries")?`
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
                    <td><span class="status-pill ${i.status}">${R[i.status]}</span></td>
                    <td>${L(i.createdAt)}</td>
                    <td><button class="action-link" type="button" data-open-inquiry="${i.id}">\u67E5\u770B</button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          `:'<div class="table-empty">\u6682\u65F6\u8FD8\u6CA1\u6709\u5408\u4F5C\u54A8\u8BE2</div>'}
        </div>
      `:'<div class="table-empty">\u5F53\u524D\u8D26\u53F7\u6CA1\u6709\u67E5\u770B\u54A8\u8BE2\u7559\u8A00\u7684\u6743\u9650</div>'}
    </section>
  `,s.querySelector('[data-dashboard-action="new-project"]')?.addEventListener("click",()=>z()),s.querySelector('[data-dashboard-action="inquiries"]')?.addEventListener("click",()=>S("inquiries")),s.querySelector('[data-go-view="analytics"]')?.addEventListener("click",()=>S("analytics")),s.querySelector('[data-go-view="inquiries"]')?.addEventListener("click",()=>S("inquiries")),s.querySelectorAll("[data-open-inquiry]").forEach(i=>{i.addEventListener("click",()=>ae(Number(i.dataset.openInquiry)))})}function ve(){let e=new Date().getHours();return e<6?"\u591C\u6DF1\u4E86":e<12?"\u65E9\u4E0A\u597D":e<18?"\u4E0B\u5348\u597D":"\u665A\u4E0A\u597D"}function q(e,t,a,s,i){let r={eye:'<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/>',download:'<path d="M12 3v12m-4-4 4 4 4-4"/><path d="M5 20h14"/>',message:'<path d="M4 5h16v12H9l-5 4V5Z"/><path d="M8 9h8M8 12.5h5"/>',folder:'<path d="M3 6h7l2 2h9v11H3V6Z"/>'};return`
    <article class="stat-card">
      <div class="stat-card-head">
        <span class="stat-card-label">${c(e)}</span>
        <span class="stat-icon ${i}"><svg viewBox="0 0 24 24" aria-hidden="true">${r[s]}</svg></span>
      </div>
      <div class="stat-card-value">${Number(t||0).toLocaleString("zh-CN")}</div>
      <div class="stat-card-foot"><span class="stat-detail">${c(a)}</span></div>
    </article>
  `}function ee(e,t={}){let a=e||[],s=Math.max(1,...a.map(r=>Math.max(Number(r.visits||0),Number(r.downloads||0)))),i=a.length>20?5:a.length>10?2:1;return`
    <div class="chart-wrap">
      <div class="chart-grid"><i></i><i></i><i></i><i></i></div>
      <div class="chart-bars" role="img" aria-label="${c(t.label||"\u8BBF\u95EE\u4E0E\u4E0B\u8F7D\u8D8B\u52BF\u56FE")}">
        ${a.map((r,l)=>{let u=Math.max(1,Number(r.visits||0)/s*100),y=Math.max(1,Number(r.downloads||0)/s*100),w=String(r.day||"").slice(5).replace("-","/");return`
            <div class="chart-day" title="${c(r.day)}\uFF1A\u8BBF\u95EE ${r.visits}\uFF0C\u4E0B\u8F7D ${r.downloads}">
              <div class="chart-bar-group">
                <i class="chart-bar" style="height:${u.toFixed(2)}%"></i>
                <i class="chart-bar download" style="height:${y.toFixed(2)}%"></i>
              </div>
              <span>${l%i===0||l===a.length-1?w:""}</span>
            </div>
          `}).join("")}
      </div>
    </div>
  `}function N(e){let t=o("inquiryBadge");if(!t)return;let a=Number(e||0);t.hidden=a<=0||!x("inquiries"),t.textContent=a>99?"99+":String(a)}async function he(e){let t=n.analyticsRange,[a,s]=await Promise.all([p(`/api/admin/overview?range=${t}`),p(`/api/admin/analytics/projects?range=${t}`)]);if(e!==n.renderToken)return;let i=a.data,r=s.data;n.overview=i,N(i.summary.unreadInquiries);let l=o("viewRoot");l.innerHTML=`
    <div class="view-toolbar">
      <div class="view-toolbar-left">
        <div><h2>\u6570\u636E\u8868\u73B0</h2><p>\u6309\u65F6\u95F4\u8303\u56F4\u67E5\u770B\u7AD9\u70B9\u4E0E\u5355\u9879\u76EE\u8868\u73B0</p></div>
      </div>
      <div class="range-tabs">
        ${P("7","\u8FD1 7 \u5929")}
        ${P("30","\u8FD1 30 \u5929")}
        ${P("90","\u8FD1 90 \u5929")}
        ${P("all","\u5168\u90E8")}
      </div>
    </div>

    <div class="analytics-summary">
      ${A("\u7AD9\u70B9\u8BBF\u95EE",i.summary.visits,"eye")}
      ${A("\u8F6F\u4EF6\u4E0B\u8F7D",i.summary.softwareDownloads,"download")}
      ${A("\u8D44\u6599\u4E0B\u8F7D",i.summary.documentDownloads,"file")}
      ${A("\u5408\u4F5C\u54A8\u8BE2",i.summary.inquiries,"message")}
    </div>

    <div class="analytics-chart-grid">
      <section class="data-panel chart-panel">
        <div class="panel-heading">
          <div><h3>\u8BBF\u95EE\u4E0E\u4E0B\u8F7D\u8D8B\u52BF</h3><p>${t==="all"?"\u603B\u4F53\u6C47\u603B\uFF0C\u8D8B\u52BF\u5C55\u793A\u6700\u8FD1 30 \u5929":Q(t)}</p></div>
          <div class="chart-legend"><span><i></i>\u8BBF\u95EE</span><span><i></i>\u4E0B\u8F7D</span></div>
        </div>
        ${ee(i.trend,{label:"\u8BBF\u95EE\u4E0E\u4E0B\u8F7D\u8D8B\u52BF"})}
      </section>
      <section class="data-panel">
        <div class="panel-heading"><div><h3>\u8BBF\u95EE\u91CF Top 5</h3><p>\u9879\u76EE\u5173\u6CE8\u7A0B\u5EA6</p></div></div>
        <div class="top-projects-list">
          ${i.topProjects.length?i.topProjects.map((u,y)=>`
            <div class="top-project-item">
              <span class="top-project-index">${String(y+1).padStart(2,"0")}</span>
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
        <span class="muted-text">${t==="all"?"\u5168\u90E8\u65F6\u95F4":`\u7EDF\u8BA1\u5468\u671F\uFF1A${Q(t)}`}</span>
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
  `,l.querySelectorAll("[data-analytics-range]").forEach(u=>{u.addEventListener("click",()=>{n.analyticsRange=u.dataset.analyticsRange,g()})})}function P(e,t){return`<button class="${n.analyticsRange===e?"active":""}" type="button" data-analytics-range="${e}">${t}</button>`}function Q(e){return`\u8FD1 ${e} \u5929`}function A(e,t,a){return`
    <div class="analytics-mini-card">
      <span><svg viewBox="0 0 24 24" aria-hidden="true">${{eye:'<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/>',download:'<path d="M12 3v12m-4-4 4 4 4-4"/><path d="M5 20h14"/>',file:'<path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v5h5"/>',message:'<path d="M4 5h16v12H9l-5 4V5Z"/>'}[a]}</svg></span>
      <div><strong>${Number(t||0).toLocaleString("zh-CN")}</strong><small>${e}</small></div>
    </div>
  `}async function ge(e){let t=new URLSearchParams;for(let[r,l]of Object.entries(h.projects))l&&t.set(r,l);let[a,s]=await Promise.all([p(`/api/admin/projects?${t}`),p("/api/admin/categories").catch(()=>({data:[]}))]);if(e!==n.renderToken)return;n.projects=a.data,s.data?.length&&(n.categories=s.data);let i=o("viewRoot");i.innerHTML=`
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
            <input type="search" name="search" value="${c(h.projects.search)}" placeholder="\u641C\u7D22\u9879\u76EE\u540D\u79F0\u3001\u7B80\u4ECB\u6216\u6807\u7B7E">
          </label>
          <select class="filter-select" name="categoryId">
            <option value="">\u5168\u90E8\u5206\u7C7B</option>
            ${n.categories.map(r=>`<option value="${r.id}" ${String(h.projects.categoryId)===String(r.id)?"selected":""}>${c(r.name)}</option>`).join("")}
          </select>
          <select class="filter-select" name="status">
            ${f("","\u5168\u90E8\u72B6\u6001",h.projects.status)}
            ${f("published","\u5DF2\u4E0A\u67B6",h.projects.status)}
            ${f("hidden","\u5DF2\u4E0B\u67B6",h.projects.status)}
          </select>
          <select class="filter-select" name="sort">
            ${f("sort_desc","\u6392\u5E8F\u6743\u91CD",h.projects.sort)}
            ${f("views_desc","\u6D4F\u89C8\u91CF",h.projects.sort)}
            ${f("updated_desc","\u6700\u8FD1\u66F4\u65B0",h.projects.sort)}
            ${f("name_asc","\u9879\u76EE\u540D\u79F0",h.projects.sort)}
            ${f("oldest","\u521B\u5EFA\u6700\u65E9",h.projects.sort)}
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
              ${n.projects.map(r=>be(r)).join("")}
            </tbody>
          </table>
        `:'<div class="table-empty">\u6CA1\u6709\u627E\u5230\u7B26\u5408\u7B5B\u9009\u6761\u4EF6\u7684\u9879\u76EE</div>'}
      </div>
    </section>
  `,o("newProjectButton")?.addEventListener("click",()=>z()),o("projectFilterForm")?.addEventListener("submit",r=>{r.preventDefault();let l=r.currentTarget;h.projects={search:l.elements.search.value.trim(),categoryId:l.elements.categoryId.value,status:l.elements.status.value,sort:l.elements.sort.value},g()}),i.querySelector("[data-clear-project-filter]")?.addEventListener("click",()=>{h.projects={search:"",categoryId:"",status:"",sort:"sort_desc"},g()}),fe(i)}function f(e,t,a){return`<option value="${e}" ${String(e)===String(a)?"selected":""}>${t}</option>`}function be(e){return`
    <tr data-project-row="${e.id}">
      <td class="table-checkbox"><input class="checkbox project-row-checkbox" type="checkbox" value="${e.id}" aria-label="\u9009\u62E9 ${c(e.name)}"></td>
      <td>
        <div class="project-table-name">
          <span class="project-cover-thumb"><img src="${c(E(e.coverCardUrl||e.coverUrl||"/assets/favicon.svg"))}" alt="" loading="lazy" width="720" height="405" decoding="async"></span>
          <span class="table-cell-stack"><strong>${c(e.name)}</strong><span>${c(e.slogan)}</span></span>
        </div>
      </td>
      <td>
        <div class="table-cell-stack">
          <strong>${c(e.categoryName)}</strong>
          <div class="mini-tags">${(e.tags||[]).slice(0,3).map(t=>`<span>${c(t)}</span>`).join("")}</div>
        </div>
      </td>
      <td><div class="file-count-badge"><span>\u8F6F\u4EF6 ${e.softwareCount}</span><span>\u8D44\u6599 ${e.documentCount}</span><span>\u94FE\u63A5 ${e.linkCount||0}</span></div></td>
      <td><span class="project-view-count">${Number(e.viewCount||0).toLocaleString("zh-CN")}</span></td>
      <td>${e.sortWeight}</td>
      <td>
        <label class="switch-control" title="\u5207\u6362\u4E0A\u67B6\u72B6\u6001">
          <input type="checkbox" data-project-publish="${e.id}" ${e.published?"checked":""}>
          <i></i><span>${e.published?"\u5DF2\u4E0A\u67B6":"\u5DF2\u4E0B\u67B6"}</span>
        </label>
      </td>
      <td>${L(e.updatedAt)}</td>
      <td>
        <div class="row-actions">
          <button class="action-link" type="button" data-project-action="edit" data-project-id="${e.id}">\u7F16\u8F91</button>
          <button class="action-link" type="button" data-project-action="files" data-project-id="${e.id}">\u6587\u4EF6</button>
          <button class="action-link danger" type="button" data-project-action="delete" data-project-id="${e.id}">\u5220\u9664</button>
        </div>
      </td>
    </tr>
  `}function fe(e){e.querySelectorAll("[data-project-action]").forEach(i=>{i.addEventListener("click",async()=>{let r=Number(i.dataset.projectId),l=n.projects.find(u=>u.id===r);i.dataset.projectAction==="edit"&&z(r),i.dataset.projectAction==="files"&&je(r),i.dataset.projectAction==="delete"&&l&&T({title:"\u5220\u9664\u9879\u76EE",text:`\u786E\u5B9A\u5220\u9664\u201C${l.name}\u201D\u5417\uFF1F\u9879\u76EE\u5185\u5BB9\u3001\u5173\u8054\u6587\u4EF6\u4E0E\u4E0B\u8F7D\u8BB0\u5F55\u4F1A\u4E00\u5E76\u5220\u9664\uFF0C\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002`,callback:async()=>{try{await p(`/api/admin/projects/${r}`,{method:"DELETE"}),d("\u9879\u76EE\u5DF2\u5220\u9664","success"),g()}catch(u){d(u.message||"\u5220\u9664\u5931\u8D25","error")}}})})}),e.querySelectorAll("[data-project-publish]").forEach(i=>{i.addEventListener("change",async()=>{let r=Number(i.dataset.projectPublish),l=i.checked;i.disabled=!0;try{await p(`/api/admin/projects/${r}`,{method:"PATCH",body:{published:l}});let u=n.projects.find(w=>w.id===r);u&&(u.published=l);let y=i.parentElement.querySelector("span");y&&(y.textContent=l?"\u5DF2\u4E0A\u67B6":"\u5DF2\u4E0B\u67B6"),d(l?"\u9879\u76EE\u5DF2\u4E0A\u67B6":"\u9879\u76EE\u5DF2\u4E0B\u67B6","success")}catch(u){i.checked=!l,d(u.message||"\u72B6\u6001\u66F4\u65B0\u5931\u8D25","error")}finally{i.disabled=!1}})});let t=[...e.querySelectorAll(".project-row-checkbox")],a=o("projectSelectAll"),s=()=>{let i=t.filter(r=>r.checked);o("projectBatchBar").hidden=i.length===0,v("projectSelectedCount",i.length),a&&(a.checked=i.length>0&&i.length===t.length,a.indeterminate=i.length>0&&i.length<t.length)};a?.addEventListener("change",()=>{t.forEach(i=>{i.checked=a.checked}),s()}),t.forEach(i=>i.addEventListener("change",s)),e.querySelectorAll("[data-batch-action]").forEach(i=>{i.addEventListener("click",()=>{let r=t.filter(u=>u.checked).map(u=>Number(u.value)),l=i.dataset.batchAction;if(r.length!==0){if(l==="delete"){T({title:"\u6279\u91CF\u5220\u9664\u9879\u76EE",text:`\u786E\u5B9A\u5220\u9664\u5DF2\u9009\u62E9\u7684 ${r.length} \u4E2A\u9879\u76EE\u5417\uFF1F\u76F8\u5173\u6587\u4EF6\u4E5F\u4F1A\u4E00\u5E76\u5220\u9664\uFF0C\u4E14\u65E0\u6CD5\u6062\u590D\u3002`,callback:async()=>{try{await p("/api/admin/projects/batch",{method:"POST",body:{ids:r,action:l}}),d("\u6240\u9009\u9879\u76EE\u5DF2\u5220\u9664","success"),g()}catch(u){d(u.message||"\u6279\u91CF\u5220\u9664\u5931\u8D25","error")}}});return}ye(r,l)}})})}async function ye(e,t){try{let a=await p("/api/admin/projects/batch",{method:"POST",body:{ids:e,action:t}});d(`\u5DF2\u66F4\u65B0 ${a.data.affected} \u4E2A\u9879\u76EE`,"success"),g()}catch(a){d(a.message||"\u6279\u91CF\u64CD\u4F5C\u5931\u8D25","error")}}async function z(e=null){try{if(!n.categories.length)try{let s=await p("/api/admin/categories");n.categories=s.data}catch{n.categories=[]}let t=e?(await p(`/api/admin/projects/${e}`)).data:{name:"",slogan:"",description:"",highlights:[],tags:[],categoryId:null,coverUrl:"",sortWeight:0,viewCount:0,published:!0};n.editingProjectId=e,n.projectCoverUrl=t.coverUrl||"";let a=o("projectForm");a.reset(),a.elements.name.value=t.name||"",a.elements.slogan.value=t.slogan||"",a.elements.description.value=t.description||"",a.elements.highlights.value=(t.highlights||[]).join(`
`),a.elements.tags.value=(t.tags||[]).join("\uFF0C"),a.elements.sortWeight.value=t.sortWeight??0,a.elements.viewCount.value=t.viewCount??0,a.elements.published.checked=t.published!==!1,a.elements.coverUrl.value=n.projectCoverUrl,a.elements.categoryId.innerHTML=`
      <option value="">\u672A\u5206\u7C7B</option>
      ${n.categories.map(s=>`<option value="${s.id}">${c(s.name)}</option>`).join("")}
    `,a.elements.categoryId.value=t.categoryId?String(t.categoryId):"",v("projectEditorTitle",e?"\u7F16\u8F91\u9879\u76EE":"\u65B0\u589E\u9879\u76EE"),H(n.projectCoverUrl),o("coverUploadProgress").hidden=!0,o("projectEditorDialog").showModal(),k()}catch(t){d(t.message||"\u9879\u76EE\u5185\u5BB9\u52A0\u8F7D\u5931\u8D25","error")}}function H(e){n.projectCoverUrl=e||"";let t=o("projectCoverPreview");if(o("projectCoverUrl").value=n.projectCoverUrl,t.classList.toggle("has-image",!!n.projectCoverUrl),t.querySelector("img")?.remove(),n.projectCoverUrl){let a=document.createElement("img");a.src=n.projectCoverUrl,a.alt="\u9879\u76EE\u5C01\u9762\u9884\u89C8",a.addEventListener("error",()=>{a.remove(),t.classList.remove("has-image")}),t.prepend(a)}}function we(){let e=o("projectForm");o("projectCoverInput").addEventListener("change",async t=>{let a=t.target.files?.[0];if(!a)return;if(!["image/jpeg","image/png","image/webp"].includes(a.type)){d("\u5C01\u9762\u4EC5\u652F\u6301 JPG\u3001PNG \u6216 WEBP \u56FE\u7247","error"),t.target.value="";return}if(a.size>5*1024*1024){d("\u5C01\u9762\u56FE\u7247\u4E0D\u80FD\u8D85\u8FC7 5MB","error"),t.target.value="";return}let s=o("coverUploadProgress");s.hidden=!1;let i=new FormData;i.append("file",a);try{let r=await p("/api/admin/upload/cover",{method:"POST",body:i});H(r.data.url),d("\u5C01\u9762\u5DF2\u4E0A\u4F20","success")}catch(r){d(r.message||"\u5C01\u9762\u4E0A\u4F20\u5931\u8D25","error")}finally{s.hidden=!0,t.target.value=""}}),o("removeProjectCover").addEventListener("click",()=>{H("")}),e.addEventListener("submit",async t=>{t.preventDefault();let a={name:e.elements.name.value.trim(),slogan:e.elements.slogan.value.trim(),description:e.elements.description.value.trim(),highlights:e.elements.highlights.value.split(/\n+/).map(i=>i.trim()).filter(Boolean),tags:e.elements.tags.value.split(/[,，]/).map(i=>i.trim()).filter(Boolean),categoryId:e.elements.categoryId.value?Number(e.elements.categoryId.value):null,coverUrl:n.projectCoverUrl,sortWeight:Number(e.elements.sortWeight.value||0),viewCount:Number(e.elements.viewCount.value||0),published:e.elements.published.checked};if(e.elements.name.setCustomValidity(a.name.length<2?"\u9879\u76EE\u540D\u79F0\u81F3\u5C11\u9700\u8981 2 \u4E2A\u5B57\u7B26":""),e.elements.tags.setCustomValidity(a.tags.length<2?"\u8BF7\u81F3\u5C11\u586B\u5199\u4E24\u4E2A\u9879\u76EE\u6807\u7B7E\uFF0C\u7528\u9017\u53F7\u5206\u9694":""),e.elements.highlights.setCustomValidity(a.highlights.length<1?"\u8BF7\u81F3\u5C11\u586B\u5199\u4E00\u4E2A\u529F\u80FD\u4EAE\u70B9":""),!e.checkValidity()){e.reportValidity();return}let s=o("projectSubmitError");s.hidden=!0,s.textContent="",b(e,!0);try{let i=n.editingProjectId?`/api/admin/projects/${n.editingProjectId}`:"/api/admin/projects";await p(i,{method:n.editingProjectId?"PATCH":"POST",body:a}),d(n.editingProjectId?"\u9879\u76EE\u5DF2\u66F4\u65B0":"\u9879\u76EE\u5DF2\u521B\u5EFA","success"),$("projectEditorDialog"),g()}catch(i){s.textContent=i.message||"\u9879\u76EE\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u586B\u5199\u5185\u5BB9\u540E\u91CD\u8BD5",s.hidden=!1,d(i.message||"\u9879\u76EE\u4FDD\u5B58\u5931\u8D25","error")}finally{b(e,!1)}}),["name","tags","highlights"].forEach(t=>{e.elements[t].addEventListener("input",()=>{e.elements[t].setCustomValidity(""),o("projectSubmitError").hidden=!0})})}async function $e(e){let t=await p("/api/admin/categories");if(e!==n.renderToken)return;n.categories=t.data;let a=o("viewRoot");a.innerHTML=`
    <div class="view-toolbar">
      <div class="view-toolbar-left"><div><h2>\u9879\u76EE\u5206\u7C7B</h2><p>\u5171 ${n.categories.length} \u4E2A\u5206\u7C7B\uFF0C\u70B9\u51FB\u6392\u5E8F\u6743\u91CD\u53EF\u63A7\u5236\u524D\u53F0\u987A\u5E8F</p></div></div>
      <button class="primary-button" type="button" id="newCategoryButton">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
        \u65B0\u589E\u5206\u7C7B
      </button>
    </div>
    ${n.categories.length?`
      <div class="category-card-grid">
        ${n.categories.map(s=>ke(s)).join("")}
      </div>
    `:`
      <div class="data-panel">
        <div class="table-empty">
          <div><p>\u8FD8\u6CA1\u6709\u9879\u76EE\u5206\u7C7B\uFF0C\u5148\u521B\u5EFA\u4E00\u4E2A\u5206\u7C7B\u6765\u7EC4\u7EC7\u9879\u76EE\u5185\u5BB9\u3002</p><button class="primary-button" type="button" data-add-empty-category>\u65B0\u589E\u5206\u7C7B</button></div>
        </div>
      </div>
    `}
  `,o("newCategoryButton")?.addEventListener("click",()=>F()),a.querySelector("[data-add-empty-category]")?.addEventListener("click",()=>F()),a.querySelectorAll("[data-category-action]").forEach(s=>{s.addEventListener("click",()=>{let i=Number(s.dataset.categoryId),r=n.categories.find(l=>l.id===i);r&&(s.dataset.categoryAction==="edit"&&F(r),s.dataset.categoryAction==="delete"&&T({title:"\u5220\u9664\u5206\u7C7B",text:`\u786E\u5B9A\u5220\u9664\u201C${r.name}\u201D\u5417\uFF1F\u8BE5\u5206\u7C7B\u4E0B\u7684 ${r.projectCount} \u4E2A\u9879\u76EE\u4F1A\u53D8\u4E3A\u672A\u5206\u7C7B\uFF0C\u9879\u76EE\u672C\u8EAB\u4E0D\u4F1A\u88AB\u5220\u9664\u3002`,callback:async()=>{try{await p(`/api/admin/categories/${i}`,{method:"DELETE"}),d("\u5206\u7C7B\u5DF2\u5220\u9664","success"),g()}catch(l){d(l.message||"\u5206\u7C7B\u5220\u9664\u5931\u8D25","error")}}}))})}),a.querySelectorAll("[data-category-active]").forEach(s=>{s.addEventListener("change",async()=>{s.disabled=!0;try{await p(`/api/admin/categories/${s.dataset.categoryActive}`,{method:"PATCH",body:{active:s.checked}});let i=s.parentElement.querySelector("span");i&&(i.textContent=s.checked?"\u663E\u793A":"\u9690\u85CF"),d(s.checked?"\u5206\u7C7B\u5DF2\u663E\u793A":"\u5206\u7C7B\u5DF2\u9690\u85CF","success")}catch(i){s.checked=!s.checked,d(i.message||"\u72B6\u6001\u66F4\u65B0\u5931\u8D25","error")}finally{s.disabled=!1}})})}function ke(e){return`
    <article class="category-admin-card">
      <div class="category-card-top">
        <span class="category-icon-box">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h6v6H4zM14 5h6v6h-6zM4 15h6v6H4zM14 15h6v6h-6z"/></svg>
        </span>
        <span class="category-order">ORDER ${e.sortOrder}</span>
      </div>
      <h3>${c(e.name)}</h3>
      <p>${c(e.description||"\u6682\u672A\u586B\u5199\u5206\u7C7B\u8BF4\u660E")}</p>
      <div class="category-card-footer">
        <span class="category-project-count"><b>${e.projectCount}</b> \u4E2A\u9879\u76EE</span>
        <div class="category-actions">
          <label class="switch-control">
            <input type="checkbox" data-category-active="${e.id}" ${e.active?"checked":""}>
            <i></i><span>${e.active?"\u663E\u793A":"\u9690\u85CF"}</span>
          </label>
          <button class="action-link" type="button" data-category-action="edit" data-category-id="${e.id}">\u7F16\u8F91</button>
          <button class="action-link danger" type="button" data-category-action="delete" data-category-id="${e.id}">\u5220\u9664</button>
        </div>
      </div>
    </article>
  `}function F(e=null){let t=o("categoryForm");t.reset(),t.elements.id.value=e?.id||"",t.elements.name.value=e?.name||"",t.elements.description.value=e?.description||"",t.elements.sortOrder.value=e?.sortOrder??0,t.elements.active.checked=e?.active!==!1,v("categoryDialogTitle",e?"\u7F16\u8F91\u5206\u7C7B":"\u65B0\u589E\u5206\u7C7B"),o("categoryDialog").showModal(),k()}function Ee(){let e=o("categoryForm");e.addEventListener("submit",async t=>{if(t.preventDefault(),!e.checkValidity()){e.reportValidity();return}b(e,!0);let a=e.elements.id.value,s={name:e.elements.name.value.trim(),description:e.elements.description.value.trim(),sortOrder:Number(e.elements.sortOrder.value||0),active:e.elements.active.checked};try{await p(a?`/api/admin/categories/${a}`:"/api/admin/categories",{method:a?"PATCH":"POST",body:s}),d(a?"\u5206\u7C7B\u5DF2\u66F4\u65B0":"\u5206\u7C7B\u5DF2\u521B\u5EFA","success"),$("categoryDialog"),g()}catch(i){d(i.message||"\u5206\u7C7B\u4FDD\u5B58\u5931\u8D25","error")}finally{b(e,!1)}})}async function je(e){try{let t=await p(`/api/admin/projects/${e}`);n.fileProject=t.data,v("fileManagerTitle",t.data.name),v("fileManagerSubtitle","\u7BA1\u7406\u8F6F\u4EF6\u3001\u8D44\u6599\u4E0E\u5916\u90E8\u8DF3\u8F6C\u94FE\u63A5"),o("fileUploadForm").reset(),o("projectLinkForm").reset(),te(),o("fileManagerDialog").showModal(),k()}catch(t){d(t.message||"\u9879\u76EE\u6587\u4EF6\u52A0\u8F7D\u5931\u8D25","error")}}function te(){let e=n.fileProject;if(!e)return;let t=e.files||[],a=e.links||[];v("fileTotalText",`\u5171 ${t.length+a.length} \u4E2A\u8D44\u6E90\uFF08\u6587\u4EF6 ${t.length} \xB7 \u94FE\u63A5 ${a.length}\uFF09`);let s=o("adminFileList");if(t.length===0&&a.length===0){s.innerHTML='<div class="table-empty compact">\u8BE5\u9879\u76EE\u8FD8\u6CA1\u6709\u8D44\u6E90\u3002\u53EF\u4E0A\u4F20\u8F6F\u4EF6\u5B89\u88C5\u5305\u3001\u8D44\u6599\u6587\u6863\uFF0C\u6216\u6DFB\u52A0\u5916\u90E8\u8DF3\u8F6C\u94FE\u63A5\u3002</div>';return}let i=t.map(l=>`
    <div class="admin-file-row" data-file-row="${l.id}">
      <div class="admin-file-main">
        <span class="admin-file-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true">${l.type==="software"?'<path d="M12 3v12m-4-4 4 4 4-4"/><path d="M5 20h14"/>':'<path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v5h5"/>'}</svg>
        </span>
        <span class="table-cell-stack">
          <strong title="${c(l.displayName)}">${c(l.displayName)}</strong>
          <span>${W(l.size)} \xB7 ${L(l.createdAt)}</span>
        </span>
      </div>
      <span class="type-pill ${l.type}">${l.type==="software"?"\u8F6F\u4EF6\u5305":"\u9879\u76EE\u8D44\u6599"}</span>
      <span class="muted-text">${c(l.mimeType||"\u6587\u4EF6")}</span>
      <span class="status-pill published">\u53EF\u4E0B\u8F7D</span>
      <div class="file-row-actions">
        <button class="action-link" type="button" data-file-action="download" data-file-id="${l.id}">\u4E0B\u8F7D</button>
        <button class="action-link" type="button" data-file-action="rename" data-file-id="${l.id}">\u91CD\u547D\u540D</button>
        <button class="action-link" type="button" data-file-action="replace" data-file-id="${l.id}">\u66FF\u6362</button>
        <button class="action-link danger" type="button" data-file-action="delete" data-file-id="${l.id}">\u5220\u9664</button>
      </div>
    </div>
  `).join(""),r=a.map(l=>{let u="\u5916\u90E8\u94FE\u63A5";try{u=new URL(l.url).hostname}catch{}return`
      <div class="admin-file-row" data-link-row="${l.id}">
        <div class="admin-file-main">
          <span class="admin-file-icon link">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.2 1.2"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.2-1.2"/></svg>
          </span>
          <span class="table-cell-stack">
            <strong title="${c(l.displayName)}">${c(l.displayName)}</strong>
            <span title="${c(l.url)}">${c(l.url)}</span>
          </span>
        </div>
        <span class="type-pill link">\u5916\u90E8\u94FE\u63A5</span>
        <span class="muted-text">${c(u)}</span>
        <span class="status-pill published">\u53EF\u8DF3\u8F6C</span>
        <div class="file-row-actions">
          <a class="action-link" href="${c(l.url)}" target="_blank" rel="noopener noreferrer">\u8BBF\u95EE</a>
          <button class="action-link" type="button" data-link-action="rename" data-link-id="${l.id}">\u540D\u79F0</button>
          <button class="action-link" type="button" data-link-action="url" data-link-id="${l.id}">\u5730\u5740</button>
          <button class="action-link danger" type="button" data-link-action="delete" data-link-id="${l.id}">\u5220\u9664</button>
        </div>
      </div>
    `}).join("");s.innerHTML=i+r}async function j(){if(!n.fileProject)return;let e=await p(`/api/admin/projects/${n.fileProject.id}`);n.fileProject=e.data,te()}function xe(){let e=o("fileUploadForm");e.addEventListener("submit",async a=>{if(a.preventDefault(),!n.fileProject)return;let s=e.elements.file.files?.[0];if(!s){d("\u8BF7\u9009\u62E9\u8981\u4E0A\u4F20\u7684\u6587\u4EF6","error");return}b(e,!0);let i=new FormData;i.append("file",s),i.append("type",e.elements.type.value),i.append("displayName",e.elements.displayName.value.trim()||s.name);try{await p(`/api/admin/projects/${n.fileProject.id}/files`,{method:"POST",body:i}),await j(),e.reset(),d("\u6587\u4EF6\u5DF2\u4E0A\u4F20\uFF0C\u524D\u53F0\u53EF\u7ACB\u5373\u4E0B\u8F7D","success")}catch(r){d(r.message||"\u6587\u4EF6\u4E0A\u4F20\u5931\u8D25","error")}finally{b(e,!1)}});let t=o("projectLinkForm");t.addEventListener("submit",async a=>{if(a.preventDefault(),!n.fileProject)return;let s=t.elements.displayName.value.trim(),i=t.elements.url.value.trim();if(!s){d("\u8BF7\u586B\u5199\u94FE\u63A5\u5728\u524D\u53F0\u663E\u793A\u7684\u540D\u79F0","error"),t.elements.displayName.focus();return}let r;try{r=new URL(i)}catch{d("\u8BF7\u586B\u5199\u5B8C\u6574\u7684 http:// \u6216 https:// \u94FE\u63A5","error"),t.elements.url.focus();return}if(!["http:","https:"].includes(r.protocol)){d("\u94FE\u63A5\u4EC5\u652F\u6301 HTTP \u6216 HTTPS \u5730\u5740","error");return}b(t,!0);try{await p(`/api/admin/projects/${n.fileProject.id}/links`,{method:"POST",body:{displayName:s,url:r.toString(),sortOrder:0}}),await j(),t.reset(),d("\u8DF3\u8F6C\u94FE\u63A5\u5DF2\u6DFB\u52A0\uFF0C\u524D\u53F0\u53EF\u7ACB\u5373\u8BBF\u95EE","success")}catch(l){d(l.message||"\u94FE\u63A5\u6DFB\u52A0\u5931\u8D25","error")}finally{b(t,!1)}}),o("adminFileList").addEventListener("click",a=>{let s=a.target.closest("[data-link-action]");if(s&&n.fileProject){let u=n.fileProject.links?.find(w=>w.id===Number(s.dataset.linkId));if(!u)return;let y=s.dataset.linkAction;y==="rename"&&B({title:"\u4FEE\u6539\u94FE\u63A5\u5C55\u793A\u540D\u79F0",label:"\u524D\u53F0\u663E\u793A\u7684\u94FE\u63A5\u540D\u79F0",value:u.displayName,callback:async w=>{try{await p(`/api/admin/links/${u.id}`,{method:"PATCH",body:{displayName:w}}),await j(),d("\u94FE\u63A5\u540D\u79F0\u5DF2\u66F4\u65B0","success")}catch(M){d(M.message||"\u94FE\u63A5\u540D\u79F0\u66F4\u65B0\u5931\u8D25","error")}}}),y==="url"&&B({title:"\u4FEE\u6539\u8DF3\u8F6C\u5730\u5740",label:"\u5B8C\u6574\u7684 HTTP / HTTPS \u94FE\u63A5",value:u.url,maxLength:2e3,callback:async w=>{try{await p(`/api/admin/links/${u.id}`,{method:"PATCH",body:{url:w}}),await j(),d("\u8DF3\u8F6C\u5730\u5740\u5DF2\u66F4\u65B0","success")}catch(M){d(M.message||"\u8DF3\u8F6C\u5730\u5740\u66F4\u65B0\u5931\u8D25","error")}}}),y==="delete"&&T({title:"\u5220\u9664\u8DF3\u8F6C\u94FE\u63A5",text:`\u786E\u5B9A\u5220\u9664\u201C${u.displayName}\u201D\u5417\uFF1F\u8BBF\u5BA2\u7AEF\u5165\u53E3\u4F1A\u7ACB\u5373\u5931\u6548\u3002`,callback:async()=>{try{await p(`/api/admin/links/${u.id}`,{method:"DELETE"}),await j(),d("\u8DF3\u8F6C\u94FE\u63A5\u5DF2\u5220\u9664","success")}catch(w){d(w.message||"\u94FE\u63A5\u5220\u9664\u5931\u8D25","error")}}});return}let i=a.target.closest("[data-file-action]");if(!i||!n.fileProject)return;let r=n.fileProject.files.find(u=>u.id===Number(i.dataset.fileId));if(!r)return;let l=i.dataset.fileAction;if(l==="download"){let u=document.createElement("a");u.href=E(`/api/admin/files/${r.id}/download`),u.download=r.displayName,document.body.append(u),u.click(),u.remove()}l==="rename"&&B({title:"\u4FEE\u6539\u6587\u4EF6\u5C55\u793A\u540D\u79F0",label:"\u524D\u53F0\u663E\u793A\u7684\u6587\u4EF6\u540D",value:r.displayName,callback:async u=>{try{await p(`/api/admin/files/${r.id}`,{method:"PATCH",body:{displayName:u}}),await j(),d("\u6587\u4EF6\u540D\u5DF2\u66F4\u65B0","success")}catch(y){d(y.message||"\u6587\u4EF6\u540D\u66F4\u65B0\u5931\u8D25","error")}}}),l==="replace"&&Se(r),l==="delete"&&T({title:"\u5220\u9664\u9879\u76EE\u6587\u4EF6",text:`\u786E\u5B9A\u5220\u9664\u201C${r.displayName}\u201D\u5417\uFF1F\u524D\u53F0\u4E0B\u8F7D\u5165\u53E3\u4F1A\u7ACB\u5373\u5931\u6548\uFF0C\u539F\u6587\u4EF6\u5C06\u4ECE\u5B58\u50A8\u76EE\u5F55\u79FB\u9664\u3002`,callback:async()=>{try{await p(`/api/admin/files/${r.id}`,{method:"DELETE"}),await j(),d("\u6587\u4EF6\u5DF2\u5220\u9664","success")}catch(u){d(u.message||"\u6587\u4EF6\u5220\u9664\u5931\u8D25","error")}}})})}function Se(e){let t=document.createElement("input");t.type="file",t.accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.md,.csv,.zip,.rar,.7z,.exe,.msi,.dmg,.pkg",t.addEventListener("change",async()=>{let a=t.files?.[0];if(!a)return;if(a.size>200*1024*1024){d("\u66FF\u6362\u6587\u4EF6\u4E0D\u80FD\u8D85\u8FC7 200MB","error");return}let s=new FormData;s.append("file",a),s.append("displayName",e.displayName),d("\u6B63\u5728\u66FF\u6362\u6587\u4EF6...");try{await p(`/api/admin/files/${e.id}/replace`,{method:"PUT",body:s}),await j(),d("\u6587\u4EF6\u5DF2\u66FF\u6362\uFF0C\u539F\u4E0B\u8F7D\u94FE\u63A5\u5DF2\u5931\u6548","success")}catch(i){d(i.message||"\u6587\u4EF6\u66FF\u6362\u5931\u8D25","error")}}),t.click()}async function Te(e){let t=new URLSearchParams;for(let[i,r]of Object.entries(h.inquiries))r&&t.set(i,r);let a=await p(`/api/admin/inquiries?${t}`);if(e!==n.renderToken)return;n.inquiries=a.data,N(a.meta.unreadCount);let s=o("viewRoot");s.innerHTML=`
    <div class="view-toolbar">
      <div class="view-toolbar-left"><div><h2>\u5408\u4F5C\u7EBF\u7D22</h2><p>\u5171 ${n.inquiries.length} \u6761\u8BB0\u5F55\uFF0C${a.meta.unreadCount} \u6761\u672A\u8BFB</p></div></div>
    </div>
    <section class="data-panel">
      <div class="filter-bar">
        <form id="inquiryFilterForm">
          <label class="filter-search">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/></svg>
            <input type="search" name="search" value="${c(h.inquiries.search)}" placeholder="\u641C\u7D22\u59D3\u540D\u3001\u7535\u8BDD\u3001\u516C\u53F8\u6216\u9700\u6C42">
          </label>
          <select class="filter-select" name="status">
            ${f("","\u5168\u90E8\u72B6\u6001",h.inquiries.status)}
            ${f("new","\u65B0\u7559\u8A00",h.inquiries.status)}
            ${f("processing","\u8DDF\u8FDB\u4E2D",h.inquiries.status)}
            ${f("done","\u5DF2\u5904\u7406",h.inquiries.status)}
          </select>
          <select class="filter-select" name="read">
            ${f("","\u5168\u90E8\u9605\u8BFB\u72B6\u6001",h.inquiries.read)}
            ${f("unread","\u4EC5\u672A\u8BFB",h.inquiries.read)}
            ${f("read","\u4EC5\u5DF2\u8BFB",h.inquiries.read)}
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
                  <td><span class="status-pill ${i.status}">${R[i.status]}</span></td>
                  <td>${L(i.createdAt)}</td>
                  <td><button class="action-link" type="button" data-inquiry-action="open" data-inquiry-id="${i.id}">\u67E5\u770B\u8BE6\u60C5</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        `:'<div class="table-empty">\u6682\u65E0\u7B26\u5408\u6761\u4EF6\u7684\u54A8\u8BE2\u7559\u8A00</div>'}
      </div>
    </section>
  `,o("inquiryFilterForm").addEventListener("submit",i=>{i.preventDefault();let r=i.currentTarget;h.inquiries={search:r.elements.search.value.trim(),status:r.elements.status.value,read:r.elements.read.value},g()}),s.querySelector("[data-clear-inquiry-filter]").addEventListener("click",()=>{h.inquiries={search:"",status:"",read:""},g()}),s.querySelectorAll('[data-inquiry-action="open"]').forEach(i=>{i.addEventListener("click",()=>ae(Number(i.dataset.inquiryId)))})}async function ae(e){try{let a=(await p(`/api/admin/inquiries/${e}`)).data;n.inquiryId=e,v("inquiryTime",`\u63D0\u4EA4\u4E8E ${re(a.createdAt)}`),v("inquiryAvatar",a.name.slice(0,1)),v("inquiryName",a.name),v("inquiryCompany",a.company||"\u4E2A\u4EBA / \u672A\u586B\u5199\u516C\u53F8"),v("inquiryPhone",a.phone),v("inquiryWechat",a.wechat||"\u672A\u586B\u5199"),v("inquiryProject",a.projectName||"\u672A\u6307\u5B9A\u9879\u76EE"),v("inquiryFile",a.sourceFileName||"\u672A\u6307\u5B9A\u6587\u4EF6"),v("inquiryMessage",a.message);let s=o("inquiryStatusBadge");s.className=`status-pill ${a.status}`,s.textContent=R[a.status];let i=o("inquiryForm");if(i.elements.id.value=e,i.elements.status.value=a.status,i.elements.isRead.value=a.isRead?"1":"0",i.elements.adminNote.value=a.adminNote||"",o("inquiryDialog").showModal(),k(),!a.isRead)try{await p(`/api/admin/inquiries/${e}`,{method:"PATCH",body:{isRead:!0}}),i.elements.isRead.value="1";let r=o("inquiryBadge"),l=Number.parseInt(r.textContent||"0",10)||0;N(Math.max(0,l-1))}catch{}}catch(t){d(t.message||"\u54A8\u8BE2\u8BE6\u60C5\u52A0\u8F7D\u5931\u8D25","error")}}function Ce(){let e=o("inquiryForm");e.addEventListener("submit",async t=>{t.preventDefault(),b(e,!0);try{await p(`/api/admin/inquiries/${n.inquiryId}`,{method:"PATCH",body:{status:e.elements.status.value,isRead:e.elements.isRead.value==="1",adminNote:e.elements.adminNote.value.trim()}}),d("\u54A8\u8BE2\u5904\u7406\u72B6\u6001\u5DF2\u4FDD\u5B58","success"),$("inquiryDialog"),(n.currentView==="inquiries"||n.currentView==="dashboard")&&g()}catch(a){d(a.message||"\u4FDD\u5B58\u5931\u8D25","error")}finally{b(e,!1)}}),o("deleteInquiryButton").addEventListener("click",()=>{T({title:"\u5220\u9664\u54A8\u8BE2\u8BB0\u5F55",text:"\u786E\u5B9A\u5220\u9664\u8FD9\u6761\u5408\u4F5C\u54A8\u8BE2\u5417\uFF1F\u8BBF\u5BA2\u8054\u7CFB\u65B9\u5F0F\u4E0E\u8DDF\u8FDB\u5907\u6CE8\u5C06\u6C38\u4E45\u79FB\u9664\u3002",callback:async()=>{try{await p(`/api/admin/inquiries/${n.inquiryId}`,{method:"DELETE"}),$("inquiryDialog"),d("\u54A8\u8BE2\u8BB0\u5F55\u5DF2\u5220\u9664","success"),g()}catch(t){d(t.message||"\u5220\u9664\u5931\u8D25","error")}}})})}async function Le(e){if(!n.settings){let s=await p("/api/admin/settings");n.settings=s.data}if(n.settingsTab==="text"&&!n.contentSchema){let s=await p("/api/admin/content-schema");n.contentSchema=s.data}if(n.settingsTab==="content"){let s=await p("/api/admin/project-options");n.featuredProjectOptions=s.data}if(e!==n.renderToken)return;let t=o("viewRoot"),a=n.settingsTab;t.innerHTML=`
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
      <button class="${a==="widget"?"active":""}" type="button" data-settings-tab="widget">\u60AC\u6D6E\u8054\u7CFB</button>
      <button class="${a==="text"?"active":""}" type="button" data-settings-tab="text">\u5168\u7AD9\u6587\u5B57</button>
      <button class="${a==="download"?"active":""}" type="button" data-settings-tab="download">\u4E0B\u8F7D\u89C4\u5219</button>
    </div>
    <div class="settings-layout">
      <section class="data-panel settings-form-panel">
        ${qe(a)}
      </section>
      <aside class="settings-aside-card">
        ${Ae(a)}
      </aside>
    </div>
  `,t.querySelectorAll("[data-settings-tab]").forEach(s=>{s.addEventListener("click",()=>{n.settingsTab=s.dataset.settingsTab,g()})}),Ne(a)}function qe(e){let t=n.settings;if(e==="site")return`
      <form id="settingsForm">
        <div class="settings-section-title"><b>01</b><div><h3>\u7AD9\u70B9\u57FA\u7840\u4FE1\u606F</h3><p>\u54C1\u724C\u540D\u79F0\u3001\u6D4F\u89C8\u5668\u6807\u9898\u4E0E\u9875\u811A\u5C55\u793A\u5185\u5BB9</p></div></div>
        <div class="form-grid two">
          ${m("\u7AD9\u70B9\u540D\u79F0","siteName",t.siteName,"\u4F8B\u5982\uFF1A\u5085\u5148\u751FAI\u9879\u76EEVIP")}
          ${m("\u54C1\u724C\u7B80\u79F0","brandShort",t.brandShort,"\u4F8B\u5982\uFF1A\u5085\u5148\u751F AI")}
        </div>
        ${m("\u6D4F\u89C8\u5668\u9875\u9762\u6807\u9898","documentTitle",t.documentTitle)}
        <div class="settings-section-title" style="margin-top:28px"><b>02</b><div><h3>\u8054\u7CFB\u4E0E\u54A8\u8BE2\u4FE1\u606F</h3><p>\u8BBF\u5BA2\u5728\u5408\u4F5C\u54A8\u8BE2\u533A\u770B\u5230\u7684\u8054\u7CFB\u65B9\u5F0F</p></div></div>
        <div class="form-grid two">
          ${m("QQ \u54A8\u8BE2\u53F7\u7801","contactPhone",t.contactPhone)}
          ${m("\u54A8\u8BE2\u5FAE\u4FE1","contactWechat",t.contactWechat)}
          ${m("\u54CD\u5E94\u65F6\u95F4","contactHours",t.contactHours)}
          ${m("\u54A8\u8BE2\u5C0F\u6807\u9898","contactEyebrow",t.contactEyebrow)}
          ${m("\u54A8\u8BE2\u533A\u5757\u5E8F\u53F7","contactSectionIndex",t.contactSectionIndex,"\u4F8B\u5982\uFF1A03")}
          ${m("\u54A8\u8BE2\u533A\u5757\u82F1\u6587\u6807\u9898","contactSectionLabel",t.contactSectionLabel,"\u4F8B\u5982\uFF1ASTART A CONVERSATION")}
        </div>
        ${m("\u54A8\u8BE2\u6807\u9898","contactTitle",t.contactTitle,"",!0)}
        ${m("\u54A8\u8BE2\u533A\u8BF4\u660E","contactSubtitle",t.contactSubtitle,"",!0)}
        ${m("\u8868\u5355\u4FE1\u606F\u8BF4\u660E","contactNotice",t.contactNotice,"",!0)}
        <div class="settings-section-title" style="margin-top:28px"><b>03</b><div><h3>\u9875\u811A\u4FE1\u606F</h3><p>\u7248\u6743\u6587\u5B57\u4E0E\u5907\u6848\u53F7\u9884\u7559\u4F4D</p></div></div>
        <div class="form-grid two">
          ${m("\u7248\u6743\u6587\u5B57","footerCopyright",t.footerCopyright)}
          ${m("\u5907\u6848\u53F7\u9884\u7559\u4F4D","icpNumber",t.icpNumber,"\u4F8B\u5982\uFF1A\u4EACICP\u5907xxxxxxxx\u53F7")}
        </div>
        <div class="settings-form-actions">
          <button class="primary-button" type="submit"><span class="button-label">\u4FDD\u5B58\u7AD9\u70B9\u4FE1\u606F</span><span class="button-loading" hidden>\u6B63\u5728\u4FDD\u5B58...</span></button>
        </div>
      </form>
    `;if(e==="download")return`
      <form id="settingsForm">
        <div class="settings-section-title"><b>01</b><div><h3>\u6587\u4EF6\u4E0B\u8F7D\u63A7\u5236</h3><p>\u4E0B\u8F7D\u89C4\u5219\u5BF9\u6240\u6709\u5DF2\u4E0A\u67B6\u9879\u76EE\u6587\u4EF6\u751F\u6548</p></div></div>
        <div class="download-rule-card">
          <label class="switch-row">
            <input type="checkbox" name="downloadRequireLead" ${t.downloadRequireLead?"checked":""}>
            <i></i>
            <span><strong>\u4E0B\u8F7D\u524D\u9700\u7559\u8D44</strong><small>\u5F00\u542F\u540E\uFF0C\u8BBF\u5BA2\u9700\u63D0\u4EA4\u59D3\u540D\u548C\u8054\u7CFB\u7535\u8BDD\u624D\u80FD\u83B7\u53D6\u6587\u4EF6</small></span>
          </label>
          <div class="form-grid two">
            <label class="admin-field">
              <span>\u5355 IP \u6BCF\u65E5\u4E0B\u8F7D\u6B21\u6570</span>
              <input type="number" name="downloadDailyLimit" min="0" max="1000" value="${Number(t.downloadDailyLimit||0)}">
              <small>\u586B\u5199 0 \u8868\u793A\u4E0D\u9650\u5236\uFF1B\u8F6F\u4EF6\u4E0E\u8D44\u6599\u4E0B\u8F7D\u5747\u8BA1\u5165\u6B21\u6570</small>
            </label>
          </div>
        </div>
        <div class="settings-form-actions">
          <button class="primary-button" type="submit"><span class="button-label">\u4FDD\u5B58\u4E0B\u8F7D\u89C4\u5219</span><span class="button-loading" hidden>\u6B63\u5728\u4FDD\u5B58...</span></button>
        </div>
      </form>
    `;if(e==="widget")return`
      <form id="settingsForm">
        <div class="settings-section-title"><b>\u6D6E</b><div><h3>\u53F3\u4FA7\u60AC\u6D6E\u8054\u7CFB</h3><p>\u56FA\u5B9A\u8DDF\u968F\u9875\u9762\u6EDA\u52A8\uFF0C\u70B9\u51FB\u540E\u5C55\u793A\u4E8C\u7EF4\u7801\u548C\u7BA1\u7406\u5458\u4FE1\u606F</p></div></div>
        <label class="switch-field padded widget-switch">
          <span>\u524D\u53F0\u663E\u793A\u72B6\u6001</span>
          <span class="switch-row">
            <input type="checkbox" name="floatingContactEnabled" ${t.floatingContactEnabled?"checked":""}>
            <i></i>
            <span><strong>\u663E\u793A\u8054\u7CFB\u6D6E\u6807</strong><small>\u5173\u95ED\u540E\u8BBF\u5BA2\u7AEF\u4E0D\u518D\u663E\u793A\u6D6E\u52A8\u8054\u7CFB\u5165\u53E3</small></span>
          </span>
        </label>

        <div class="widget-image-grid">
          <div class="widget-image-card">
            <div class="widget-image-card-head"><div><strong>\u8054\u7CFB\u4E8C\u7EF4\u7801</strong><small>\u5EFA\u8BAE\u6B63\u65B9\u5F62\u9AD8\u6E05\u56FE\u7247\uFF0C\u4E0D\u8D85\u8FC7 5MB</small></div><span>QR CODE</span></div>
            <input type="hidden" name="floatingContactQrUrl" id="floatingContactQrUrl" value="${c(t.floatingContactQrUrl||"")}">
            <div class="widget-image-preview qr">
              <img id="widgetQrPreview" src="${c(E(t.floatingContactQrUrl||"/assets/contact-qr-placeholder.svg"))}" alt="\u8054\u7CFB\u4E8C\u7EF4\u7801\u9884\u89C8">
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
            <input type="hidden" name="floatingContactAdminImageUrl" id="floatingContactAdminImageUrl" value="${c(t.floatingContactAdminImageUrl||"")}">
            <div class="widget-image-preview admin">
              <img id="widgetAdminPreview" src="${c(E(t.floatingContactAdminImageUrl||"/assets/admin-emblem.svg"))}" alt="\u7BA1\u7406\u5458\u6807\u8BC6\u9884\u89C8">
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
            ${m("\u6D6E\u6807\u6587\u5B57","floatingContactLabel",t.floatingContactLabel,"\u4F8B\u5982\uFF1A\u8054\u7CFB\u987E\u95EE")}
            ${m("\u5F39\u7A97\u7709\u9898","floatingContactEyebrow",t.floatingContactEyebrow,"\u4F8B\u5982\uFF1ADIRECT CONTACT")}
          </div>
          ${m("\u5F39\u7A97\u6807\u9898","floatingContactTitle",t.floatingContactTitle)}
          ${m("\u5F39\u7A97\u8BF4\u660E","floatingContactDescription",t.floatingContactDescription,"",!0)}
          <div class="form-grid two">
            ${m("\u7BA1\u7406\u5458\u540D\u79F0","floatingContactAdminName",t.floatingContactAdminName)}
            ${m("\u7BA1\u7406\u5458\u8EAB\u4EFD","floatingContactAdminTitle",t.floatingContactAdminTitle)}
            ${m("\u8BA4\u8BC1\u6807\u8BC6\u6587\u5B57","floatingContactBadge",t.floatingContactBadge)}
            ${m("\u626B\u7801\u63D0\u793A","floatingContactQrHint",t.floatingContactQrHint)}
          </div>
          ${m("\u5F39\u7A97\u5E95\u90E8\u8BF4\u660E","floatingContactNote",t.floatingContactNote,"",!0)}
        </div>
        <div class="settings-form-actions">
          <button class="primary-button" type="submit"><span class="button-label">\u4FDD\u5B58\u60AC\u6D6E\u8054\u7CFB</span><span class="button-loading" hidden>\u6B63\u5728\u4FDD\u5B58...</span></button>
        </div>
      </form>
    `;if(e==="text"){let a=t.uiText||{};return`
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
                ${i.fields.map(l=>{let u=a[l.key]??"";return l.type==="textarea"?`
                      <label class="admin-field">
                        <span>${c(l.label)}</span>
                        <textarea rows="3" maxlength="${l.max}" data-ui-key="${c(l.key)}">${c(u)}</textarea>
                        <small>${c(l.key)} \xB7 \u6700\u591A ${l.max} \u5B57</small>
                      </label>
                    `:`
                    <label class="admin-field">
                      <span>${c(l.label)}</span>
                      <input type="text" maxlength="${l.max}" value="${c(u)}" data-ui-key="${c(l.key)}">
                      <small>${c(l.key)} \xB7 \u6700\u591A ${l.max} \u5B57</small>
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
            <option value="${a.id}" ${Number(t.featuredProjectId)===a.id?"selected":""}>${c(a.name)}</option>
          `).join("")}
        </select>
        <small>\u53EA\u663E\u793A\u5F53\u524D\u5DF2\u4E0A\u67B6\u9879\u76EE\uFF1B\u6240\u9009\u9879\u76EE\u4E0B\u67B6\u540E\u5C06\u81EA\u52A8\u56DE\u9000\u5230\u6392\u5E8F\u7B2C\u4E00\u7684\u9879\u76EE</small>
      </label>
      ${m("\u9996\u5C4F\u7709\u9898","heroEyebrow",t.heroEyebrow)}
      ${m("\u4E3B\u6807\u9898","heroTitle",t.heroTitle,"\u4F7F\u7528\u6362\u884C\u63A7\u5236\u4E24\u884C\u6807\u9898",!0)}
      ${m("\u526F\u6807\u9898","heroSubtitle",t.heroSubtitle,"",!0)}
      ${m("\u4FE1\u4EFB\u80CC\u4E66","heroTrust",t.heroTrust,"",!0)}
      ${Pe("\u9996\u5C4F\u7279\u70B9\u6807\u7B7E","heroHighlights",(t.heroHighlights||[]).join(`
`),"\u6BCF\u884C\u4E00\u4E2A\uFF0C\u5EFA\u8BAE 3-6 \u9879")}
      ${m("\u4EF7\u503C\u4E3B\u5F20\u91D1\u53E5","serviceStatement",t.serviceStatement,"",!0)}

      <div class="settings-section-title" style="margin-top:28px"><b>02</b><div><h3>\u4FE1\u4EFB\u4FDD\u969C\u533A</h3><p>\u8BF4\u660E\u670D\u52A1\u4F18\u52BF\u3001\u843D\u5730\u652F\u6301\u4E0E\u66F4\u65B0\u627F\u8BFA</p></div></div>
      ${m("\u4FDD\u969C\u533A\u6807\u9898","trustHeading",t.trustHeading,"\u53EF\u4F7F\u7528\u6362\u884C\u63A7\u5236\u5C55\u793A",!0)}
      ${m("\u4FDD\u969C\u533A\u8BF4\u660E","trustSubtitle",t.trustSubtitle,"",!0)}
      <div class="admin-field">
        <span>\u4FDD\u969C\u8981\u70B9</span>
        <div class="repeater-list" id="trustPointRepeater">
          ${(t.trustPoints||[]).map(a=>ie(a)).join("")}
        </div>
        <button class="add-repeater" type="button" id="addTrustPoint">+ \u6DFB\u52A0\u4FDD\u969C\u8981\u70B9</button>
      </div>

      <div class="settings-section-title" style="margin-top:28px"><b>03</b><div><h3>\u5408\u4F5C\u6D41\u7A0B</h3><p>\u8BA9\u8BBF\u5BA2\u4E86\u89E3\u4ECE\u54A8\u8BE2\u5230\u4EA4\u4ED8\u7684\u5B8C\u6574\u8DEF\u5F84</p></div></div>
      ${m("\u6D41\u7A0B\u6807\u9898","processTitle",t.processTitle)}
      <div class="admin-field">
        <span>\u6D41\u7A0B\u6B65\u9AA4</span>
        <div class="repeater-list" id="processStepRepeater">
          ${(t.processSteps||[]).map(a=>se(a)).join("")}
        </div>
        <button class="add-repeater" type="button" id="addProcessStep">+ \u6DFB\u52A0\u6D41\u7A0B\u6B65\u9AA4</button>
      </div>
      <div class="settings-form-actions">
        <button class="primary-button" type="submit"><span class="button-label">\u4FDD\u5B58\u9996\u9875\u5185\u5BB9</span><span class="button-loading" hidden>\u6B63\u5728\u4FDD\u5B58...</span></button>
      </div>
    </form>
  `}function m(e,t,a,s="",i=!1){return i?`
      <label class="admin-field">
        <span>${c(e)}</span>
        <textarea name="${t}" rows="3">${c(a||"")}</textarea>
      </label>
    `:`
    <label class="admin-field">
      <span>${c(e)}</span>
      <input type="text" name="${t}" value="${c(a||"")}" placeholder="${c(s)}">
    </label>
  `}function Pe(e,t,a,s=""){return`
    <label class="admin-field">
      <span>${c(e)}</span>
      <textarea name="${t}" rows="3">${c(a||"")}</textarea>
      ${s?`<small>${c(s)}</small>`:""}
    </label>
  `}function ie(e={}){return`
    <div class="repeater-item" data-repeater-item="trust">
      <label class="admin-field"><span>\u5E8F\u53F7</span><input data-key="index" value="${c(e.index||"")}" maxlength="8" placeholder="01"></label>
      <label class="admin-field"><span>\u6807\u9898</span><input data-key="title" value="${c(e.title||"")}" maxlength="80" placeholder="\u4FDD\u969C\u8981\u70B9\u6807\u9898"></label>
      <label class="admin-field"><span>\u8BF4\u660E</span><input data-key="description" value="${c(e.description||"")}" maxlength="400" placeholder="\u8BF4\u660E\u670D\u52A1\u4F18\u52BF\u6216\u843D\u5730\u652F\u6301"></label>
      <button class="remove-repeater" type="button" data-remove-repeater aria-label="\u5220\u9664\u6B64\u9879"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
  `}function se(e={}){return`
    <div class="repeater-item process" data-repeater-item="process">
      <label class="admin-field"><span>\u6B65\u9AA4\u6807\u9898</span><input data-key="title" value="${c(e.title||"")}" maxlength="80" placeholder="\u4F8B\u5982\uFF1A\u8BC4\u4F30\u4E0E\u6F14\u793A"></label>
      <label class="admin-field"><span>\u6B65\u9AA4\u8BF4\u660E</span><input data-key="description" value="${c(e.description||"")}" maxlength="300" placeholder="\u7B80\u8981\u8BF4\u660E\u8FD9\u4E00\u6B65\u4F1A\u53D1\u751F\u4EC0\u4E48"></label>
      <button class="remove-repeater" type="button" data-remove-repeater aria-label="\u5220\u9664\u6B64\u9879"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
  `}function Ae(e){let t={content:{kicker:"CONTENT TIPS",title:"\u8BA9\u9879\u76EE\u770B\u8D77\u6765\u53EF\u4FE1\uFF0C\u4E5F\u8BF4\u6E05\u695A\u8FB9\u754C",text:"\u9996\u5C4F\u4F18\u5148\u63CF\u8FF0\u4E1A\u52A1\u4EF7\u503C\uFF0C\u4E0D\u4F7F\u7528\u65E0\u6CD5\u9A8C\u8BC1\u7684\u5938\u5F20\u6570\u5B57\u3002\u8BE6\u7EC6\u4ECB\u7ECD\u4E0E\u6587\u4EF6\u5185\u5BB9\u4FDD\u6301\u4E00\u81F4\uFF0C\u5408\u4F5C\u627F\u8BFA\u4EE5\u6700\u7EC8\u65B9\u6848\u4E3A\u51C6\u3002",tips:["\u6807\u9898\u5C3D\u91CF\u63A7\u5236\u5728\u4E24\u884C\u4EE5\u5185","\u4FE1\u4EFB\u80CC\u4E66\u8BF4\u660E\u5B9E\u9645\u670D\u52A1\u65B9\u5F0F","\u9879\u76EE\u5185\u5BB9\u5728\u9879\u76EE\u7BA1\u7406\u4E2D\u5355\u72EC\u7EF4\u62A4"]},site:{kicker:"SITE INFO",title:"\u5EFA\u7ACB\u6E05\u6670\u3001\u53EF\u6838\u9A8C\u7684\u8054\u7CFB\u65B9\u5F0F",text:"\u5EFA\u8BAE\u586B\u5199\u771F\u5B9E\u53EF\u7528\u7684\u5408\u4F5C\u7535\u8BDD\u548C\u5FAE\u4FE1\uFF0C\u5907\u6848\u53F7\u9700\u5728\u4E0A\u7EBF\u524D\u66FF\u6362\u4E3A\u5B9E\u9645\u5907\u6848\u4FE1\u606F\u3002",tips:["\u7AD9\u70B9\u540D\u79F0\u4F1A\u540C\u6B65\u7528\u4E8E\u524D\u53F0\u54C1\u724C","\u8054\u7CFB\u65B9\u5F0F\u65C1\u53EF\u8865\u5145\u54CD\u5E94\u65F6\u95F4","\u5907\u6848\u53F7\u4E0A\u7EBF\u524D\u5FC5\u987B\u6838\u5BF9"]},widget:{kicker:"CONTACT WIDGET",title:"\u8BA9\u8BBF\u5BA2\u968F\u65F6\u627E\u5230\u9879\u76EE\u987E\u95EE",text:"\u6D6E\u6807\u56FA\u5B9A\u5728\u9875\u9762\u53F3\u4FA7\uFF0C\u4E0D\u5F71\u54CD\u6B63\u6587\u9605\u8BFB\u3002\u4E8C\u7EF4\u7801\u548C\u7BA1\u7406\u5458\u6807\u8BC6\u5EFA\u8BAE\u4F7F\u7528\u6E05\u6670\u6B63\u65B9\u5F62\u56FE\u7247\uFF0C\u4E0A\u4F20\u540E\u70B9\u51FB\u4FDD\u5B58\u5373\u53EF\u63A8\u9001\u524D\u53F0\u3002",tips:["\u4E8C\u7EF4\u7801\u652F\u6301 JPG\u3001PNG\u3001WEBP","\u7BA1\u7406\u5458\u56FE\u7247\u4E3A\u7A7A\u65F6\u663E\u793A\u540D\u79F0\u9996\u5B57","\u5173\u95ED\u5F00\u5173\u53EF\u5B8C\u5168\u9690\u85CF\u6D6E\u6807"]},download:{kicker:"DOWNLOAD RULES",title:"\u5728\u83B7\u53D6\u7EBF\u7D22\u4E0E\u4E0B\u8F7D\u4F53\u9A8C\u4E4B\u95F4\u53D6\u5E73\u8861",text:"\u9700\u8981\u9AD8\u8D28\u91CF\u7EBF\u7D22\u65F6\uFF0C\u53EF\u5F00\u542F\u4E0B\u8F7D\u524D\u7559\u8D44\uFF1B\u5982\u679C\u66F4\u91CD\u89C6\u8D44\u6599\u4F20\u64AD\uFF0C\u53EF\u4FDD\u6301\u76F4\u63A5\u4E0B\u8F7D\u5E76\u8BBE\u7F6E\u5408\u7406\u7684 IP \u9650\u5236\u3002",tips:["\u8F6F\u4EF6\u4E0E\u8D44\u6599\u6587\u4EF6\u5206\u522B\u7EDF\u8BA1\u4E0B\u8F7D\u91CF","\u4E0B\u8F7D\u94FE\u63A5\u4E3A\u4E00\u6B21\u6027\u77ED\u6548\u94FE\u63A5","\u6587\u4EF6\u66FF\u6362\u540E\u65E7\u94FE\u63A5\u81EA\u52A8\u5931\u6548"]},text:{kicker:"GLOBAL TEXT",title:"\u6240\u6709\u516C\u5171\u754C\u9762\u6587\u5B57\u96C6\u4E2D\u7BA1\u7406",text:"\u9879\u76EE\u540D\u79F0\u3001\u9879\u76EE\u4ECB\u7ECD\u3001\u5206\u7C7B\u540D\u79F0\u4E0E\u9996\u9875\u957F\u6587\u6848\u5728\u5176\u4ED6\u4E13\u7528\u6A21\u5757\u4E2D\u7EF4\u62A4\uFF1B\u672C\u9875\u8986\u76D6\u5BFC\u822A\u3001\u6309\u94AE\u3001\u8868\u5355\u3001\u5F39\u5C42\u3001\u9875\u811A\u548C\u64CD\u4F5C\u63D0\u793A\u3002",tips:["\u4FDD\u5B58\u540E\u901A\u8FC7 SSE \u5373\u65F6\u540C\u6B65","\u975E\u6D4F\u89C8\u5668\u9650\u5236\u7684\u9519\u8BEF\u63D0\u793A\u7531\u7CFB\u7EDF\u5B89\u5168\u6821\u9A8C\u8FD4\u56DE","\u52A8\u6001\u53D8\u91CF\u5360\u4F4D\u7B26\u9700\u8981\u4FDD\u7559"]}}[e];return`
    <span>${t.kicker}</span>
    <h3>${t.title}</h3>
    <p>${t.text}</p>
    <div class="settings-tip-list">${t.tips.map(a=>`<span><i></i>${a}</span>`).join("")}</div>
  `}function _(e){return[...document.querySelectorAll(`${e} [data-repeater-item]`)].map(t=>({...Object.fromEntries([...t.querySelectorAll("[data-key]")].map(a=>[a.dataset.key,a.value.trim()])),index:t.querySelector('[data-key="index"]')?.value.trim()||""})).filter(t=>t.title||t.description)}function Ne(e){let t=o("settingsForm");t&&(document.querySelectorAll("[data-remove-repeater]").forEach(a=>{a.addEventListener("click",()=>a.closest("[data-repeater-item]")?.remove())}),o("addTrustPoint")?.addEventListener("click",()=>{let a=o("trustPointRepeater");if(a.children.length>=6){d("\u4FE1\u4EFB\u4FDD\u969C\u8981\u70B9\u6700\u591A 6 \u9879","error");return}let s=String(a.children.length+1).padStart(2,"0");a.insertAdjacentHTML("beforeend",ie({index:s})),a.lastElementChild.querySelector("[data-remove-repeater]").addEventListener("click",i=>{i.currentTarget.closest("[data-repeater-item]")?.remove()})}),o("addProcessStep")?.addEventListener("click",()=>{let a=o("processStepRepeater");if(a.children.length>=8){d("\u5408\u4F5C\u6D41\u7A0B\u6700\u591A 8 \u6B65","error");return}a.insertAdjacentHTML("beforeend",se()),a.lastElementChild.querySelector("[data-remove-repeater]").addEventListener("click",s=>{s.currentTarget.closest("[data-repeater-item]")?.remove()})}),e==="widget"&&Me(t),t.addEventListener("submit",async a=>{a.preventDefault(),b(t,!0);let s={};e==="site"?["siteName","brandShort","documentTitle","contactPhone","contactWechat","contactHours","contactEyebrow","contactSectionIndex","contactSectionLabel","contactTitle","contactSubtitle","contactNotice","footerCopyright","icpNumber"].forEach(i=>{s[i]=t.elements[i].value.trim()}):e==="download"?s={downloadRequireLead:t.elements.downloadRequireLead.checked,downloadDailyLimit:Number(t.elements.downloadDailyLimit.value||0)}:e==="text"?s.uiText=Object.fromEntries([...t.querySelectorAll("[data-ui-key]")].map(i=>[i.dataset.uiKey,i.value])):e==="widget"?(["floatingContactLabel","floatingContactTitle","floatingContactDescription","floatingContactEyebrow","floatingContactAdminName","floatingContactAdminTitle","floatingContactBadge","floatingContactQrHint","floatingContactNote"].forEach(i=>{s[i]=t.elements[i].value.trim()}),s.floatingContactEnabled=t.elements.floatingContactEnabled.checked,s.floatingContactQrUrl=t.elements.floatingContactQrUrl.value,s.floatingContactAdminImageUrl=t.elements.floatingContactAdminImageUrl.value):(["heroEyebrow","heroTitle","heroSubtitle","heroTrust","serviceStatement","trustHeading","trustSubtitle","processTitle"].forEach(i=>{s[i]=t.elements[i].value.trim()}),s.heroHighlights=t.elements.heroHighlights.value.split(/\n+/).map(i=>i.trim()).filter(Boolean),s.trustPoints=_("#trustPointRepeater"),s.processSteps=_("#processStepRepeater"),s.featuredProjectId=t.elements.featuredProjectId.value?Number(t.elements.featuredProjectId.value):null);try{let i=await p("/api/admin/settings",{method:"PATCH",body:s});n.settings=i.data,d("\u914D\u7F6E\u5DF2\u4FDD\u5B58\uFF0C\u524D\u53F0\u5DF2\u540C\u6B65\u751F\u6548","success")}catch(i){d(i.message||"\u4FDD\u5B58\u5931\u8D25","error")}finally{b(t,!1)}}))}function Me(e){let t={qr:{input:o("widgetQrInput"),preview:o("widgetQrPreview"),field:"floatingContactQrUrl",fallback:E("/assets/contact-qr-placeholder.svg"),label:"\u8054\u7CFB\u4E8C\u7EF4\u7801"},admin:{input:o("widgetAdminInput"),preview:o("widgetAdminPreview"),field:"floatingContactAdminImageUrl",fallback:E("/assets/admin-emblem.svg"),label:"\u7BA1\u7406\u5458\u6807\u8BC6"}};for(let a of Object.values(t))a.input&&a.input.addEventListener("change",async()=>{let s=a.input.files?.[0];if(!s)return;if(!["image/jpeg","image/png","image/webp"].includes(s.type)){d("\u4EC5\u652F\u6301 JPG\u3001PNG \u6216 WEBP \u56FE\u7247","error"),a.input.value="";return}if(s.size>5*1024*1024){d("\u56FE\u7247\u4E0D\u80FD\u8D85\u8FC7 5MB","error"),a.input.value="";return}let i=new FormData;i.append("file",s),d(`\u6B63\u5728\u4E0A\u4F20${a.label}...`);try{let r=await p("/api/admin/upload/widget-image",{method:"POST",body:i});await p("/api/admin/settings",{method:"PATCH",body:{[a.field]:r.data.url}}),n.settings={...n.settings,[a.field]:r.data.url},e.elements[a.field].value=r.data.url,a.preview.src=E(r.data.url),d(`${a.label}\u5DF2\u66F4\u65B0\uFF0C\u524D\u53F0\u5DF2\u540C\u6B65`,"success")}catch(r){d(r.message||`${a.label}\u4E0A\u4F20\u5931\u8D25`,"error")}finally{a.input.value=""}});document.querySelectorAll("[data-remove-widget-image]").forEach(a=>{a.addEventListener("click",async()=>{let s=a.dataset.removeWidgetImage,i=t[s];if(i)try{await p("/api/admin/settings",{method:"PATCH",body:{[i.field]:""}}),n.settings={...n.settings,[i.field]:""},e.elements[i.field].value="",i.preview.src=i.fallback,d(`${i.label}\u5DF2\u6E05\u9664\uFF0C\u524D\u53F0\u5DF2\u540C\u6B65`,"success")}catch(r){d(r.message||"\u6E05\u9664\u5931\u8D25","error")}})})}async function Ie(e){let t=await p("/api/admin/admins");if(e!==n.renderToken)return;let a=t.data,s=o("viewRoot");s.innerHTML=`
    <div class="view-toolbar">
      <div class="view-toolbar-left"><div><h2>\u540E\u53F0\u8D26\u53F7</h2><p>\u5171 ${a.length} \u4E2A\u7BA1\u7406\u5458\uFF0C\u6309\u6700\u5C0F\u6743\u9650\u539F\u5219\u5206\u914D\u529F\u80FD</p></div></div>
      <button class="primary-button" type="button" id="newAdminButton">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
        \u65B0\u589E\u5B50\u7BA1\u7406\u5458
      </button>
    </div>
    <div class="admin-account-grid">
      ${a.map(i=>De(i)).join("")}
    </div>
  `,o("newAdminButton").addEventListener("click",()=>G()),s.querySelectorAll("[data-admin-action]").forEach(i=>{i.addEventListener("click",()=>{let r=Number(i.dataset.adminId),l=a.find(u=>u.id===r);l&&(i.dataset.adminAction==="edit"&&G(l),i.dataset.adminAction==="delete"&&T({title:"\u5220\u9664\u7BA1\u7406\u5458\u8D26\u53F7",text:`\u786E\u5B9A\u5220\u9664\u201C${l.displayName}\uFF08${l.username}\uFF09\u201D\u5417\uFF1F\u8BE5\u8D26\u53F7\u5C06\u7ACB\u5373\u65E0\u6CD5\u767B\u5F55\u540E\u53F0\u3002`,callback:async()=>{try{await p(`/api/admin/admins/${r}`,{method:"DELETE"}),d("\u7BA1\u7406\u5458\u8D26\u53F7\u5DF2\u5220\u9664","success"),g()}catch(u){d(u.message||"\u8D26\u53F7\u5220\u9664\u5931\u8D25","error")}}}))})})}function De(e){let t=n.user.id===e.id;return`
    <article class="admin-account-card">
      <div class="admin-account-head">
        <span class="admin-account-avatar">${c((e.displayName||e.username).slice(0,1))}</span>
        <div><h3>${c(e.displayName)} ${t?'<small class="muted-text">\uFF08\u5F53\u524D\u8D26\u53F7\uFF09</small>':""}</h3><p>@${c(e.username)}</p></div>
        <span class="admin-role-badge">${e.isSuper?"\u8D85\u7EA7\u7BA1\u7406\u5458":"\u5B50\u7BA1\u7406\u5458"}</span>
      </div>
      <div class="admin-account-meta">
        <span>${e.active?'<span class="status-pill published">\u8D26\u53F7\u542F\u7528</span>':'<span class="status-pill hidden">\u8D26\u53F7\u505C\u7528</span>'}</span>
        <span>\u6700\u8FD1\u767B\u5F55\uFF1A${e.lastLoginAt?L(e.lastLoginAt):"\u5C1A\u672A\u767B\u5F55"}</span>
      </div>
      <div class="admin-permission-tags">
        ${e.isSuper?"<span>\u5168\u90E8\u8FD0\u8425\u6743\u9650</span><span>\u8D26\u53F7\u7BA1\u7406</span>":e.permissions.map(a=>`<span>${ne[a]||a}</span>`).join("")}
      </div>
      <div class="admin-card-actions">
        <button class="action-link" type="button" data-admin-action="edit" data-admin-id="${e.id}">\u7F16\u8F91\u8D26\u53F7</button>
        ${e.isSuper?"":`<button class="action-link danger" type="button" data-admin-action="delete" data-admin-id="${e.id}">\u5220\u9664</button>`}
      </div>
    </article>
  `}function G(e=null){let t=o("adminForm");t.reset(),t.elements.id.value=e?.id||"",t.elements.username.value=e?.username||"",t.elements.username.disabled=!!e,t.elements.displayName.value=e?.displayName||"",t.elements.password.value="",t.elements.password.required=!e,t.elements.active.checked=e?.active!==!1,t.elements.active.disabled=!!e?.isSuper,[...t.querySelectorAll('input[name="permissions"]')].forEach(s=>{s.checked=!!e?.permissions?.includes(s.value),s.disabled=!!e?.isSuper});let a=t.querySelector(".permissions-field");a.hidden=!!e?.isSuper,v("adminDialogTitle",e?"\u7F16\u8F91\u7BA1\u7406\u5458\u8D26\u53F7":"\u65B0\u589E\u5B50\u7BA1\u7406\u5458"),v("adminPasswordLabel",e?"\u91CD\u7F6E\u5BC6\u7801\uFF08\u9009\u586B\uFF09":"\u521D\u59CB\u5BC6\u7801"),v("adminPasswordHint",e?"\u7559\u7A7A\u8868\u793A\u4E0D\u4FEE\u6539\u5F53\u524D\u5BC6\u7801":"\u5B50\u7BA1\u7406\u5458\u9996\u6B21\u767B\u5F55\u540E\u5E94\u4FEE\u6539\u5BC6\u7801"),t.elements.password.placeholder=e?"\u7559\u7A7A\u5219\u4E0D\u4FEE\u6539\u5BC6\u7801":"\u81F3\u5C11 8 \u4F4D\uFF0C\u9700\u5305\u542B\u5B57\u6BCD\u548C\u6570\u5B57",o("adminDialog").showModal(),k()}function Be(){let e=o("adminForm");e.addEventListener("submit",async t=>{if(t.preventDefault(),!e.checkValidity()){e.reportValidity();return}let a=[...e.querySelectorAll('input[name="permissions"]:checked')].map(r=>r.value);if(!e.elements.id.value&&a.length===0){d("\u8BF7\u81F3\u5C11\u5206\u914D\u4E00\u9879\u64CD\u4F5C\u6743\u9650","error");return}b(e,!0);let s=e.elements.id.value,i={displayName:e.elements.displayName.value.trim(),permissions:a,active:e.elements.active.checked};s||(i.username=e.elements.username.value.trim()),e.elements.password.value&&(i.password=e.elements.password.value);try{if(await p(s?`/api/admin/admins/${s}`:"/api/admin/admins",{method:s?"PATCH":"POST",body:i}),d(s?"\u7BA1\u7406\u5458\u8D26\u53F7\u5DF2\u66F4\u65B0":"\u5B50\u7BA1\u7406\u5458\u8D26\u53F7\u5DF2\u521B\u5EFA","success"),$("adminDialog"),s&&Number(s)===n.user.id){let r=await p("/api/admin/auth/me");n.user=r.data.user,K()}g()}catch(r){d(r.message||"\u8D26\u53F7\u4FDD\u5B58\u5931\u8D25","error")}finally{b(e,!1)}})}function Fe(){let e=o("passwordForm");e.addEventListener("submit",async t=>{if(t.preventDefault(),!e.checkValidity()){e.reportValidity();return}if(e.elements.newPassword.value!==e.elements.confirmPassword.value){d("\u4E24\u6B21\u8F93\u5165\u7684\u65B0\u5BC6\u7801\u4E0D\u4E00\u81F4","error");return}b(e,!0);try{await p("/api/admin/auth/change-password",{method:"POST",body:{currentPassword:e.elements.currentPassword.value,newPassword:e.elements.newPassword.value}}),e.reset(),$("passwordDialog"),d("\u767B\u5F55\u5BC6\u7801\u5DF2\u4FEE\u6539","success")}catch(a){d(a.message||"\u5BC6\u7801\u4FEE\u6539\u5931\u8D25","error")}finally{b(e,!1)}})}oe();
