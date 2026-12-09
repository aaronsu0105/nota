import{G as s,s as l,b as a}from"./googleAuth-C-F7K3CO.js";const i="nota-welcome-seen";function c(){try{return localStorage.getItem(i)==="1"}catch{return!0}}function o(){try{localStorage.setItem(i,"1")}catch{}}const g='<svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>',d=`
.nw{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;padding:24px;overflow:auto;
  background:rgb(244 238 232);color:rgb(30 26 30);font-family:'Geist Sans','Inter',system-ui,sans-serif}
.nw-card{width:min(420px,100%);text-align:center}
.nw img{width:132px;height:auto;display:block;margin:0 auto}
.nw h1{margin:18px 0 0;font-size:30px;font-weight:500;line-height:1.15;letter-spacing:-.01em}
.nw p{margin:10px auto 0;max-width:360px;font-size:14.5px;line-height:1.55;color:rgb(84 75 81)}
.nw-actions{display:flex;flex-direction:column;gap:10px;margin-top:26px}
.nw button{font:inherit;font-size:14.5px;font-weight:500;border-radius:12px;padding:12px 16px;cursor:pointer;
  display:inline-flex;align-items:center;justify-content:center;gap:10px}
.nw-google{background:#fff;color:#1f1f1f;border:1px solid rgb(218 208 202);box-shadow:0 1px 2px rgb(30 26 30/.06)}
.nw-google:hover{background:rgb(250 246 242)}
.nw-skip{background:transparent;color:rgb(84 75 81);border:1px solid transparent}
.nw-skip:hover{color:rgb(30 26 30);background:rgb(229 220 214/.5)}
.nw button:focus-visible{outline:2px solid rgb(201 100 72);outline-offset:2px}
.nw .nw-small{font-size:12.5px;margin-top:18px}
@media (prefers-color-scheme:dark){
  .nw{background:rgb(24 20 27);color:rgb(241 233 228)}
  .nw p{color:rgb(214 206 211)}
  .nw-skip{color:rgb(214 206 211)}
  .nw-skip:hover{color:rgb(241 233 228);background:rgb(62 53 67/.6)}
  .nw button:focus-visible{outline-color:rgb(232 134 106)}
}`;function u(){return!s||l()||c()||navigator.webdriver?Promise.resolve():new Promise(r=>{const t=document.createElement("style");t.textContent=d;const e=document.createElement("div");e.className="nw",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-labelledby","nw-title"),e.innerHTML=`
      <div class="nw-card">
        <img src="./buddy/waving.png" alt="" width="132" height="132">
        <h1 id="nw-title">Welcome to Nota</h1>
        <p>Sign in with Google so Nota knows it’s you. Your library stays in this browser either way, and nothing is uploaded unless you turn it on.</p>
        <div class="nw-actions">
          <button type="button" class="nw-google" data-testid="welcome-google">${g}<span>Sign in with Google</span></button>
          <button type="button" class="nw-skip" data-testid="welcome-skip">Continue without signing in</button>
        </div>
        <p class="nw-small">Nota is still in testing with Google, so Google shows “Google hasn’t verified this app”. Choose Continue.</p>
        <p class="nw-small">You can sign in later in Settings, under Google account.</p>
      </div>`,document.head.append(t),document.body.append(e);const n=e.querySelector(".nw-google");n.focus(),n.addEventListener("click",()=>{o(),n.disabled=!0,a("signin")}),e.querySelector(".nw-skip").addEventListener("click",()=>{o(),e.remove(),t.remove(),r()})})}export{u as welcome};
