import{G as a,s,b as l}from"./googleAuth-C-F7K3CO.js";const c=""+new URL("mona-sans-latin-wdth-normal-BMVx8nn_.woff2",import.meta.url).href,i="nota-welcome-seen";function p(){try{return localStorage.getItem(i)==="1"}catch{return!0}}function o(){try{localStorage.setItem(i,"1")}catch{}}const d='<svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>',g=`
@font-face{font-family:'Mona Sans Welcome';font-weight:200 900;font-stretch:75% 125%;font-display:block;src:url(${c}) format('woff2')}
.nw{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;padding:24px;overflow:auto;
  background:#cfd3f4 url(./art/wall-light.webp) center/cover;color:#12141b;font-family:'Mona Sans Welcome',system-ui,sans-serif}
.nw-card{width:min(440px,100%);padding:38px 34px 30px;border-radius:32px;background:rgb(255 255 255/.74);backdrop-filter:blur(30px) saturate(1.5);-webkit-backdrop-filter:blur(30px) saturate(1.5);
  box-shadow:0 40px 90px -40px rgb(24 28 80/.5),inset 0 0 0 1px rgb(255 255 255/.7)}
.nw img{width:52px;height:52px;display:block}
.nw h1{margin:22px 0 0;font-size:34px;font-weight:380;line-height:1.1;letter-spacing:-.035em}
.nw p{margin:12px 0 0;font-size:15.5px;line-height:1.55;color:#3d4252}
.nw-actions{display:flex;flex-direction:column;gap:8px;margin-top:26px}
.nw button{font:inherit;font-size:15.5px;font-weight:540;border:0;border-radius:999px;min-height:50px;padding:0 20px;cursor:pointer;
  display:inline-flex;align-items:center;justify-content:center;gap:10px}
.nw-google{background:#fff;color:#12141b;box-shadow:0 12px 26px -16px rgb(24 28 80/.6),inset 0 0 0 1px rgb(24 28 80/.1)}
.nw-google:hover{background:#f6f7fd}
.nw-skip{background:transparent;color:#3d4252}
.nw-skip:hover{color:#12141b;background:rgb(255 255 255/.6)}
.nw button:focus-visible{outline:2px solid #12141b;outline-offset:2px}
.nw .nw-small{font-size:13.5px;margin-top:16px}
@media (prefers-color-scheme:dark){
  .nw{background:#0f1022 url(./art/wall-dark.webp) center/cover;color:#f3f2f8}
  .nw-card{background:rgb(24 25 48/.76);box-shadow:0 40px 90px -40px #000,inset 0 0 0 1px rgb(255 255 255/.12)}
  .nw p,.nw-skip{color:#c9cadb}
  .nw-skip:hover{color:#f3f2f8;background:rgb(255 255 255/.1)}
  .nw button:focus-visible{outline-color:#f3f2f8}
}`;function f(){return!a||s()||p()||navigator.webdriver?Promise.resolve():new Promise(r=>{const t=document.createElement("style");t.textContent=g;const e=document.createElement("div");e.className="nw",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-labelledby","nw-title"),e.innerHTML=`
      <div class="nw-card">
        <img src="./nota-mark.svg" alt="" width="52" height="52">
        <h1 id="nw-title">Welcome to Nota</h1>
        <p>Sign in with Google so Nota knows it’s you. Your library stays in this browser either way, and nothing is uploaded unless you turn it on.</p>
        <div class="nw-actions">
          <button type="button" class="nw-google" data-testid="welcome-google">${d}<span>Sign in with Google</span></button>
          <button type="button" class="nw-skip" data-testid="welcome-skip">Continue without signing in</button>
        </div>
        <p class="nw-small">Nota is still in testing with Google, so Google shows “Google hasn’t verified this app”. Choose Continue.</p>
        <p class="nw-small">You can sign in later in Settings, under Google account.</p>
      </div>`,document.head.append(t),document.body.append(e);const n=e.querySelector(".nw-google");n.focus(),n.addEventListener("click",()=>{o(),n.disabled=!0,l("signin")}),e.querySelector(".nw-skip").addEventListener("click",()=>{o(),e.remove(),t.remove(),r()})})}export{f as welcome};
