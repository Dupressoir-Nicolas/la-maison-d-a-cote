var re=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)re(n,r,{get:e[r],enumerable:!0});return t&1||re(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var N={ticsParSeconde:30,durees:{courte:0,normale:2,longue:4},difficultes:{calme:{niveau:1,bruit:.7,captures:3},normale:{niveau:2,bruit:1,captures:2},cauchemar:{niveau:3,bruit:1.25,captures:2}},resolusParNiveau:2,niveauMax:4,jauge:{max:100,erreurs:[12,15,18],lenteurParSeconde:.5,sansProgresDelai:150,sansProgresParSeconde:.4,courseParSeconde:1,delaiMemeBruit:3,calmeDelai:6,descenteParSeconde:1,descenteCacheParSeconde:2,cacheDureeMax:20,casseTeteResolu:-25,plancherFinal:30,apresAttaque:30,repit:15,paliers:{enquete:40,menace:70}},bruits:{fouille:3,evier:5,chasse:10,reecouteMelodie:4},joueur:{rayon:.25,marche:2.6,course:4.5,baisse:1.3,endurance:6,recuperation:.5,reprise:1.5,portee:2.2,fouilleLente:3,inconscience:4,chaussons:.4},minuteur:{delai:4,duree:9,detourne:-20},mechant:{marge:.3,vitesseRode:1.2,vitesseEnquete:2.4,vitessePoursuite:3.8,vitesseRecherche:2.6,champ:170,avertissement:4,poursuite:25,distanceApparition:8,distanceCapture:.85,vue:14,ouieCourse:10,abandonCache:6},frayeurs:{premiere:[25,45],ecart:[32,70],ecartFin:[20,42]},piano:{seuilLenteur:120,touches:8,manquantes:3,manches:{1:[4,5],2:[4,6],3:[5,7]},tempo:.6,tempoLent:1.1,erreursAvantAide:3},tableau:{seuilLenteur:120,manquants:2,niveaux:{1:{emplacements:6,aLever:3,voisins:!0},2:{emplacements:8,aLever:3,voisins:!1},3:{emplacements:9,aLever:4,voisins:!1}}},reveilTele:{sonnerieMin:60,sonnerieMax:150,reveilParSeconde:1.2,teleParSeconde:.8,teleApresCourant:75,teleCoupee:60,silenceApresAttaque:30,chaines:{1:1,2:2,3:2}},table:{seuilLenteur:180,invites:{1:4,2:5,3:6,4:6}},horloge:{seuilLenteur:150,operations:{1:2,2:3,3:4,4:5}},veilleuse:{seuilLenteur:150,marge:5,niveaux:{1:{cote:3,appuis:3},2:{cote:3,appuis:4},3:{cote:4,appuis:4},4:{cote:4,appuis:6}}},tuyaux:{seuilLenteur:150,niveaux:{1:{l:4,h:3},2:{l:5,h:3},3:{l:5,h:4},4:{l:6,h:4}}},coffreFort:{seuilLenteur:150}},fe=.2,i=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function a(e,t,n){let r=0,i=1;for(let[a,o,s,c]of[[e.x,t.x-e.x,n.x0,n.x1],[e.z,t.z-e.z,n.z0,n.z1]]){if(Math.abs(o)<1e-9){if(a<s||a>c)return!1;continue}let e=(s-a)/o,t=(c-a)/o;if(r=Math.max(r,Math.min(e,t)),i=Math.min(i,Math.max(e,t)),r>i)return!1}return!0}var o=.25,s=class{carte;murs;meubles;boites;nx;nz;libre;constructor(e){this.carte=e,this.murs=function(e){let t=[],n=fe/2;for(let r of e.murs){let a=r.a.z===r.b.z,o=i(r.a,r.b),s=(i,o,s={})=>{o-i<1e-6||t.push(a?{x0:r.a.x+i,x1:r.a.x+o,z0:r.a.z-n,z1:r.a.z+n,h:e.hauteur,...s}:{x0:r.a.x-n,x1:r.a.x+n,z0:r.a.z+i,z1:r.a.z+o,h:e.hauteur,...s})},c=0;for(let e of[...r.ouvertures].sort((e,t)=>e.de-t.de))s(c,e.de),e.type===`fenetre`?s(e.de,e.a,{transparent:!0}):e.type!==`passage`&&s(e.de,e.a,{porte:!0,transparent:e.type===`porte-fenetre`}),c=e.a;s(c,o)}return t}(e),this.meubles=e.meubles.filter(e=>e.solide!==!1).map(e=>({x0:e.x-e.l/2,x1:e.x+e.l/2,z0:e.z-e.p/2,z1:e.z+e.p/2,h:e.h})),this.boites=[...this.murs,...this.meubles];let{x0:t,x1:n,z0:r,z1:a}=e.zone;this.nx=Math.round((n-t)/o),this.nz=Math.round((a-r)/o),this.libre=new Uint8Array(this.nx*this.nz).fill(1);let s=N.mechant.marge;for(let e=0;e<this.libre.length;e++){let t=this.centre(e);this.boites.some(e=>!e.porte&&t.x>e.x0-s&&t.x<e.x1+s&&t.z>e.z0-s&&t.z<e.z1+s)&&(this.libre[e]=0)}}pieceDe(e){return this.carte.pieces.find(t=>e.x>=t.x0&&e.x<=t.x1&&e.z>=t.z0&&e.z<=t.z1)?.id??null}deplacer(e,t,n,r){let i={x:e.x+t,z:e.z+n};for(let e=0;e<3;e++)for(let e of this.boites){let t=Math.max(e.x0,Math.min(e.x1,i.x)),n=Math.max(e.z0,Math.min(e.z1,i.z)),a=i.x-t,o=i.z-n,s=Math.hypot(a,o);if(!(s>=r)){if(s>1e-6)i.x=t+a/s*r,i.z=n+o/s*r;else{let t=[i.x-e.x0,e.x1-i.x,i.z-e.z0,e.z1-i.z],n=t.indexOf(Math.min(...t));n===0?i.x=e.x0-r:n===1?i.x=e.x1+r:i.z=n===2?e.z0-r:e.z1+r}}}return i}voit(e,t,n){return!this.boites.some(r=>!r.transparent&&r.h>=n&&a(e,t,r))}centre(e){let{x0:t,z0:n}=this.carte.zone;return{x:t+(e%this.nx+.5)*o,z:n+(Math.floor(e/this.nx)+.5)*o}}caseLibre(e){let{x0:t,z0:n}=this.carte.zone,r=Math.max(0,Math.min(this.nx-1,Math.floor((e.x-t)/o))),s=Math.max(0,Math.min(this.nz-1,Math.floor((e.z-n)/o))),c=this.murs.filter(t=>!t.porte&&!a(e,e,t)),l=-1,u=1/0;for(let t=0;t<8&&l<0;t++)for(let n=Math.max(0,s-t);n<=Math.min(this.nz-1,s+t);n++)for(let o=Math.max(0,r-t);o<=Math.min(this.nx-1,r+t);o++){let t=n*this.nx+o;if(!this.libre[t])continue;let r=i(this.centre(t),e);r<u&&!c.some(n=>a(e,this.centre(t),n))&&(u=r,l=t)}return l}ligneLibre(e,t){let n=Math.ceil(i(e,t)/.1),{x0:r,z0:a}=this.carte.zone;for(let i=1;i<=n;i++){let s=e.x+(t.x-e.x)*i/n,c=e.z+(t.z-e.z)*i/n;if(!this.libre[Math.floor((c-a)/o)*this.nx+Math.floor((s-r)/o)])return!1}return!0}chemin(e,t){let n=this.caseLibre(e),r=this.caseLibre(t);if(n<0||r<0)return[];let a=new Float32Array(this.nx*this.nz).fill(1/0),s=new Int32Array(this.nx*this.nz).fill(-1),u=this.centre(r),d=[[0,n]];for(a[n]=0;d.length;){let e=l(d);if(e===r)break;let t=e%this.nx,n=Math.floor(e/this.nx);for(let r=-1;r<=1;r++)for(let l=-1;l<=1;l++){let f=t+l,p=n+r;if(!l&&!r||f<0||p<0||f>=this.nx||p>=this.nz)continue;let m=p*this.nx+f;if(!this.libre[m]||l&&r&&(!this.libre[n*this.nx+f]||!this.libre[p*this.nx+t]))continue;let h=a[e]+(l&&r?Math.SQRT2:1)*o;h>=a[m]||(a[m]=h,s[m]=e,c(d,[h+i(this.centre(m),u),m]))}}if(r!==n&&s[r]===-1)return[];let f=[];for(let e=r;e!==-1;e=s[e])f.unshift(this.centre(e));let p=[],m=f[0],h=0;for(;h<f.length-1;){let e=h+1;for(;e+1<f.length&&this.ligneLibre(m,f[e+1]);)e++;h=e,m=f[e],p.push(m)}return p.length&&this.ligneLibre(e,p[0])||p.unshift(f[0]),p}};function c(e,t){let n=e.push(t)-1;for(;n>0;){let r=n-1>>1;if(e[r][0]<=t[0])break;e[n]=e[r],n=r}e[n]=t}function l(e){let t=e[0][1],n=e.pop();if(e.length){let t=0;for(;;){let r=2*t+1;if(r>=e.length||(r+1<e.length&&e[r+1][0]<e[r][0]&&r++,e[r][0]>=n[0]))break;e[t]=e[r],t=r}e[t]=n}return t}var u={tableau:`noir`,piano:`piano`,"reveil-tele":`ecran`,table:`porte`,horloge:`carillon`,veilleuse:`jouet`,tuyaux:`eau`,"coffre-fort":`noir`},d=e=>e.phase===`avertissement`||e.phase===`poursuite`,f={bains:`carrele`,cuisine:`carrele`,buanderie:`carrele`,couloir:`couloir`,entree:`couloir`,salon:`meuble`,bureau:`meuble`,chambre:`feutre`,enfant:`feutre`},p=(e,t)=>e+Math.random()*(t-e),m=class{audio;partie;dans={coeur:0,souffle:0,ecran:0,tictac:0,goutte:4,bois:9,tuyaux:20,dehors:14,pres:30,essouffle:0};foulee=0;fouleeMechant=0;tic=!1;phase=`rode`;menaces=0;tourne=0;lacet=0;constructor(e,t){this.audio=e,this.partie=t,e.derriereMur=e=>{let n=this.oreille;return e.y===3.4||!t.monde.voit(n,e,2.4)}}oreille={x:0,z:0};get carte(){return this.partie.carte}get monde(){return this.partie.monde}temps(e,t,n){return(this.dans[e]-=t)>0?!1:(this.dans[e]=n(),!0)}maj(e,t,n,r,i,a,o){let s=this.audio;this.oreille=o;let c=this.monde.pieceDe(n);s.acoustique(f[c??``]??`meuble`),this.tension(e,t,r),this.maison(e,c,n),this.mouvements(e,t,c,i,a),this.mechant(e,r)}tension(e,t,n){let{etat:r}=this.partie,a=this.audio,o=d(r.mechant),s=r.jauge.valeur/100;a.boucle(`tension`,o?.55:Math.max(0,s-.2)**1.5*.75),a.boucle(`traque`,r.mechant.phase===`poursuite`?t.etat===`cache`?.12:.5:0),this.temps(`coeur`,e,()=>o?.52:1.25-s*.55)&&(s>=.4||o)&&a.jouer(`coeur`,{volume:o?.9:(s-.3)*1.1}),t.etat===`cache`&&o&&i(n,t.pos)<4&&(this.dans.souffle=Math.min(this.dans.souffle,1.4))}maison(e,t,n){let r=this.audio,{etat:i}=this.partie,a=i.casseTetes[`reveil-tele`],o=d(i.mechant)?.35:1,s=this.partie.positionStation(`horloge`);r.boucle(`nuit`,t===`couloir`||t===`bains`?.25:.55);let c=this.carte.meubles.find(e=>e.modele===`frigo`);c&&r.boucle(`frigo`,i.courant?.5:0,{x:c.x,z:c.z,y:.4}),r.boucle(`reveil`,a.reveil===`sonne`&&a.silence<=0?1.4:0,this.partie.positionStation(`reveil`)),r.boucle(`tele`,a.tele===`allumee`&&a.silence<=0?.6:0,this.partie.positionStation(`tele`));let l=i.minuteur;if(r.boucle(`minuteur-tic`,l&&l.dans>0?.8:0,l?.pos),r.boucle(`minuteur-sonne`,l&&l.dans<=0?.9:0,l?.pos),this.temps(`tictac`,e,()=>1)&&r.jouer((this.tic=!this.tic)?`tic`:`tac`,{pos:s,volume:.5*o}),this.temps(`goutte`,e,()=>p(1.6,5.5))&&r.jouer(`goutte`,{pos:Math.random()<.6?{x:-1.95,z:3.9,y:.85}:{x:-7.65,z:-6.5,y:.9},volume:.55*o}),this.temps(`bois`,e,()=>p(8,26))){let e=this.carte.pieces[Math.floor(Math.random()*this.carte.pieces.length)];r.jouer(Math.random()<.6?`craquement`:`charpente`,{pos:{x:p(e.x0,e.x1),z:p(e.z0,e.z1),y:p(0,2.6)},volume:p(.4,.9)*o})}if(this.temps(`tuyaux`,e,()=>p(24,60))&&r.jouer(`tuyauterie`,{pos:{x:p(-5,9),z:7.2,y:.3},volume:.8*o}),this.temps(`dehors`,e,()=>p(16,45))){let e=[`hibou`,`hibou`,`chien`,`branche`,`branche`][Math.floor(Math.random()*5)],i=Math.random()*6.28,a=this.carte.fenetres.find(e=>e.piece===t)?.dehors,s=e===`branche`&&a;r.jouer(e,{pos:s?{...a,y:1.6}:{x:n.x+Math.cos(i)*13,z:n.z+Math.sin(i)*13,y:4},volume:s?.7:1.6*o})}this.temps(`pres`,e,()=>p(30,75))&&r.jouer(Math.random()<.5?`souris`:`tic-metal`,{pos:{x:n.x+p(-2.5,2.5),z:n.z+p(-2.5,2.5),y:.2},volume:.9*o})}mouvements(e,t,n,r,i){let a=this.audio,o=this.carte.pieces.find(e=>e.id===n)?.sol??`parquet`,s=t.inventaire.includes(`chaussons`);if(t.etat===`libre`&&(this.foulee+=r)>(t.court?1.25:t.baisse?.75:.95)){this.foulee=0;let e=(t.court?1.15:t.baisse?.1:.42)*(s?.55:1);a.jouer(`pas-${s?`moquette`:o}`,{volume:e,vitesse:t.court?1.06:1}),(t.court||Math.random()<.35)&&a.jouer(`vetement`,{volume:t.court?.9:.4})}this.tourne=this.tourne*Math.max(0,1-e*3)+Math.abs(i-this.lacet),this.lacet=i,this.tourne>1.5&&(this.tourne=0,a.jouer(`vetement`,{volume:.6})),(t.essouffle||t.endurance<2)&&this.temps(`essouffle`,e,()=>1.15)&&a.jouer(`essoufle`,{volume:.9})}mechant(e,t){let n=this.audio,r=this.partie.etat.mechant,i=d(r);(this.fouleeMechant+=r.vitesse*e)>(i?1.15:.95)&&(this.fouleeMechant=0,n.jouer(`pas-mechant`,{pos:{...t,y:0},volume:i?1.5:r.phase===`rode`?.55:.9}),i&&r.forme===`piano`&&n.jouer(`pas-grave`,{pos:t,volume:.9}),i&&r.forme===`eau`&&n.jouer(`goutte`,{pos:t,volume:1.2,vitesse:.6}),i&&r.forme===`jouet`&&n.jouer(`jouet`,{pos:t,volume:.8,note:Math.floor(Math.random()*4)})),this.temps(`souffle`,e,()=>p(2.6,3.4))&&(i||r.phase===`menace`)&&n.jouer(`respiration`,{pos:{...t,y:1.7},volume:r.forme===`noir`&&i?2:1.2}),i&&r.forme===`ecran`&&this.temps(`ecran`,e,()=>.9)&&n.jouer(`gresillement`,{pos:t,volume:1.1}),i&&r.forme===`carillon`&&this.temps(`ecran`,e,()=>2.4)&&n.jouer(`carillon-loin`,{pos:t,volume:.9,vitesse:.8}),r.phase!==this.phase&&(this.phase=r.phase,r.phase===`enquete`&&n.jouer(`craquement`,{pos:t,volume:1.5}),r.phase===`menace`&&(n.jouer(`toc`,{pos:{...t,y:1.4},volume:1.4}),this.menaces++<2&&n.replique(`menace`,t)))}},h=3.4,g=44100,_=class{type;q;a=0;b=0;constructor(e,t){this.type=e,this.q=t}suivant(e,t){let n=Math.tan(Math.PI*Math.min(t,g*.45)/g),r=1/this.q,i=1/(1+n*(n+r)),a=e-this.b,o=i*this.a+n*i*a,s=this.b+n*i*this.a+n*n*i*a;return this.a=2*o-this.a,this.b=2*s-this.b,this.type===`bas`?s:this.type===`bande`?o*r:e-r*o-s}},v=class{duree;alea;d;constructor(e,t=Math.random){this.duree=e,this.alea=t,this.d=new Float32Array(Math.ceil(e*g))}entre(e,t){return e+this.alea()*(t-e)}debut(e){return Math.max(0,Math.floor(e*g))}mode(e,t,n,r,i=0){let a=this.debut(e),o=2*Math.PI*t/g,s=Math.exp(-6.9/(r*g)),c=Math.min(this.d.length-a,Math.ceil(r*1.2*g)),l=n,u=g*8e-4;for(let e=0;e<c;e++)this.d[a+e]+=Math.sin(o*e+i)*l*Math.min(1,e/u),l*=s;return this}frappe(e,t,n=1,r=.02){for(let[i,a,o]of t)this.mode(e,i*(1+this.entre(-r,r)),n*a*this.entre(.75,1.1),o*this.entre(.85,1.15),this.alea()*.6);return this}bruit(e,t,n){let r=new _(n.type??`bande`,n.q??1),i=this.debut(e),a=Math.min(this.d.length-i,Math.ceil(t*g)),o=Math.max(1,(n.a??.003)*g),s=n.f2?n.f2/n.f:1;for(let e=0;e<a;e++){let t=e/a,c=n.forme===`doux`?Math.sin(Math.PI*Math.min(1,t<o/a?t*a/o/2:.5+(t-o/a)/(1-o/a)/2)):Math.min(1,e/o)*Math.exp(-6*Math.max(0,t-o/a));this.d[i+e]+=r.suivant(this.alea()*2-1,s===1?n.f:n.f*s**t)*n.v*c}return this}ton(e,t,n){let r=this.debut(e),i=Math.min(this.d.length-r,Math.ceil(t*g)),a=Math.max(1,(n.a??.005)*g),o=n.harmoniques??[1],s=n.f2?n.f2/n.f:1,c=0;for(let e=0;e<i;e++){let t=e/i,l=n.f*s**t*(1+(n.vibrato??0)*Math.sin(e/g*33));c+=2*Math.PI*l/g;let u=Math.min(1,e/a)*Math.min(1,(1-t)*i/Math.max(1,Math.min(i*.7,g*1.5))),d=0;for(let e=0;e<o.length;e++)d+=o[e]*Math.sin(c*(e+1));this.d[r+e]+=d*n.v*u*u}return this}grincer(e,t,n,r,i){let a=this.debut(e),o=Math.min(this.d.length-a,Math.ceil(t*g)),s=new Float32Array(o),c=0,l=1;for(let e=0;e<o;e++){let t=e/o,[r,i,a]=n,u=t<.5?r+(i-r)*t*2:i+(a-i)*(t-.5)*2;if((c+=u/g)>=l){c=0,l=this.entre(.72,1.28);let n=Math.sin(Math.PI*Math.min(1,t*1.05))**.7;s[e]=this.entre(.45,1)*n}}for(let[e,t,n]of r){let r=e*this.entre(.97,1.03),c=Math.exp(-6.9/(n*g)),l=2*c*Math.cos(2*Math.PI*r/g),[u,d]=[0,0];for(let e=0;e<o;e++){let n=s[e]+l*u-c*c*d;d=u,u=n,this.d[a+e]+=n*i*t*.25}}return this}goutte(e,t,n,r=.06,i=1.7){let a=this.debut(e),o=Math.min(this.d.length-a,Math.ceil(r*g)),s=0;for(let e=0;e<o;e++){let r=e/o;s+=2*Math.PI*t*i**r/g,this.d[a+e]+=Math.sin(s)*n*Math.min(1,r*20)*Math.exp(-5*r)}return this}froisser(e,t,n,r,i,a=.8){let o=Math.round(t*i);for(let i=0;i<o;i++){let i=this.alea();this.bruit(e+i*t,this.entre(.012,.05),{f:n*this.entre(.6,1.5),q:a,v:r*Math.sin(Math.PI*i)*this.entre(.25,1),a:.004})}return this}boucler(e){let t=Math.floor(e*g),n=this.d.length-t,r=this.d.slice(0,n);for(let e=0;e<t;e++){let i=e/t;r[e]=r[e]*Math.sqrt(i)+this.d[n+e]*Math.sqrt(1-i)}return r}};function y(e,t,n=!1){let r=1e-6,i=0,a=0;for(let t=0;t<e.length;t++){let n=e[t];i=n-a+.9975*i,a=n,e[t]=i,r=Math.max(r,Math.abs(i))}let o=Math.min(e.length,Math.floor(.008*g));for(let i=0;i<e.length;i++)e[i]*=t/r*(n?1:Math.min(1,(e.length-1-i)/o));return e}function b(e,t,n,r=Math.random){let i=Math.floor(e*g),a=new Float32Array(i),o=0;for(let e=0;e<i;e++){let n=e/i,s=t*(1-n)**2+.03;o+=(r()*2-1-o)*s,a[e]=o*Math.exp(-6.5*n)*Math.min(1,e/(.012*g))*.5}return n.forEach((e,t)=>a[Math.floor(e/1e3*g)]+=(t%2?-1:1)*.5*.75**t),y(a,.6)}var x=[[112,1,.16],[205,.75,.12],[338,.5,.09],[540,.3,.06],[905,.18,.04],[1480,.1,.025]],S=[[290,1,.09],[510,.7,.07],[860,.45,.05],[1530,.25,.03],[2600,.12,.02]],C=[[430,.7,.35],[1130,.6,.3],[1890,.5,.26],[2940,.35,.2],[4310,.2,.13]],w=[[96,1,.4],[173,.7,.35],[287,.5,.28],[512,.35,.2],[960,.2,.14]],T=[[1870,.8,.28],[2950,.6,.22],[4480,.4,.16],[6100,.22,.1]],E=[[980,.7,.16],[1720,.6,.13],[2870,.45,.1],[4200,.25,.07]],D=[[312,.8,.03],[588,1,.026],[1035,.7,.02],[1720,.4,.014],[2650,.18,.01]],O=[[148,1,.05],[267,.8,.04],[452,.45,.03],[790,.2,.02]],k=(e,t)=>[[e*.5,.35,t],[e,1,t*.8],[e*1.19,.5,t*.65],[e*1.5,.28,t*.5],[e*2,.42,t*.42],[e*2.74,.22,t*.28],[e*3.76,.12,t*.18]],A=[0,2,4,5,7,9,11,12],j=[-6,4,-9,7,-3,8,-5,5];function ee(e,t,n,r,i){for(let a of[-1.6,1.1])for(let o=1;o<=9;o++){let s=n*o*Math.sqrt(1+5e-4*o*o)*2**(a/1200);if(s>9e3)break;let c=r*.5/o**1.25/(1+(s/3800)**2);e.mode(t,s,c*.75,i*.35/(1+o*.2),o),e.mode(t,s,c*.3,i/(1+o*.32),o)}e.frappe(t,[[190,.16,.06],[410,.1,.04]],r),e.bruit(t,.02,{f:2100,v:r*.12})}var M=(e,t=1)=>e.bruit(.004,.1,{type:`bas`,f:e.entre(250,380),v:.4*t});function te(e,t,n){for(let r=0,i=t;r<4+e.alea()*5;r++,i+=e.entre(.01,.07))e.frappe(i,O,n*e.entre(.2,1),.06).bruit(i,.006,{f:1500,v:n*.3})}function ne(e,t,n,r,i){for(let a=0;a<n;a++){let n=e.alea()**1.8;e.frappe(t+n*r,E.map(([t,n,r])=>[t*e.entre(.7,1.9),n,r*.8]),i*(1-n*.8)*e.entre(.2,.7))}e.bruit(t,.07,{type:`haut`,f:2200,v:i})}var t=(e,t,n,r=1)=>({duree:e,crete:t,faire:n,variantes:r}),ie={"pas-parquet":t(.35,.5,e=>{M(e),e.frappe(.006,O,.05),e.alea()<.3&&te(e,.05,.03)},6),"pas-carrelage":t(.25,.5,e=>{M(e),e.bruit(.004,.018,{f:1900,v:.12}).frappe(.005,[[620,.04,.03],[1240,.025,.02]])},5),"pas-moquette":t(.22,.34,e=>{e.bruit(.004,.13,{type:`bas`,f:e.entre(180,260),v:.4}).froisser(.01,.09,1500,.02,60)},5),"pas-mechant":t(.6,.85,e=>{e.bruit(0,.14,{type:`bas`,f:240,v:.9}).frappe(0,[[62,.9,.22],[104,.5,.16]],1).frappe(.09,O,.14),e.bruit(.08,.05,{type:`bas`,f:700,v:.3}),e.alea()<.5&&te(e,.14,.12)},5),"pas-grave":t(1.6,.7,e=>{for(let t of[1,2,3,4])e.mode(0,55*t*e.entre(.99,1.01),.5/t,1.3/t)},2),"pas-plafond":t(.8,.6,e=>{e.bruit(0,.2,{type:`bas`,f:130,v:.9}).frappe(0,[[58,1,.25],[97,.5,.2],[151,.25,.14]],.8),te(e,.12,.1)},4),vetement:t(.32,.12,e=>e.froisser(0,.28,1300,.5,90),4),essoufle:t(1.1,.24,e=>e.bruit(0,.42,{f:1350,q:1.4,v:.5,a:.2,forme:`doux`}).bruit(.5,.5,{f:850,q:1.2,v:.6,a:.12,forme:`doux`}),3),armoire:t(1.1,.5,e=>e.grincer(0,.5,[26,62,40],D,.7).frappe(.55,x,.7).bruit(.55,.05,{type:`bas`,f:600,v:.4}).froisser(.6,.4,1200,.1,60),2),"ouvrir-porte":t(.9,.55,e=>e.frappe(0,S,.35).bruit(0,.02,{f:2400,v:.25}).grincer(.05,.4,[38,85,52],D,.55).frappe(.46,x,.55),4),"ouvrir-tiroir":t(.7,.55,e=>{e.bruit(.01,.3,{type:`bas`,f:900,f2:1500,v:.4,a:.12,forme:`doux`}).grincer(.02,.26,[70,130,95],S,.25).frappe(.3,x,.8);for(let t=0;t<4;t++)e.frappe(.3+e.alea()*.16,C,.05)},4),"ouvrir-doux":t(1.1,.16,e=>e.grincer(0,.85,[9,20,12],D,.5).froisser(.1,.7,900,.06,40),3),grincement:t(2.3,.4,e=>e.grincer(0,e.entre(1.3,1.9),[e.entre(12,24),e.entre(40,70),e.entre(14,26)],D,.8),4),evier:t(1.3,.6,e=>{e.grincer(0,.25,[45,80,50],D,.5);for(let t=0;t<6;t++)e.frappe(.24+e.alea()*.5,C,e.entre(.2,.7));e.frappe(.3,w,.7)},2),chasse:t(3.4,.55,e=>{e.grincer(0,.2,[60,90,50],E,.4).bruit(.2,2.6,{type:`bas`,f:900,f2:380,v:.7,a:.3,forme:`doux`});for(let t=0;t<130;t++)e.goutte(.25+e.alea()*2.6,e.entre(260,900),e.entre(.03,.14),e.entre(.03,.09))}),prendre:t(.35,.36,e=>e.froisser(0,.16,1700,.3,90).frappe(.12,S,.3),3),trouver:t(1.3,.2,e=>{e.mode(0,1319,.5,.9).mode(0,2650,.12,.4).mode(.09,1976,.4,1.1).mode(.09,3965,.07,.4)}),papier:t(.75,.32,e=>e.froisser(0,.32,3400,.5,130,.7).froisser(.36,.3,2600,.35,90,.7),3),encastrer:t(.4,.55,e=>e.bruit(0,.07,{f:1300,f2:700,v:.25,a:.03,forme:`doux`}).frappe(.09,S,.8).bruit(.09,.012,{f:3e3,v:.6}),3),carton:t(.35,.3,e=>e.froisser(0,.12,2600,.3,90).frappe(.15,[[720,.5,.03],[1400,.3,.02]],.6).bruit(.15,.02,{f:1800,v:.25}),3),chute:t(1.6,.8,e=>{if(e.alea()<.5)ne(e,0,22,.7,.5),e.frappe(0,x,.6);else for(let[t,n]of[[0,1],[.21,.5],[.34,.28],[.42,.16]])e.frappe(t,x,n).bruit(t,.03,{type:`bas`,f:900,v:n*.5})},4),"assiette-cassee":t(1.2,.75,e=>ne(e,0,26,.55,.8),2),"minuteur-pose":t(.7,.4,e=>{for(let t=0;t<14;t++)e.frappe(t*.025,[[2900,.4,.012],[1700,.3,.012]],.5);e.frappe(.45,S,.7)}),lampe:t(.12,.2,e=>e.bruit(0,.01,{f:3200,q:2,v:.7}).frappe(.004,[[2300,.4,.014],[900,.3,.02]],1),2),"porte-fermee":t(1.8,.85,e=>e.frappe(0,x,1).frappe(0,[[56,1,.35]],1).bruit(0,.09,{type:`bas`,f:500,v:.8}).frappe(.42,C,.3).bruit(.42,.02,{f:2400,v:.4}).frappe(.56,C,.45).frappe(.56,x,.3)),disjoncteur:t(.2,.5,e=>e.bruit(0,.008,{f:3400,q:2,v:.8}).frappe(.003,[[1350,.5,.025],[2500,.4,.018],[480,.4,.04]],1).frappe(.022,[[760,.4,.03]],.7),3),courant:t(2.2,.6,e=>{e.frappe(0,w,.9).bruit(0,.02,{f:2600,v:.6}),e.ton(.1,1.9,{f:50,v:.35,a:.5,harmoniques:[.4,1,.2,.4,.1,.2]});for(let t of[.25,.42,.5])e.frappe(t,T,.12)}),"court-circuit":t(1.1,.85,e=>{e.frappe(0,w,1);for(let t=0;t<26;t++)e.bruit(e.alea()**1.6*.6,e.entre(.004,.025),{type:`haut`,f:e.entre(2200,6e3),v:e.entre(.3,1)});e.ton(0,.4,{f:100,v:.5,harmoniques:[1,.7,.5,.4,.3,.25,.2]})},2),ampoule:t(.7,.32,e=>{for(let t=0;t<5;t++)e.bruit(t*.09+e.alea()*.05,.012,{f:4200,q:2,v:e.entre(.3,.9)});e.frappe(.4,T,.5)},2),coupure:t(2.4,.6,e=>{e.frappe(0,w,.9),e.ton(0,2.1,{f:98,f2:31,v:.5,a:.01,harmoniques:[1,.5,.3,.2]})}),piano:{duree:3.2,crete:.62,faire:(e,t)=>ee(e,0,261.63*2**((A[t]+j[t]/100)/12),1,3)},"fausse-note":t(2.6,.6,e=>{for(let t of[92.5,98,138.6,146.8,207])ee(e,0,t,.7,2.4);e.frappe(0,x,.5)}),"reveil-stop":t(1.2,.5,e=>e.frappe(0,k(1900,1),.5).frappe(.015,[[1500,.6,.03],[700,.5,.04]],.9)),"tele-allume":t(1.4,.4,e=>e.frappe(0,S,.9).bruit(0,.01,{f:2800,v:.6}).bruit(.12,1.1,{type:`haut`,f:1800,v:.22,a:.3,forme:`doux`}).ton(.08,1,{f:90,f2:160,v:.2,harmoniques:[1,.6,.3]}).bruit(.05,.5,{type:`haut`,f:6e3,v:.12,a:.02})),"tele-stop":t(1,.4,e=>e.frappe(0,S,.9).ton(.01,.5,{f:1400,f2:70,v:.18}).bruit(.02,.35,{type:`haut`,f:5200,v:.14})),"tele-erreur":t(1.3,.6,e=>{e.bruit(0,.9,{type:`haut`,f:1100,v:.4,a:.02}),e.ton(0,.9,{f:410,f2:290,v:.22,a:.03,vibrato:.05,harmoniques:[1,.8,.9,.5,.4,.3,.2]})}),telephone:t(2.2,.5,e=>{for(let t=0;t<26;t++)e.frappe(t*.05,k(t%2?1180:1420,.55),.28*(.9+t%3*.1),.002)}),decrocher:t(.8,.45,e=>{e.frappe(0,S,.9).frappe(.02,k(1300,.4),.2);for(let t=0;t<12;t++)e.bruit(.25+e.alea()*.45,.02,{f:1600,v:e.entre(.05,.2)})}),clochette:t(2.2,.36,e=>e.frappe(0,k(2350,1.8),.6).frappe(.13,k(2350,1.7),.4)),aiguille:t(.12,.26,e=>e.frappe(0,[[2600,.5,.014],[4100,.3,.01],[1250,.3,.02]],1),4),carillon:t(5.5,.6,e=>[392,330,294,196].forEach((t,n)=>e.frappe(n*.62,k(t,3.6),.7,.002))),"carillon-loin":t(3.6,.45,e=>e.frappe(0,k(196,3.4),.8,.002)),"cloche-felee":t(2.2,.62,e=>{e.frappe(0,k(201,.9),.7).frappe(0,k(214,.7),.5).grincer(.02,.5,[140,80,30],C,.12)}),jouet:{duree:1.1,crete:.34,faire:(e,t)=>{let n=1046.5*2**([0,2,4,7,9,12,14,16][t]/12);e.mode(0,n,.8,.9).mode(0,n*3.01,.2,.3).mode(0,n*5.8,.1,.1).bruit(0,.008,{f:3500,v:.2})}},"jouet-remonte":t(.8,.32,e=>{for(let t=0;t<16;t++)e.frappe(t*.04+e.entre(0,.008),[[2100,.5,.014],[3300,.3,.01]],.7)}),"jouet-casse":t(2.6,.55,e=>{[784,740,698,622,587,494].forEach((t,n)=>{let r=n*(.12+n*.045);e.mode(r,t,.6,.6).mode(r,t*2.98,.18,.2)});for(let t=0;t<5;t++)e.ton(.15+t*.3,.2,{f:420-t*22,f2:300-t*20,v:.22,a:.03,harmoniques:[1,.7,.6,.3,.2]})}),"boite-musique":t(5,.4,e=>[0,4,7,12,11,7,9,5,4,0].forEach((t,n)=>{let r=1046.5*2**(t/12);e.mode(n*.29+n*n*.006,r,.6,1.3).mode(n*.29+n*n*.006,r*3.01,.13,.4)})),tuyau:t(.6,.45,e=>e.grincer(0,.17,[110,150,90],C,.18).frappe(.17,[[350,.6,.18],[820,.5,.16],[1490,.35,.12],[2310,.2,.08]],.7),4),eau:t(4,.45,e=>{e.grincer(0,.5,[60,90,40],C,.12).bruit(.4,3.3,{f:700,q:.6,v:.3,a:.7,forme:`doux`});for(let t=0;t<260;t++)e.goutte(.5+e.alea()*3,e.entre(350,1500),e.entre(.02,.11),e.entre(.02,.07))}),fuite:t(2.4,.6,e=>{e.frappe(0,C,.5).bruit(.05,1.7,{type:`haut`,f:2300,v:.4,a:.05});for(let t=0;t<60;t++)e.goutte(.3+e.alea()*1.9,e.entre(500,1700),e.entre(.04,.16),.05)}),cran:t(.12,.32,e=>e.frappe(0,[[1750,.6,.02],[3100,.4,.014],[620,.4,.03]],1),4),"coffre-bloque":t(.9,.65,e=>e.frappe(0,w,1).frappe(.02,C,.5).frappe(.18,w,.5)),"coffre-ouvert":t(3.2,.75,e=>{for(let t of[0,.16,.34])e.frappe(t,w,.7).frappe(t,C,.4);e.grincer(.7,1.7,[16,34,14],[[118,1,.09],[236,.8,.07],[430,.5,.05],[810,.25,.03]],.9).frappe(2.4,w,.5)}),resolu:t(3.6,.36,e=>[293.7,349.2,440,587.3].forEach((t,n)=>{e.mode(n*.16,t,.5,2.6).mode(n*.16,t*2,.16,1.4).mode(n*.16,t*3.01,.05,.6)})),tic:t(.14,.3,e=>e.frappe(0,[[1120,.5,.03],[2050,.4,.018],[390,.5,.05]],1),2),tac:t(.14,.27,e=>e.frappe(0,[[860,.5,.034],[1640,.4,.02],[310,.5,.05]],1),2),goutte:t(.35,.3,e=>{let t=e.entre(700,1e3);e.goutte(0,t*1.6,.3,.02).goutte(.018,t,.8,.09,1.9)},4),craquement:t(1.1,.42,e=>{te(e,0,.9),e.alea()<.5&&te(e,.35,.35)},6),charpente:t(2.4,.34,e=>e.grincer(0,1.8,[4,9,3],O.map(([e,t,n])=>[e*.7,t,n*2.6]),1),4),tuyauterie:t(1.8,.24,e=>{for(let t=0,n=0;t<3+e.alea()*3;t++,n+=e.entre(.12,.42))e.frappe(n,[[260,.7,.2],[610,.4,.15],[1340,.2,.09]],e.entre(.3,.9))},3),hibou:t(2.6,.22,e=>{for(let[t,n,r]of[[0,.32,.7],[.5,.16,.45],[.72,.16,.5],[1,.75,1]])e.ton(t,n,{f:372,f2:335,v:r*.6,a:.07,harmoniques:[1,.08,.03]}).bruit(t,n,{f:700,v:r*.03,a:.06,forme:`doux`})},2),chien:t(2.2,.16,e=>{for(let t of[0,.42,1.2])e.ton(t,.17,{f:520,f2:330,v:.6,a:.012,vibrato:.06,harmoniques:[1,.8,.6,.5,.25]})},2),branche:t(1.6,.24,e=>{for(let t=0;t<4;t++)e.grincer(t*.32+e.alea()*.1,.2,[150,240,170],T.map(([e,t,n])=>[e*.55,t,n*.1]),.3).bruit(t*.32,.008,{f:2600,v:.14})},3),souris:t(1,.16,e=>{for(let t=0;t<16;t++)e.frappe(t*.05+e.entre(0,.02),[[1500,.4,.01],[2700,.3,.008]],e.entre(.2,.8))},2),"tic-metal":t(.5,.2,e=>e.frappe(0,[[540,.6,.14],[1210,.4,.1],[2050,.2,.06]],1),4),coeur:t(.7,.8,e=>e.ton(0,.17,{f:64,f2:42,v:.9,a:.018}).bruit(0,.05,{type:`bas`,f:120,v:.4}).ton(.21,.2,{f:54,f2:36,v:.65,a:.02})),respiration:t(2.9,.34,e=>e.bruit(0,1.1,{f:640,f2:900,q:2.2,v:.5,a:.6,forme:`doux`}).bruit(1.25,1.5,{f:560,f2:300,q:1.8,v:.8,a:.35,forme:`doux`}).ton(1.3,1.1,{f:71,f2:58,v:.1,a:.3,vibrato:.08,harmoniques:[1,.7,.6,.4,.3]}),3),"souffle-long":t(3.2,.3,e=>e.bruit(0,2.9,{f:420,f2:230,q:3,v:.7,a:1.2,forme:`doux`}).ton(0,2.9,{f:49,v:.3,a:1.4})),chuchotement:t(2.6,.34,e=>{{let t=[[[320,2100,.2],[480,1800,.24],[760,1250,.42]],[[560,1700,.26],[320,850,.3],[700,1300,.5]],[[300,2200,.16],[420,1900,.2],[310,800,.24],[720,1200,.4]]][Math.floor(e.alea()*3)],n=.1;for(let[r,i,a]of t)e.bruit(n,a,{f:r,q:5,v:.8,a:a*.3,forme:`doux`}).bruit(n,a,{f:i,q:7,v:.6,a:a*.3,forme:`doux`}),e.bruit(n,a*.35,{type:`haut`,f:4200,v:.16,a:.02,forme:`doux`}),n+=a*.92}},3),"ongle-vitre":t(1.7,.3,e=>{for(let t of[0,.11,.2,.29])e.frappe(t,T,.5).bruit(t,.006,{f:3500,v:.4});e.grincer(.65,.8,[190,330,260],T.map(([e,t,n])=>[e,t,n*.06]),.35)},2),tricycle:t(1.1,.3,e=>{e.grincer(0,.28,[130,210,150],[[1450,.8,.02],[2330,.7,.016],[3500,.3,.01]],.4).grincer(.52,.22,[150,230,170],[[1390,.8,.02],[2260,.7,.016]],.3).bruit(0,1,{type:`bas`,f:260,v:.12,a:.2,forme:`doux`})},3),toc:t(1.5,.8,e=>{for(let t of[0,.36,.72])e.frappe(t,x,.9).frappe(t,[[82,.8,.18]],.8).bruit(t,.02,{type:`bas`,f:1200,v:.5})}),gresillement:t(1.2,.4,e=>{for(let t=0;t<30;t++)e.bruit(e.alea()*1.1,e.entre(.005,.05),{type:`haut`,f:e.entre(1500,5e3),v:e.entre(.1,.6)})},2),avertissement:t(5,.8,e=>{for(let[t,n]of[[41.2,1],[61.7,.6],[87.3,.45],[92.5,.4],[123.5,.25]])e.ton(0,4.8,{f:t,f2:t*1.06,v:n*.25,a:3.2,harmoniques:[1,.5,.35,.2,.15,.1]});e.grincer(1.6,2.6,[8,26,60],w,.35).frappe(0,[[44,1,1.2],[66,.5,.8]],.9)}),poursuite:t(2.4,.85,e=>{e.frappe(0,[[47,1,1],[71,.7,.7]],1).frappe(0,w,.6);for(let t of[233,247,349,370,523])e.ton(0,1.9,{f:t,f2:t*.96,v:.13,a:.012,vibrato:.012,harmoniques:[1,.6,.5,.35,.3,.2]})}),capture:t(2.4,.95,e=>{e.bruit(0,.9,{f:900,f2:260,q:.6,v:.9,a:.004}).frappe(0,[[39,1,1.4],[58,.8,1]],1);for(let t of[185,196,262,277,740,784])e.ton(0,2,{f:t,f2:t*.72,v:.12,a:.004,harmoniques:[1,.7,.5,.4,.3,.2]})}),evitee:t(4,.4,e=>{for(let[t,n]of[[110,1],[164.8,.6],[220,.4]])e.ton(0,3.8,{f:t,f2:t*.94,v:n*.3,a:.7,harmoniques:[1,.3,.1]});e.frappe(.3,x,.3)})},ae={nuit:{duree:17,crete:.1,raccord:1,faire:e=>{for(let[t,n,r,i]of[[4350,1.13,.6,0],[3890,1.71,.4,.4],[4720,2.3,.22,1]])for(let a=i;a<16.5;a+=n*e.entre(.92,1.1))if(!(e.alea()<.25))for(let n=0;n<4;n++)e.ton(a+n*.034,.026,{f:t,v:r*(.6+n*.13),a:.008})}},frigo:{duree:9,crete:.2,raccord:1,faire:e=>{e.ton(0,9,{f:49.8,v:.1,a:.01,harmoniques:[.5,1,.25,.4,.1,.14,.05,.08]}),e.ton(0,9,{f:50.1,v:.07,a:.01,harmoniques:[.3,1,.2,.3]}),e.d.forEach((t,n)=>e.d[n]=t*(.8+.2*Math.sin(n/g*2.1)))}},tele:{duree:5,crete:.34,raccord:.5,faire:e=>{e.bruit(0,5,{f:2600,q:.5,v:.35,a:.001,forme:`doux`}),e.d.forEach((t,n)=>e.d[n]=t*(.55+.45*Math.abs(Math.sin(n/g*7.3)*Math.sin(n/g*2.9)))*(1/Math.max(.25,Math.sin(Math.PI*n/e.d.length))));for(let t=0;t<50;t++)e.bruit(e.alea()*4.9,.02,{type:`haut`,f:3e3,v:e.entre(.1,.4)});e.ton(0,5,{f:100,v:.05,a:.01,harmoniques:[1,.5,.4,.3]})}},reveil:{duree:2,crete:.6,raccord:.1,faire:e=>{for(let t=0;t<38;t++)e.frappe(t*.0526,k(t%2?2180:2440,.3),.3,.004).frappe(t*.0526,[[900,.3,.02]],.4)}},"minuteur-tic":{duree:2,crete:.3,faire:e=>{for(let t=0;t<12;t++)e.frappe(t/6,[[3100,.5,.012],[1900,.4,.014]],t%2?.7:1)}},"minuteur-sonne":{duree:1,crete:.7,raccord:.05,faire:e=>{for(let t=0;t<26;t++)e.frappe(t*.0385,k(2700,.25),.35,.006)}},tension:{duree:23,crete:.5,raccord:3,faire:e=>{for(let[t,n,r]of[[36.7,1,.11],[55,.8,.17],[58.3,.45,.07],[82.4,.35,.23],[110,.2,.13],[116.5,.16,.19],[233,.05,.29],[554,.018,.37]]){let[i,a]=[e.alea()*6,e.alea()*6],o=2*Math.PI*t/g;for(let t=0;t<e.d.length;t++){let s=t/g,c=.55+.45*Math.sin(s*r*6.28+i);e.d[t]+=n*c*c*(Math.sin(o*t+1.6*Math.sin(s*.31+a))+.25*Math.sin(2.003*o*t))}}}},traque:{duree:4,crete:.6,faire:e=>{for(let t=0;t<8;t++)e.frappe(t*.5,[[46,1,.3],[69,.5,.2]],t%2?.6:1),e.frappe(t*.5+.25,x,.16);for(let t=0;t<32;t++)e.ton(t*.125,.1,{f:t%8<5?116.5:123.5,v:.09+(t%4==0?.05:0),a:.006,harmoniques:[1,.7,.5,.35,.25]})}}};function oe(e,t=0,n){let r=ie[e]??ae[e],i=new v(r.duree,n);return r.faire(i,t),y(r.raccord?i.boucler(r.raccord):i.d,r.crete,e in ae)}var se={"attaque-noir-1":`Les plombs ont encore sauté. Ne bougez pas, je connais le chemin.`,"attaque-noir-2":`Dans le noir, on fait moins le malin, n’est-ce pas ?`,"attaque-piano-1":`On ne joue pas du piano à cette heure-ci.`,"attaque-piano-2":`Fausse note. Ma femme détestait les fausses notes.`,"attaque-ecran-1":`Vous regardez encore la télé ? Je vais éteindre moi-même.`,"attaque-ecran-2":`Le programme est terminé. Au lit.`,"attaque-porte-1":`Vous faites beaucoup de bruit, pour des invités.`,"attaque-porte-2":`Je vous en prie, faites comme chez vous. C’est chez moi.`,"attaque-carillon-1":`Cette horloge était à mon père. On n’y touche pas.`,"attaque-carillon-2":`Vous n’avez plus l’heure, on dirait. Moi, si.`,"attaque-jouet-1":`Qui a réveillé la petite ?`,"attaque-jouet-2":`Laissez ses jouets tranquilles.`,"attaque-eau-1":`De l’eau, maintenant ? C’est moi qui paie, ici.`,"attaque-eau-2":`J’entends les tuyaux chanter. J’arrive.`,"capture-1":`Vous partez déjà ? Restez donc dormir.`,"capture-2":`Vous êtes tombé. Heureusement que j’étais là.`,"evitee-1":`Je repasserai. J’ai toute la nuit.`,"evitee-2":`Cette maison finit toujours par me dire où vous êtes.`,"evitee-3":`Vous vous cachez bien. Ma fille aussi se cachait bien.`,"menace-1":`Je vous entends, vous savez.`,"menace-2":`La troisième lame du parquet. Toujours la troisième.`,"menace-3":`Ne vous arrêtez pas pour moi.`},ce=e=>`attaque-${e}`,le=Object.fromEntries(Object.entries(Object.assign({})).map(([e,t])=>[e.split(`/`).pop().replace(/\.\w+$/,``),t])),ue={carrele:{duree:1.3,clarte:.75,rebonds:[7,13,19,29],dose:.42},couloir:{duree:1,clarte:.45,rebonds:[9,21,34,52],dose:.32},meuble:{duree:.65,clarte:.35,rebonds:[11,18,31],dose:.2},feutre:{duree:.4,clarte:.18,rebonds:[8,15],dose:.12}},de=class{surReplique=()=>{};derriereMur=()=>!1;c=null;maitre;echos;envoi;volume=.8;boucles=new Map;fichiers=new Map;tampons=new Map;dernieres=new Map;voix=null;derniere=``;constructor(){this.preparer()}preparer(){let e=[...Object.entries(ie).flatMap(([e,t])=>Array.from({length:e===`piano`||e===`jouet`?8:t.variantes??1},(t,n)=>[e,n])),...Object.keys(ae).map(e=>[e,0])],t=()=>{let n=e.shift();n&&(this.tampon(...n),setTimeout(t,4))};setTimeout(t,300)}tampon(e,t){let n=`${e}#${t}`,r=this.tampons.get(n);if(!r){let i=oe(e,t);(r=new AudioBuffer({length:i.length,sampleRate:g})).copyToChannel(i,0),this.tampons.set(n,r)}return r}async demarrer(){if(!this.c){let e=this.c=new AudioContext;this.maitre=e.createGain(),this.maitre.gain.value=this.volume;let t=new DynamicsCompressorNode(e,{threshold:-12,knee:10,ratio:5,attack:.004,release:.2});this.maitre.connect(t).connect(e.destination),this.envoi=e.createGain(),this.echos=Object.fromEntries(Object.entries(ue).map(([t,n])=>{let r=new AudioBuffer({length:Math.floor(n.duree*g),sampleRate:g,numberOfChannels:2});for(let e of[0,1])r.copyToChannel(b(n.duree,n.clarte,n.rebonds.map(t=>t*(1+e*.13))),e);let i=new ConvolverNode(e,{buffer:this.auRythme(r)}),a=new GainNode(e,{gain:0});return this.envoi.connect(a).connect(i).connect(this.maitre),[t,a]}));for(let[e,t]of Object.entries(le))this.charger(e,t);this.choisirVoix(),globalThis.speechSynthesis?.addEventListener?.(`voiceschanged`,()=>this.choisirVoix())}await this.c.resume()}auRythme(e){let t=this.c.sampleRate;if(t===e.sampleRate)return e;let n=new AudioBuffer({length:Math.floor(e.duration*t),sampleRate:t,numberOfChannels:2});for(let r of[0,1]){let[i,a]=[e.getChannelData(r),n.getChannelData(r)];for(let n=0;n<a.length;n++)a[n]=i[Math.floor(n*e.sampleRate/t)]}return n}async charger(e,t){try{this.fichiers.set(e,await this.c.decodeAudioData(await(await fetch(t)).arrayBuffer()))}catch(t){console.warn(`Son illisible, version d'origine gardée : ${e}`,t)}}choisirVoix(){let e=globalThis.speechSynthesis?.getVoices().filter(e=>e.lang.startsWith(`fr`)&&e.localService)??[];this.voix=e.find(e=>/paul|henri|claude|thomas/i.test(e.name))??e[0]??null}regler(e){this.volume=e,this.c&&this.maitre.gain.setTargetAtTime(e,this.c.currentTime,.05)}suspendre(e){e?(this.c?.suspend(),globalThis.speechSynthesis?.cancel()):this.c?.resume()}acoustique(e){if(this.c)for(let[t,n]of Object.entries(this.echos))n.gain.setTargetAtTime(t===e?ue[e].dose:0,this.c.currentTime,.15)}chaine(e){let t=this.c,n=t.createGain(),r=new BiquadFilterNode(t,{type:`lowpass`,frequency:2e4,Q:.4}),i=new PannerNode(t,{panningModel:`HRTF`,distanceModel:`inverse`,refDistance:1.8,rolloffFactor:1.2,positionX:e.x,positionY:e.y??1.2,positionZ:e.z}),a=t.createGain();n.connect(r).connect(i).connect(this.maitre),r.connect(a).connect(this.envoi);let o={entree:n,mur:r,panneau:i,envoi:a};return this.situer(o,e,0),o}situer(e,t,n){let r=this.c,i=r.listener,a=i.positionX?Math.hypot(t.x-i.positionX.value,t.z-i.positionZ.value):3,o=this.derriereMur(t),s=(e,t)=>n?e.setTargetAtTime(t,r.currentTime,n):e.value=t;s(e.mur.frequency,(o?850:19e3)/(1+a*.05)),s(e.entree.gain,o?.7:1),s(e.envoi.gain,1/(1+a*.22)),e.panneau.positionX.value=t.x,e.panneau.positionZ.value=t.z}debrancher(e){for(let t of Object.values(e))t.disconnect()}jouer(e,t={}){let n=this.c;if(!n||n.state!==`running`)return;let r=this.fichiers.get(t.note===void 0?e:`${e}-${t.note+1}`);if(!r&&!ie[e])return console.warn(`Son inconnu : ${e}`);let i=n.createBufferSource();i.buffer=r??this.tampon(e,t.note??this.variante(e)),i.playbackRate.value=(t.vitesse??1)*(t.note===void 0&&!r?.96+Math.random()*.08:1);let a=new GainNode(n,{gain:t.volume??.8});i.connect(a);let o=t.pos?this.chaine(t.pos):null;a.connect(o?.entree??this.maitre),i.onended=()=>(a.disconnect(),o&&this.debrancher(o)),i.start()}variante(e){let t=ie[e].variantes??1,n=this.dernieres.get(e)??-1,r=t===1?0:(n+1+Math.floor(Math.random()*(t-1)))%t;return this.dernieres.set(e,r),r}boucle(e,t,n){let r=this.c;if(!r)return;let i=this.boucles.get(e);if(!i){if(t<=0)return;let a=new GainNode(r,{gain:0}),o=n?this.chaine(n):null,s=r.createBufferSource();s.buffer=this.fichiers.get(e)??this.tampon(e,0),s.loop=!0,s.connect(a).connect(o?.entree??this.maitre),s.start(),i={gain:a,chaine:o},this.boucles.set(e,i)}i.gain.gain.setTargetAtTime(t,r.currentTime,t?.15:.04),n&&i.chaine&&this.situer(i.chaine,n,.1)}ecouteur(e,t){let n=this.c?.listener;n?.positionX&&(n.positionX.value=e.x,n.positionY.value=e.y,n.positionZ.value=e.z,n.forwardX.value=t.x,n.forwardY.value=t.y,n.forwardZ.value=t.z)}replique(e,t){let n=Object.keys(se).filter(t=>t.startsWith(e)),r=n.filter(e=>e!==this.derniere)[Math.floor(Math.random()*Math.max(1,n.length-+!!n.includes(this.derniere)))]??n[0];if(this.derniere=r,this.surReplique(se[r]),this.fichiers.has(r))return this.jouer(r,{...t?{pos:t}:{},volume:1.2});this.parler(se[r],.35,.82)}telephone(e){this.surReplique(e),this.parler(e,1.25,1)}parler(e,t,n){if(!this.voix)return;let r=new SpeechSynthesisUtterance(e);r.voice=this.voix,r.lang=`fr-FR`,r.pitch=t,r.rate=n,r.volume=Math.min(1,this.volume*1.2),speechSynthesis.cancel(),speechSynthesis.speak(r)}},n=(e,t)=>({type:`passage`,de:e,a:t,bas:0,haut:2.1}),r=(e,t,n=.95)=>({type:`fenetre`,de:e,a:t,bas:n,haut:2.1}),pe=(e,t,n,r=!1)=>({id:e,type:r?`porte-fenetre`:`porte`,de:t,a:n,bas:0,haut:2.1}),me={id:`maison`,hauteur:2.7,zone:{x0:-14,x1:14,z0:-10.5,z1:11},pieces:[{id:`cuisine`,nom:`Cuisine`,x0:-10.5,x1:-5,z0:-7,z1:0,sol:`carrelage`,mur:`faience`,lampe:{teinte:0xffe2b0,force:1}},{id:`salon`,nom:`Salon`,x0:-5,x1:5,z0:-7,z1:0,sol:`parquet`,mur:`papier-vert`,lampe:{teinte:0xffb873,force:1.5}},{id:`bureau`,nom:`Bureau`,x0:5,x1:10.5,z0:-7,z1:0,sol:`parquet`,mur:`lambris`,lampe:{teinte:0xffa65c,force:1}},{id:`couloir`,nom:`Couloir`,x0:-10.5,x1:10.5,z0:0,z1:2.2,sol:`parquet`,mur:`papier-bleu`,lampe:{teinte:0xffc98f,force:.55}},{id:`chambre`,nom:`Chambre`,x0:-10.5,x1:-5,z0:2.2,z1:7.4,sol:`moquette`,mur:`papier-rose`,lampe:{teinte:0xffb873,force:.85}},{id:`bains`,nom:`Salle de bains`,x0:-5,x1:-1.6,z0:2.2,z1:7.4,sol:`carrelage`,mur:`carreau-blanc`,lampe:{teinte:0xdfeaff,force:.8}},{id:`entree`,nom:`Entrée`,x0:-1.6,x1:1.6,z0:2.2,z1:7.4,sol:`carrelage`,mur:`papier-bleu`,lampe:{teinte:0xffc98f,force:.7}},{id:`enfant`,nom:`Chambre d’enfant`,x0:1.6,x1:6,z0:2.2,z1:7.4,sol:`moquette`,mur:`papier-bleu`,lampe:{teinte:0xffd0a0,force:.8}},{id:`buanderie`,nom:`Buanderie`,x0:6,x1:10.5,z0:2.2,z1:7.4,sol:`carrelage`,mur:`platre`,lampe:{teinte:0xdfeaff,force:.75}}],murs:[{a:{x:-10.5,z:-7},b:{x:10.5,z:-7},ouvertures:[r(1.9,3.1,1.15),r(8.2,9.4),r(12.7,13.9),r(17.1,18.3)]},{a:{x:-10.5,z:0},b:{x:10.5,z:0},ouvertures:[n(2,3),n(7,8),n(13,14),n(18,19)]},{a:{x:-10.5,z:2.2},b:{x:10.5,z:2.2},ouvertures:[n(1.5,2.5),n(6.7,7.7),n(9.7,11.3),n(13.8,14.8),n(18.3,19.3)]},{a:{x:-10.5,z:7.4},b:{x:10.5,z:7.4},ouvertures:[r(3.6,4.8),r(6.7,7.7,1.45),pe(`porte-entree`,10,11),r(12.9,14.1)]},{a:{x:-10.5,z:-7},b:{x:-10.5,z:7.4},ouvertures:[pe(`porte-cuisine`,3,4),r(7.5,8.7),r(10,11.2)]},{a:{x:-5,z:-7},b:{x:-5,z:0},ouvertures:[n(2,3)]},{a:{x:5,z:-7},b:{x:5,z:0},ouvertures:[n(4,5)]},{a:{x:10.5,z:-7},b:{x:10.5,z:7.4},ouvertures:[pe(`porte-jardin`,3,4,!0),r(7.5,8.7),pe(`porte-buanderie`,12,13)]},{a:{x:-5,z:2.2},b:{x:-5,z:7.4},ouvertures:[n(2.8,3.8)]},{a:{x:-1.6,z:2.2},b:{x:-1.6,z:7.4},ouvertures:[]},{a:{x:1.6,z:2.2},b:{x:1.6,z:7.4},ouvertures:[n(2.8,3.8)]},{a:{x:6,z:2.2},b:{x:6,z:7.4},ouvertures:[n(1.3,2.3)]}],meubles:[{id:`piano`,modele:`piano`,x:-3.9,z:-6.58,l:1.5,p:.62,h:1.25},{id:`tabouret`,modele:`tabouret`,x:-2.7,z:-6.6,l:.5,p:.42,h:.5},{id:`buffet`,modele:`buffet`,x:.4,z:-6.64,l:1.5,p:.5,h:.92},{id:`bibliotheque`,modele:`bibliotheque`,x:4.68,z:-5,l:.42,p:1.7,h:2.15,quart:3},{id:`table-diner`,modele:`table-diner`,x:2.4,z:-3.6,l:2.5,p:1.8,h:.95},{id:`canape`,modele:`canape`,x:-1.6,z:-3.6,l:2,p:.88,h:.82},{id:`table-basse`,modele:`table-basse`,x:-1.6,z:-2.3,l:1,p:.55,h:.4},{id:`fauteuil`,modele:`fauteuil`,x:-4.2,z:-2.9,l:.85,p:.85,h:.95,quart:1},{id:`meuble-tele`,modele:`meuble-tele`,x:-1.6,z:-.34,l:1.4,p:.46,h:.55,quart:2},{id:`lampadaire`,modele:`lampadaire`,x:-4.55,z:-1.9,l:.35,p:.35,h:1.6},{id:`plante`,modele:`plante`,x:4.5,z:-.5,l:.45,p:.45,h:1.3},{id:`plan-travail`,modele:`plan-travail`,x:-7.75,z:-6.6,l:3.8,p:.6,h:.9},{id:`placard-haut`,modele:`placard-haut`,x:-9.25,z:-6.72,l:.95,p:.36,h:2.2,solide:!1},{id:`etagere-epices`,modele:`etagere-epices`,x:-6,z:-6.79,l:1.3,p:.2,h:1.75,solide:!1},{id:`frigo`,modele:`frigo`,x:-10.06,z:-5.5,l:.68,p:.72,h:1.8,quart:1},{id:`table-cuisine`,modele:`table`,x:-7.7,z:-3.2,l:1.4,p:.9,h:.76},{id:`chaise-1`,modele:`chaise`,x:-7.95,z:-2.42,l:.42,p:.42,h:.92,quart:2},{id:`chaise-2`,modele:`chaise`,x:-6.65,z:-3.35,l:.42,p:.42,h:.92,quart:3},{id:`vaisselier`,modele:`vaisselier`,x:-5.32,z:-1.7,l:.44,p:1.4,h:2,quart:3},{id:`garde-manger`,modele:`etagere`,x:-10.2,z:-1.3,l:.42,p:1.5,h:1.9,quart:1},{id:`table-bureau`,modele:`secretaire`,x:7.7,z:-4.4,l:1.7,p:.8,h:.77},{id:`chaise-bureau`,modele:`chaise`,x:7.7,z:-3.6,l:.45,p:.45,h:.98,quart:2},{id:`coffre-fort`,modele:`coffre-fort`,x:9.5,z:-6.57,l:.85,p:.66,h:1.3},{id:`biblio-bureau`,modele:`bibliotheque`,x:5.32,z:-5,l:.42,p:1.7,h:2.15,quart:1},{id:`armoire-bureau`,modele:`armoire`,x:6.2,z:-.4,l:1.2,p:.6,h:2.1,quart:2},{id:`classeur`,modele:`classeur`,x:9.7,z:-.38,l:.5,p:.55,h:1.15,quart:2},{id:`globe`,modele:`globe`,x:10.05,z:-2.2,l:.45,p:.45,h:1},{id:`horloge`,modele:`horloge`,x:-5.7,z:1.93,l:.56,p:.34,h:2.15,quart:2},{id:`gueridon`,modele:`gueridon`,x:0,z:.29,l:.75,p:.36,h:.78},{id:`commode-couloir`,modele:`commode`,x:5.5,z:.32,l:1.1,p:.42,h:.85},{id:`chaussures`,modele:`chaussures`,x:-1.31,z:4.1,l:.36,p:1.1,h:.82,quart:1},{id:`portemanteau`,modele:`portemanteau`,x:-1.2,z:6.6,l:.4,p:.4,h:1.85},{id:`parapluies`,modele:`parapluies`,x:1.3,z:7.05,l:.3,p:.3,h:.6},{id:`lit`,modele:`lit`,x:-9.38,z:5,l:2,p:1.6,h:.55,quart:2},{id:`table-nuit`,modele:`table-nuit`,x:-10.15,z:6.15,l:.44,p:.46,h:.55,quart:1},{id:`armoire`,modele:`armoire`,x:-8.2,z:7,l:1.3,p:.6,h:2.1,quart:2},{id:`commode`,modele:`commode`,x:-5.35,z:3.45,l:.5,p:1.2,h:.85,quart:3},{id:`coffre`,modele:`coffre`,x:-8.05,z:5,l:.52,p:1.05,h:.52,quart:1},{id:`baignoire`,modele:`baignoire`,x:-3.35,z:6.93,l:1.75,p:.76,h:.6},{id:`lavabo`,modele:`lavabo`,x:-1.93,z:3.9,l:.46,p:.62,h:.86,quart:3},{id:`chasse`,modele:`toilettes`,x:-2.03,z:5.35,l:.66,p:.42,h:.85,quart:3},{id:`pharmacie`,modele:`pharmacie`,x:-4.81,z:4.55,l:.18,p:.46,h:1.85,quart:1,solide:!1},{id:`panier-linge`,modele:`panier-linge`,x:-4.6,z:6.55,l:.46,p:.46,h:.62,quart:1},{id:`lit-enfant`,modele:`lit`,x:4.95,z:6.83,l:1.75,p:.92,h:.48,quart:2},{id:`armoire-enfant`,modele:`armoire`,x:5.62,z:5.55,l:.56,p:1.15,h:1.95,quart:3},{id:`coffre-jouets`,modele:`coffre-jouets`,x:1.98,z:3.9,l:.52,p:.95,h:.5,quart:1},{id:`etagere-jouets`,modele:`etagere-jouets`,x:5.22,z:2.5,l:1.15,p:.36,h:1},{id:`maison-poupee`,modele:`maison-poupee`,x:2.1,z:6.95,l:.62,p:.42,h:.72,quart:2},{id:`machine`,modele:`machine`,x:10.05,z:2.75,l:.62,p:.64,h:.86,quart:3},{id:`chaudiere`,modele:`chaudiere`,x:10.05,z:4,l:.6,p:.66,h:1.7,quart:3},{id:`boite-outils`,modele:`etagere-outils`,x:9.1,z:7.1,l:1.5,p:.42,h:1.9,quart:2},{id:`armoire-metal`,modele:`armoire`,x:6.4,z:5.7,l:.6,p:1.15,h:2.05,quart:1}],fouillables:[{id:`placard-bas`,nom:`le placard du bas`,piece:`cuisine`,pos:{x:-9.05,y:.45,z:-6.29},battant:!0},{id:`evier`,nom:`le dessous de l’évier`,piece:`cuisine`,pos:{x:-7.65,y:.45,z:-6.29},bruit:5,battant:!0},{id:`tiroir-cuisine`,nom:`le tiroir`,piece:`cuisine`,pos:{x:-6.35,y:.7,z:-6.29}},{id:`placard-haut`,nom:`le placard du haut`,piece:`cuisine`,pos:{x:-9.25,y:1.85,z:-6.55},battant:!0},{id:`frigo`,nom:`le frigo`,piece:`cuisine`,pos:{x:-9.7,y:1,z:-5.5},battant:!0},{id:`vaisselier`,nom:`le vaisselier`,piece:`cuisine`,pos:{x:-5.55,y:.5,z:-1.7},battant:!0},{id:`garde-manger`,nom:`la caisse du garde-manger`,piece:`cuisine`,pos:{x:-10,y:.75,z:-1.3}},{id:`buffet-gauche`,nom:`la porte gauche du buffet`,piece:`salon`,pos:{x:.03,y:.48,z:-6.38},battant:!0},{id:`buffet-droit`,nom:`la porte droite du buffet`,piece:`salon`,pos:{x:.78,y:.48,z:-6.38},battant:!0},{id:`bibliotheque`,nom:`la boîte sur l’étagère`,piece:`salon`,pos:{x:4.5,y:1.15,z:-5}},{id:`tabouret`,nom:`le coffre du tabouret`,piece:`salon`,pos:{x:-2.7,y:.45,z:-6.55}},{id:`canape`,nom:`sous le coussin`,piece:`salon`,pos:{x:-1.1,y:.58,z:-3.6}},{id:`table-bureau`,nom:`le tiroir du bureau`,piece:`bureau`,pos:{x:8.2,y:.62,z:-4}},{id:`classeur`,nom:`le classeur`,piece:`bureau`,pos:{x:9.7,y:.85,z:-.68}},{id:`biblio-bureau`,nom:`la boîte sur l’étagère`,piece:`bureau`,pos:{x:5.5,y:1.15,z:-5}},{id:`gueridon`,nom:`le tiroir du guéridon`,piece:`couloir`,pos:{x:0,y:.62,z:.5}},{id:`commode-couloir-haut`,nom:`le tiroir du haut`,piece:`couloir`,pos:{x:5.5,y:.62,z:.55}},{id:`commode-couloir-bas`,nom:`le tiroir du bas`,piece:`couloir`,pos:{x:5.5,y:.27,z:.55}},{id:`chaussures`,nom:`le meuble à chaussures`,piece:`entree`,pos:{x:-1.1,y:.42,z:4.1},battant:!0},{id:`table-nuit`,nom:`la table de nuit`,piece:`chambre`,pos:{x:-9.9,y:.36,z:6.15}},{id:`commode-haut`,nom:`le tiroir du haut`,piece:`chambre`,pos:{x:-5.62,y:.62,z:3.45}},{id:`commode-bas`,nom:`le tiroir du bas`,piece:`chambre`,pos:{x:-5.62,y:.27,z:3.45}},{id:`coffre`,nom:`le coffre`,piece:`chambre`,pos:{x:-8,y:.42,z:5},battant:!0},{id:`lit`,nom:`le tiroir sous le lit`,piece:`chambre`,pos:{x:-8.93,y:.15,z:4.2}},{id:`chasse`,nom:`le réservoir de la chasse d’eau`,piece:`bains`,pos:{x:-1.85,y:.85,z:5.35},bruit:10},{id:`pharmacie`,nom:`l’armoire à pharmacie`,piece:`bains`,pos:{x:-4.7,y:1.6,z:4.55},battant:!0},{id:`panier-linge`,nom:`le panier à linge`,piece:`bains`,pos:{x:-4.6,y:.6,z:6.55}},{id:`lit-enfant`,nom:`le tiroir sous le lit`,piece:`enfant`,pos:{x:5.35,y:.15,z:6.35}},{id:`coffre-jouets`,nom:`le coffre à jouets`,piece:`enfant`,pos:{x:2.05,y:.42,z:3.9},battant:!0},{id:`etagere-jouets`,nom:`la boîte à trésors`,piece:`enfant`,pos:{x:5.5,y:1.05,z:2.6}},{id:`machine`,nom:`la machine à laver`,piece:`buanderie`,pos:{x:9.73,y:.45,z:2.75},battant:!0},{id:`boite-outils`,nom:`la boîte à outils`,piece:`buanderie`,pos:{x:9.1,y:1.05,z:6.95}}],stations:[{id:`piano`,nom:`le piano`,casseTete:`piano`,pos:{x:-3.9,y:.9,z:-6.3},vue:{debout:{x:-3.9,z:-5.7},oeil:{x:-3.9,y:1.42,z:-5.6},cible:{x:-3.9,y:.88,z:-6.45}}},{id:`tableau`,nom:`le tableau électrique`,casseTete:`tableau`,pos:{x:7.4,y:1.5,z:7.25},vue:{debout:{x:7.4,z:6.5},oeil:{x:7.4,y:1.5,z:6.3},cible:{x:7.4,y:1.5,z:7.3}}},{id:`tele`,nom:`la télé`,casseTete:`reveil-tele`,pos:{x:-1.6,y:.85,z:-.5},vue:{debout:{x:-1.6,z:-1.5},oeil:{x:-1.6,y:.98,z:-1.42},cible:{x:-1.6,y:.85,z:-.5}}},{id:`reveil`,nom:`le réveil`,casseTete:`reveil-tele`,pos:{x:0,y:0,z:0}},{id:`table`,nom:`les cartons des invités`,casseTete:`table`,pos:{x:2.4,y:.8,z:-3.1},vue:{debout:{x:2.4,z:-2.35},oeil:{x:2.4,y:1.98,z:-2.85},cible:{x:2.4,y:.76,z:-3.55}}},{id:`horloge`,nom:`la grande horloge`,casseTete:`horloge`,pos:{x:-5.7,y:1.6,z:1.75},vue:{debout:{x:-5.7,z:.9},oeil:{x:-5.7,y:1.62,z:.95},cible:{x:-5.7,y:1.52,z:1.75}}},{id:`veilleuse`,nom:`la veilleuse`,casseTete:`veilleuse`,pos:{x:2.45,y:1.25,z:2.35},vue:{debout:{x:2.45,z:3.2},oeil:{x:2.45,y:1.32,z:3.2},cible:{x:2.45,y:1.25,z:2.3}}},{id:`tuyaux`,nom:`la vanne`,casseTete:`tuyaux`,pos:{x:-4.85,y:1.2,z:3.4},vue:{debout:{x:-4.05,z:3.4},oeil:{x:-3.75,y:1.3,z:3.4},cible:{x:-4.9,y:1.28,z:3.4}}},{id:`coffre-fort`,nom:`le coffre-fort`,casseTete:`coffre-fort`,pos:{x:9.5,y:.95,z:-6.2},vue:{debout:{x:9.5,z:-5.6},oeil:{x:9.5,y:1.15,z:-5.35},cible:{x:9.5,y:.9,z:-6.25}}}],emplacementsReveil:[{x:-10.15,y:.57,z:6.15},{x:-5.35,y:.87,z:3.05},{x:4.9,y:1.02,z:2.5},{x:-6.3,y:.98,z:7.35}],emplacementsPapiers:[{piece:`cuisine`,x:-7.45,y:.77,z:-3.1},{piece:`cuisine`,x:-6.3,y:.91,z:-6.55},{piece:`salon`,x:-1.6,y:.41,z:-2.25},{piece:`salon`,x:.55,y:.93,z:-6.6},{piece:`bureau`,x:7.4,y:.78,z:-4.3},{piece:`bureau`,x:8.25,y:.78,z:-4.35},{piece:`couloir`,x:5.3,y:.86,z:.33},{piece:`entree`,x:-1.31,y:.83,z:4.3},{piece:`chambre`,x:-5.35,y:.86,z:3.7},{piece:`chambre`,x:-8.9,y:.58,z:5.2},{piece:`bains`,x:-1.95,y:.88,z:4.13},{piece:`enfant`,x:5.1,y:.51,z:6.75},{piece:`buanderie`,x:10.05,y:.87,z:2.75}],examens:[{id:`portrait`,nom:`le portrait`,pos:{x:-1.8,y:1.55,z:.12},textes:[`Le propriétaire. La plaque dit : « Bâtisseur de cette maison ».`,`Tu jurerais qu’il ne regardait pas dans cette direction.`]},{id:`miroir`,nom:`le miroir`,pos:{x:-1.72,y:1.5,z:3.9},textes:[`Ton reflet a une demi-seconde de retard.`,`La buée revient toujours, même sans eau chaude.`]},{id:`poupees`,nom:`la maison de poupée`,pos:{x:2.1,y:.5,z:6.85},textes:[`C’est cette maison, en miniature. Une poupée est couchée derrière la porte d’entrée.`,`Dans la maison de poupée, un petit chapeau est posé au bout du couloir.`]},{id:`chaudiere`,nom:`la chaudière`,pos:{x:9.7,y:1.1,z:4},textes:[`Encore tiède. Quelqu’un s’en occupe.`]},{id:`globe`,nom:`le globe`,pos:{x:10.05,y:.85,z:-2.2},textes:[`Une épingle est plantée en pleine campagne, là où il n’y a aucune ville.`]},{id:`manteau`,nom:`le portemanteau`,pos:{x:-1.2,y:1.4,z:6.6},textes:[`Un crochet est vide. Il porte une étiquette : « Imperméable de Monsieur ».`]},{id:`baignoire`,nom:`la baignoire`,pos:{x:-3.35,y:.6,z:6.7},textes:[`Le fond est sec, mais il y a des traces de pas mouillés tout autour.`]}],telephone:{x:.12,y:.86,z:.28},cachettes:[{id:`armoire`,nom:`l’armoire`,pos:{x:-8.2,y:1.1,z:6.7},devant:{x:-8.2,z:6.3},oeil:{x:-8.2,y:1.5,z:6.6},angle:0},{id:`armoire-enfant`,nom:`le placard`,pos:{x:5.35,y:1.1,z:5.55},devant:{x:4.95,z:5.55},oeil:{x:5.26,y:1.45,z:5.55},angle:Math.PI/2},{id:`armoire-bureau`,nom:`le placard`,pos:{x:6.2,y:1.1,z:-.7},devant:{x:6.2,z:-1.1},oeil:{x:6.2,y:1.5,z:-.8},angle:0},{id:`armoire-metal`,nom:`le placard`,pos:{x:6.7,y:1.1,z:5.7},devant:{x:7.1,z:5.7},oeil:{x:6.8,y:1.5,z:5.7},angle:-Math.PI/2}],entrees:[{id:`porte-entree`,dedans:{x:0,z:6.95},dehors:{x:0,z:8.4}},{id:`porte-cuisine`,dedans:{x:-10,z:-3.5},dehors:{x:-11.4,z:-3.5}},{id:`porte-jardin`,dedans:{x:10,z:-3.5},dehors:{x:11.4,z:-3.5}},{id:`porte-buanderie`,dedans:{x:10,z:5.5},dehors:{x:11.4,z:5.5}}],fenetres:[{piece:`cuisine`,dehors:{x:-8,z:-7.8}},{piece:`salon`,dehors:{x:-1.7,z:-7.8}},{piece:`salon`,dehors:{x:2.8,z:-7.8}},{piece:`bureau`,dehors:{x:7.2,z:-7.8}},{piece:`chambre`,dehors:{x:-6.3,z:8.2}},{piece:`chambre`,dehors:{x:-11.3,z:3.6}},{piece:`enfant`,dehors:{x:3,z:8.2}},{piece:`couloir`,dehors:{x:-11.3,z:1.1}},{piece:`couloir`,dehors:{x:11.3,z:1.1}}],ronde:[{x:-12.5,z:-9},{x:12.5,z:-9},{x:12.5,z:9.4},{x:-12.5,z:9.4}],depart:{x:0,z:6.2},reveilBlesse:{x:-7.2,z:4.2},sortie:{id:`sortie`,nom:`la porte d’entrée`,pos:{x:0,y:1.05,z:7.35}}},he=class{toile;lacet=0;tangage=0;sensibilite=1;actives=!1;sansCapture=!1;surTouche=()=>{};surRelache=()=>{};surClic=()=>{};surPerteCapture=()=>{};souris={x:0,y:0};enfoncees=new Set;glisse=!1;bougeGlisse=0;constructor(e){this.toile=e,addEventListener(`keydown`,e=>{([`Tab`,`Space`,`F3`].includes(e.code)||e.code.startsWith(`Arrow`)&&this.actives)&&e.preventDefault(),e.repeat||this.enfoncees.add(e.code),this.surTouche(e.code,e.key,e.repeat)}),addEventListener(`keyup`,e=>{this.enfoncees.delete(e.code),this.surRelache(e.code)}),addEventListener(`blur`,()=>this.enfoncees.clear()),addEventListener(`mousemove`,e=>{this.souris.x=e.clientX,this.souris.y=e.clientY,(this.capture||this.glisse)&&(this.glisse&&(this.bougeGlisse+=Math.abs(e.movementX)+Math.abs(e.movementY)),this.actives&&this.tourner(e.movementX,e.movementY,this.glisse&&!this.capture?1.9:1))}),e.addEventListener(`mousedown`,e=>{e.button===0&&(this.glisse=!this.capture,this.bougeGlisse=0)}),addEventListener(`mouseup`,()=>{this.glisse&&this.bougeGlisse<6&&this.surClic(this.souris.x,this.souris.y),this.glisse=!1}),document.addEventListener(`pointerlockchange`,()=>{this.capture||this.surPerteCapture()})}get capture(){return document.pointerLockElement===this.toile}tourner(e,t,n){let r=.0021*this.sensibilite*n;this.lacet-=Math.max(-200,Math.min(200,e))*r,this.tangage=Math.max(-1.45,Math.min(1.45,this.tangage-Math.max(-200,Math.min(200,t))*r))}async capturer(){if(!(this.capture||this.sansCapture))try{await this.toile.requestPointerLock()}catch(e){e.name!==`NotAllowedError`&&e.name!==`InvalidStateError`&&(this.sansCapture=!0)}}relacher(){this.capture&&document.exitPointerLock()}vider(){this.enfoncees.clear()}mouvement(){let e=(...e)=>e.some(e=>this.enfoncees.has(e)),t=Number(e(`KeyW`,`ArrowUp`))-Number(e(`KeyS`,`ArrowDown`)),n=Number(e(`KeyD`,`ArrowRight`))-Number(e(`KeyA`,`ArrowLeft`)),[r,i]=[Math.sin(this.lacet),Math.cos(this.lacet)];return{type:`bouger`,x:-r*t+i*n,z:-i*t-r*n,courir:e(`ShiftLeft`,`ShiftRight`)&&t>0,baisse:e(`ControlLeft`,`KeyC`)}}};function ge(e){let t=[],n=Array.from({length:e},(e,t)=>t),r=i=>{if(i===e)return void t.push([...n]);for(let t=i;t<e;t++)[n[i],n[t]]=[n[t],n[i]],r(i+1),[n[i],n[t]]=[n[t],n[i]]};return r(0),t}function _e(e,t,n){let r=e.melange(n.filter(e=>e.vrai(t))),i=ge(t.length),a=[];for(let e of r){if(i.length===1)break;let t=i.filter(e.vrai);t.length!==i.length&&(i=t,a.push(e))}if(i.length!==1)throw Error(`Énigme sans solution unique`);let o=ge(t.length);for(let e of[...a]){let t=a.filter(t=>t!==e);o.filter(e=>t.every(t=>t.vrai(e))).length===1&&a.splice(a.indexOf(e),1)}return e.melange(a).map(e=>e.texte)}var ve=e=>({resolu:!1,erreurs:0,temps:0,entame:!1,niveau:e}),ye=[{signe:`☾`,nom:`la lune`},{signe:`⚓`,nom:`l’ancre`},{signe:`✿`,nom:`la fleur`},{signe:`♛`,nom:`la reine`},{signe:`✂`,nom:`les ciseaux`},{signe:`☂`,nom:`le parapluie`},{signe:`♥`,nom:`le cœur`}],be=e=>e.charAt(0).toUpperCase()+e.slice(1),xe=e=>e.startsWith(`le `)?`du ${e.slice(3)}`:e.startsWith(`les `)?`des ${e.slice(4)}`:`de ${e}`,Se={id:`coffre-fort`,nom:`Le coffre-fort`,objectif:`Ouvrir le coffre-fort et prendre la clé (bureau)`,station:`coffre-fort`,seuilLenteur:N.coffreFort.seuilLenteur,creer(e,t,n){let r=e.melange(ye.map((e,t)=>t)).slice(0,n.length),i=n.map((t,n)=>({casseTete:t,symbole:r[n],chiffre:e.entier(0,9)})),a=e.melange(n.map((e,t)=>t));return{...ve(t),fragments:i,ordre:a,indications:_e(e,a,function(e){let t=[],n=e.length,r=(e,t)=>e.indexOf(t);for(let i=0;i<n;i++){t.push({texte:`La première place n’est pas celle ${xe(e[i])}.`,vrai:e=>r(e,i)!==0}),t.push({texte:`La dernière place n’est pas celle ${xe(e[i])}.`,vrai:e=>r(e,i)!==n-1});for(let a=0;a<n;a++)i!==a&&(t.push({texte:`${be(e[i])}, plus tôt que ${e[a]}.`,vrai:e=>r(e,i)<r(e,a)}),t.push({texte:`${be(e[i])}, et juste après, ${e[a]}.`,vrai:e=>r(e,a)===r(e,i)+1}),i<a&&t.push({texte:`Entre ${e[i]} et ${e[a]}, une seule place.`,vrai:e=>Math.abs(r(e,i)-r(e,a))===2}))}return t}(r.map(e=>ye[e].nom))),roues:n.map(()=>0)}},documents:[{id:`comptine`,nom:`la comptine au dos d’une photo`,modele:`feuille`,pieces:[`entree`,`enfant`,`salon`,`chambre`,`couloir`]}],lire:e=>({titre:`Au dos d’une photo`,texte:`Une écriture d’enfant :

« ${e.indications.join(`
`)} »

En dessous, une autre main a ajouté : « C’est l’ordre du coffre. »`}),conseil:(e,t)=>e.fragments.every(e=>t.resolu(e.casseTete))?`Chaque morceau de photo porte un symbole et un chiffre. La comptine d’enfant donne l’ordre des symboles.`:`Le coffre-fort attend un chiffre par morceau de photo. Il t’en manque encore.`,agir(e,t,n){if(e.resolu)return[];if(t.type===`roue`)return t.roue in e.roues?(e.roues[t.roue]=(e.roues[t.roue]+t.sens+10)%10,[{type:`son`,nom:`cran`,station:`coffre-fort`}]):[];let r=e.fragments.filter(e=>!n.resolu(e.casseTete)).length;return r?[{type:`message`,texte:`La poignée est bloquée. Il te manque ${r} morceau${r>1?`x`:``} de photo pour connaître le code.`}]:(e=>e.ordre.map(t=>e.fragments[t].chiffre))(e).every((t,n)=>t===e.roues[n])?[{type:`son`,nom:`coffre-ouvert`,station:`coffre-fort`},{type:`resolu`}]:[{type:`son`,nom:`coffre-bloque`,station:`coffre-fort`},{type:`message`,texte:`La poignée claque. Ce n’est pas le bon ordre.`},{type:`erreur`}]}},Ce=N.horloge,we=720,P=e=>(e%we+we)%we,Te=e=>P(e.corrections.reduce((e,t)=>e+t,e.montre)),Ee=e=>`${Math.floor(e/60)||12} h ${String(e%60).padStart(2,`0`)}`,et=[`La grande horloge avançait de {} sur ma montre.`,`Le soir du bal, on l’a poussée de {} en avant.`,`Au printemps, il a fallu l’avancer encore de {}.`],F=[`Puis elle a perdu {} pendant l’orage.`,`L’hiver, le froid la retarde de {}.`,`Ma femme l’a reculée de {}, sans rien me dire.`],tt={id:`horloge`,nom:`L’horloge comtoise`,objectif:`Remettre la grande horloge à l’heure (couloir)`,station:`horloge`,seuilLenteur:Ce.seuilLenteur,evolutif:!0,creer(e,t){for(;;){let n=Array.from({length:Ce.operations[t]},(t,n)=>(n%2?-1:1)*5*e.entier(3,40)),r={...ve(t),affichee:5*e.entier(0,143),montre:5*e.entier(0,143),corrections:n},i=P(Te(r)-r.affichee);if(i>60&&i<660)return r}},documents:[{id:`montre`,nom:`la montre à gousset`,modele:`montre`,pieces:[`chambre`,`bains`,`enfant`]},{id:`horloger`,nom:`le carnet de l’horloger`,modele:`carnet`,pieces:[`bureau`,`salon`,`buanderie`]}],lire(e,t){if(t===`montre`)return{titre:`Montre à gousset`,texte:`Elle est arrêtée sur ${Ee(e.montre)}.

Au dos, une gravure : « À l’homme qui remontait toutes les horloges. »`};let[n,r]=[0,0];return{titre:`Carnet de l’horloger`,texte:`Pour retrouver l’heure juste, partir de ma montre et tout reprendre dans l’ordre :

${e.corrections.map(e=>(e>0?et[n++%3]:F[r++%3]).replace(`{}`,function(e){let[t,n]=[Math.floor(e/60),e%60];return t?n?`${t} h ${String(n).padStart(2,`0`)}`:`${t} heure${t>1?`s`:``}`:`${n} minutes`}(Math.abs(e)))).map((e,t)=>`${t+1}. ${e}`).join(`
`)}`}},conseil:()=>`Il faut deux choses : la montre à gousset, et le carnet de l’horloger. Pars de l’heure de la montre et suis le carnet ligne par ligne.`,agir(e,t){return e.resolu?[]:t.type===`tourner`?(e.affichee=P(e.affichee+t.minutes),[{type:`son`,nom:`aiguille`,station:`horloge`}]):e.affichee===Te(e)?[{type:`son`,nom:`carillon`,station:`horloge`},{type:`resolu`}]:[{type:`son`,nom:`cloche-felee`,station:`horloge`},{type:`message`,texte:`${Ee(e.affichee)}. L’horloge sonne faux et s’arrête.`},{type:`erreur`}]}},I=N.piano,L=[`do`,`ré`,`mi`,`fa`,`sol`,`la`,`si`,`do aigu`],nt=e=>`touche:${e}`,rt=e=>e.erreurs>=I.erreursAvantAide;function it(e){let t=rt(e)?I.tempoLent:I.tempo;e.phase=`ecoute`,e.trouvees=0,e.lecture={index:-1,reste:.9,tempo:t}}var at=e=>e.melodies[e.manche],ot={id:`piano`,nom:`Piano cassé`,objectif:`Réparer et rejouer le piano (salon)`,station:`piano`,seuilLenteur:I.seuilLenteur,creer(e,t){let n=e.melange(L.map((e,t)=>t)).slice(0,I.manquantes);return{...ve(t),presentes:L.map((e,t)=>!n.includes(t)),melodies:I.manches[Math.min(3,t)].map(t=>function(e,t,n){for(;;){let r=[e.entier(0,I.touches-1)];for(;r.length<n;){let t=r[r.length-1]+e.choix([-4,-3,-2,-1,1,2,3,4]);t>=0&&t<I.touches&&r.push(t)}if(new Set(r.filter(e=>t.includes(e))).size>=2)return r}}(e,n,t)),manche:0,phase:`reparation`,lecture:null,ecoutes:0,trouvees:0,aideDonnee:!1}},objets:e=>e.presentes.flatMap((e,t)=>e?[]:[{objet:nt(t),pieces:[`salon`,`chambre`,`enfant`,`bureau`]}]),conseil:e=>e.phase===`reparation`?`Il manque des touches au piano. Cherche dans le salon, les chambres ou le bureau.`:`Regarde les touches s’enfoncer pendant que le piano joue. La première réécoute de chaque mélodie ne fait pas de bruit.`,agir(e,t,n){if(e.phase===`ecoute`)return[];if(t.type===`reecouter`)return e.resolu||e.phase!==`jeu`?[]:(e.ecoutes++,it(e),e.ecoutes>1?[{type:`bruit`,source:`melodie`,points:N.bruits.reecouteMelodie,cause:`Réécoute du piano`}]:[]);let r=t.note;if(!(r in e.presentes))return[];if(!e.presentes[r])return n.possede(nt(r))?(e.presentes[r]=!0,e.presentes.every(Boolean)&&it(e),[{type:`consomme`,objet:nt(r)},{type:`son`,nom:`encastrer`,station:`piano`},{type:`progres`}]):[{type:`message`,texte:`Il manque la touche « ${L[r]} ». Cherche dans le salon, les chambres ou le bureau.`}];let i={type:`son`,nom:`piano`,note:r,station:`piano`};return e.resolu||e.phase===`reparation`?[i]:r===at(e)[e.trouvees]?(e.trouvees++,e.trouvees<at(e).length?[i]:e.manche===e.melodies.length-1?[i,{type:`resolu`}]:(e.manche++,e.ecoutes=0,it(e),e.lecture.reste=1.8,[i,{type:`progres`},{type:`message`,texte:`Juste. Le piano enchaîne sur une mélodie plus longue.`}])):(e.trouvees=0,[i,{type:`son`,nom:`fausse-note`,station:`piano`},{type:`erreur`}])},tic(e,t){!e.aideDonnee&&e.phase===`jeu`&&!e.resolu&&rt(e)&&(e.aideDonnee=!0,it(e));let n=e.lecture;return!n||(n.reste-=t,n.reste>0)?[]:(n.index++,n.index>=at(e).length?(e.lecture=null,e.phase=`jeu`,[]):(n.reste+=n.tempo,[{type:`son`,nom:`piano`,note:at(e)[n.index],station:`piano`}]))}},st=N.reveilTele,ct={minutes:{texte:`Retenez les minutes, oubliez les heures.`,calcul:e=>e.minutes},somme:{texte:`Ajoutez les heures aux minutes.`,calcul:e=>e.heure+e.minutes},difference:{texte:`Retirez les heures des minutes.`,calcul:e=>e.minutes-e.heure},chiffres:{texte:`Additionnez tous les chiffres de l’heure, un par un.`,calcul:e=>e.heure+Math.floor(e.minutes/10)+e.minutes%10},double:{texte:`Comptez deux fois les heures, puis ajoutez les minutes.`,calcul:e=>2*e.heure+e.minutes},envers:{texte:`Lisez les minutes à l’envers, de droite à gauche.`,calcul:e=>e.minutes%10*10+Math.floor(e.minutes/10)}},lt=e=>`${e.heure} h ${String(e.minutes).padStart(2,`0`)}`,ut={id:`reveil-tele`,nom:`Réveil et télé`,objectif:`Trouver ce que la télé attend (salon)`,station:`tele`,seuilLenteur:null,creer(e,t){for(;;){let n=e.entier(1,5),r=e.entier(11,59),i=e.melange(Object.keys(ct)).slice(0,st.chaines[Math.min(3,t)]),a=Object.values(ct).map(e=>e.calcul({heure:n,minutes:r}));if(new Set(a).size===a.length)return{...ve(t),reveil:`attente`,sonneDans:e.reel(st.sonnerieMin,st.sonnerieMax),emplacement:e.entier(0,99),heure:n,minutes:r,regles:i,etape:0,tele:`eteinte`,teleDans:st.teleApresCourant,silence:0}}},documents:[{id:`programme`,nom:`le programme télé`,modele:`magazine`,pieces:[`salon`,`cuisine`,`chambre`]}],lire:e=>({titre:`Télé-Minuit, le programme`,texte:`Jeu de la nuit : « L’heure figée ».

Votre réveil vient de s’arrêter ? Son heure donne la chaîne.
${e.regles.length===1?ct[e.regles[0]].texte:e.regles.map((e,t)=>`${t===0?`Première`:`Seconde`} chaîne : ${ct[e].texte.charAt(0).toLowerCase()}${ct[e].texte.slice(1)}`).join(`
`)}

Tapez le numéro sur le poste, puis OK.`}),conseil:(e,t)=>t.courant?e.reveil===`arrete`?`Le programme télé explique comment passer de l’heure du réveil à un numéro de chaîne.`:`Un réveil va sonner, ou sonne déjà, dans une des chambres. L’heure où il s’arrête compte.`:`Sans courant, la télé restera noire. Commence par le tableau de la buanderie.`,agir(e,t,n){if(t.type===`arreter-reveil`){let t={type:`indice`,id:`heure`,texte:`Réveil arrêté sur ${lt(e)}`};return e.reveil===`arrete`?[{type:`message`,texte:`Le réveil est figé sur ${lt(e)}.`},t]:e.reveil===`attente`?[{type:`message`,texte:`Un vieux réveil. Ses aiguilles tournent toutes seules, il n’a pas encore sonné.`}]:(e.reveil=`arrete`,[{type:`son`,nom:`reveil-stop`,station:`reveil`},{type:`message`,texte:`Le réveil se fige sur ${lt(e)}. Cette heure doit servir à quelque chose.`},t,{type:`progres`}])}return e.resolu?[]:n.courant?t.type===`interrupteur`?e.tele===`eteinte`?(e.tele=`allumee`,[{type:`son`,nom:`tele-allume`,station:`tele`},{type:`message`,texte:`Que de la neige. Il lui faut un numéro de chaîne.`}]):(e.tele=`eteinte`,e.teleDans=st.teleCoupee,[{type:`son`,nom:`tele-stop`,station:`tele`},{type:`message`,texte:`Le silence revient. Pour combien de temps ?`}]):e.tele===`eteinte`?[{type:`message`,texte:`Il faut d’abord allumer la télé, avec le gros bouton.`}]:t.numero===ct[e.regles[e.etape]].calcul(e)?(e.etape++,e.etape===e.regles.length?(e.etape--,e.tele=`eteinte`,[{type:`son`,nom:`tele-stop`,station:`tele`},{type:`resolu`}]):[{type:`son`,nom:`tele-allume`,station:`tele`},{type:`message`,texte:`Une image, une seconde. La télé attend une autre chaîne.`},{type:`progres`}]):[{type:`son`,nom:`tele-erreur`,station:`tele`},{type:`message`,texte:`Chaîne ${t.numero} : une voix hurle, puis la neige revient.`},{type:`erreur`}]:[{type:`message`,texte:`Rien. La télé n’a pas de courant.`}]},tic(e,t,n){let r=[];return e.reveil===`attente`&&(e.sonneDans-=t)<=0&&(e.reveil=`sonne`),n.courant&&!e.resolu&&e.tele===`eteinte`&&(e.teleDans-=t)<=0&&(e.tele=`allumee`,r.push({type:`son`,nom:`tele-allume`,station:`tele`})),e.silence>0?e.silence-=t:(e.reveil===`sonne`&&r.push({type:`bruit-continu`,station:`reveil`,parSeconde:st.reveilParSeconde,cause:`Le réveil sonne`}),e.tele===`allumee`&&r.push({type:`bruit-continu`,station:`tele`,parSeconde:st.teleParSeconde,cause:`La télé grésille`})),r},apresAttaque(e){e.silence=st.silenceApresAttaque}},dt=N.table,ft=[`Marthe`,`Lucien`,`Odette`,`Gaston`,`Simone`,`Armand`],pt={id:`table`,nom:`La table dressée`,objectif:`Placer les invités à table (salon)`,station:`table`,seuilLenteur:dt.seuilLenteur,evolutif:!0,creer(e,t){let n=dt.invites[t],r=Array.from({length:n},(e,t)=>t),i=e.melange(r),a=e.melange(r);for(;a.filter((e,t)=>e===i[t]).length>1;)a=e.melange(r);return{...ve(t),n,places:a,solution:i,indications:_e(e,i,function(e){let t=[],n=(e,t)=>e.indexOf(t),r=(t,r,i)=>(n(t,i)-n(t,r)+e)%e;for(let i=0;i<e;i++){for(let r of[1,2,3].filter(t=>t<=e))t.push({texte:`${ft[i]} n’a jamais voulu de la chaise ${r}.`,vrai:e=>n(e,i)!==r-1});t.push({texte:`${ft[i]} occupe une chaise au numéro pair.`,vrai:e=>n(e,i)%2==1});for(let a=0;a<e;a++)i!==a&&(t.push({texte:`${ft[a]} suit ${ft[i]} dans le sens des aiguilles d’une montre.`,vrai:e=>r(e,i,a)===1}),i>a||(t.push({texte:`${ft[i]} et ${ft[a]} refusent d’être côte à côte.`,vrai:t=>![1,e-1].includes(r(t,i,a))}),e%2==0&&t.push({texte:`${ft[i]} fait face à ${ft[a]}.`,vrai:t=>r(t,i,a)===e/2}),t.push({texte:`Les numéros de ${ft[i]} et de ${ft[a]} font ${e+1} à eux deux.`,vrai:t=>n(t,i)+n(t,a)+2===e+1})))}return t}(n))}},documents:[{id:`invitation`,nom:`la lettre d’invitation`,modele:`feuille`,pieces:[`cuisine`,`bureau`,`entree`,`chambre`]}],lire:e=>({titre:`Dîner du 14 novembre`,texte:`Plan de table, à respecter absolument :

${e.indications.map(e=>`• ${e}`).join(`
`)}

Les chaises sont numérotées de 1 à ${e.n}. Sonnez quand tout le monde est à sa place.`}),conseil:()=>`Le plan de table est écrit sur une lettre d’invitation. Commence par l’indication qui laisse le moins de choix.`,agir(e,t){if(e.resolu)return[];if(t.type===`echanger`)return!(t.a in e.places)||!(t.b in e.places)||t.a===t.b?[]:([e.places[t.a],e.places[t.b]]=[e.places[t.b],e.places[t.a]],[{type:`son`,nom:`carton`,station:`table`}]);if(e.places.every((t,n)=>t===e.solution[n]))return[{type:`son`,nom:`clochette`,station:`table`},{type:`resolu`}];let n=e.places.filter((t,n)=>t===e.solution[n]).length;return[{type:`son`,nom:`clochette`,station:`table`},{type:`son`,nom:`assiette-cassee`,station:`table`},{type:`message`,texte:`Une assiette se brise. ${n===0?`Personne n’est à sa place.`:n===1?`Un seul invité est à sa place.`:`${n} invités sont à leur place.`}`},{type:`erreur`}]}},mt=N.tableau,ht=[2,3,5,6,8,10,13,16,20,25,32],gt=e=>e.some((t,n)=>n>0&&t-e[n-1]===1);function _t(e,t,n,r){let i=[],a=(o,s,c)=>{if(s.length===n)c===t&&(r||!gt(s))&&i.push([...s]);else for(let t=o;t<e.length;t++)a(t+1,[...s,t],c+e[t])};return a(0,[],0),i}var vt=e=>`disjoncteur:${e}`,yt={id:`tableau`,nom:`Tableau électrique`,objectif:`Rétablir le courant (buanderie)`,station:`tableau`,seuilLenteur:mt.seuilLenteur,creer(e,t){let{emplacements:n,aLever:r,voisins:i}=mt.niveaux[Math.min(3,t)];for(;;){let a=e.melange(ht).slice(0,n),o=e.melange(a.map((e,t)=>t)).slice(0,r);if(!i&&gt([...o].sort((e,t)=>e-t)))continue;let s=o.reduce((e,t)=>e+a[t],0);if(_t(a,s,r,i).length!==1||!i&&_t(a,s,r,!0).length<2)continue;let c=o.slice(0,mt.manquants);return{...ve(t),valeurs:a,total:s,aLever:r,voisins:i,presents:a.map((e,t)=>!c.includes(t)),leves:a.map(()=>!1)}}},objets:e=>e.presents.flatMap((e,t)=>e?[]:[{objet:vt(t),pieces:[`cuisine`,`buanderie`,`couloir`,`entree`]}]),conseil:e=>e.presents.every(Boolean)?`Les deux disjoncteurs que tu as retrouvés servent tous les deux. ${e.voisins?``:`Et relis l’étiquette : deux voisins levés, et tout saute.`}`:`Il manque des disjoncteurs au tableau. Cherche dans la cuisine, la buanderie, le couloir ou l’entrée.`,agir(e,t,n){if(e.resolu)return[];if(t.type===`levier`){let t=e.leves.flatMap((e,t)=>e?[t]:[]);if(t.length===0)return[{type:`message`,texte:`Aucun disjoncteur n’est levé.`}];let n=t.reduce((t,n)=>t+e.valeurs[n],0),r=!e.voisins&&gt(t);return t.length===e.aLever&&n===e.total&&!r?[{type:`son`,nom:`courant`,station:`tableau`},{type:`courant`},{type:`resolu`}]:(e.leves.fill(!1),[{type:`son`,nom:`court-circuit`,station:`tableau`},{type:`message`,texte:r?`Deux voisins étaient levés : tout a sauté.`:t.length===e.aLever?n>e.total?`${n} A, c’est trop : tout a sauté.`:`${n} A, ce n’est pas assez : tout est retombé.`:`Il faut exactement ${e.aLever} disjoncteurs levés, pas ${t.length}.`},{type:`erreur`}])}let r=t.emplacement;return r in e.valeurs?e.presents[r]?(e.leves[r]=!e.leves[r],[{type:`son`,nom:`disjoncteur`,station:`tableau`}]):n.possede(vt(r))?(e.presents[r]=!0,[{type:`consomme`,objet:vt(r)},{type:`son`,nom:`encastrer`,station:`tableau`},{type:`progres`}]):[{type:`message`,texte:e.presents.findIndex((e,t)=>!e&&n.possede(vt(t)))>=0?`Celui que tu as ne rentre pas ici. Essaie l’autre emplacement vide.`:`Il manque un disjoncteur ici. Cherche dans la cuisine, la buanderie, le couloir ou l’entrée.`}]:[]}},bt=N.tuyaux,xt=[[0,-1],[1,0],[0,1],[-1,0]],St={droit:[0,2],coude:[0,1],te:[0,1,3]},Ct=e=>St[e.forme].map(t=>(t+e.tour)%4);function wt(e){let t=new Set,n=[[0,3]],r=!1,i=0;for(;n.length;){let[a,o]=n.pop(),s=Ct(e.cases[a]);if(!s.includes(o))i++;else if(!t.has(a)){t.add(a);for(let t of s){if(t===o)continue;let[s,c]=[a%e.l+xt[t][0],Math.floor(a/e.l)+xt[t][1]];a===e.l*e.h-1&&t===1?r=!0:s<0||c<0||s>=e.l||c>=e.h?i++:n.push([c*e.l+s,(t+2)%4])}}}return{mouillees:[...t],sortie:r,fuites:i}}function Tt(e,t,n){let r=t+n+1;for(;;){let i=[0];for(;i.at(-1)!==t*n-1;){let r=i.at(-1),a=xt.flatMap(([e,a])=>{let[o,s]=[r%t+e,Math.floor(r/t)+a],c=s*t+o;return o>=0&&s>=0&&o<t&&s<n&&!i.includes(c)?[c]:[]});if(!a.length)break;i.push(e.choix(a))}if(i.at(-1)===t*n-1&&i.length>=r)return i}}var Et={id:`tuyaux`,nom:`La tuyauterie`,objectif:`Ramener l’eau à la baignoire (salle de bains)`,station:`tuyaux`,seuilLenteur:bt.seuilLenteur,evolutif:!0,creer(e,t){let{l:n,h:r}=bt.niveaux[t];for(;;){let i=Tt(e,n,r),a=(e,t)=>t===e+1?1:t===e-1?3:t>e?2:0,o=Array.from({length:n*r},()=>({forme:e.choix([`droit`,`coude`,`coude`,`te`]),tour:e.entier(0,3)}));i.forEach((t,n)=>{let r=n===0?3:a(t,i[n-1]),s=n===i.length-1?1:a(t,i[n+1]);o[t]={forme:(r+2)%4===s?`droit`:`coude`,tour:e.entier(0,3)}});let s={...ve(t),l:n,h:r,cases:o,mouillees:[]};if(!wt(s).sortie)return s}},conseil:()=>`L’eau entre en haut à gauche et doit ressortir en bas à droite. Pars des coins : ils laissent le moins de choix. Un embout ouvert fuit toujours.`,agir(e,t){if(e.resolu)return[];if(t.type===`tourner`){let n=e.cases[t.case];return n?(n.tour=(n.tour+1)%4,e.mouillees=[],[{type:`son`,nom:`tuyau`,station:`tuyaux`}]):[]}let{mouillees:n,sortie:r,fuites:i}=wt(e);return e.mouillees=n,r&&i===0?[{type:`son`,nom:`eau`,station:`tuyaux`},{type:`resolu`}]:[{type:`son`,nom:`fuite`,station:`tuyaux`},{type:`message`,texte:r?`L’eau arrive, mais ça fuit en chemin.`:`L’eau gicle au milieu du mur. Les tuyaux mouillés montrent jusqu’où elle est allée.`},{type:`erreur`}]}},en=N.veilleuse;function tn(e,t,n){let[r,i]=[n%t,Math.floor(n/t)];for(let[n,a]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){let[o,s]=[r+n,i+a];o>=0&&s>=0&&o<t&&s<t&&(e[s*t+o]=!e[s*t+o])}}var nn={tableau:yt,piano:ot,"reveil-tele":ut,table:pt,horloge:tt,veilleuse:{id:`veilleuse`,nom:`La veilleuse`,objectif:`Rallumer toute la veilleuse (chambre d’enfant)`,station:`veilleuse`,seuilLenteur:en.seuilLenteur,evolutif:!0,creer(e,t){let{cote:n,appuis:r}=en.niveaux[t];for(;;){let i=Array(n*n).fill(!0);for(let t of e.melange(i.map((e,t)=>t)).slice(0,r))tn(i,n,t);if(!(i.filter(e=>!e).length<3))return{...ve(t),cote:n,depart:[...i],lampes:i,coups:0,coupsMax:r+en.marge}}},conseil:e=>`Appuyer deux fois au même endroit ne sert à rien, et l’ordre ne compte pas. ${e.niveau>1?`Règle une rangée, puis corrige-la avec la suivante.`:`Cherche les 3 lampes à presser.`}`,agir(e,t,n){return e.resolu?[]:n.courant?t.type===`recommencer`?(e.lampes=[...e.depart],e.coups=0,[{type:`son`,nom:`jouet-remonte`,station:`veilleuse`}]):t.lampe in e.lampes?(tn(e.lampes,e.cote,t.lampe),e.coups++,e.lampes.every(Boolean)?[{type:`son`,nom:`boite-musique`,station:`veilleuse`},{type:`resolu`}]:e.coups<e.coupsMax?[{type:`son`,nom:`jouet`,note:t.lampe%8,station:`veilleuse`}]:(e.lampes=[...e.depart],e.coups=0,[{type:`son`,nom:`jouet-casse`,station:`veilleuse`},{type:`message`,texte:`Trop de coups. Le jouet se met à rire, et tout revient au départ.`},{type:`erreur`}])):[]:[{type:`message`,texte:`La veilleuse est morte. Il n’y a pas de courant.`}]}},tuyaux:Et,"coffre-fort":Se},rn=Object.keys(nn),an=[`tableau`,`piano`,`reveil-tele`],on=[`table`,`horloge`,`veilleuse`,`tuyaux`],sn={basse:{ratio:.75,ombres:0},moyenne:{ratio:1,ombres:512},haute:{ratio:1.5,ombres:1024}},cn=`jeu-casse-tete.options`,ln={volume:.8,sensibilite:1,luminosite:1,screamersReduits:!1,flashsReduits:!1,reperes:!0,qualite:`haute`,duree:`normale`,difficulte:`normale`};function un(e){try{localStorage.setItem(cn,JSON.stringify(e))}catch{}}var dn=N.jauge.paliers,fn=[[`Z Q S D`,`Se déplacer (ou les flèches)`],[`Souris`,`Regarder`],[`E`,`Utiliser, lire, prendre, se cacher`],[`E maintenu`,`Ouvrir un meuble sans bruit, en 3 s`],[`Maj`,`Courir, bruyant et limité à 6 s`],[`Ctrl ou C`,`Se baisser pour passer sous son regard`],[`F`,`Lampe`],[`G`,`Poser le minuteur, si tu en as un`],[`Tab`,`Carnet : objectifs, papiers lus, photo`],[`Échap`,`Quitter un casse-tête ou mettre en pause`],[`F3`,`Compteur de performances`]],pn={courte:[`Courte`,`4 casse-têtes`],normale:[`Normale`,`6 casse-têtes`],longue:[`Longue`,`8 casse-têtes`]},mn={calme:[`Calme`,`il entend mal, 3 captures`],normale:[`Normale`,`2 captures`],cauchemar:[`Cauchemar`,`il entend tout, énigmes dures`]},hn={basse:`Basse`,moyenne:`Moyenne`,haute:`Haute`},gn=`
<div id="vignette" class="couche"></div><div id="fentes" class="couche" hidden></div>
<div id="blesse" class="couche" hidden></div><div id="danger" class="couche"></div>
<div id="hud" class="couche" hidden>
  <div id="carnet"><ul></ul><div class="photo"></div><div class="indices"></div><small><kbd>Tab</kbd> Carnet</small></div>
  <div id="viseur"></div><div id="invite" hidden></div>
  <div id="aide" hidden></div><div id="message" style="opacity:0"></div><div id="astuce" style="opacity:0"></div>
  <div id="jauge"><div id="gains"></div><div class="titre"><span></span><b></b></div><div class="piste"><div class="niveau"></div>
    <i class="marque" style="left:${dn.enquete}%"></i><i class="marque" style="left:${dn.menace}%"></i></div><div class="causes"></div></div>
  <div id="souffle" hidden></div><div id="poches"></div>
</div>
<div id="infobulle" class="couche" style="inset:auto" hidden></div>
<div id="noir" class="couche"></div>
<div id="replique" aria-live="polite" style="opacity:0"></div>
<div id="perf" hidden></div>
<div id="ecran" class="ecran" hidden></div>`;function _n(e,t){e.dataset.html!==t&&(e.dataset.html=t,e.innerHTML=t)}var vn=class{options;surOptions;racine=document.createElement(`div`);finMessage=0;finReplique=0;finAstuce=0;valeur=0;baisse=0;astuces=[];constructor(e,t){this.options=e,this.surOptions=t,this.racine.innerHTML=gn,document.body.append(this.racine)}$(e){return this.racine.querySelector(e)}ouvrir(e,t,n=!1){let r=this.$(`#ecran`);r.innerHTML=e,r.className=n?`ecran plein`:`ecran`,r.hidden=!1;for(let e of r.querySelectorAll(`[data-a]`))e.addEventListener(`click`,()=>t[e.dataset.a]?.());for(let e of r.querySelectorAll(`[data-o]`)){let t=e.dataset.o;e.type===`checkbox`?e.checked=this.options[t]:e.type===`radio`?e.checked=e.value===this.options[t]:e.value=String(this.options[t]),e.addEventListener(`input`,()=>{Object.assign(this.options,{[t]:e.type===`checkbox`?e.checked:e.type===`radio`?e.value:Number(e.value)}),un(this.options),this.surOptions()})}r.querySelector(`button.principal`)?.focus({preventScroll:!0}),r.scrollTop=0}fermer(){this.$(`#ecran`).hidden=!0,document.activeElement?.blur()}choix(e,t,n){return`<fieldset class="choix"><legend>${t}</legend>${n.map(([t,n,r])=>`<label><input type="radio" name="${e}" value="${t}" data-o="${e}"><span>${n}${r?`<small>${r}</small>`:``}</span></label>`).join(``)}</fieldset>`}get blocOptions(){return`<div class="options">
    <label for="o1">Volume</label><input id="o1" type="range" min="0" max="1" step="0.05" data-o="volume">
    <label for="o2">Sensibilité de la souris</label><input id="o2" type="range" min="0.3" max="2.5" step="0.1" data-o="sensibilite">
    <label for="o3">Luminosité</label><input id="o3" type="range" min="0.6" max="2" step="0.1" data-o="luminosite">
    <label for="o6">Points de lumière sur les objets utilisables</label><input id="o6" type="checkbox" data-o="reperes">
    <label for="o4">Réduire les sursauts</label><input id="o4" type="checkbox" data-o="screamersReduits">
    <label for="o5">Réduire les flashs</label><input id="o5" type="checkbox" data-o="flashsReduits"></div>
    ${this.choix(`qualite`,`Qualité d’image (à baisser si le jeu rame)`,Object.entries(hn))}`}blocJauge=`<div class="regles"><h3>Ce qu’il entend</h3>
    <div class="paliers"><span style="flex:${dn.enquete}"><b>0</b> Il rôde dehors</span><span style="flex:${dn.menace-dn.enquete}"><b>${dn.enquete}</b> Il vient écouter aux fenêtres</span><span style="flex:${100-dn.menace}"><b>${dn.menace}</b> Il est contre la maison</span><span class="cent"><b>100</b> Il entre</span></div>
    <div class="colonnes"><div><h4>La jauge monte</h4><ul><li>Une erreur dans un casse-tête : +${N.jauge.erreurs[0]} ou plus</li><li>Le réveil ou la télé qui font du bruit</li><li>Courir</li><li>Ouvrir un meuble d’un coup : +${N.bruits.fouille}</li><li>Tourner en rond trop longtemps</li></ul></div>
    <div><h4>La jauge descend</h4><ul><li>${N.jauge.calmeDelai} secondes de silence</li><li>Se cacher dans un placard : deux fois plus vite</li><li>Un casse-tête résolu : ${N.jauge.casseTeteResolu}</li><li>Le minuteur, posé loin de toi</li></ul></div></div>
    <p>S’il entre, tu as ${N.mechant.avertissement} secondes pour te cacher. Il ne doit pas te voir entrer dans le placard.</p></div>`;blocTouches=`<dl class="touches">${fn.map(([e,t])=>`<dt><kbd>${e}</kbd></dt><dd>${t}</dd>`).join(``)}</dl>`;accueil(e){let t=()=>this.accueil(e);this.ouvrir(`<div class="panneau"><h1>La maison d’à côté</h1>
      <p>La porte s’est refermée derrière toi. La clé est dans le coffre du bureau, et chaque casse-tête résolu te rend un morceau de la photo qui en donne le code. Attention au bruit : quelqu’un écoute.</p>
      ${this.choix(`duree`,`Durée`,Object.entries(pn).map(([e,[t,n]])=>[e,t,n]))}
      ${this.choix(`difficulte`,`Difficulté`,Object.entries(mn).map(([e,[t,n]])=>[e,t,n]))}
      <div class="boutons"><button class="principal" data-a="jouer">Commencer la nuit</button><button data-a="regles">Comment jouer</button><button data-a="options">Options</button></div>
      <p class="avis">Ce jeu contient des sursauts, des bruits soudains et des lumières qui clignotent. Tu peux les réduire dans les options.</p>
      <p class="note">Un casque audio aide à entendre d’où il vient. La maison change à chaque partie.</p></div>`,{jouer:e,options:()=>this.reglages(t),regles:()=>this.regles(t)},!0)}regles(e){this.ouvrir(`<div class="panneau large"><div class="entete"><h2>Comment jouer</h2><button class="principal" data-a="retour">Retour</button></div>${this.blocJauge}${this.blocTouches}</div>`,{retour:e},!0)}reglages(e){this.ouvrir(`<div class="panneau"><h2>Options</h2>${this.blocOptions}<div class="boutons"><button class="principal" data-a="retour">Retour</button></div></div>`,{retour:e})}pause(e,t){let n=()=>this.pause(e,t);this.ouvrir(`<div class="panneau"><h2>Pause</h2><div class="boutons"><button class="principal" data-a="reprendre">Reprendre</button><button data-a="regles">Comment jouer</button><button data-a="recommencer">Recommencer</button></div>${this.blocOptions}</div>`,{reprendre:e,recommencer:t,regles:()=>this.regles(n)})}carnet(e,t){let n=e=>e.replace(/[&<>]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`})[e]);this.ouvrir(`<div class="panneau large"><div class="entete"><h2>Carnet</h2><button class="principal" data-a="fermer">Refermer</button></div>
      <div class="colonnes"><div><h3>À faire</h3><ul class="objectifs">${this.objectifs(e)}</ul>${e.indices.map(e=>`<p class="indice">${n(e.texte)}</p>`).join(``)}</div>
      <div><h3>La photo</h3><div class="photo grande">${this.photo(e)}</div><p class="note">Chaque morceau porte un symbole et un chiffre. Le coffre veut les chiffres, dans le bon ordre.</p></div></div>
      ${e.lus.length?`<h3>Papiers lus</h3><div class="papiers">${e.lus.map(e=>`<article><h4>${n(e.titre)}</h4><p>${n(e.texte)}</p></article>`).join(``)}</div>`:`<p class="note">Aucun papier lu pour l’instant.</p>`}
      ${this.blocJauge}</div>`,{fermer:t})}objectifs(e){return e.casseTetes[`coffre-fort`].resolu?`<li>Sortir par la porte d’entrée</li>`:e.actifs.map(t=>`<li class="${e.casseTetes[t].resolu?`fait`:``}">${nn[t].objectif}</li>`).join(``)}photo(e){return e.casseTetes[`coffre-fort`].fragments.map(t=>e.casseTetes[t.casseTete].resolu?`<span>${(e=>`${ye[e].signe}︎`)(t.symbole)} <b>${t.chiffre}</b></span>`:`<span class="vide">?</span>`).join(``)}document(e,t,n){this.ouvrir(`<div class="papier"><h2></h2><p></p><button class="principal" data-a="fermer">Reposer</button></div>`,{fermer:n}),this.$(`.papier h2`).textContent=e,this.$(`.papier p`).textContent=t}fin(e,t,n,r){let i=e.fin===`gagne`,a=Math.floor(e.temps/60),o=String(Math.floor(e.temps%60)).padStart(2,`0`),s=e.actifs.map(t=>`${nn[t].nom} : ${e.casseTetes[t].resolu?`résolu`:`non résolu`}, ${e.casseTetes[t].erreurs} erreur${e.casseTetes[t].erreurs>1?`s`:``}`);this.ouvrir(`<div class="panneau"><h1>${i?`Te voilà dehors`:`Il te garde ici`}</h1>
      <p>${i?`Sur la photo, la famille pose devant la maison. Un homme en imperméable se tient derrière elle. Personne ne semble l’avoir remarqué.`:`La porte se referme. Demain, quelqu’un d’autre viendra visiter la maison.`}</p>
      <p>Durée : ${a} min ${o} s, partie ${pn[e.options.duree][0].toLowerCase()}, difficulté ${mn[e.options.difficulte][0].toLowerCase()}<br>${s.join(`<br>`)}<br><small>Partie n° ${t}</small></p>
      <div class="boutons"><button class="principal" data-a="rejouer">Nouvelle partie</button><button data-a="meme">Rejouer la même</button></div></div>`,{rejouer:n,meme:r},!0)}message(e,t=3.2){let n=this.$(`#message`);n.textContent=e,n.style.opacity=`1`,this.finMessage=t}replique(e){let t=this.$(`#replique`);t.textContent=`« ${e} »`,t.style.opacity=`1`,this.finReplique=5}astuce(e){this.astuces.push(e)}gain(e,t){if(e<.5)return;let n=document.createElement(`div`);n.textContent=`+${Math.round(e)}  ${t}`,n.addEventListener(`animationend`,()=>n.remove());let r=this.$(`#gains`);for(r.append(n);r.childElementCount>3;)r.firstElementChild.remove()}noir(e){this.$(`#noir`).style.opacity=String(e)}invite(e,t=``,n=0){let r=this.$(`#invite`);if(r.hidden=e===null,this.$(`#viseur`).classList.toggle(`actif`,e!==null),e===null)return;_n(r,`<span>${e}</span>${t?`<small>${t}</small>`:``}${n>0?`<div class="barre"><i></i></div>`:``}`);let i=r.querySelector(`i`);i&&(i.style.transform=`scaleX(${n})`)}aide(e){let t=this.$(`#aide`);t.hidden=e===null,e!==null&&_n(t,`${e}<small><kbd>Échap</kbd> ou <kbd>E</kbd> pour quitter</small>`),this.$(`#viseur`).hidden=e!==null}infobulle(e,t=0,n=0){let r=this.$(`#infobulle`);r.hidden=!e,e&&(r.textContent=e,r.style.left=`${t}px`,r.style.top=`${n}px`)}perf(e){let t=this.$(`#perf`);t.hidden=e===null,e!==null&&(t.textContent=e)}maj(e,t,n,r,i){if(this.$(`#hud`).hidden=!n,this.$(`#fentes`).hidden=!n||t.etat!==`cache`,this.$(`#blesse`).hidden=!n||t.captures===0,(this.finMessage-=r)<=0&&(this.$(`#message`).style.opacity=`0`),(this.finReplique-=r)<=0&&(this.$(`#replique`).style.opacity=`0`),(this.finAstuce-=r)<=0){let e=this.$(`#astuce`);e.style.opacity=`0`,this.astuces.length&&this.finAstuce<-.8&&(e.innerHTML=this.astuces.shift(),e.style.opacity=`1`,this.finAstuce=7)}let a=e.jauge.valeur,o=d(e.mechant),s=o?`attaque`:a>=dn.menace?`menace`:a>=dn.enquete?`enquete`:`rode`,c={attaque:e.mechant.phase===`avertissement`?`Il arrive, cache-toi !`:`Il te poursuit`,menace:`Il est tout proche`,enquete:`Il écoute aux fenêtres`,rode:`Il rôde dehors`},l=this.$(`#jauge`);l.className!==s&&(l.className=s),_n(this.$(`#jauge .titre span`),`Ce qu’il entend <em>${c[s]}</em>`),_n(this.$(`#jauge .causes`),this.causes(e,a,r)),_n(this.$(`#jauge .titre b`),o?`${Math.ceil(e.mechant.phase===`avertissement`?N.mechant.avertissement-e.mechant.temps:N.mechant.poursuite-e.mechant.temps)} s`:`${Math.floor(a)}`),this.$(`#jauge .niveau`).style.transform=`scaleX(${a/N.jauge.max})`;let u=o?.75:Math.max(0,(a-dn.menace)/45),f=this.options.flashsReduits?.8:.72+.28*Math.sin(i*(o?8:4));this.$(`#danger`).style.opacity=n?String(u*f):`0`;let p=this.$(`#souffle`);p.hidden=t.endurance>=N.joueur.endurance,p.style.transform=`scaleX(${t.endurance/N.joueur.endurance})`,p.style.background=t.essouffle?`#b3271c`:``;let m=e.casseTetes;_n(this.$(`#carnet ul`),this.objectifs(e)),_n(this.$(`#carnet .photo`),m[`coffre-fort`].resolu?``:this.photo(e)),_n(this.$(`#carnet .indices`),e.indices.map(e=>e.texte).join(`<br>`)),_n(this.$(`#poches`),[...new Set(t.inventaire)].map(e=>{let[n,r]=e.split(`:`),i=t.inventaire.filter(t=>t===e).length;return`<span>${{touche:`Touche « ${L[Number(r)]} »`,disjoncteur:`Disjoncteur ${m.tableau.valeurs[Number(r)]} A`,chaussons:`Chaussons`,minuteur:`<kbd>G</kbd> Minuteur${i>1?` ×${i}`:``}`}[n]}</span>`}).join(``))}causes(e,t,n){return this.baisse=t<this.valeur-1e-6?.5:this.baisse-n,this.valeur=t,d(e.mechant)?``:e.jauge.repit>0?`<span class="bas">Il s’éloigne, répit de ${Math.ceil(e.jauge.repit)} s</span>`:e.hausses.length?e.hausses.map(e=>`<span class="haut">▲ ${e.cause}</span>`).join(``):this.baisse>0?`<span class="bas">▼ Silence, son attention retombe</span>`:``}},yn=(e,t)=>e.monde.carte.stations.find(e=>e.id===t).pos,bn={fenetre:{poids:5,duree:5,des:0,lieu:e=>{let t=e.monde.carte.fenetres.filter(t=>t.piece===e.piece&&i(t.dehors,e.j.pos)>2.5);return t.length&&e.e.mechant.phase===`rode`?{pos:e.h.choix(t).dehors}:null},sons:[{a:.4,nom:`ongle-vitre`}]},couloir:{poids:5,duree:9,des:.15,lieu:e=>{if(e.piece!==`couloir`)return null;let t=e.monde.carte.pieces.find(e=>e.id===`couloir`);return{pos:{x:e.j.pos.x>0?t.x0+.7:t.x1-.7,z:(t.z0+t.z1)/2},piece:`couloir`}},sons:[{a:0,nom:`souffle-long`}],fin:(e,t)=>i(e.j.pos,t.pos)<6||e.piece!==`couloir`},ampoule:{poids:4,duree:9,des:0,lieu:e=>e.e.courant&&e.piece?{pos:e.j.pos,piece:e.piece}:null,sons:[{a:0,nom:`ampoule`},{a:8.6,nom:`ampoule`}]},coupure:{poids:2,duree:5,des:.45,lieu:e=>e.e.courant?{pos:e.j.pos}:null,sons:[{a:0,nom:`coupure`}]},meuble:{poids:4,duree:1,des:0,lieu:e=>{let t=e.monde.carte.fouillables.filter(t=>t.piece===e.piece&&t.battant&&!e.e.ouverts.includes(t.id)&&!e.e.entrouverts.includes(t.id)&&i(t.pos,e.j.pos)>1.8);if(!t.length)return null;let n=e.h.choix(t);return e.e.entrouverts.push(n.id),{pos:n.pos}},sons:[{a:0,nom:`grincement`}]},piano:{poids:3,duree:4,des:0,lieu:e=>e.piece===`salon`?null:{pos:yn(e,`piano`)},sons:[{a:0,nom:`piano`,note:4},{a:.9,nom:`piano`,note:3},{a:2.3,nom:`piano`,note:0}]},chute:{poids:4,duree:1,des:0,lieu:e=>{let t=e.monde.carte.pieces.filter(t=>t.id!==e.piece),n=e.h.choix(t);return{pos:{x:(n.x0+n.x1)/2,z:(n.z0+n.z1)/2}}},sons:[{a:0,nom:`chute`}]},plafond:{poids:4,duree:5,des:0,lieu:e=>({pos:{x:e.j.pos.x+1,z:e.j.pos.z-1}}),sons:[0,.8,1.6,2.5,3.6].map(e=>({a:e,nom:`pas-plafond`}))},tricycle:{poids:3,duree:8,des:.25,lieu:e=>[`couloir`,`entree`,`enfant`].includes(e.piece??``)?{pos:{x:0,z:1.1},piece:`couloir`}:null,sons:[0,1.1,2.3,3.4,4.8,6.2].map(e=>({a:e,nom:`tricycle`}))},telephone:{poids:4,duree:15,des:0,lieu:e=>({pos:e.monde.carte.telephone}),sons:[0,3,6,9,12].map(e=>({a:e,nom:`telephone`}))},tele:{poids:3,duree:1.4,des:.2,lieu:e=>e.piece===`salon`&&e.e.courant&&e.e.casseTetes[`reveil-tele`].tele===`eteinte`&&e.j.etat!==`casse-tete`?{pos:yn(e,`tele`)}:null,sons:[{a:0,nom:`tele-allume`},{a:1.2,nom:`tele-stop`}]},chuchotement:{poids:3,duree:3,des:.3,lieu:e=>({pos:{x:e.j.pos.x+.4,z:e.j.pos.z+.3}}),sons:[{a:0,nom:`chuchotement`}]},carillon:{poids:2,duree:7,des:.1,lieu:e=>({pos:yn(e,`horloge`)}),sons:[0,2.1,4.2].map(e=>({a:e,nom:`carillon-loin`}))},portrait:{poids:2,duree:1,des:0,lieu:e=>e.piece!==`couloir`&&e.piece!==`entree`?(e.e.frayeurs.portraitRetourne=!e.e.frayeurs.portraitRetourne,{pos:e.j.pos}):null},miroir:{poids:3,duree:1,des:.2,lieu:e=>e.piece!==`bains`&&!e.e.frayeurs.miroirEcrit?(e.e.frayeurs.miroirEcrit=!0,{pos:e.j.pos}):null}},xn=e=>bn[e];function Sn(e,t,n,r,i){let a={e,monde:t,h:n,j:r,piece:t.pieceDe(r.pos)},o=xn(i).lieu(a);return o?(e.frayeurs.actives.push({type:i,temps:0,duree:xn(i).duree,pos:{x:o.pos.x,z:o.pos.z},piece:o.piece??null}),e.frayeurs.recentes=[i,...e.frayeurs.recentes].slice(0,4),!0):!1}var Cn=class{etat;constructor(e){this.etat=e}suivant(){this.etat=this.etat+0x6d2b79f5|0;let e=this.etat;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}reel(e,t){return e+this.suivant()*(t-e)}entier(e,t){return Math.floor(this.reel(e,t+1))}choix(e){return e[this.entier(0,e.length-1)]}melange(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=this.entier(0,e);[t[e],t[n]]=[t[n],t[e]]}return t}},wn=N.jauge,Tn=(e=1)=>({valeur:0,plancher:0,facteur:e,calme:0,repit:0,recents:{},cacheUtilisee:{}});function En(e,t){if(t<=0||(e.calme=0,e.repit>0))return 0;let n=e.valeur;return e.valeur=Math.min(wn.max,n+t*e.facteur),e.valeur-n}function er(e,t){return En(e,wn.erreurs[Math.min(t,wn.erreurs.length)-1])}var tr=N.mechant,nr=N.jauge.paliers,rr=(e,t)=>e.reduce((e,n)=>i(n,t)<i(e,t)?n:e);function ir(e,t,n,r,a){e.recalcul-=a,(e.recalcul<=0||!e.chemin.length&&i(e.pos,n)>.4)&&(e.chemin=t.chemin(e.pos,n),e.recalcul=.3);let o=r*a,s={...e.pos};for(;o>0&&e.chemin.length;){let t=e.chemin[0],n=i(e.pos,t);n<=o?(e.pos={...t},e.chemin.shift(),o-=n):(e.pos.x+=(t.x-e.pos.x)/n*o,e.pos.z+=(t.z-e.pos.z)/n*o,o=0)}let c=i(s,e.pos);e.vitesse=c/a,c>1e-4&&(e.angle=Math.atan2(e.pos.x-s.x,e.pos.z-s.z))}function ar(e,t){e.vitesse=0,e.angle=Math.atan2(t.x-e.pos.x,t.z-e.pos.z)}function or(e,t){e.phase=t,e.temps=0,e.chemin=[],e.recalcul=0}var sr=e=>Object.values(e.joueurs).filter(e=>e.etat!==`inconscient`);function cr(e,t,n,r){let a=i(e.pos,n);if(a>=tr.vue)return!1;if(a>1.2){let t=Math.atan2(n.x-e.pos.x,n.z-e.pos.z)-e.angle;if(Math.cos(t)<Math.cos(tr.champ/360*Math.PI))return!1}return t.voit(e.pos,n,r?.7:1.5)}var lr=N.joueur,ur={disjoncteur:`le disjoncteur`,touche:`la touche de piano`,chaussons:`les chaussons`,minuteur:`le minuteur`},dr=[`chaussons`,`minuteur`,`minuteur`],fr=e=>ur[e.split(`:`)[0]],pr=class{graine;carte;options;etat;monde;hasard;evenements=[];constructor(e,t,n={duree:`normale`,difficulte:`normale`},r=[`local`]){this.graine=e,this.carte=t,this.options=n,this.hasard=new Cn(e),this.monde=new s(t);let i=this.hasard,{niveau:a,bruit:o}=N.difficultes[n.difficulte],c=[...an,...i.melange(on).slice(0,N.durees[n.duree])],l=Object.fromEntries(rn.map(e=>[e,nn[e].creer(i,a,c)])),u=[...c,`coffre-fort`];this.etat={options:n,temps:0,joueurs:Object.fromEntries(r.map(e=>[e,this.creerJoueur(e)])),jauge:Tn(o),mechant:(e=>({phase:`rode`,pos:{...e},angle:0,vitesse:0,temps:0,forme:`porte`,entree:null,cible:null,dernierVu:{...e},sansVoir:0,chemin:[],recalcul:0,etapeRonde:0}))(t.ronde[0]),casseTetes:l,actifs:u,contenu:this.cacherObjets(l,u),ouverts:[],entrouverts:[],papiers:this.poserPapiers(u),lus:[],hausses:[],frayeurs:(e=>({dans:e.reel(N.frayeurs.premiere[0],N.frayeurs.premiere[1]),actives:[],recentes:[],portraitRetourne:!1,miroirEcrit:!1}))(i),minuteur:null,courant:!1,sansProgres:0,dernierRate:null,dernierBruit:{...t.depart},indices:[],fin:null}}creerJoueur(e){return{id:e,pos:{...this.carte.depart},etat:`libre`,lieu:null,intention:{x:0,z:0,courir:!1,baisse:!1},court:!1,baisse:!1,endurance:lr.endurance,essouffle:!1,captures:0,inventaire:[],fouille:null,reveilDans:0,vuSeCacher:!1}}cacherObjets(e,t){let n=Object.fromEntries(this.carte.fouillables.map(e=>[e.id,null])),r=(e,t)=>{let r=this.carte.fouillables.filter(e=>(!t||t.includes(e.piece))&&!n[e.id]);n[this.hasard.choix(r).id]=e};for(let n of t)for(let{objet:t,pieces:i}of this.module(n).objets?.(e[n])??[])r(t,i);for(let e of dr)r(e,null);return n}poserPapiers(e){let t={},n=this.carte.emplacementsPapiers;for(let r of e)for(let e of this.module(r).documents??[]){let r=n.flatMap((n,r)=>e.pieces.includes(n.piece)&&!Object.values(t).includes(r)?[r]:[]);t[e.id]=this.hasard.choix(r)}return t}module(e){return nn[e]}positionStation(e){return e===`reveil`?this.carte.emplacementsReveil[this.etat.casseTetes[`reveil-tele`].emplacement%this.carte.emplacementsReveil.length]:this.carte.stations.find(t=>t.id===e).pos}get avancement(){let{actifs:e,casseTetes:t}=this.etat,n=e.filter(e=>t[e].resolu).length;return{resolus:n,total:e.length,part:n/e.length}}relever(){let e=this.evenements;return this.evenements=[],e}annoncer(...e){this.evenements.push(...e)}agir(e,t){let n=this.etat.joueurs[e];if(n&&!this.etat.fin&&n.etat!==`inconscient`)switch(t.type){case`bouger`:{let e=Math.max(1,Math.hypot(t.x,t.z));if(!Number.isFinite(e))return;n.intention={x:t.x/e,z:t.z/e,courir:t.courir,baisse:t.baisse};return}case`interagir`:return this.interagir(n,t.cible);case`fouiller`:return this.fouiller(n,t.cible,t.lent);case`arreter-fouille`:n.fouille=null;return;case`prendre`:return this.prendre(n,t.cible);case`utiliser`:return this.utiliser(n);case`quitter`:return this.quitter(n);case`casse-tete`:{let e=this.carte.stations.find(e=>e.id===n.lieu);return n.etat!==`casse-tete`||e?.casseTete!==t.id?void 0:this.geste(t.id,t.geste,n)}}}aPortee(e,t){return e.etat===`libre`&&i(e.pos,t)<=lr.portee}quitter(e){e.etat===`cache`&&(e.pos={...this.carte.cachettes.find(t=>t.id===e.lieu).devant}),(e.etat===`casse-tete`||e.etat===`cache`)&&(e.etat=`libre`,e.lieu=null,e.vuSeCacher=!1)}interagir(e,t){let{carte:n,etat:r}=this;if(t===n.sortie.id){if(!this.aPortee(e,n.sortie.pos))return;if(r.casseTetes[`coffre-fort`].resolu)return this.finir(`gagne`);this.annoncer({type:`son`,nom:`porte-fermee`,pos:n.sortie.pos}),this.annoncer({type:`message`,texte:`Verrouillée. La clé doit être dans le coffre-fort du bureau.`,joueur:e.id});return}if(t===`telephone`)return this.repondre(e);if(t.startsWith(`papier:`))return this.lire(e,t.slice(7));let i=n.examens.find(e=>e.id===t);if(i){this.aPortee(e,i.pos)&&this.annoncer({type:`message`,texte:this.hasard.choix(i.textes),joueur:e.id});return}let a=n.cachettes.find(e=>e.id===t);if(a){if(!this.aPortee(e,a.pos))return;let n=r.mechant;e.vuSeCacher=n.phase===`poursuite`&&cr(n,this.monde,e.pos,e.baisse),e.etat=`cache`,e.lieu=t,e.fouille=null,e.court=!1,this.annoncer({type:`son`,nom:`armoire`,pos:a.pos});return}let o=n.stations.find(e=>e.id===t);o&&r.actifs.includes(o.casseTete)&&this.aPortee(e,this.positionStation(t))&&(this.entamer(o.casseTete),o.vue?(e.etat=`casse-tete`,e.lieu=t,e.pos={...o.vue.debout},e.fouille=null,e.court=!1):t===`reveil`&&this.geste(`reveil-tele`,{type:`arreter-reveil`},e))}entamer(e){let{etat:t}=this,n=t.casseTetes[e];if(n.entame)return;let r=this.module(e);if(r.evolutif){let{niveau:e}=N.difficultes[t.options.difficulte],i=Math.max(1,Math.min(N.niveauMax,e-1+Math.floor(this.avancement.resolus/N.resolusParNiveau)));i!==n.niveau&&Object.assign(n,r.creer(this.hasard,i,[]))}n.entame=!0}positionPapier(e){return this.carte.emplacementsPapiers[this.etat.papiers[e]]}lire(e,t){if(!(t in this.etat.papiers)||!this.aPortee(e,this.positionPapier(t)))return;let n=this.etat.actifs.find(e=>this.module(e).documents?.some(e=>e.id===t));this.entamer(n);let{titre:r,texte:i}=this.module(n).lire(this.etat.casseTetes[n],t);this.etat.lus.some(e=>e.id===t)||(this.etat.lus.push({id:t,titre:r,texte:i}),this.progres(n)),this.annoncer({type:`son`,nom:`papier`,pos:this.positionPapier(t)},{type:`document`,titre:r,texte:i,joueur:e.id})}repondre(e){if(!this.aPortee(e,this.carte.telephone))return;let{frayeurs:t,actifs:n,casseTetes:r,courant:i}=this.etat,a=t.actives.find(e=>e.type===`telephone`);if(!a)return this.annoncer({type:`message`,texte:`Pas de tonalité. Et pourtant, quelqu’un respire.`,joueur:e.id});t.actives=t.actives.filter(e=>e!==a);let o=n.filter(e=>!r[e].resolu),s=i?o.find(e=>r[e].entame&&e!==`coffre-fort`)??o[0]:`tableau`;this.annoncer({type:`son`,nom:`decrocher`,pos:this.carte.telephone},{type:`telephone`,texte:this.conseil(s)})}conseil(e){return this.module(e).conseil(this.etat.casseTetes[e],this.contexte())}prendre(e,t){let n=this.carte.fouillables.find(e=>e.id===t),r=this.etat.contenu[t];if(!n||!r||!this.etat.ouverts.includes(t)||!this.aPortee(e,n.pos))return;this.etat.contenu[t]=null,e.inventaire.push(r),this.progres(null),this.annoncer({type:`objet`,objet:r,joueur:e.id},{type:`son`,nom:`prendre`,pos:n.pos});let i=r===`chaussons`?` Courir fera bien moins de bruit.`:r===`minuteur`?` Pose-le avec G : il sonnera, et l’attirera loin de toi.`:``;this.annoncer({type:`message`,texte:`Tu prends ${fr(r)}.${i}`,joueur:e.id})}utiliser(e){let t=e.inventaire.indexOf(`minuteur`);t<0||this.etat.minuteur||e.etat!==`libre`||(e.inventaire.splice(t,1),this.etat.minuteur={pos:{...e.pos},dans:N.minuteur.delai,reste:N.minuteur.duree},this.annoncer({type:`son`,nom:`minuteur-pose`,pos:e.pos},{type:`message`,texte:`Le minuteur tourne. Éloigne-toi.`,joueur:e.id}))}fouiller(e,t,n){let r=this.carte.fouillables.find(e=>e.id===t);r&&this.aPortee(e,r.pos)&&!this.etat.ouverts.includes(t)&&(n?e.fouille?.cible!==t&&(e.fouille={cible:t,temps:0}):this.ouvrir(e,t,!1))}ouvrir(e,t,n){let r=this.carte.fouillables.find(e=>e.id===t);e.fouille=null,this.etat.ouverts.push(t);let i=r.bruit??(n?0:N.bruits.fouille);i&&this.bruit(t,i,r.pos,n?`Fouille bruyante`:`Fouille trop rapide`),this.annoncer({type:`son`,nom:t===`chasse`?`chasse`:t===`evier`?`evier`:n?`ouvrir-doux`:r.battant?`ouvrir-porte`:`ouvrir-tiroir`,pos:r.pos});let a=this.etat.contenu[t];this.annoncer({type:`message`,texte:a?`Il y a quelque chose à prendre.`:`Rien d’utile ici.`,joueur:e.id}),a&&this.annoncer({type:`son`,nom:`trouver`,pos:r.pos})}contexte(e){return{hasard:this.hasard,courant:this.etat.courant,possede:t=>e?.inventaire.includes(t)??!1,resolu:e=>this.etat.casseTetes[e].resolu}}geste(e,t,n){this.appliquer(e,this.module(e).agir(this.etat.casseTetes[e],t,this.contexte(n)),n)}appliquer(e,t,n){let{etat:r}=this,i=r.casseTetes[e],a=t=>this.positionStation(t??this.carte.stations.find(t=>t.casseTete===e).id),o=[];for(let s of t)switch(s.type){case`erreur`:i.erreurs++,r.dernierRate=e,r.dernierBruit={...n?.pos??a()},this.annoncer({type:`jauge`,points:er(r.jauge,i.erreurs),cause:`Erreur : ${this.module(e).nom.toLowerCase()}`}),this.annoncer({type:`erreur`,id:e});break;case`progres`:this.progres(e);break;case`resolu`:this.resoudre(e);break;case`courant`:r.courant=!0,this.annoncer({type:`courant`});break;case`bruit`:this.bruit(s.source,s.points,a(),s.cause);break;case`bruit-continu`:o.push({cause:s.cause,parSeconde:s.parSeconde}),r.dernierBruit={x:a(s.station).x,z:a(s.station).z};break;case`son`:this.annoncer({type:`son`,nom:s.nom,pos:a(s.station),...s.note===void 0?{}:{note:s.note}});break;case`message`:this.annoncer({type:`message`,texte:s.texte,...n?{joueur:n.id}:{}});break;case`indice`:r.indices.some(e=>e.id===s.id)||r.indices.push({id:s.id,texte:s.texte});break;case`consomme`:n&&(n.inventaire=n.inventaire.filter(e=>e!==s.objet))}return o}progres(e){this.etat.sansProgres=0,this.annoncer({type:`progres`,id:e})}resoudre(e){let{etat:t}=this;t.casseTetes[e].resolu=!0;for(let n of Object.values(t.joueurs))n.etat===`casse-tete`&&this.carte.stations.find(e=>e.id===n.lieu)?.casseTete===e&&this.quitter(n);this.progres(e),function(e,t){e.plancher=wn.plancherFinal*t,e.valeur=Math.max(e.plancher,e.valeur+wn.casseTeteResolu),e.cacheUtilisee={}}(t.jauge,this.avancement.part),t.dernierRate===e&&(t.dernierRate=null),this.annoncer({type:`resolu`,id:e}),d(t.mechant)&&this.terminerAttaque()}bruit(e,t,n,r){let i=function(e,t,n){return(e.recents[t]??0)>0?null:(e.recents[t]=wn.delaiMemeBruit,En(e,n))}(this.etat.jauge,e,t);i!==null&&(this.etat.dernierBruit={x:n.x,z:n.z},this.annoncer({type:`jauge`,points:i,cause:r}))}terminerAttaque(e=!0){let{etat:t}=this;(function(e){or(e,`retrait`)})(t.mechant),function(e){e.valeur=Math.max(e.plancher,wn.apresAttaque),e.repit=wn.repit,e.calme=0}(t.jauge),t.dernierRate=null,t.sansProgres=0;for(let e of t.actifs)this.module(e).apresAttaque?.(t.casseTetes[e]);e&&this.annoncer({type:`attaque`,etape:`evitee`,forme:t.mechant.forme})}capturer(e){e.captures++,e.etat=`inconscient`,e.lieu=null,e.fouille=null,e.court=!1,e.vuSeCacher=!1,e.reveilDans=lr.inconscience,this.annoncer({type:`capture`,joueur:e.id}),this.terminerAttaque(!1),Object.values(this.etat.joueurs).every(e=>e.captures>=N.difficultes[this.etat.options.difficulte].captures)&&this.finir(`perdu`)}finir(e){this.etat.fin=e,this.annoncer({type:`fin`,resultat:e})}tic(e=1/N.ticsParSeconde){let{etat:t}=this;if(t.fin)return;t.temps+=e;let n=Object.values(t.joueurs),r=[];for(let i of n)if(this.ticJoueur(i,e),i.court){let e=i.inventaire.includes(`chaussons`);r.push({cause:`Tu cours`,parSeconde:N.jauge.courseParSeconde*(e?lr.chaussons:1)}),e||(t.dernierBruit={...i.pos})}for(let i of t.actifs){let a=t.casseTetes[i],o=this.module(i);r.push(...this.appliquer(i,o.tic?.(a,e,this.contexte())??[]));let s=n.find(e=>e.etat===`casse-tete`&&this.carte.stations.find(t=>t.id===e.lieu)?.casseTete===i);s&&!a.resolu&&(a.temps+=e,o.seuilLenteur!==null&&a.temps>o.seuilLenteur&&(r.push({cause:`Tu traînes sur ce casse-tête`,parSeconde:N.jauge.lenteurParSeconde}),t.dernierBruit={...s.pos}))}this.ticMinuteur(e);let a=d(t.mechant),o=n.every(e=>e.etat===`inconscient`);!a&&!o&&(t.sansProgres+=e,t.sansProgres>N.jauge.sansProgresDelai&&r.push({cause:`Aucun progrès depuis un moment`,parSeconde:N.jauge.sansProgresParSeconde}),function(e,t,n){for(let n of Object.keys(e.recents))e.recents[n]-=t,e.recents[n]<=0&&delete e.recents[n];if(e.repit>0){e.repit=Math.max(0,e.repit-t);return}if(n.hausse>0){En(e,n.hausse*t);return}if(e.calme+=t,n.occupe)return;let r=0;if(n.cachette){let i=e.cacheUtilisee[n.cachette]??0;i<wn.cacheDureeMax&&(e.cacheUtilisee[n.cachette]=i+t,r=wn.descenteCacheParSeconde)}else e.calme>=wn.calmeDelai&&(r=wn.descenteParSeconde);e.valeur=Math.max(Math.min(e.valeur,e.plancher),e.valeur-r*t)}(t.jauge,e,{hausse:r.reduce((e,t)=>e+t.parSeconde,0),occupe:n.some(e=>e.etat===`casse-tete`),cachette:n.find(e=>e.etat===`cache`)?.lieu??null}),t.jauge.valeur>=wn.max&&(function(e,t){let n=e.mechant,r=sr(e);n.forme=e.dernierRate?u[e.dernierRate]:`porte`;let a=r.reduce((t,n)=>i(n.pos,e.dernierBruit)<i(t.pos,e.dernierBruit)?n:t),o=e=>r.every(n=>i(n.pos,e)>=4&&(t.pieceDe(n.pos)!==t.pieceDe(e)||i(n.pos,e)>=tr.distanceApparition)),s=t.carte.entrees.filter(e=>o(e.dedans)).sort((e,t)=>i(e.dedans,a.pos)-i(t.dedans,a.pos)),c=t.carte.stations.find(e=>e.id===`tele`).vue.debout,l=n.forme===`porte`?s.find(e=>e.id===`porte-entree`):void 0,d;n.forme===`ecran`&&o(c)?d=c:(l??=s[0],d=l.dedans),or(n,`avertissement`),n.entree=l?.id??null,n.pos={...d},n.cible=a.id,n.dernierVu={...e.dernierBruit},n.sansVoir=0,ar(n,a.pos)}(t,this.monde),this.annoncer({type:`attaque`,etape:`avertissement`,forme:t.mechant.forme}))),t.hausses=a||o||t.jauge.repit>0?[]:r.map(e=>({...e,parSeconde:e.parSeconde*t.jauge.facteur}));let s=!a&&!o&&[`rode`,`enquete`].includes(t.mechant.phase)&&t.jauge.repit<=0;if(this.annoncer(...function(e,t,n,r,i,a){let o=e.frayeurs,s=[],c=Object.values(e.joueurs).filter(e=>e.etat!==`inconscient`);if(!c.length||(o.actives=o.actives.filter(i=>{let{sons:a,fin:o}=xn(i.type);for(let e of a??[])e.a>=i.temps&&e.a<i.temps+r&&s.push({type:`son`,nom:e.nom,pos:i.pos,...e.note===void 0?{}:{note:e.note}});i.temps+=r;let l={e,monde:t,h:n,j:c[0],piece:t.pieceDe(c[0].pos)};return i.temps<i.duree&&!o?.(l,i)}),!a)||(o.dans-=r)>0)return s;let l=n.choix(c),u=Object.keys(bn).filter(e=>xn(e).des<=i&&!o.recentes.includes(e));for(;u.length;){let r=n.reel(0,u.reduce((e,t)=>e+xn(t).poids,0)),i=Math.max(0,u.findIndex(e=>(r-=xn(e).poids)<=0)),a=u.splice(i,1)[0];if(Sn(e,t,n,l,a)){s.push({type:`frayeur`,nom:a});break}}let[d,f]=i>.6?N.frayeurs.ecartFin:N.frayeurs.ecart;return o.dans=n.reel(d,f),s}(t,this.monde,this.hasard,e,this.avancement.part,s)),o&&![`retrait`,`rode`].includes(t.mechant.phase))return;let c=function(e,t,n,r){let a=e.mechant,{carte:o}=t;switch(a.temps+=r,a.phase){case`rode`:case`enquete`:case`menace`:{let n=e.jauge.valeur,s=n>=nr.menace?`menace`:n>=nr.enquete?`enquete`:`rode`;if(s!==a.phase&&or(a,s),a.phase===`rode`){let e=o.ronde[a.etapeRonde];return i(a.pos,e)<.5&&(a.etapeRonde=(a.etapeRonde+1)%o.ronde.length),ir(a,t,e,tr.vitesseRode,r),null}let c=rr(a.phase===`enquete`?o.fenetres.map(e=>e.dehors):o.entrees.map(e=>e.dehors),e.dernierBruit);return i(a.pos,c)>.4?ir(a,t,c,tr.vitesseEnquete,r):ar(a,rr(sr(e).map(e=>e.pos),a.pos)),null}case`avertissement`:return ar(a,e.joueurs[a.cible].pos),a.temps<tr.avertissement?null:(or(a,`poursuite`),{type:`poursuite`});case`poursuite`:{if(a.temps>=tr.poursuite)return{type:`evitee`};let s=sr(e),c=s.filter(e=>e.etat!==`cache`&&cr(a,t,e.pos,e.baisse));if(c.length){let e=c.reduce((e,t)=>i(t.pos,a.pos)<i(e.pos,a.pos)?t:e);if(a.cible=e.id,a.dernierVu={...e.pos},a.sansVoir=0,i(e.pos,a.pos)<tr.distanceCapture)return{type:`capture`,joueur:e}}else{a.sansVoir+=r;let t=s.find(e=>e.court&&i(e.pos,a.pos)<tr.ouieCourse);t?a.dernierVu={...t.pos}:e.minuteur&&e.minuteur.dans<=0&&(a.dernierVu={...e.minuteur.pos})}let l=s.find(e=>e.etat===`cache`&&e.vuSeCacher);if(l&&!c.length){let e=o.cachettes.find(e=>e.id===l.lieu).devant;if(i(a.pos,e)<.5)return{type:`capture`,joueur:l};a.dernierVu={...e}}else if(s.every(e=>e.etat===`cache`)&&a.sansVoir>=tr.abandonCache)return{type:`evitee`};if(!c.length&&!l&&!(e.minuteur&&e.minuteur.dans<=0)&&i(a.pos,a.dernierVu)<.6){let e=n.choix(o.pieces);a.dernierVu={x:n.reel(e.x0+.6,e.x1-.6),z:n.reel(e.z0+.6,e.z1-.6)},a.chemin=[]}return ir(a,t,a.dernierVu,c.length?tr.vitessePoursuite:tr.vitesseRecherche,r),null}case`retrait`:{let e=rr(o.entrees.map(e=>e.dehors),a.pos);return i(a.pos,e)<.4||a.temps>8?(a.pos={...e},a.entree=null,or(a,`rode`)):ir(a,t,e,tr.vitessePoursuite,r),null}}}(t,this.monde,this.hasard,e);c?.type===`poursuite`?this.annoncer({type:`attaque`,etape:`poursuite`,forme:t.mechant.forme}):c?.type===`evitee`?this.terminerAttaque():c?.type===`capture`&&this.capturer(c.joueur)}ticMinuteur(e){let t=this.etat.minuteur;t&&(t.dans>0?(t.dans-=e)<=0&&function(e,t){e.valeur=Math.max(Math.min(e.valeur,e.plancher),e.valeur+t)}(this.etat.jauge,d(this.etat.mechant)?0:N.minuteur.detourne):(t.reste-=e)<=0&&(this.etat.minuteur=null))}ticJoueur(e,t){if(e.court=!1,e.etat===`inconscient`){e.reveilDans-=t,e.reveilDans<=0&&(e.etat=`libre`,e.pos={...this.carte.reveilBlesse},e.endurance=lr.endurance,this.annoncer({type:`reveil`,joueur:e.id}));return}let{x:n,z:r,courir:i,baisse:a}=e.intention,o=e.etat===`libre`&&(n!==0||r!==0);if(e.baisse=e.etat===`libre`&&a,e.court=o&&i&&!a&&!e.essouffle,e.court?(e.endurance=Math.max(0,e.endurance-t),e.endurance===0&&(e.essouffle=!0)):(e.endurance=Math.min(lr.endurance,e.endurance+t*lr.recuperation),e.endurance>=lr.reprise&&(e.essouffle=!1)),o){let i=(e.baisse?lr.baisse:e.court?lr.course:lr.marche)*t;e.pos=this.monde.deplacer(e.pos,n*i,r*i,lr.rayon)}if(e.fouille){let n=this.carte.fouillables.find(t=>t.id===e.fouille.cible);this.aPortee(e,n.pos)?(e.fouille.temps+=t)>=lr.fouilleLente&&this.ouvrir(e,n.id,!0):e.fouille=null}}},mr=1e3,hr=1001,gr=1002,_r=1003,vr=1004,yr=1005,br=1006,xr=1007,Sr=1008,Cr=1009,wr=1010,Tr=1011,Er=1012,ei=1013,ti=1014,ni=1015,ri=1016,ii=1017,ai=1018,oi=1020,si=35902,ci=35899,li=1021,ui=1022,di=1023,fi=1026,pi=1027,mi=1028,hi=1029,gi=1030,_i=1031,vi=1033,yi=33776,bi=33777,xi=33778,Si=33779,Ci=35840,wi=35841,Ti=35842,Ei=35843,ea=36196,ta=37492,na=37496,ra=37488,ia=37489,aa=37490,oa=37491,sa=37808,ca=37809,la=37810,ua=37811,da=37812,fa=37813,pa=37814,ma=37815,ha=37816,ga=37817,_a=37818,va=37819,ya=37820,ba=37821,xa=36492,Sa=36494,Ca=36495,wa=36283,Ta=36284,Ea=36285,eo=36286,to=2300,no=2301,ro=2302,io=2303,ao=2400,oo=2401,so=2402,co=3200,lo=`srgb`,uo=`srgb-linear`,fo=`linear`,po=`srgb`,mo=7680,ho=35044,go=2e3;function _o(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var vo={};function yo(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function bo(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=bo(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=bo(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function xo(...e){let t=e.join(` `);t in vo||(vo[t]=!0,R(...e))}var So={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Co=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},wo=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),To=Math.PI/180,Eo=180/Math.PI;function es(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(wo[e&255]+wo[e>>8&255]+wo[e>>16&255]+wo[e>>24&255]+`-`+wo[t&255]+wo[t>>8&255]+`-`+wo[t>>16&15|64]+wo[t>>24&255]+`-`+wo[n&63|128]+wo[n>>8&255]+`-`+wo[n>>16&255]+wo[n>>24&255]+wo[r&255]+wo[r>>8&255]+wo[r>>16&255]+wo[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function ts(e,t,n){return(1-n)*e+n*t}function ns(e){return 2**Math.floor(Math.log2(e))}function rs(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function is(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=rs(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function as(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=rs(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},os=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cs.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cs.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ss.copy(this).projectOnVector(e),this.sub(ss)}reflect(e){return this.sub(ss.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ss=new H,cs=new os,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return xo(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ls.makeScale(e,t)),this}rotate(e){return xo(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ls.makeRotation(-e)),this}translate(e,t){return xo(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ls.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ls=new U,us=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ds=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),fs=function(){let e={enabled:!0,workingColorSpace:uo,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ps(e.r),e.g=ps(e.g),e.b=ps(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ms(e.r),e.g=ms(e.g),e.b=ms(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?fo:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[uo]:{primaries:t,whitePoint:r,transfer:fo,toXYZ:us,fromXYZ:ds,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:lo},outputColorSpaceConfig:{drawingBufferColorSpace:lo}},[lo]:{primaries:t,whitePoint:r,transfer:po,toXYZ:us,fromXYZ:ds,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:lo}}}),e}();function ps(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ms(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var hs,gs=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hs===void 0&&(hs=_o(`canvas`)),hs.width=e.width,hs.height=e.height;let t=hs.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=_o(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ps(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ps(t[e]/255)*255):t[e]=ps(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},_s=0,vs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_s++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ys(r[t].image)):e.push(ys(r[t]))}else e=ys(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ys(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?gs.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var bs=0,xs=new H,Ss=class e extends Co{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=hr,i=hr,a=br,o=Sr,s=di,c=Cr,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bs++}),this.uuid=es(),this.name=``,this.source=new vs(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xs).x}get height(){return this.source.getSize(xs).y}get depth(){return this.source.getSize(xs).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mr:e.x-=Math.floor(e.x);break;case hr:e.x=e.x<0?0:1;break;case gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case mr:e.y-=Math.floor(e.y);break;case hr:e.y=e.y<0?0:1;break;case gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ss.DEFAULT_IMAGE=null,Ss.DEFAULT_MAPPING=300,Ss.DEFAULT_ANISOTROPY=1;var Cs=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=B(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ws=class extends Co{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:br,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Cs(0,0,e,t),this.scissorTest=!1,this.viewport=new Cs(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ss({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:br,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new vs(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ts=class extends ws{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Es=class extends Ss{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_r,this.minFilter=_r,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ec=class extends Ss{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_r,this.minFilter=_r,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},tc=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/nc.setFromMatrixColumn(e,0).length(),i=1/nc.setFromMatrixColumn(e,1).length(),a=1/nc.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ic,e,ac)}lookAt(e,t,n){let r=this.elements;return cc.subVectors(e,t),cc.lengthSq()===0&&(cc.z=1),cc.normalize(),oc.crossVectors(n,cc),oc.lengthSq()===0&&(Math.abs(n.z)===1?cc.x+=1e-4:cc.z+=1e-4,cc.normalize(),oc.crossVectors(n,cc)),oc.normalize(),sc.crossVectors(cc,oc),r[0]=oc.x,r[4]=sc.x,r[8]=cc.x,r[1]=oc.y,r[5]=sc.y,r[9]=cc.y,r[2]=oc.z,r[6]=sc.z,r[10]=cc.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=nc.set(r[0],r[1],r[2]).length(),o=nc.set(r[4],r[5],r[6]).length(),s=nc.set(r[8],r[9],r[10]).length();i<0&&(a=-a),rc.copy(this);let c=1/a,l=1/o,u=1/s;return rc.elements[0]*=c,rc.elements[1]*=c,rc.elements[2]*=c,rc.elements[4]*=l,rc.elements[5]*=l,rc.elements[6]*=l,rc.elements[8]*=u,rc.elements[9]*=u,rc.elements[10]*=u,t.setFromRotationMatrix(rc),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=go,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=go,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nc=new H,rc=new tc,ic=new H(0,0,0),ac=new H(1,1,1),oc=new H,sc=new H,cc=new H,lc=new tc,uc=new os,dc=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uc.setFromEuler(this),this.setFromQuaternion(uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dc.DEFAULT_ORDER=`XYZ`;var fc=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},pc=0,mc=new H,hc=new os,gc=new tc,_c=new H,vc=new H,yc=new H,bc=new os,xc=new H(1,0,0),Sc=new H(0,1,0),Cc=new H(0,0,1),wc={type:`added`},Tc={type:`removed`},Ec={type:`childadded`,child:null},el={type:`childremoved`,child:null},tl=!0,nl=!0,rl=class e extends Co{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pc++}),this.uuid=es(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new dc,r=new os,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tc},normalMatrix:{value:new U}}),this.matrix=new tc,this.matrixWorld=new tc,this.matrixAutoUpdate=tl,this.matrixWorldAutoUpdate=nl,this.matrixWorldNeedsUpdate=!1,this.layers=new fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hc.setFromAxisAngle(e,t),this.quaternion.multiply(hc),this}rotateOnWorldAxis(e,t){return hc.setFromAxisAngle(e,t),this.quaternion.premultiply(hc),this}rotateX(e){return this.rotateOnAxis(xc,e)}rotateY(e){return this.rotateOnAxis(Sc,e)}rotateZ(e){return this.rotateOnAxis(Cc,e)}translateOnAxis(e,t){return mc.copy(e).applyQuaternion(this.quaternion),this.position.add(mc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xc,e)}translateY(e){return this.translateOnAxis(Sc,e)}translateZ(e){return this.translateOnAxis(Cc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gc.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_c.copy(e):_c.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gc.lookAt(vc,_c,this.up):gc.lookAt(_c,vc,this.up),this.quaternion.setFromRotationMatrix(gc),r&&(gc.extractRotation(r.matrixWorld),hc.setFromRotationMatrix(gc),this.quaternion.premultiply(hc.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wc),Ec.child=e,this.dispatchEvent(Ec),Ec.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tc),el.child=e,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gc.multiply(e.parent.matrixWorld)),e.applyMatrix4(gc),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wc),Ec.child=e,this.dispatchEvent(Ec),Ec.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vc,e,yc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vc,bc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xo(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),tl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xo(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),tl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xo(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),nl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xo(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),nl=e}};rl.DEFAULT_UP=new H(0,1,0);var W=class extends rl{constructor(){super(),this.isGroup=!0,this.type=`Group`}},il={type:`move`},al=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new W,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new W,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new W,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(il)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new W;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ol={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},sl={h:0,s:0,l:0},cl={h:0,s:0,l:0};function ll(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lo){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,fs.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=fs.workingColorSpace){return this.r=e,this.g=t,this.b=n,fs.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=fs.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ll(i,r,e+1/3),this.g=ll(i,r,e),this.b=ll(i,r,e-1/3)}return fs.colorSpaceToWorking(this,r),this}setStyle(e,t=lo){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lo){let n=ol[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lo){return fs.workingToColorSpace(ul.copy(this),e),Math.round(B(ul.r*255,0,255))*65536+Math.round(B(ul.g*255,0,255))*256+Math.round(B(ul.b*255,0,255))}getHexString(e=lo){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=fs.workingColorSpace){fs.workingToColorSpace(ul.copy(this),t);let n=ul.r,r=ul.g,i=ul.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=fs.workingColorSpace){return fs.workingToColorSpace(ul.copy(this),t),e.r=ul.r,e.g=ul.g,e.b=ul.b,e}getStyle(e=lo){fs.workingToColorSpace(ul.copy(this),e);let t=ul.r,n=ul.g,r=ul.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(sl),this.setHSL(sl.h+e,sl.s+t,sl.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(sl),e.getHSL(cl),sl.s===0&&(sl.h=cl.h),cl.s===0&&(cl.h=sl.h);let n=ts(sl.h,cl.h,t),r=ts(sl.s,cl.s,t),i=ts(sl.l,cl.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ul=new G;G.NAMES=ol;var dl=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new G(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fl=class extends rl{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dc,this.environmentIntensity=1,this.environmentRotation=new dc,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pl=new H,ml=new H,hl=new H,gl=new H,_l=new H,vl=new H,yl=new H,bl=new H,xl=new H,Sl=new H,Cl=new Cs,wl=new Cs,Tl=new Cs,El=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),pl.subVectors(e,t),r.cross(pl);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){pl.subVectors(r,t),ml.subVectors(n,t),hl.subVectors(e,t);let a=pl.dot(pl),o=pl.dot(ml),s=pl.dot(hl),c=ml.dot(ml),l=ml.dot(hl),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gl)!==null&&gl.x>=0&&gl.y>=0&&gl.x+gl.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,gl)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,gl.x),s.addScaledVector(a,gl.y),s.addScaledVector(o,gl.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Cl.setScalar(0),wl.setScalar(0),Tl.setScalar(0),Cl.fromBufferAttribute(e,t),wl.fromBufferAttribute(e,n),Tl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Cl,i.x),a.addScaledVector(wl,i.y),a.addScaledVector(Tl,i.z),a}static isFrontFacing(e,t,n,r){return pl.subVectors(n,t),ml.subVectors(e,t),pl.cross(ml).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pl.subVectors(this.c,this.b),ml.subVectors(this.a,this.b),pl.cross(ml).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;_l.subVectors(r,n),vl.subVectors(i,n),bl.subVectors(e,n);let s=_l.dot(bl),c=vl.dot(bl);if(s<=0&&c<=0)return t.copy(n);xl.subVectors(e,r);let l=_l.dot(xl),u=vl.dot(xl);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(_l,a);Sl.subVectors(e,i);let f=_l.dot(Sl),p=vl.dot(Sl);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(vl,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return yl.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(yl,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(_l,a).addScaledVector(vl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},eu=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nu.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nu.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nu.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,nu):nu.fromBufferAttribute(r,t),nu.applyMatrix4(e.matrixWorld),this.expandByPoint(nu);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ru.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ru.copy(e.boundingBox)),ru.applyMatrix4(e.matrixWorld),this.union(ru)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,nu),nu.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(uu),du.subVectors(this.max,uu),iu.subVectors(e.a,uu),au.subVectors(e.b,uu),ou.subVectors(e.c,uu),!hu(mu,iu,au,ou,du)))return!1;su.subVectors(au,iu),cu.subVectors(ou,au),lu.subVectors(iu,ou);let t=[0,-su.z,su.y,0,-cu.z,cu.y,0,-lu.z,lu.y,su.z,0,-su.x,cu.z,0,-cu.x,lu.z,0,-lu.x,-su.y,su.x,0,-cu.y,cu.x,0,-lu.y,lu.x,0];return hu(t,iu,au,ou,du)?(fu.crossVectors(su,cu),t=[fu.x,fu.y,fu.z],hu(t,iu,au,ou,du)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nu).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nu).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(tu[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tu[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tu[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tu[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tu[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tu[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tu[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tu[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tu)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tu=[new H,new H,new H,new H,new H,new H,new H,new H],nu=new H,ru=new eu,iu=new H,au=new H,ou=new H,su=new H,cu=new H,lu=new H,uu=new H,du=new H,fu=new H,pu=new H,mu=[1,0,0,0,1,0,0,0,1];function hu(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){pu.fromArray(e,a);let o=i.x*Math.abs(pu.x)+i.y*Math.abs(pu.y)+i.z*Math.abs(pu.z),s=t.dot(pu),c=n.dot(pu),l=r.dot(pu);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var gu=new H,_u=new V,vu=0,yu=class extends Co{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vu++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ho,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e===void 0?void 0:rs(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_u.fromBufferAttribute(this,t),_u.applyMatrix3(e),this.setXY(t,_u.x,_u.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gu.fromBufferAttribute(this,t),gu.applyMatrix3(e),this.setXYZ(t,gu.x,gu.y,gu.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gu.fromBufferAttribute(this,t),gu.applyMatrix4(e),this.setXYZ(t,gu.x,gu.y,gu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gu.fromBufferAttribute(this,t),gu.applyNormalMatrix(e),this.setXYZ(t,gu.x,gu.y,gu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gu.fromBufferAttribute(this,t),gu.transformDirection(e),this.setXYZ(t,gu.x,gu.y,gu.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?is(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?as(e,this.array):Math.round(e*t)}},bu=class extends yu{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xu=class extends yu{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Su=class extends yu{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cu=new eu,wu=new H,Tu=new H,Eu=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Cu.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wu.subVectors(e,this.center);let t=wu.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wu,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wu.copy(e.center).add(Tu)),this.expandByPoint(wu.copy(e.center).sub(Tu)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ed=0,td=new tc,nd=new rl,rd=new H,id=new eu,ad=new eu,od=new H,sd=new H,cd=new H,ld=class e extends Co{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=es(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?xu:bu)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return td.makeRotationFromQuaternion(e),this.applyMatrix4(td),this}rotateX(e){return td.makeRotationX(e),this.applyMatrix4(td),this}rotateY(e){return td.makeRotationY(e),this.applyMatrix4(td),this}rotateZ(e){return td.makeRotationZ(e),this.applyMatrix4(td),this}translate(e,t,n){return td.makeTranslation(e,t,n),this.applyMatrix4(td),this}scale(e,t,n){return td.makeScale(e,t,n),this.applyMatrix4(td),this}lookAt(e){return nd.lookAt(e),nd.updateMatrix(),this.applyMatrix4(nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rd).negate(),this.translate(rd.x,rd.y,rd.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Su(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new eu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];id.setFromBufferAttribute(n),this.morphTargetsRelative?(sd.addVectors(this.boundingBox.min,id.min),cd.addVectors(this.boundingBox.max,id.max),this.boundingBox.expandByPoint(sd),this.boundingBox.expandByPoint(cd)):(this.boundingBox.expandByPoint(id.min),this.boundingBox.expandByPoint(id.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Eu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(id.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ad.setFromBufferAttribute(n),this.morphTargetsRelative?(sd.addVectors(id.min,ad.min),cd.addVectors(id.max,ad.max),id.expandByPoint(sd),id.expandByPoint(cd)):(id.expandByPoint(ad.min),id.expandByPoint(ad.max))}id.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)od.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(od));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)od.fromBufferAttribute(a,t),o&&(rd.fromBufferAttribute(e,t),od.add(rd)),r=Math.max(r,n.distanceToSquared(od))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new yu(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new yu(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)od.fromBufferAttribute(e,t),od.normalize(),e.setXYZ(t,od.x,od.y,od.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new yu(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ud=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ho,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function dd(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=es()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var fd=new H,pd=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:rs(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fd.fromBufferAttribute(this,t),fd.applyMatrix4(e),this.setXYZ(t,fd.x,fd.y,fd.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fd.fromBufferAttribute(this,t),fd.applyNormalMatrix(e),this.setXYZ(t,fd.x,fd.y,fd.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fd.fromBufferAttribute(this,t),fd.transformDirection(e),this.setXYZ(t,fd.x,fd.y,fd.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){yo(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new yu(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){yo(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?is(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?as(e,this.data.array):Math.round(e*t)}},md=new H,hd=new H,gd=new U,_d=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=md.subVectors(n,t).cross(hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(md),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gd.getNormalMatrix(e),r=this.coplanarPoint(md).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vd=0,yd=class extends Co{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=es(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _d().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},bd=class extends yd{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xd,Sd=new H,Cd=new H,wd=new H,Td=new V,Ed=new V,ef=new tc,tf=new H,nf=new H,rf=new H,af=new V,of=new V,sf=new V,cf=class extends rl{constructor(e=new bd){if(super(),this.isSprite=!0,this.type=`Sprite`,xd===void 0){xd=new ld;let e=new ud(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);xd.setIndex([0,1,2,0,2,3]),xd.setAttribute(`position`,new pd(e,3,0,!1)),xd.setAttribute(`uv`,new pd(e,2,3,!1))}this.geometry=xd,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Cd.setFromMatrixScale(this.matrixWorld),ef.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wd.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cd.multiplyScalar(-wd.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;lf(tf.set(-.5,-.5,0),wd,a,Cd,r,i),lf(nf.set(.5,-.5,0),wd,a,Cd,r,i),lf(rf.set(.5,.5,0),wd,a,Cd,r,i),af.set(0,0),of.set(1,0),sf.set(1,1);let o=e.ray.intersectTriangle(tf,nf,rf,!1,Sd);if(o===null&&(lf(nf.set(-.5,.5,0),wd,a,Cd,r,i),of.set(0,1),(o=e.ray.intersectTriangle(tf,rf,nf,!1,Sd))===null))return;let s=e.ray.origin.distanceTo(Sd);s<e.near||s>e.far||t.push({distance:s,point:Sd.clone(),uv:El.getInterpolation(Sd,tf,nf,rf,af,of,sf,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function lf(e,t,n,r,i,a){Td.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Ed.copy(Td):(Ed.x=a*Td.x-i*Td.y,Ed.y=i*Td.x+a*Td.y),e.copy(t),e.x+=Ed.x,e.y+=Ed.y,e.applyMatrix4(ef)}var uf=new H,df=new H,ff=new H,pf=new H,mf=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,uf)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=uf.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(uf.copy(this.origin).addScaledVector(this.direction,t),uf.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){df.copy(e).add(t).multiplyScalar(.5),ff.copy(t).sub(e).normalize(),pf.copy(this.origin).sub(df);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ff),o=pf.dot(this.direction),s=-pf.dot(ff),c=pf.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(df).addScaledVector(ff,d),f}intersectSphere(e,t){if(e.radius<0)return null;uf.subVectors(e.center,this.origin);let n=uf.dot(this.direction),r=uf.dot(uf)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,uf)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,N=oe*ae-se*ie;if(r){if(ue<0||de<0||N<0)return null}else if((ue<0||de<0||N<0)&&(ue>0||de>0||N>0))return null;let fe=ue+de+N;if(fe===0)return null;let pe=re*(ue*D+de*A+N*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hf=class extends yd{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dc,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gf=new tc,_f=new mf,vf=new Eu,yf=new H,bf=new H,xf=new H,Sf=new H,Cf=new H,wf=new H,Tf=new H,Ef=new V,ep=new V,tp=new V,np=new Cs,rp=new Cs,ip=new H,ap=new H,K=class extends rl{constructor(e=new ld,t=new hf){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){rp.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(np.fromBufferAttribute(a[e],t),o?rp.addScaledVector(np,r):rp.addScaledVector(np.sub(n),r))}n.add(rp)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vf.copy(n.boundingSphere),vf.applyMatrix4(i),_f.copy(e.ray).recast(e.near),vf.containsPoint(_f.origin)===!1&&(_f.intersectSphere(vf,yf)===null||_f.origin.distanceToSquared(yf)>(e.far-e.near)**2)||(gf.copy(i).invert(),_f.copy(e.ray).applyMatrix4(gf),(n.boundingBox===null||_f.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,_f)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=op(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=op(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=op(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=op(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function op(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,bf),e.getVertexAttribute(`position`,c,xf),e.getVertexAttribute(`position`,l,Sf);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ap.copy(s),ap.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ap);return c<n.near||c>n.far?null:{distance:c,point:ap.clone(),object:e}}(e,t,n,r,bf,xf,Sf,ip);if(u){let t=new H;El.getBarycoord(ip,bf,xf,Sf,t),i&&(e.getVertexAttribute(`uv`,s,Ef),e.getVertexAttribute(`uv`,c,ep),e.getVertexAttribute(`uv`,l,tp),u.uv=new V().addScaledVector(Ef,t.x).addScaledVector(ep,t.y).addScaledVector(tp,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Ef),e.getVertexAttribute(`uv1`,c,ep),e.getVertexAttribute(`uv1`,l,tp),u.uv1=new V().addScaledVector(Ef,t.x).addScaledVector(ep,t.y).addScaledVector(tp,t.z)),o&&(e.getVertexAttribute(`normal`,s,Cf),e.getVertexAttribute(`normal`,c,wf),e.getVertexAttribute(`normal`,l,Tf),u.normal=new H().addScaledVector(Cf,t.x).addScaledVector(wf,t.y).addScaledVector(Tf,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};El.getNormal(bf,xf,Sf,n.normal),u.face=n,u.barycoord=t}return u}var sp=class extends Ss{constructor(e=null,t=1,n=1,r,i,a,o,s,c=_r,l=_r,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cp=class extends yu{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lp=new tc,up=new tc,dp=[],fp=new eu,pp=new tc,mp=new K,hp=new Eu,gp=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cp(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,pp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new eu),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lp),fp.copy(e.boundingBox).applyMatrix4(lp),this.boundingBox.union(fp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Eu),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lp),hp.copy(e.boundingSphere).applyMatrix4(lp),this.boundingSphere.union(hp)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(mp.geometry=this.geometry,mp.material=this.material,mp.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hp.copy(this.boundingSphere),hp.applyMatrix4(n),e.ray.intersectsSphere(hp)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,lp),up.multiplyMatrices(n,lp),mp.matrixWorld=up,mp.raycast(e,dp);for(let e=0,n=dp.length;e<n;e++){let n=dp[e];n.instanceId=i,n.object=this,t.push(n)}dp.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cp(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new sp(new Float32Array(r*this.count),r,this.count,mi,ni));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_p=new Eu,vp=new V(.5,.5),yp=new H,bp=class{constructor(e=new _d,t=new _d,n=new _d,r=new _d,i=new _d,a=new _d){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=go,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_p.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_p.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_p)}intersectsSprite(e){return _p.center.set(0,0,0),_p.radius=.7071067811865476+vp.distanceTo(e.center),_p.applyMatrix4(e.matrixWorld),this.intersectsSphere(_p)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yp.x=r.normal.x>0?e.max.x:e.min.x,yp.y=r.normal.y>0?e.max.y:e.min.y,yp.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xp=new tc,Sp=class e{constructor(){this.coordinateSystem=go,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new bp),n[e].setFromProjectionMatrix(xp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bp),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Cp=class extends Ss{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wp=class extends Ss{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tp=class extends Ss{constructor(e,t,n=ti,r,i,a,o=_r,s=_r,c,l=fi,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ep=class extends Tp{constructor(e,t=ti,n=301,r,i,a=_r,o=_r,s,c=fi){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},em=class extends Ss{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},tm=class e extends ld{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Su(c,3)),this.setAttribute(`normal`,new Su(l,3)),this.setAttribute(`uv`,new Su(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},nm=class e extends ld{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Su(a,3)),this.setAttribute(`normal`,new Su(o,3)),this.setAttribute(`uv`,new Su(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},rm=class e extends ld{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Su(u,3)),this.setAttribute(`normal`,new Su(d,3)),this.setAttribute(`uv`,new Su(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},im=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new V:new H);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new tc;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},am=class extends im{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},om=class extends am{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function sm(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var cm=new H,lm=new H,um=new sm,dm=new sm,fm=new sm,pm=class extends im{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(lm.subVectors(n[0],n[1]).add(n[0]),s=lm);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(cm.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=cm),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),um.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),dm.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),fm.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(um.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),dm.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),fm.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(um.calc(o),dm.calc(o),fm.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mm(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function hm(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function gm(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var _m=class extends im{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(gm(e,n.x,r.x,i.x,a.x),gm(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vm=class extends im{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(gm(e,n.x,r.x,i.x,a.x),gm(e,n.y,r.y,i.y,a.y),gm(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ym=class extends im{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bm=class extends im{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xm=class extends im{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(hm(e,n.x,r.x,i.x),hm(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sm=class extends im{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(hm(e,n.x,r.x,i.x),hm(e,n.y,r.y,i.y),hm(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cm=class extends im{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(mm(a,o.x,s.x,c.x,l.x),mm(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},wm=Object.freeze({__proto__:null,ArcCurve:om,CatmullRomCurve3:pm,CubicBezierCurve:_m,CubicBezierCurve3:vm,EllipseCurve:am,LineCurve:ym,LineCurve3:bm,QuadraticBezierCurve:xm,QuadraticBezierCurve3:Sm,SplineCurve:Cm}),Tm=class extends im{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new wm[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new wm[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Em=class extends Tm{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ym(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new xm(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new _m(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Cm([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new am(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},eh=class extends Em{constructor(e){super(e),this.uuid=es(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Em().fromJSON(n))}return this}};function th(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=nh(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=nh(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ph(o))}i.sort(lh);for(let e=0;e<i.length;e++)n=uh(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ih(a,o,n,s,c,l,0),o}function nh(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=wh(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=wh(i/r|0,e[i],e[i+1],a);return a&&vh(a,a.next)&&(Th(a),a=a.next),a}function rh(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(vh(n,n.next)||_h(n.prev,n,n.next)===0)){if(Th(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ih(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=fh(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?oh(e,r,i,a):ah(e))t.push(c.i,e.i,l.i),Th(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=sh(rh(e),t),ih(e,t,n,r,i,a,2)):o===2&&ch(e,t,n,r,i,a):ih(rh(e),t,n,r,i,a,1);break}}}function ah(e){let t=e.prev,n=e.next;if(_h(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&hh(r,o,i,s,a,c,p.x,p.y)&&_h(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function oh(e,t,n,r){let i=e.prev,a=e.next;if(_h(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=fh(f,p,t,n,r),_=fh(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&hh(o,l,s,u,c,d,v.x,v.y)&&_h(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&hh(o,l,s,u,c,d,y.x,y.y)&&_h(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&hh(o,l,s,u,c,d,v.x,v.y)&&_h(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&hh(o,l,s,u,c,d,y.x,y.y)&&_h(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function sh(e,t){let n=e;do{let r=n.prev,i=n.next.next;!vh(r,i)&&yh(r,n,n.next,i)&&Sh(r,i)&&Sh(i,r)&&(t.push(r.i,n.i,i.i),Th(n),Th(n.next),n=e=i),n=n.next}while(n!==e);return rh(n)}function ch(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&gh(o,e)){let s=Ch(o,e);o=rh(o,o.next),s=rh(s,s.next),ih(o,t,n,r,i,a,0),ih(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function lh(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function uh(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(vh(e,n))return n;do{if(vh(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&mh(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Sh(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&dh(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=Ch(n,e);return rh(r,r.next),rh(n,n.next)}function dh(e,t){return _h(e.prev,e,t.prev)<0&&_h(t.next,e,e.next)<0}function fh(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ph(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function mh(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function hh(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&mh(e,t,n,r,i,a,o,s)}function gh(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&yh(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(Sh(e,t)&&Sh(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(_h(e.prev,e,t.prev)||_h(e,t.prev,t))||vh(e,t)&&_h(e.prev,e,e.next)>0&&_h(t.prev,t,t.next)>0)}function _h(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function vh(e,t){return e.x===t.x&&e.y===t.y}function yh(e,t,n,r){let i=xh(_h(e,t,n)),a=xh(_h(e,t,r)),o=xh(_h(n,r,e)),s=xh(_h(n,r,t));return!!(i!==a&&o!==s||i===0&&bh(e,n,t)||a===0&&bh(e,r,t)||o===0&&bh(n,e,r)||s===0&&bh(n,t,r))}function bh(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function xh(e){return e>0?1:e<0?-1:0}function Sh(e,t){return _h(e.prev,e,e.next)<0?_h(e,t,e.next)>=0&&_h(e,e.prev,t)>=0:_h(e,t,e.prev)<0||_h(e,e.next,t)<0}function Ch(e,t){let n=Eh(e.i,e.x,e.y),r=Eh(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function wh(e,t,n,r){let i=Eh(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Th(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Eh(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var eg=class{static triangulate(e,t,n=2){return th(e,t,n)}},tg=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ng(e),rg(n,e);let a=e.length;t.forEach(ng);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,rg(n,t[e]);let o=eg.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ng(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function rg(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ig=class e extends ld{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=B(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new Su(a,3)),this.setAttribute(`uv`,new Su(o,2)),this.setAttribute(`normal`,new Su(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ag=class e extends ld{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Su(p,3)),this.setAttribute(`normal`,new Su(m,3)),this.setAttribute(`uv`,new Su(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},og=class e extends ld{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new Su(s,3)),this.setAttribute(`normal`,new Su(c,3)),this.setAttribute(`uv`,new Su(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},sg=class e extends ld{constructor(e=new eh([new V(0,.5),new V(-.5,-.5),new V(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Su(r,3)),this.setAttribute(`normal`,new Su(i,3)),this.setAttribute(`uv`,new Su(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;tg.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];tg.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=tg.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},cg=class e extends ld{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Su(p,3)),this.setAttribute(`normal`,new Su(m,3)),this.setAttribute(`uv`,new Su(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},lg=class e extends ld{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Su(c,3)),this.setAttribute(`normal`,new Su(l,3)),this.setAttribute(`uv`,new Su(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ug(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(fg(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(fg(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function dg(e){let t={};for(let n=0;n<e.length;n++){let r=ug(e[n]);for(let e in r)t[e]=r[e]}return t}function fg(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function pg(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fs.workingColorSpace}var mg={clone:ug,merge:dg},hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_g=class extends yd{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hg,this.fragmentShader=gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ug(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Cs().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new tc().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vg=class extends _g{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},yg=class extends yd{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dc,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},q=class extends yd{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dc,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bg=class extends yd{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=co,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xg=class extends yd{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sg(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Cg(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var wg=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Tg=class extends wg{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ao,endingEnd:ao}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case oo:i=e,o=2*t-n;break;case so:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case oo:a=e,s=2*n-t;break;case so:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Eg=class extends wg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},e_=class extends wg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},t_=class extends wg{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=i_(n,t,g,y,r);i[p]=n_(x,o,_,b,m)}return i}};function n_(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function r_(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function i_(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=n_(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=r_(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var a_=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Sg(t,this.TimeBufferType),this.values=Sg(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sg(e.times,Array),values:Sg(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Cg(e.settings)&&(n.settings={inTangents:Sg(e.settings.inTangents,Array),outTangents:Sg(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new e_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new t_(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case ro:t=this.InterpolantFactoryMethodSmooth;break;case io:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return ro;case this.InterpolantFactoryMethodBezier:return io}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Cg(this.settings)&&(o_(this.settings.inTangents,e),o_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Cg(this.settings)&&(s_(this.settings.inTangents,e),s_(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ro,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Cg(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function o_(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function s_(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}a_.prototype.ValueTypeName=``,a_.prototype.TimeBufferType=Float32Array,a_.prototype.ValueBufferType=Float32Array,a_.prototype.DefaultInterpolation=no;var c_=class extends a_{constructor(e,t,n){super(e,t,n)}};c_.prototype.ValueTypeName=`bool`,c_.prototype.ValueBufferType=Array,c_.prototype.DefaultInterpolation=to,c_.prototype.InterpolantFactoryMethodLinear=void 0,c_.prototype.InterpolantFactoryMethodSmooth=void 0;var l_=class extends a_{constructor(e,t,n,r){super(e,t,n,r)}};l_.prototype.ValueTypeName=`color`;var u_=class extends a_{constructor(e,t,n,r){super(e,t,n,r)}};u_.prototype.ValueTypeName=`number`;var d_=class extends wg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)os.slerpFlat(i,0,a,c-o,a,c,s);return i}},f_=class extends a_{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new d_(this.times,this.values,this.getValueSize(),e)}};f_.prototype.ValueTypeName=`quaternion`,f_.prototype.InterpolantFactoryMethodSmooth=void 0;var p_=class extends a_{constructor(e,t,n){super(e,t,n)}};p_.prototype.ValueTypeName=`string`,p_.prototype.ValueBufferType=Array,p_.prototype.DefaultInterpolation=to,p_.prototype.InterpolantFactoryMethodLinear=void 0,p_.prototype.InterpolantFactoryMethodSmooth=void 0;var m_=class extends a_{constructor(e,t,n,r){super(e,t,n,r)}};m_.prototype.ValueTypeName=`vector`;var h_=class extends rl{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},g_=class extends h_{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(rl.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},__=new tc,v_=new H,y_=new H,b_=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=Cr,this.map=null,this.mapPass=null,this.matrix=new tc,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bp,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new Cs(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;v_.setFromMatrixPosition(e.matrixWorld),t.position.copy(v_),y_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(y_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){__.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(__,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(__)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},x_=new H,S_=new os,C_=new H,w_=class extends rl{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new tc,this.projectionMatrix=new tc,this.projectionMatrixInverse=new tc,this.coordinateSystem=go,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(x_,S_,C_),C_.x===1&&C_.y===1&&C_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(x_,S_,C_.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(x_,S_,C_),C_.x===1&&C_.y===1&&C_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(x_,S_,C_.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},T_=new H,E_=new V,e1=new V,t1=class extends w_{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){T_.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(T_.x,T_.y).multiplyScalar(-e/T_.z),T_.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(T_.x,T_.y).multiplyScalar(-e/T_.z)}getViewSize(e,t){return this.getViewBounds(e,E_,e1),t.subVectors(e1,E_)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(To*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},n1=class extends b_{constructor(){super(new t1(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Eo*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},r1=class extends h_{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(rl.DEFAULT_UP),this.updateMatrix(),this.target=new rl,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new n1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},i1=class extends b_{constructor(){super(new t1(90,1,.5,500)),this.isPointLightShadow=!0}},a1=class extends h_{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new i1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},o1=class extends w_{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},s1=-90,c1=1,l1=class extends rl{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new t1(s1,c1,e,t);r.layers=this.layers,this.add(r);let i=new t1(s1,c1,e,t);i.layers=this.layers,this.add(i);let a=new t1(s1,c1,e,t);a.layers=this.layers,this.add(a);let o=new t1(s1,c1,e,t);o.layers=this.layers,this.add(o);let s=new t1(s1,c1,e,t);s.layers=this.layers,this.add(s);let c=new t1(s1,c1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},u1=class extends t1{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},d1=RegExp(`[\\[\\]\\.:\\/]`,`g`),f1=`[^\\[\\]\\.:\\/]`,p1=`((?:WC+[\\/:])*)`.replace(`WC`,f1),m1=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,f1),h1=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,f1),g1=RegExp(`^`+p1+`([^\\[\\]:\\/]+)?`+m1+h1+`$`),_1=[`material`,`materials`,`bones`,`map`],v1=[`__proto__`,`constructor`,`prototype`],y1=class{constructor(e,t,n){let r=n||b1.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},b1=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(d1,``)}static parseTrackName(e){let t=g1.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_1.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(v1.includes(r)||v1.includes(n.objectIndex)||v1.includes(i)||v1.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};b1.Composite=y1,b1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},b1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},b1.prototype.GetterByBindingType=[b1.prototype._getValue_direct,b1.prototype._getValue_array,b1.prototype._getValue_arrayElement,b1.prototype._getValue_toArray],b1.prototype.SetterByBindingTypeAndVersioning=[[b1.prototype._setValue_direct,b1.prototype._setValue_direct_setNeedsUpdate,b1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[b1.prototype._setValue_array,b1.prototype._setValue_array_setNeedsUpdate,b1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[b1.prototype._setValue_arrayElement,b1.prototype._setValue_arrayElement_setNeedsUpdate,b1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[b1.prototype._setValue_fromArray,b1.prototype._setValue_fromArray_setNeedsUpdate,b1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x1=new tc,S1=class{constructor(e,t,n=0,r=1/0){this.ray=new mf(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new fc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return x1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(x1),this}intersectObject(e,t=!0,n=[]){return w1(e,this,n,t),n.sort(C1),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)w1(e[r],this,n,t);return n.sort(C1),n}};function C1(e,t){return e.distance-t.distance}function w1(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)w1(r[e],t,n,!0)}}function T1(e,t,n,r){let i=function(e){switch(e){case Cr:case wr:return{byteLength:1,components:1};case Er:case Tr:case ri:return{byteLength:2,components:1};case ii:case ai:return{byteLength:2,components:4};case ti:case ei:case ni:return{byteLength:4,components:1};case si:case ci:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case li:return e*t;case mi:case hi:return e*t/i.components*i.byteLength;case gi:case _i:return e*t*2/i.components*i.byteLength;case ui:return e*t*3/i.components*i.byteLength;case di:case vi:return e*t*4/i.components*i.byteLength;case yi:case bi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xi:case Si:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case wi:case Ei:return Math.max(e,16)*Math.max(t,8)/4;case Ci:case Ti:return Math.max(e,8)*Math.max(t,8)/2;case ea:case ta:case ra:case ia:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case na:case aa:case oa:case sa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ca:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case la:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ua:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case da:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case fa:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case pa:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ma:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ha:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ga:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case _a:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case va:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ya:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ba:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case xa:case Sa:case Ca:return Math.ceil(e/4)*Math.ceil(t/4)*16;case wa:case Ta:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ea:case eo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function E1(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function e0(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},t0=class extends Ts{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new tm(5,5,5),i=new _g({name:`CubemapFromEquirect`,uniforms:ug(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=br),new l1(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},n0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new l1(1,10,null),this._boxMesh=new K(new tm(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=o0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=a0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=o0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=a0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function r0(e,t,n){return new t0(e,{minFilter:Sr,generateMipmaps:t,type:ri,colorSpace:uo,depthBuffer:n})}function i0(e,t,n){return new _g({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function a0(e){return i0(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function o0(e){return i0(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var s0=256,c0=256,l0=512,u0=class{constructor(e){this._cubeMapGenerator=new n0(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ns(6/i),16),s0),o=Math.min(2*a,c0),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=r0(a,!1,!1),n.texture.minFilter=br);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=i0(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ns(n),c0),l0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=r0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},d0={basic:{uniforms:dg([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:dg([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:dg([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:dg([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:dg([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new G(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:dg([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:dg([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:dg([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:dg([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:dg([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:dg([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:dg([Y.common,Y.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:dg([Y.lights,Y.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};d0.physical={uniforms:dg([d0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var f0={r:0,b:0,g:0},p0=new tc,m0=new U;m0.set(-1,0,0,0,1,0,0,0,1);function h0(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new u0(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(f0,pg(e)),n.buffers.color.setClear(f0.r,f0.g,f0.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new tm(1,1,1),new _g({name:`BackgroundCubeMaterial`,uniforms:ug(d0.backgroundCube.uniforms),vertexShader:d0.backgroundCube.vertexShader,fragmentShader:d0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(m0),l.material.toneMapped=fs.getTransfer(i.colorSpace)!==po,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new ag(2,2),new _g({name:`BackgroundMaterial`,uniforms:ug(d0.background.uniforms),vertexShader:d0.background.vertexShader,fragmentShader:d0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=fs.getTransfer(i.colorSpace)!==po,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function g0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function _0(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function v0(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function y0(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _d,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var b0=256,x0=3,S0=20,C0=256,w0=16,T0=3,E0=new H,ev=new G,tv=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new n0(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=E0}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ev));let h=new l1(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(b0,ns(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?b0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=r0(e,!1,!1),n=Math.log2(e)-x0;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=r0(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=i0(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${C0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=i0(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:w0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/w0);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-T0)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(C0*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=i0(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${S0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function nv(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new tv(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new tv(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new t0(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function rv(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&xo(`WebGLRenderer: `+e+` extension not supported.`),t}}}function iv(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?xu:bu)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function av(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ov(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function sv(e,t,n){let r=new WeakMap,i=new Cs;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Es(h,p,m,u);g.type=ni,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new V(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function cv(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var lv={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function uv(e,t,n,r,i,a){let o=new Ts(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ld;u.setAttribute(`position`,new Su([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Su([0,2,0,0,2,0],2));let d=new vg({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new o1(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ts(t,n,{type:ri,depthBuffer:!1,stencilBuffer:!1}),c=new Ts(t,n,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Tp(t,n),a===!0&&(l.format=pi,l.type=oi)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},fs.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=lv[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var dv=new Ss,fv=new Tp(1,1),pv=new Ep(1),mv=new Es,hv=new ec,gv=new Cp,_v=[],vv=[],yv=new Float32Array(16),bv=new Float32Array(9),xv=new Float32Array(4);function Sv(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_v[i];if(a===void 0&&(a=new Float32Array(i),_v[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Cv(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function wv(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Tv(e,t){let n=vv[t];n===void 0&&(n=new Int32Array(t),vv[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ev(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ey(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cv(n,t))return;e.uniform2fv(this.addr,t),wv(n,t)}}function ty(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Cv(n,t))return;e.uniform3fv(this.addr,t),wv(n,t)}}function ny(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cv(n,t))return;e.uniform4fv(this.addr,t),wv(n,t)}}function ry(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cv(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wv(n,t)}else{if(Cv(n,r))return;xv.set(r),e.uniformMatrix2fv(this.addr,!1,xv),wv(n,r)}}function iy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cv(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wv(n,t)}else{if(Cv(n,r))return;bv.set(r),e.uniformMatrix3fv(this.addr,!1,bv),wv(n,r)}}function ay(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cv(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wv(n,t)}else{if(Cv(n,r))return;yv.set(r),e.uniformMatrix4fv(this.addr,!1,yv),wv(n,r)}}function oy(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function sy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cv(n,t))return;e.uniform2iv(this.addr,t),wv(n,t)}}function cy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cv(n,t))return;e.uniform3iv(this.addr,t),wv(n,t)}}function ly(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cv(n,t))return;e.uniform4iv(this.addr,t),wv(n,t)}}function uy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function dy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cv(n,t))return;e.uniform2uiv(this.addr,t),wv(n,t)}}function fy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cv(n,t))return;e.uniform3uiv(this.addr,t),wv(n,t)}}function py(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cv(n,t))return;e.uniform4uiv(this.addr,t),wv(n,t)}}function my(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function hy(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?my(fv):dv,n.setTexture2D(t||a,i)}function gy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hv,i)}function _y(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?my(pv):gv,n.setTextureCube(t||a,i)}function vy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mv,i)}function yy(e,t){e.uniform1fv(this.addr,t)}function by(e,t){let n=Sv(t,this.size,2);e.uniform2fv(this.addr,n)}function xy(e,t){let n=Sv(t,this.size,3);e.uniform3fv(this.addr,n)}function Sy(e,t){let n=Sv(t,this.size,4);e.uniform4fv(this.addr,n)}function Cy(e,t){let n=Sv(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function wy(e,t){let n=Sv(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ty(e,t){let n=Sv(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ey(e,t){e.uniform1iv(this.addr,t)}function e2(e,t){e.uniform2iv(this.addr,t)}function t2(e,t){e.uniform3iv(this.addr,t)}function n2(e,t){e.uniform4iv(this.addr,t)}function r2(e,t){e.uniform1uiv(this.addr,t)}function i2(e,t){e.uniform2uiv(this.addr,t)}function a2(e,t){e.uniform3uiv(this.addr,t)}function o2(e,t){e.uniform4uiv(this.addr,t)}function s2(e,t,n){let r=this.cache,i=t.length,a=Tv(n,i),o;Cv(r,a)||(e.uniform1iv(this.addr,a),wv(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?my(fv):dv;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function c2(e,t,n){let r=this.cache,i=t.length,a=Tv(n,i);Cv(r,a)||(e.uniform1iv(this.addr,a),wv(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hv,a[e])}function l2(e,t,n){let r=this.cache,i=t.length,a=Tv(n,i),o;Cv(r,a)||(e.uniform1iv(this.addr,a),wv(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?my(pv):gv;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function u2(e,t,n){let r=this.cache,i=t.length,a=Tv(n,i);Cv(r,a)||(e.uniform1iv(this.addr,a),wv(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mv,a[e])}var d2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Ev;case 35664:return ey;case 35665:return ty;case 35666:return ny;case 35674:return ry;case 35675:return iy;case 35676:return ay;case 5124:case 35670:return oy;case 35667:case 35671:return sy;case 35668:case 35672:return cy;case 35669:case 35673:return ly;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return vy}}(t.type)}},f2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return yy;case 35664:return by;case 35665:return xy;case 35666:return Sy;case 35674:return Cy;case 35675:return wy;case 35676:return Ty;case 5124:case 35670:return Ey;case 35667:case 35671:return e2;case 35668:case 35672:return t2;case 35669:case 35673:return n2;case 5125:return r2;case 36294:return i2;case 36295:return a2;case 36296:return o2;case 35678:case 36198:case 36298:case 36306:case 35682:return s2;case 35679:case 36299:case 36307:return c2;case 35680:case 36300:case 36308:case 36293:return l2;case 36289:case 36303:case 36311:case 36292:return u2}}(t.type)}},p2=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},m2=/(\w+)(\])?(\[|\.)?/g;function h2(e,t){e.seq.push(t),e.map[t.id]=t}function g2(e,t,n){let r=e.name,i=r.length;for(m2.lastIndex=0;;){let a=m2.exec(r),o=m2.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){h2(n,l===void 0?new d2(s,e,t):new f2(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new p2(s),h2(n,e)),n=e}}}var _2=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);g2(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function v2(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var y2=37297,b2=0,x2=new U;function S2(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var C2={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},w2=new H;function T2(e){return e!==``}function E2(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function e4(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t4=/^[ \t]*#include +<([\w\d./]+)>/gm;function n4(e){return e.replace(t4,r4)}function r4(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return n4(n)}var i4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a4(e){return e.replace(i4,o4)}function o4(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function s4(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var c4={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},l4={302:`ENVMAP_MODE_REFRACTION`},u4={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function d4(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return c4[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:l4[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:u4[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(T2).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(T2).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(T2).join(`
`)).length>0&&(g+=`
`)):(h=[s4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(T2).join(`
`),g=[s4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=C2[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,function(e,t){let n=function(e){fs._getMatrix(x2,fs.workingColorSpace,e);let t=`mat3( ${x2.elements.map(e=>e.toFixed(4))} )`;switch(fs.getTransfer(e)){case fo:return[t,`LinearTransferOETF`];case po:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(fs.getLuminanceCoefficients(w2),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${w2.x.toFixed(4)}, ${w2.y.toFixed(4)}, ${w2.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(T2).join(`
`)),o=n4(o),o=E2(o,n),o=e4(o,n),s=n4(s),s=E2(s,n),s=e4(s,n),o=a4(o),s=a4(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=v2(i,i.VERTEX_SHADER,v),x=v2(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=S2(i,b,`vertex`),n=S2(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new _2(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,y2)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=b2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var f4=0,p4=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new m4(e),t.set(e,n)),n}},m4=class{constructor(e){this.id=f4++,this.code=e,this.usedTimes=0}};function h4(e,t,n,r,i,a){let o=new fc,s=new p4,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=d0[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,N=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,P=he&&!!i.diffuseRoughnessMap,Te=ve&&!!i.iridescenceMap,Ee=ve&&!!i.iridescenceThicknessMap,et=ye&&!!i.sheenColorMap,F=ye&&!!i.sheenRoughnessMap,tt=!!i.specularMap,I=!!i.specularColorMap,L=!!i.specularIntensityMap,nt=be&&!!i.transmissionMap,rt=be&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:fs.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ut.length-1:null,envMapSize:ae?ut[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:N,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:P,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ye,sheenColorMap:et,sheenRoughnessMap:F,specularMap:tt,specularColorMap:I,specularIntensityMap:L,transmission:be,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:N&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:P&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:F&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:I&&p(i.specularColorMap.channel),specularIntensityMapUv:L&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&fs.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&fs.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=d0[t];n=mg.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new d4(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function g4(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function _4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function y4(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||_4),r.length>1&&r.sort(t||v4),i.length>1&&i.sort(t||v4)}}}function b4(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new y4,e.set(t,[i])):n>=r.length?(i=new y4,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function x4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new G};break;case`SpotLight`:n={position:new H,direction:new H,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}var S4=0;function C4(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function w4(e){let t=new x4,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new tc,o=new tc;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(C4);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=S4++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function T4(e){let t=new w4(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function E4(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new T4(e),t.set(n,[a])):r>=i.length?(a=new T4(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var e3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,n3=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],r3=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],i3=new tc,a3=new H,o3=new H;function s3(e,t,n){let r=new bp,i=new V,a=new V,o=new Cs,s=new bg,c=new xg,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new _g({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:e3,fragmentShader:t3}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ld;m.setAttribute(`position`,new yu(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new K(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Ts(i.x,i.y,{format:gi,type:ri,minFilter:br,magFilter:br,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Tp(i.x,i.y,ni),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=fi,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_r,d.map.depthTexture.magFilter=_r}else l.isPointLight?(d.map=new t0(i.x),d.map.depthTexture=new Ep(i.x,ti)):(d.map=new Ts(i.x,i.y),d.map.depthTexture=new Tp(i.x,i.y,ti)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=fi,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=br,d.map.depthTexture.magFilter=br):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_r,d.map.depthTexture.magFilter=_r);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),a3.setFromMatrixPosition(l.matrixWorld),e.position.copy(a3),o3.copy(e.position),o3.add(n3[t]),e.up.copy(r3[t]),e.lookAt(o3),e.updateMatrixWorld(),n.makeTranslation(-a3.x,-a3.y,-a3.z),i3.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(i3,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ts(i.x,i.y,{format:gi,type:ri}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function c3(e,t){let n=new function(){let t=!1,n=new Cs,r=null,i=new Cs(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=So[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new Cs().fromArray(ne),ae=new Cs().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),ce(e.CULL_FACE),N(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function N(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:N,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?N(0):N(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function l3(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):_o(`canvas`)}function v(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?fo:fs.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=fs.getPrimaries(fs.workingColorSpace),r=o.colorSpace===``?null:fs.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=he(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ae(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===pi,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[mr]:e.REPEAT,[hr]:e.CLAMP_TO_EDGE,[gr]:e.MIRRORED_REPEAT},re={[_r]:e.NEAREST,[vr]:e.NEAREST_MIPMAP_NEAREST,[yr]:e.NEAREST_MIPMAP_LINEAR,[br]:e.LINEAR,[xr]:e.LINEAR_MIPMAP_NEAREST,[Sr]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&xo(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=_r,s=s!==1003&&s!==1006&&a.mipmaps.length>0?vr:_r),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=fs.getPrimaries(fs.workingColorSpace),r=o.colorSpace===``?null:fs.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=he(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===pi,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=T1(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=T1(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ge(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ge(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function de(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function N(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)de(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?de(i.__webglFramebuffer[0],t,0):de(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ue(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ue(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(fs.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&le(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&N(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ue(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)le(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),le(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else le(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&N(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=N,this.setupFrameBufferTexture=le,this.useMultisampledRTT=me,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function u3(e,t){return{convert:function(n,r=``){let i,a=fs.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var d3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,p3=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new em(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _g({vertexShader:d3,fragmentShader:f3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new ag(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},m3=class extends Co{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new p3,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new t1;T.viewport=new Cs;let E=new t1;E.viewport=new Cs;let D=[T,E],O=new u1,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new al,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new al,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new al,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?pi:fi,a=_.stencil?oi:ti);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ts(d.textureWidth,d.textureHeight,{format:di,type:Cr,depthTexture:new Tp(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ts(f.framebufferWidth,f.framebufferHeight,{format:di,type:Cr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Eo*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new E1;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new t1,o.layers.enable(n),o.viewport=new Cs,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new em,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},h3=new tc,g3=new U;g3.set(-1,0,0,0,1,0,0,0,1);function _3(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(h3.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(g3),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,pg(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function v3(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var y3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),b3=null,x3=class{constructor(e={}){let{canvas:t=function(){let e=_o(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Cr}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([vi,_i,hi]),g=new Set([Cr,ti,Er,oi,ii,ai]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=lo;let j=0,ee=0,M=null,te=-1,ne=null,re=new Cs,ie=new Cs,ae=null,oe=new G(0),se=0,ce=t.width,le=t.height,ue=1,de=null,N=null,fe=new Cs(0,0,ce,le),pe=new Cs(0,0,ce,le),me=!1,he=new bp,ge=new Sp,_e=!1,ve=!1,ye=new tc,be=new H,xe=new Cs,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return M===null?ue:1}let P=n;function Te(e,n){return t.getContext(e,n)}let Ee,et,F,tt,I,L,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,xt,!1),t.addEventListener(`webglcontextrestored`,St,!1),t.addEventListener(`webglcontextcreationerror`,Ct,!1),P===null){let t=`webgl2`;if((P=Te(t,e))===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}yt()}catch(e){throw t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),z(`WebGLRenderer: `+e.message),e}function yt(){Ee=new rv(P),Ee.init(),gt=new u3(P,Ee),et=new v0(P,Ee,e,gt),F=new c3(P,Ee),et.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),tt=new ov(P),I=new g4,L=new l3(P,Ee,F,I,et,gt,tt),nt=new nv(T),rt=new e0(P),_t=new g0(P,rt),it=new iv(P,rt,tt,_t),at=new cv(P,it,rt,_t,tt),pt=new sv(P,et,L),ut=new y0(I),ot=new h4(T,nt,Ee,et,_t,ut),st=new _3(T,I),ct=new b4,lt=new E4(Ee),ft=new h0(T,nt,F,at,p,s),dt=new s3(T,at,et),vt=new v3(P,tt,et,F),mt=new _0(P,Ee,tt),ht=new av(P,Ee,tt),tt.programs=ot.programs,T.capabilities=et,T.extensions=Ee,T.properties=I,T.renderLists=ct,T.shadowMap=dt,T.state=F,T.info=tt}m!==1009&&(w=new uv(m,t.width,t.height,o,r,i));let bt=new m3(T,P);function xt(e){e.preventDefault(),yo(`WebGLRenderer: Context Lost.`),E=!0}function St(){yo(`WebGLRenderer: Context Restored.`),E=!1;let e=tt.autoReset,t=dt.enabled,n=dt.autoUpdate,r=dt.needsUpdate,i=dt.type;yt(),tt.autoReset=e,dt.enabled=t,dt.autoUpdate=n,dt.needsUpdate=r,dt.type=i}function Ct(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function wt(e){let t=e.target;t.removeEventListener(`dispose`,wt),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){ot.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ot.releaseShaderCache(e)})(e),I.remove(e)}(t)}function Tt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&ut.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,un(e,t,r),e.side=0,e.needsUpdate=!0,un(e,t,r),e.side=2):un(e,t,r)}this.xr=bt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&e!==ue&&(ue=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){bt.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*ue,le*ue).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),F.viewport(re.copy(fe).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.scissor(ie.copy(pe).multiplyScalar(we()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){F.setScissorTest(me=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){N=e},this.getClearColor=function(e){return e.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ft.getClearColor(),r=ft.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),w!==null&&w.dispose(),ft.dispose(),ct.dispose(),lt.dispose(),L.dispose(),I.dispose(),nt.dispose(),at.dispose(),it.dispose(),_t.dispose(),vt.dispose(),ot.dispose(),bt.dispose(),bt.removeEventListener(`sessionstart`,en),bt.removeEventListener(`sessionend`,tn),nn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=Se),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:fs.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=nt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==ne)){let t=e===ne&&r.id===te;ut.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ut.numPlanes||v.numIntersection!==ut.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ln(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=un(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):un(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),et.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,L),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&pt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(b3===null&&(b3=new sp(y3,16,16,gi,ri),b3.name=`DFG_LUT`,b3.minFilter=br,b3.magFilter=br,b3.wrapS=hr,b3.wrapT=hr,b3.generateMipmaps=!1,b3.needsUpdate=!0),b3)),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&st.refreshFogUniforms(j,a),st.refreshMaterialUniforms(j,r,ue,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}_2.upload(P,dn(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(_2.upload(P,dn(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];vt.update(n,w),vt.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=it.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;_t.setup(i,r,s,n,c);let h,g=mt;if(c!==null&&(h=rt.get(c),(g=ht).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*we()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*we()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Ee.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?rt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=lt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,(_e=ut.init(this.clippingPlanes,ve))===!0&&ut.setGlobalState(this.clippingPlanes,t),D!==null&&dt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Tt(o,n,t,e),r.add(o)}else Tt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ee.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Et=null;function en(){nn.stop()}function tn(){nn.start()}let nn=new E1;function rn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=at.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=at.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rn(i[e],t,n,r)}function an(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&ut.setGlobalState(T.clippingPlanes,n),r&&F.viewport(re.copy(r)),i.length>0&&sn(i,t,n),a.length>0&&sn(a,t,n),o.length>0&&sn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function on(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ee.has(`EXT_color_buffer_half_float`)||Ee.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Ts(1,1,{generateMipmaps:!0,type:e?ri:Cr,minFilter:Sr,samples:Math.max(4,et.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fs.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&ft.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&ut.setGlobalState(T.clippingPlanes,r),sn(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),Ee.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&cn(o,t,n,s,l,c)}}function cn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ln(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function un(e,t,n){t.isScene!==!0&&(t=Se);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ot.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ot.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=nt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,wt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return fn(e,s),d}else s.uniforms=ot.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ot.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ut.uniform),fn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ln(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function dn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=_2.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function fn(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pn(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=et.textureFormatReadable(e.format),t.__typeReadable=et.textureTypeReadable(e.type)),t}nn.setAnimationLoop(function(e){Et&&Et(e)}),typeof self<`u`&&nn.setContext(self),this.setAnimationLoop=function(e){Et=e,bt.setAnimationLoop(e),e===null?nn.stop():nn.start()},bt.addEventListener(`sessionstart`,en),bt.addEventListener(`sessionend`,tn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=bt.enabled===!0&&bt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(t),t=bt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=lt.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,go,t.reversedDepth),ve=this.localClippingEnabled,_e=ut.init(this.clippingPlanes,ve),b=ct.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&rn(e,t,-1/0,T.sortObjects)}rn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,N),(Ce=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1)&&ft.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&ut.beginShadows();let i=x.state.shadowsArray;if(dt.render(i,e,t),_e===!0&&ut.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)on(n,r,e,i[t]);Ce&&ft.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];an(b,e,n,n.viewport)}}else r.length>0&&on(n,r,e,t),Ce&&ft.render(e),an(b,e,t)}M!==null&&ee===0&&(L.updateMultisampleRenderTarget(M),L.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),_t.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),_e===!0&&ut.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,F.viewport(re),F.scissor(ie),F.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(fe).multiplyScalar(ue).round(),ie.copy(pe).multiplyScalar(ue).round(),ae=me;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(re),F.scissor(ie),F.setScissorTest(ae),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=pn(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,gt.convert(c),gt.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=pn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,gt.convert(u),gt.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gt.convert(t.format),_=gt.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,F.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return go}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=fs._getDrawingBufferColorSpace(e),t.unpackColorSpace=fs._getUnpackColorSpace()}};function S3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ld;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=C3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=C3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function C3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?ni:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new yu(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var w3=2.15,T3=new Map;function E3(e){let t=T3.get(e);return t||T3.set(e,t={value:0}),t}var e6={position:{value:new H},couleur:{value:new G(0)}};function t6(e){let[t,n]=[e.x1-e.x0,e.z1-e.z0],r=Math.max(1,Math.round(Math.max(t,n)/5));return Array.from({length:r},(i,a)=>{let o=(a+.5)/r;return t>=n?{x:e.x0+o*t,y:w3,z:(e.z0+e.z1)/2}:{x:(e.x0+e.x1)/2,y:w3,z:e.z0+o*n}})}var n6={table:0,"table-diner":.4,secretaire:0,"table-basse":0,tabouret:0,gueridon:0,chaise:.1,lavabo:.05},r6=new Set([`portemanteau`,`plante`,`lampadaire`,`parapluies`,`globe`]),i6=class{monde;obstacles;sources;fenetres=[];constructor(e,t){this.monde=t,this.obstacles=e.meubles.filter(e=>!r6.has(e.modele)).map(e=>{let t=n6[e.modele],n=t??0;return{x0:e.x-e.l/2+n,x1:e.x+e.l/2-n,z0:e.z-e.p/2+n,z1:e.z+e.p/2-n,h:e.modele===`table-diner`?.75:e.h-.01,y0:t===void 0?0:e.modele===`table-diner`?.7:e.h-.06}}),this.sources=e.pieces.flatMap(e=>t6(e).map(t=>({pos:t,couleur:new G(e.lampe.teinte).multiplyScalar(e.lampe.force*2.6),piece:e.id})));for(let n of e.murs)for(let e of n.ouvertures){if(e.type!==`fenetre`&&e.type!==`porte-fenetre`)continue;let r=(e.de+e.a)/2,i=n.a.z===n.b.z;for(let a of[-.3,.3]){let o=i?{x:n.a.x+r,z:n.a.z+a}:{x:n.a.x+a,z:n.a.z+r},s=t.pieceDe(o);s&&this.fenetres.push({pos:{...o,y:(e.bas+e.haut)/2},piece:s})}}}cache(e,t){for(let n of this.obstacles){let[r,i]=[t.x-e.x,t.z-e.z],[a,o]=[0,1];for(let[t,s,c,l]of[[e.x,r,n.x0,n.x1],[e.z,i,n.z0,n.z1]]){if(Math.abs(s)<1e-6){(t<c||t>l)&&(o=-1);continue}let[e,n]=[(c-t)/s,(l-t)/s];a=Math.max(a,Math.min(e,n)),o=Math.min(o,Math.max(e,n))}if(a>=o)continue;let[s,c]=[e.y+(t.y-e.y)*a,e.y+(t.y-e.y)*o];if(Math.min(s,c)<n.h&&Math.max(s,c)>n.y0)return!0}return!1}point(e,t,n){let r={x:e.x+t.x*.04,y:e.y+t.y*.04,z:e.z+t.z*.04},i=[0,0,0,0];for(let o of this.sources){let s=o.piece===n,[c,l,u]=[o.pos.x-r.x,o.pos.y-r.y,o.pos.z-r.z],d=Math.hypot(c,l,u);if(d>(s?9:6)||!s&&(e.y>2||this.monde.murs.some(e=>a(r,o.pos,e))))continue;let f=(c*t.x+l*t.y+u*t.z)/d,p=0;if(f>0)for(let e of[-.22,0,.22])this.cache(r,{x:o.pos.x+e,y:o.pos.y,z:o.pos.z-e})||(p+=f/3);let m=p/(1+d*d*.22)+(s?.16:.03)/(1+d*.25);i[0]+=o.couleur.r*m,i[1]+=o.couleur.g*m,i[2]+=o.couleur.b*m}for(let e of this.fenetres){if(e.piece!==n)continue;let[a,o,s]=[e.pos.x-r.x,e.pos.y-r.y,e.pos.z-r.z],c=Math.hypot(a,o,s)+.01,l=Math.max(0,(a*t.x+o*t.y+s*t.z)/c);i[3]+=l*(this.cache(r,e.pos)?.15:1)/(1+c*c*.55)}return i}cuire(e,t,n){let[r,i]=[e.getAttribute(`position`),e.getAttribute(`normal`)],a=new Float32Array(r.count*4),[o,s]=[new H,new H],c=n&&new U().getNormalMatrix(n),l=new Map;for(let e=0;e<r.count;e++){if(o.fromBufferAttribute(r,e),s.fromBufferAttribute(i,e),n&&(o.applyMatrix4(n),s.applyMatrix3(c).normalize()),!t){a[e*4+3]=.12+.3*Math.max(0,s.y*.6-s.z*.5);continue}let u=`${o.x.toFixed(2)},${o.y.toFixed(2)},${o.z.toFixed(2)},${s.x.toFixed(1)},${s.y.toFixed(1)},${s.z.toFixed(1)}`,d=l.get(u);d||l.set(u,d=this.point(o,s,t)),a.set(d,e*4)}e.setAttribute(`cuit`,new yu(a,4))}},a6=`vec3(0.34, 0.5, 0.82)`;function o6(e){e.userData.vivant||(e.userData.vivant=!0,e.onBeforeCompile=e=>{e.uniforms.uLampePos=e6.position,e.uniforms.uLampeCouleur=e6.couleur,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uLampePos;
uniform vec3 uLampeCouleur;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        vec3 versLampe = (viewMatrix * vec4(uLampePos, 1.0)).xyz + vViewPosition;
        float dl = length(versLampe);
        reflectedLight.indirectDiffuse += diffuseColor.rgb * uLampeCouleur * (max(0.0, dot(normal, versLampe / dl)) / (1.0 + dl * dl * 0.22) + 0.16);`)},e.customProgramCacheKey=()=>`vivant`)}function s6(e){e.traverse(e=>{if(e instanceof K)for(let t of[e.material].flat())(t instanceof q||t instanceof yg)&&!t.userData.cuit&&o6(t)})}var c6=(e,t)=>e+Math.random()*(t-e);function l6(e,t,n){for(let r=0;r<26;r++){let[r,i,a]=[c6(0,t),c6(0,t),c6(t*.05,t*.3)],o=e.createRadialGradient(r,i,0,r,i,a);o.addColorStop(0,`rgba(18,12,6,${c6(0,n)})`),o.addColorStop(1,`rgba(18,12,6,0)`),e.fillStyle=o;for(let n of[-t,0,t])for(let o of[-t,0,t])e.setTransform(1,0,0,1,n,o),e.fillRect(r-a,i-a,2*a,2*a);e.resetTransform()}let r=e.getImageData(0,0,t,t);for(let e=0;e<r.data.length;e+=4){let t=c6(-9,9);for(let n=0;n<3;n++)r.data[e+n]+=t}e.putImageData(r,0,0)}var u6=(e,t,n)=>(r,i)=>{r.fillStyle=e,r.fillRect(0,0,i,i),r.fillStyle=n;for(let e=0;e<i;e+=i/4)r.fillRect(e,0,i/40,i);r.strokeStyle=t,r.fillStyle=t,r.lineWidth=i/170;for(let e=0;e<4;e++)for(let t=0;t<4;t++){let n=(e+.55)*(i/4),a=(t+(e%2?.5:0))*(i/4),o=i/9;r.beginPath(),r.moveTo(n,a+o),r.lineTo(n,a-o*.8),r.stroke();for(let e of[-1,1])for(let[t,i]of[[.75,.5],[.3,.72],[-.2,.5]])r.beginPath(),r.moveTo(n,a+t*o),r.quadraticCurveTo(n+e*i*o,a+(t-.05)*o,n+e*i*o*.9,a+(t-.62)*o),r.quadraticCurveTo(n+e*i*o*.2,a+(t-.45)*o,n,a+t*o),r.fill()}l6(r,i,.22)},d6=(e,t)=>(n,r)=>{let i=r/t;for(let a=0;a<t;a++){let t=-c6(0,r/2);for(;t<r;){let o=c6(r*.35,r*.7);n.fillStyle=e[Math.floor(c6(0,e.length))],n.fillRect(a*i,t,i,o),n.strokeStyle=`rgba(0,0,0,.13)`,n.lineWidth=1;for(let e=0;e<7;e++){let e=a*i+c6(2,i-2);n.beginPath(),n.moveTo(e,t),n.bezierCurveTo(e+c6(-3,3),t+o*.3,e+c6(-3,3),t+o*.7,e,t+o),n.stroke()}n.fillStyle=`rgba(0,0,0,.55)`,n.fillRect(a*i,t,i,1.5),t+=o}n.fillRect(a*i,0,1.5,r)}l6(n,r,.25)},f6=(e,t)=>{d6([`#3f2d1f`,`#453223`,`#39291c`],6)(e,t),e.fillStyle=`rgba(0,0,0,.28)`;for(let n=0;n<6;n++)e.fillRect(n*t/6,0,t/60,t);e.fillStyle=`rgba(255,210,150,.07)`;for(let n=0;n<6;n++)e.fillRect(n*t/6+t/50,0,t/90,t)},p6=(e,t,n,r)=>(i,a)=>{let o=a/r;i.fillStyle=n,i.fillRect(0,0,a,a);for(let n=0;n<r;n++)for(let a=0;a<r;a++)i.fillStyle=(n+a)%2?e:t,i.fillRect(n*o+1.5,a*o+1.5,o-3,o-3),i.fillStyle=`rgba(255,255,255,${c6(0,.06)})`,i.fillRect(n*o+1.5,a*o+1.5,o-3,3);l6(i,a,.3)},m6=(e,t=.25)=>(n,r)=>{n.fillStyle=e,n.fillRect(0,0,r,r),l6(n,r,t)},h6=e=>(t,n)=>{t.fillStyle=e,t.fillRect(0,0,n,n),t.fillStyle=`rgba(255,255,255,.05)`;for(let e=0;e<n;e+=4)t.fillRect(e,0,1.5,n),t.fillRect(0,e,n,1.5);l6(t,n,.1)},g6={"papier-vert":[u6(`#46523f`,`#66704f`,`#3b4636`),512,1.4],"papier-rose":[u6(`#6b4a48`,`#8a6257`,`#5d3f40`),512,1.4],"papier-bleu":[u6(`#33424f`,`#546676`,`#2a3743`),512,1.4],lambris:[f6,512,1.2],"carreau-blanc":[p6(`#8d9694`,`#98a09c`,`#555c5b`,10),512,1.5],platre:[m6(`#6f6c63`,.4),512,2.4],cuir:[(e=>(t,n)=>{t.fillStyle=e,t.fillRect(0,0,n,n),t.strokeStyle=`rgba(0,0,0,.16)`;for(let e=0;e<260;e++){let[e,r]=[c6(0,n),c6(0,n)];t.beginPath(),t.moveTo(e,r),t.lineTo(e+c6(-9,9),r+c6(-9,9)),t.stroke()}l6(t,n,.25)})(`#4a2a1a`),256,.8],faience:[p6(`#8f9384`,`#969a8c`,`#4c4b43`,8),512,1.6],parquet:[d6([`#4b3828`,`#54402d`,`#423224`,`#4e3a29`],7),512,1.2],carrelage:[p6(`#2f2f2e`,`#87826f`,`#22211f`,4),512,1.6],moquette:[h6(`#3a2f39`),256,1.2],plafond:[m6(`#66625a`,.2),256,3],crepi:[m6(`#4a4a4c`,.35),256,2],bois:[d6([`#493321`,`#4f3825`,`#432f1f`],3),256,.8],"bois-clair":[d6([`#7b5b38`,`#82613d`,`#745534`],3),256,.8],"bois-peint":[m6(`#7d7968`,.3),256,1],velours:[h6(`#56321f`),256,.6],drap:[h6(`#8d877a`),256,.8],metal:[m6(`#75777a`,.18),256,1],email:[m6(`#a3a294`,.15),256,1],tapis:[u6(`#4c2a26`,`#7d6040`,`#402220`),512,1.8],terre:[m6(`#1b211c`,.5),256,3],neutre:[m6(`#ffffff`,0),32,1]},_6=new Map,v6=new Map;function y6(e){return g6[e][2]}function b6(e,t){let n=`${e}/${t??``}`,r=_6.get(n);return r||(r=new q({map:function(e){let t=v6.get(e);if(!t){let[n,r]=g6[e];t=x6(r,r,e=>n(e,r)),t.wrapS=t.wrapT=mr,v6.set(e,t)}return t}(e),vertexColors:!0}),t?(r.userData.cuit=!0,function(e,t){e.onBeforeCompile=e=>{e.uniforms.uNiveau=E3(t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 cuit;
varying vec4 vCuit;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vCuit = cuit;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vCuit;
uniform float uNiveau;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.indirectDiffuse += diffuseColor.rgb * (vCuit.rgb * uNiveau + vCuit.a * ${a6});`)},e.customProgramCacheKey=()=>`cuit`}(r,t)):o6(r),_6.set(n,r)),r}function x6(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new wp(r);return i.colorSpace=lo,i.anisotropy=4,i}function S6(e,t,n,r={}){return x6(t,n,i=>{r.fond&&(i.fillStyle=r.fond,i.fillRect(0,0,t,n)),i.fillStyle=r.encre??`#1c1712`,i.textAlign=`center`,i.textBaseline=`middle`;let a=e.split(`
`);i.font=r.police??`bold ${Math.floor(n/a.length*.62)}px Georgia, serif`,a.forEach((e,r)=>i.fillText(e,t/2,n*(r+.54)/a.length,t*.94))})}var C6=new G;function w6(e){let t=y6(e.m),n;if(e.forme===`cylindre`)n=new rm(e.l/2,e.p/2,e.h,Math.max(e.l,e.p)<.1?8:14);else if(e.forme===`sphere`)n=(e.l<.1?new cg(.5,8,6):new cg(.5,14,10)).scale(e.l,e.h,e.p);else{n=new tm(e.l,e.h,e.p);let r=n.getAttribute(`uv`),i=[[e.p,e.h],[e.p,e.h],[e.l,e.p],[e.l,e.p],[e.l,e.h],[e.l,e.h]];for(let n=0;n<24;n++){let[a,o]=i[Math.floor(n/4)];r.setXY(n,r.getX(n)*a/t+e.x,r.getY(n)*o/t+e.y)}}return e.rx&&n.rotateX(e.rx),e.rz&&n.rotateZ(e.rz),e.ry&&n.rotateY(e.ry),n.translate(e.x,e.y,e.z)}var T6=class{eclairage;lots=new Map;constructor(e){this.eclairage=e}ajouter(e,t,n=0xffffff,r=!0){{C6.set(n);let e=t.getAttribute(`position`),i=new Float32Array(e.count*3);for(let t=0;t<e.count;t++){let n=r?.55+.45*Math.min(1,Math.max(0,e.getY(t))/.5):1;i.set([C6.r*n,C6.g*n,C6.b*n],t*3)}t.setAttribute(`color`,new yu(i,3))}let i=this.lots.get(e)??[];i.push(t.index?t.toNonIndexed():t),this.lots.set(e,i)}bloc(e,t){let n=w6(e);t&&n.applyMatrix4(t),this.ajouter(e.m,n,e.teinte)}finir(e=!0,t){let n=new W;for(let[r,i]of this.lots){let a=S3(i);this.eclairage?.cuisson.cuire(a,this.eclairage.piece,t);let o=new K(a,b6(r,this.eclairage&&(this.eclairage.piece??`dehors`)));o.castShadow=o.receiveShadow=e,n.add(o)}return n}};function E6(...e){let t=new T6;for(let n of e)t.ajouter(n.m,w6(n),n.teinte,!1);return t.finir()}function eb(e,t,n,r,i){let{pos:a,vue:o}=t.stations.find(e=>e.id===n),[s,c]=[o.oeil.x-o.cible.x,o.oeil.z-o.cible.z],l=Math.round(Math.atan2(s,c)/(Math.PI/2))*Math.PI/2;e.rotation.y=l,e.position.set(a.x+Math.sin(l)*i,r,a.z+Math.cos(l)*i)}function tb(e,t,n,r,i,a,o){let s=new K(new tm(e,t,n),new hf({visible:!1}));return s.position.set(r,i,a),s.userData=o,s}var nb=class{station=`coffre-fort`;groupe=new W;aide=`Un chiffre par morceau de photo, dans l’ordre de la comptine. Clique au-dessus ou en dessous d’une roue pour la tourner (flèches), puis tire la poignée (Entrée).`;cliquables=[];porte=new W;poignee=new W;bandes=[];valeurs=[];fleches=[];repere;x0;pas;choisie=0;ouverture=0;force=0;constructor(e,t){eb(this.groupe,e,`coffre-fort`,0,0);let[n,r]=[.68,1.06];this.porte.position.set(-n/2,.7,0);let i=new W;i.position.x=n/2,this.porte.add(i),i.add(E6({m:`metal`,l:n,h:r,p:.07,x:0,y:0,z:0,teinte:6055522},{m:`metal`,l:n-.08,h:r-.08,p:.02,x:0,y:0,z:.035,teinte:7240308},...[-1,1].flatMap(e=>[-1,1].map(t=>({m:`metal`,forme:`sphere`,l:.03,h:.03,p:.02,x:e*(n/2-.04),y:t*(r/2-.04),z:.045,teinte:0xb0a890}))),...[-.4,.4].map(e=>({m:`metal`,forme:`cylindre`,l:.05,p:.05,h:.13,x:-n/2-.005,y:e,z:.03,teinte:3817534})),{m:`neutre`,l:Math.min(.6,t*.105)+.04,h:.13,p:.012,x:0,y:.16,z:.047,teinte:1513754}));let a=new K(new ag(.42,.075),new q({map:S6(`UN CHIFFRE PAR SOUVENIR`,640,112,{fond:`#b08a45`,police:`bold 42px Georgia, serif`})}));a.position.set(0,.39,.047),i.add(a),this.pas=Math.min(.105,.6/t),this.x0=-((t-1)*this.pas)/2;let o=x6(64,640,e=>{e.fillStyle=`#e2d9bd`,e.fillRect(0,0,64,640),e.fillStyle=`#17120c`,e.font=`bold 52px Georgia, serif`,e.textAlign=`center`,e.textBaseline=`middle`;for(let t=0;t<10;t++)e.fillText(String(t),32,640-(t+.5)*64+3)}),s=new eh([new V(-.022,0),new V(.022,0),new V(0,.03)]);for(let e=0;e<t;e++){let t=o.clone();t.wrapT=mr,t.repeat.y=.13,this.bandes.push(t),this.valeurs.push(0);let n=this.x0+e*this.pas,r=new K(new ag(this.pas-.014,.1),new q({map:t}));r.position.set(n,.16,.055),i.add(r);for(let t of[1,-1]){let r=new K(new sg(s),new q({color:0xc8a860}));r.position.set(n,.16+t*.075,.05),t<0&&(r.rotation.z=Math.PI);let a=tb(this.pas,.09,.04,n,.16+t*.075,.07,{roue:e,sens:t,nom:t>0?`Chiffre suivant`:`Chiffre précédent`});this.fleches.push(r),this.cliquables.push(a),i.add(r,a)}}this.repere=new K(new ag(this.pas-.01,.006),new hf({color:0xffc070})),i.add(this.repere),this.poignee.position.set(0,-.14,.06),this.poignee.add(E6({m:`metal`,forme:`cylindre`,l:.07,p:.08,h:.05,x:0,y:0,z:0,rx:Math.PI/2,teinte:0xc0b89a},...[0,1,2].flatMap(e=>[{m:`metal`,l:.02,h:.15,p:.018,x:Math.sin(e*2.094)*.075,y:Math.cos(e*2.094)*.075,z:.02,rz:-e*2.094,teinte:0xc0b89a},{m:`metal`,forme:`sphere`,l:.034,h:.034,p:.034,x:Math.sin(e*2.094)*.15,y:Math.cos(e*2.094)*.15,z:.02,teinte:0xb08a45}])));let c=tb(.36,.36,.08,0,-.14,.09,{ouvrir:!0,nom:`Tirer la poignée`});this.cliquables.push(c),i.add(this.poignee,c);let l=E6({m:`metal`,forme:`cylindre`,l:.018,p:.018,h:.16,x:0,y:0,z:0,rz:Math.PI/2,teinte:0xe8b850},{m:`metal`,forme:`cylindre`,l:.07,p:.07,h:.014,x:-.1,y:0,z:0,rx:Math.PI/2,teinte:0xe8b850},{m:`metal`,l:.02,h:.045,p:.01,x:.065,y:-.024,z:0,teinte:0xe8b850});l.position.set(-.02,.3,-.12),l.rotation.x=-.5,this.groupe.add(this.porte,l),s6(this.groupe)}clic(e){return e.userData.ouvrir?{type:`ouvrir`}:(this.choisie=e.userData.roue,{type:`roue`,roue:this.choisie,sens:e.userData.sens})}touche(e){let t=this.valeurs.length;return e===`ArrowLeft`&&(this.choisie=(this.choisie+t-1)%t),e===`ArrowRight`&&(this.choisie=(this.choisie+1)%t),e===`ArrowUp`?{type:`roue`,roue:this.choisie,sens:1}:e===`ArrowDown`?{type:`roue`,roue:this.choisie,sens:-1}:e===`Enter`||e===`NumpadEnter`?{type:`ouvrir`}:null}survol(e){this.fleches.forEach((t,n)=>t.material.emissive.setHex(e&&e===this.cliquables[n]?8937504:0))}evenement(e){e.type===`son`&&e.nom===`coffre-bloque`&&(this.force=1)}maj(e,t,n){let r=e.casseTetes[`coffre-fort`];this.bandes.forEach((e,n)=>{let i=r.roues[n]-this.valeurs[n];i-=Math.round(i/10)*10,this.valeurs[n]+=i*Math.min(1,t*13),e.offset.y=this.valeurs[n]/10-.015}),this.repere.position.set(this.x0+this.choisie*this.pas,.102,.058),this.force=Math.max(0,this.force-t*2.5),this.ouverture+=(+!!r.resolu-this.ouverture)*Math.min(1,t*2),this.poignee.rotation.z=Math.sin(n*40)*.12*this.force-Math.min(1,this.ouverture*3)*1.6,this.porte.rotation.y=-Math.max(0,this.ouverture-.2)*2.2}},rb=[{texte:`− 1 h`,minutes:-60},{texte:`− 5 min`,minutes:-5},{texte:`+ 5 min`,minutes:5},{texte:`+ 1 h`,minutes:60}],ib=class{actif;station=`horloge`;groupe=new W;aide=`Règle les aiguilles avec les quatre plaques (flèches du clavier), puis lance le balancier (Entrée) pour vérifier l’heure.`;cliquables=[];heures;minutes;balancier;plaques=[];cadran;angle=null;elan=0;constructor(e,t){this.actif=t,eb(this.groupe,e,`horloge`,0,.005);let n=x6(384,384,e=>{e.translate(192,192),e.fillStyle=`#e6dcc0`,e.beginPath(),e.arc(0,0,190,0,7),e.fill(),e.strokeStyle=`#3a2a18`,e.lineWidth=4,e.beginPath(),e.arc(0,0,180,0,7),e.arc(0,0,158,0,7),e.stroke(),e.fillStyle=`#1c140c`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`bold 40px Georgia, serif`;for(let t=1;t<=12;t++)e.fillText(String(t),Math.sin(t*Math.PI/6)*128,-Math.cos(t*Math.PI/6)*128);for(let t=0;t<60;t++)e.save(),e.rotate(t*Math.PI/30),e.fillRect(-2,-180,t%5?2:6,22),e.restore();e.fillStyle=`#8a7a5a`,e.font=`italic 19px Georgia, serif`,e.fillText(`Morbier`,0,62)});this.cadran=new K(new nm(.2,40),new q({map:n,emissive:1710098,emissiveMap:n})),this.cadran.position.set(0,1.72,0);let r=new K(new lg(.207,.014,10,40),new q({color:0xb08a45}));r.position.copy(this.cadran.position);let i=(e,t,n)=>{let r=new K(new tm(t,e,.004).translate(0,e/2-.02,0),new q({color:1314828}));return r.position.set(0,1.72,n),r};this.heures=i(.13,.014,.01),this.minutes=i(.185,.008,.016);let a=new K(new cg(.012,10,8),new q({color:0xb08a45}));a.position.set(0,1.72,.018),this.groupe.add(this.cadran,r,this.heures,this.minutes,a),rb.forEach((e,t)=>{let n=new K(new tm(.115,.062,.016),new q({map:S6(e.texte,192,104,{fond:`#c0a05c`,police:`bold 44px Georgia, serif`})}));n.position.set(-.186+t*.124,1.445,.012),n.userData={minutes:e.minutes,nom:`${e.minutes>0?`Avancer`:`Reculer`} de ${Math.abs(e.minutes)===60?`1 heure`:`5 minutes`}`},this.plaques.push(n),this.cliquables.push(n),this.groupe.add(n)}),this.balancier=E6({m:`metal`,l:.012,h:.5,p:.006,x:0,y:-.25,z:0,teinte:0xb08a45},{m:`metal`,forme:`cylindre`,l:.13,p:.13,h:.016,x:0,y:-.52,z:0,rx:Math.PI/2,teinte:0xe0b860}),this.balancier.position.set(0,1.32,-.1);let o=new K(new ag(.3,.05),new q({map:S6(`LANCER LE BALANCIER`,480,80,{fond:`#6a4a2a`,encre:`#ecd9a8`,police:`bold 40px Georgia, serif`})}));o.position.set(0,1.35,.018);let s=tb(.42,.62,.05,0,1.06,.01,{balancier:!0,nom:`Lancer le balancier`}),c=new K(new ag(.4,.94),new hf({color:0x9fb8c8,transparent:!0,opacity:.05,depthWrite:!1}));if(c.position.set(0,.83,0),this.cliquables.push(s),this.groupe.add(this.balancier,s,c),t)this.groupe.add(o);else for(let e of this.plaques)e.visible=!1;s6(this.groupe)}clic(e){return e.userData.balancier?{type:`balancier`}:(e.position.z=.004,{type:`tourner`,minutes:e.userData.minutes})}touche(e){let t={ArrowLeft:-5,ArrowRight:5,ArrowUp:60,ArrowDown:-60}[e];return t?{type:`tourner`,minutes:t}:e===`Enter`||e===`NumpadEnter`||e===`Space`?{type:`balancier`}:null}survol(e){for(let t of this.plaques)t.material.emissive.setHex(t===e?4469528:0)}evenement(e){e.type===`son`&&(e.nom===`cloche-felee`||e.nom===`carillon`)&&(this.elan=1)}maj(e,t,n){let r=e.casseTetes.horloge;this.angle===null&&(this.angle=r.affichee);let i=r.affichee-this.angle;i-=Math.round(i/720)*720,this.angle+=i*Math.min(1,t*11),this.heures.rotation.z=-this.angle/720*Math.PI*2,this.minutes.rotation.z=-this.angle/60*Math.PI*2;for(let e of this.plaques)e.position.z=Math.min(.012,e.position.z+t*.05);for(let e of this.plaques)e.userData.nom=`${e.userData.minutes>0?`Avancer`:`Reculer`} de ${Math.abs(e.userData.minutes)===60?`1 heure`:`5 minutes`} (elle marque ${Ee(r.affichee)})`;this.elan=r.resolu||!this.actif?1:Math.max(0,this.elan-t*.5),this.balancier.rotation.z=Math.sin(n*3.1)*.14*this.elan}},ab=class{reveil=new W;corps;aiguilles;constructor(e,t){let n=x6(128,128,e=>{e.fillStyle=`#e4dcc0`,e.beginPath(),e.arc(64,64,64,0,7),e.fill(),e.fillStyle=`#1c1712`,e.font=`bold 18px Georgia, serif`,e.textAlign=`center`,e.textBaseline=`middle`;for(let t=1;t<=12;t++)e.fillText(String(t),64+Math.sin(t*Math.PI/6)*49,64-Math.cos(t*Math.PI/6)*49)});this.corps=E6({m:`neutre`,forme:`cylindre`,l:.15,p:.15,h:.06,x:0,y:.095,z:0,rx:Math.PI/2,teinte:8006176},...[-1,1].flatMap(e=>[{m:`neutre`,forme:`sphere`,l:.06,h:.045,p:.06,x:e*.045,y:.182,z:0,rz:-e*.5,teinte:0xb08a45},{m:`neutre`,l:.014,h:.05,p:.014,x:e*.05,y:.02,z:0,rz:e*.4,teinte:0xb08a45}]));let r=new K(new nm(.066,24),new q({map:n,emissive:3359778,emissiveMap:n}));r.position.set(0,.095,.0315);let i=(e,t)=>{let n=new K(new ag(t,e).translate(0,e/2,0),new hf({color:1182728}));return n.position.set(0,.095,.034),n};this.aiguilles=[i(.03,.007),i(.05,.005)],this.corps.add(r,...this.aiguilles),this.reveil.add(this.corps),this.reveil.position.set(e.x,e.y,e.z),this.reveil.rotation.y=Math.atan2(t.x-e.x,t.z-e.z),s6(this.reveil)}maj(e,t){let n=e.casseTetes[`reveil-tele`],r=n.reveil===`sonne`&&n.silence<=0;this.corps.rotation.z=r?Math.sin(t*70)*.09:0,this.corps.position.y=r?Math.abs(Math.sin(t*45))*.008:0;let i=n.reveil===`arrete`?n.heure*60+n.minutes:t*90;this.aiguilles[0].rotation.z=-i/720*Math.PI*2,this.aiguilles[1].rotation.z=-i/60*Math.PI*2}},ob=.13,sb=class{station=`piano`;groupe=new W;aide=`Clique sur les touches, ou 1 à 8. Clique sur la partition (ou R) pour réécouter.`;cliquables=[];touches=[];partition;survolee=null;constructor(e){eb(this.groupe,e,`piano`,0,-.13),this.groupe.add(E6({m:`neutre`,l:1.07,h:.02,p:.24,x:0,y:.775,z:0,teinte:789e3})),L.forEach((e,t)=>{let n=(t-3.5)*ob,r=new W;r.position.set(n,.81,-.11);let i=new yg({color:0xcfc6ac,roughness:.35,emissive:0xffa84a,emissiveIntensity:0}),a=new K(new tm(.124,.035,.22).translate(0,0,.11),i);a.receiveShadow=!0,r.add(a);let o=new K(new tm(.11800000000000001,.012,.21),new q({color:1708554}));o.position.set(n,.788,0);let s=new W;s.userData={note:t,nom:e},s.add(r,o),this.cliquables.push(s),this.groupe.add(s);let c=new K(new ag(ob*.86,.05),new q({map:S6(e.toUpperCase(),160,72,{fond:`#a8894e`,police:`bold 44px Georgia, serif`})}));c.position.set(n,.874,-.128),c.rotation.x=-.35,this.groupe.add(c),this.touches.push({pivot:r,corps:a,mat:i,enfonce:0,lueur:0})});for(let e of[0,1,3,4,5]){let t=new K(new tm(.05,.03,.12),new yg({color:723466,roughness:.3}));t.position.set((e-3)*ob,.842,-.05),this.groupe.add(t)}this.partition=new K(new ag(.27,.2),new q({map:S6(`RÉÉCOUTER
♪ ♫ ♪`,320,236,{fond:`#cbbf9e`,police:`bold 44px Georgia, serif`})})),this.partition.position.set(0,1.1,-.115),this.partition.rotation.x=-.16,this.partition.userData={reecouter:!0,nom:`Réécouter la mélodie`},this.groupe.add(this.partition),this.cliquables.push(this.partition)}clic(e){return e.userData.reecouter?{type:`reecouter`}:{type:`touche`,note:e.userData.note}}touche(e){let t=/^(?:Digit|Numpad)([1-8])$/.exec(e);return t?{type:`touche`,note:Number(t[1])-1}:e===`KeyR`?{type:`reecouter`}:null}survol(e){this.survolee=e}evenement(e){e.type===`son`&&e.nom===`piano`&&e.note!==void 0&&(this.touches[e.note].enfonce=1,this.touches[e.note].lueur=1)}maj(e,t){let n=e.casseTetes.piano;this.touches.forEach((e,r)=>{e.pivot.visible=n.presentes[r],e.enfonce=Math.max(0,e.enfonce-t*3.2),e.lueur=Math.max(0,e.lueur-t*1.7),e.pivot.rotation.x=Math.min(1,e.enfonce*2)*.075;let i=n.phase===`ecoute`?rt(n)?1.1:.35:.12;e.mat.emissiveIntensity=e.lueur*i+(this.survolee?.userData.note===r?.07:0)}),this.partition.visible=n.phase!==`reparation`}},cb=e({LAITON:()=>lb,LIVRES:()=>ub,assiettes:()=>_b,balle:()=>m8,bobine:()=>d8,bocal:()=>gb,boite:()=>Eb,bol:()=>vb,bougie:()=>f8,bouteille:()=>pb,casserole:()=>e8,chaussures:()=>i8,chiffon:()=>r8,conserve:()=>hb,couverts:()=>t8,cube:()=>p8,enveloppe:()=>l8,feuilles:()=>c8,flacon:()=>o8,fromage:()=>Cb,lait:()=>mb,linge:()=>n8,livre:()=>s8,marteau:()=>_8,oeufs:()=>wb,ourson:()=>h8,pain:()=>Sb,pinceaux:()=>y8,plante:()=>x8,plat:()=>Tb,pomme:()=>xb,potPeinture:()=>b8,poupee:()=>g8,rangee:()=>S8,rouleau:()=>a8,stylo:()=>u8,tasse:()=>yb,tournevis:()=>v8,verre:()=>bb}),lb=0xb08a45,ub=[7024422,3099196,8020019,2964053,5059920,8812636],X=e=>({m:`neutre`,...e}),db=(e,t,n,r,i,a,o=e)=>X({forme:`cylindre`,l:e,p:o,h:t,x:n,y:r+t/2,z:i,teinte:a}),fb=(e,t,n,r,i,a=1)=>X({forme:`sphere`,l:e,h:e*a,p:e,x:t,y:n+e*a/2,z:r,teinte:i}),pb=(e,t,n,r=2572332,i=.26)=>[db(.066,i*.62,e,t,n,r),db(.026,i*.14,e,t+i*.62,n,r,.066),db(.026,i*.24,e,t+i*.76,n,r),db(.068,i*.24,e,t+i*.2,n,0xcabf9c)],mb=(e,t,n)=>[db(.075,.15,e,t,n,0xd8d6cb),db(.04,.05,e,t+.15,n,0xd8d6cb,.075),db(.045,.015,e,t+.2,n,8007464)],hb=(e,t,n,r=0x9a3b2c,i=.11)=>[db(.074,i,e,t,n,9079948),db(.076,i*.72,e,t+i*.14,n,r)],gb=(e,t,n,r)=>[db(.085,.12,e,t,n,r),db(.07,.025,e,t+.12,n,lb)],_b=(e,t,n,r=5,i=.2)=>Array.from({length:r},(r,a)=>db(i,.011,e+a%2*.004,t+a*.014,n,a%3?0xcfcab9:0xb9c0c0,i*.62)),vb=(e,t,n,r=0xb8ae94,i=.13)=>[db(i,.06,e,t,n,r,i*.5),db(i*.86,.004,e,t+.059,n,3814186)],yb=(e,t,n,r=0xc4bda8)=>[db(.075,.07,e,t,n,r,.055),db(.062,.003,e,t+.069,n,2891800),X({l:.03,h:.035,p:.01,x:e+.045,y:t+.035,z:n,teinte:r})],bb=(e,t,n)=>[db(.062,.1,e,t,n,0x9fb0b0,.05)],xb=(e,t,n,r=8202782)=>[fb(.075,e,t,n,r,.9),db(.006,.02,e,t+.06,n,2759440)],Sb=(e,t,n)=>[X({forme:`sphere`,l:.26,h:.1,p:.12,x:e,y:t+.045,z:n,teinte:0x9a6a35}),...[-.06,0,.06].map(r=>X({l:.012,h:.012,p:.08,x:e+r,y:t+.092,z:n,ry:.5,teinte:0xc49a60}))],Cb=(e,t,n)=>[db(.17,.012,e,t,n,0xa8a08a),db(.12,.05,e,t+.012,n,0xc9a243)],wb=(e,t,n)=>[X({l:.24,h:.035,p:.1,x:e,y:t+.018,z:n,teinte:7829100}),...[0,1,2,3,4].flatMap(r=>r===3?[]:[fb(.04,e-.09+r*.045,t+.025,n-.02,0xd0b99a,1.25)])],Tb=(e,t,n,r=5913122)=>[X({l:.26,h:.05,p:.17,x:e,y:t+.025,z:n,teinte:9411228}),X({l:.23,h:.01,p:.14,x:e,y:t+.052,z:n,teinte:r})],Eb=(e,t,n,r,i,a,o,s=0)=>[X({l:r,h:i,p:a,x:e,y:t+i/2,z:n,ry:s,teinte:o}),X({l:r*.7,h:i*.3,p:a+.003,x:e,y:t+i*.62,z:n,ry:s,teinte:0xd2c7a6})],e8=(e,t,n,r=.2,i=9067066)=>[X({m:`metal`,forme:`cylindre`,l:r,p:r*.95,h:.11,x:e,y:t+.055,z:n,teinte:i}),db(r*.9,.004,e,t+.108,n,1709587),X({l:.19,h:.014,p:.02,x:e+r/2+.09,y:t+.09,z:n,teinte:1907482})],t8=(e,t,n)=>[X({l:.32,h:.012,p:.22,x:e,y:t+.006,z:n,teinte:5914664}),...[-.1,0,.1].map(r=>X({l:.008,h:.03,p:.22,x:e+r+.05,y:t+.02,z:n,teinte:5914664})),...Array.from({length:9},(r,i)=>X({m:`metal`,l:.014,h:.008,p:.17,x:e-.13+i*.031,y:t+.018+i%3*.004,z:n+i%2*.012,ry:i%4*.05-.07,teinte:0xc4c4bc}))],n8=(e,t,n,r=4,i=[0x9a9486,7307142,9067082],a=.28,o=.24)=>Array.from({length:r},(r,s)=>({m:`drap`,l:a-s%2*.02,h:.036,p:o-s%3*.012,x:e+s*7%3*.006,y:t+.019+s*.038,z:n,teinte:i[s%i.length]})),r8=(e,t,n,r)=>[{m:`drap`,forme:`sphere`,l:.24,h:.09,p:.2,x:e,y:t+.03,z:n,teinte:r},{m:`drap`,forme:`sphere`,l:.13,h:.1,p:.16,x:e+.07,y:t+.04,z:n+.04,ry:.6,teinte:r}],i8=(e,t,n,r=2759700)=>[-.05,.05].flatMap(i=>[X({m:`cuir`,l:.075,h:.05,p:.23,x:e+i,y:t+.025,z:n,teinte:r}),X({m:`cuir`,l:.07,h:.05,p:.09,x:e+i,y:t+.07,z:n-.065,teinte:r})]),a8=(e,t,n)=>[db(.105,.1,e,t,n,0xc6c2b4),db(.035,.102,e,t,n,5917240)],o8=(e,t,n,r=5913116,i=.09)=>[db(.042,i,e,t,n,r),db(.024,.022,e,t+i,n,0xc9c5b8),X({l:.03,h:i*.5,p:.044,x:e,y:t+i*.45,z:n,teinte:0xcabf9c})],s8=(e,t,n,r,i=0,a=.15,o=.21)=>[X({l:a,h:.026,p:o,x:e,y:t+.013,z:n,ry:i,teinte:r}),X({l:a-.012,h:.02,p:o+.002,x:e+.004,y:t+.013,z:n,ry:i,teinte:0xcbbf9d})],c8=(e,t,n,r=3)=>Array.from({length:r},(r,i)=>X({l:.15,h:.002,p:.21,x:e+i*5%3*.02-.02,y:t+.002+i*.002,z:n+i*3%4*.012,ry:i*.5-.4,teinte:i%2?0xc9c0a2:12037e3})),l8=(e,t,n,r=.2)=>[X({l:.16,h:.004,p:.1,x:e,y:t+.004,z:n,ry:r,teinte:0xb9a985}),X({l:.022,h:.005,p:.026,x:e+.05,y:t+.005,z:n-.03,ry:r,teinte:8202782})],u8=(e,t,n,r=.4,i=1780293)=>[X({l:.14,h:.01,p:.01,x:e,y:t+.006,z:n,ry:r,teinte:i})],d8=(e,t,n,r)=>[db(.034,.04,e,t,n,r),db(.04,.005,e,t,n,0xb08a60),db(.04,.005,e,t+.04,n,0xb08a60)],f8=(e,t,n,r=.13)=>[db(.075,.015,e,t,n,lb),db(.026,r,e,t+.015,n,0xcfc6ae),db(.004,.012,e,t+r+.015,n,1380621)],p8=(e,t,n,r,i=.3)=>[X({l:.065,h:.065,p:.065,x:e,y:t+.033,z:n,ry:i,teinte:r}),X({l:.045,h:.045,p:.067,x:e,y:t+.033,z:n,ry:i,teinte:0xcabf9c})],m8=(e,t,n,r=.13,i=9187110)=>[fb(r,e,t,n,i),X({forme:`cylindre`,l:r*1.01,p:r*1.01,h:r*.16,x:e,y:t+r/2,z:n,rz:.4,teinte:0xc9c0a2})],h8=(e,t,n,r=0,i=8017458)=>{let[a,o]=[Math.sin(r),Math.cos(r)],s=(r,s,c,l,u=i,d=1)=>({m:`velours`,forme:`sphere`,l:r,h:r*d,p:r,x:e+s*o+l*a,y:t+c,z:n-s*a+l*o,teinte:u});return[s(.17,0,.09,0,i,1.15),s(.13,0,.235,.01),s(.055,0,.215,.06,0xb09070),...[-1,1].flatMap(e=>[s(.045,e*.05,.295,0),s(.07,e*.09,.13,.03),s(.08,e*.06,.035,.09),{...s(.014,e*.026,.25,.07,328965),m:`neutre`}])]},g8=(e,t,n,r=5925498)=>[db(.035,.15,e,t,n,r,.11),fb(.075,e,t+.15,n,0xc6a88c),X({forme:`sphere`,l:.084,h:.06,p:.084,x:e,y:t+.205,z:n-.008,teinte:2759184})],_8=(e,t,n,r=0)=>[X({m:`bois-clair`,l:.26,h:.022,p:.026,x:e,y:t+.02,z:n,ry:r}),X({m:`metal`,l:.032,h:.032,p:.11,x:e+Math.cos(r)*.13,y:t+.02,z:n-Math.sin(r)*.13,ry:r})],v8=(e,t,n,r,i=0)=>[X({l:.09,h:.026,p:.026,x:e,y:t+.013,z:n,ry:i,teinte:r}),X({m:`metal`,l:.13,h:.008,p:.008,x:e+Math.cos(i)*.11,y:t+.013,z:n-Math.sin(i)*.11,ry:i})],y8=(e,t,n)=>[db(.07,.09,e,t,n,8027256),...[0,1,2].map(r=>X({l:.01,h:.2,p:.01,x:e-.015+r*.015,y:t+.12,z:n,rz:(r-1)*.16,teinte:0x9a7a50}))],b8=(e,t,n,r)=>[X({m:`metal`,forme:`cylindre`,l:.17,p:.17,h:.18,x:e,y:t+.09,z:n}),db(.172,.1,e,t+.03,n,r)],x8=(e,t,n,r,i=3753770)=>[db(.24,.24,e,t,n,8014388,.17),...Array.from({length:15},(a,o)=>{let s=o*2.4,c=.35+o*7%10/14;return X({forme:`sphere`,l:.05,h:r*.42*c+.12,p:.13,x:e+Math.cos(s)*.14*c,y:t+.2+r*.36*c+o%4*r*.07,z:n+Math.sin(s)*.14*c,ry:-s,rz:-Math.cos(s)*.5,rx:Math.sin(s)*.5,teinte:o%3?i:5069364})})],S8=(e,t,n,r,i,a=[9,9])=>{let o=[],s=e;for(let e=0;s<t-.03;e++){let t=.028+(e*11+i*5)%5*.007,c=.21+(e*13+i*7)%7*.016;(s<a[0]||s>a[1])&&(e*7+i*5)%13!=0&&o.push(X({l:t-.003,h:c,p:.17+e*3%4*.012,x:s+t/2,y:n+c/2,z:r,teinte:ub[(e*5+i*3)%6],rz:(e*3+i)%17==0?.1:0})),s+=t}return o},C8=.765,w8=class{actif;station=`table`;groupe=new W;aide=`Clique sur un carton, puis sur un autre, pour les échanger. Quand tout le monde est placé, sonne la clochette (Entrée). Clavier : numéros des chaises.`;cliquables=[];sieges=new W;cartons;cloche;n=0;choisi=null;survole=null;tinte=0;constructor(e,t){this.actif=t,eb(this.groupe,e,`table`,0,-.5),this.cartons=ft.map(e=>{let t=new W,n=S6(e,256,96,{fond:`#e8dfc4`,police:`italic bold 58px Georgia, serif`});for(let e of[1,-1]){let r=new K(new ag(.23,.092),new q({map:n,side:2}));r.position.set(0,.034,e*.03),r.rotation.set(e>0?-.72:.72,e>0?0:Math.PI,0,`YXZ`),t.add(r)}return t.visible=!1,this.groupe.add(t),t}),this.cloche=E6({m:`metal`,forme:`cylindre`,l:.03,p:.11,h:.075,x:0,y:.045,z:0,teinte:0xe0b050},{m:`metal`,forme:`cylindre`,l:.012,p:.016,h:.09,x:0,y:.12,z:0,teinte:4861976},{m:`metal`,forme:`sphere`,l:.028,h:.028,p:.028,x:0,y:.17,z:0,teinte:4861976}),this.cloche.position.set(0,C8,0);let n=tb(.2,.24,.2,0,.865,0,{sonner:!0,nom:`Sonner la clochette`});this.cliquables.push(n),this.groupe.add(this.sieges,this.cloche,n,E6(...f8(-.28,C8,0,.2),...f8(.28,C8,0,.14))),this.cloche.visible=t,s6(this.groupe)}place(e){let t=e/this.n*Math.PI*2;return[Math.sin(t),-Math.cos(t),t]}dresser(e){this.n=e,this.choisi=null,this.sieges.clear(),this.cliquables.splice(1);for(let t=0;t<e;t++){let[e,n,r]=this.place(t),[i,a]=[e*.6,n*.3],o=E6(..._b(0,0,0,2,.21),{m:`metal`,l:.012,h:.006,p:.16,x:-.135,y:.004,z:0},{m:`metal`,l:.012,h:.006,p:.16,x:.135,y:.004,z:0});o.position.set(i,C8,a);let s=E6({m:`bois`,l:.4,h:.035,p:.38,x:0,y:.46,z:0},{m:`velours`,l:.36,h:.03,p:.34,x:0,y:.49,z:0,teinte:0xc06058},...[-1,1].flatMap(e=>[-1,1].map(t=>({m:`bois`,l:.035,h:.46,p:.035,x:e*.17,y:.23,z:t*.16}))),...[-1,1].map(e=>({m:`bois`,l:.035,h:.5,p:.03,x:e*.17,y:.7,z:-.17})),...[.68,.8,.92].map(e=>({m:`bois`,l:.34,h:.05,p:.02,x:0,y:e,z:-.17})));s.position.set(e*1.02,0,n*.68),s.rotation.y=Math.PI-r+Math.PI;let c=new K(new nm(.036,20).rotateX(-Math.PI/2),new q({map:S6(String(t+1),64,64,{fond:`#a8894e`,police:`bold 44px Georgia, serif`})}));c.position.set(i+.15,.769,a+.09);let l=tb(.34,.14,.26,i,.8150000000000001,a,{siege:t});this.cliquables.push(l),this.sieges.add(o,s,l),this.actif&&this.sieges.add(c)}s6(this.sieges)}choisir(e){if(this.choisi===null||this.choisi===e)return this.choisi=this.choisi===e?null:e,null;let t=this.choisi;return this.choisi=null,{type:`echanger`,a:t,b:e}}clic(e){return e.userData.sonner?{type:`sonner`}:this.choisir(e.userData.siege)}touche(e){let t=/^(?:Digit|Numpad)([1-6])$/.exec(e);return t&&Number(t[1])<=this.n?this.choisir(Number(t[1])-1):e===`Enter`||e===`NumpadEnter`?{type:`sonner`}:null}survol(e){this.survole=e?.userData.siege??null}evenement(e){e.type===`son`&&e.nom===`clochette`&&(this.tinte=1)}maj(e,t,n){let r=e.casseTetes.table;if(r.n!==this.n&&this.dresser(r.n),this.actif){this.cartons.forEach((e,n)=>{let i=r.places.indexOf(n),a=!e.visible;if(e.visible=i>=0,i<0)return;let[o,s]=this.place(i),c={x:o*.6,y:.79+(this.choisi===i?.075:this.survole===i?.02:0),z:s*.3},l=a?1:Math.min(1,t*9);e.position.x+=(c.x-e.position.x)*l,e.position.z+=(c.z-e.position.z)*l,e.position.y+=(c.y-e.position.y)*l});for(let e of this.cliquables)e.userData.siege!==void 0&&(e.userData.nom=`Chaise ${e.userData.siege+1} : ${ft[r.places[e.userData.siege]]}`);this.tinte=Math.max(0,this.tinte-t*1.4),this.cloche.rotation.z=Math.sin(n*34)*.3*this.tinte,this.cloche.position.y=C8+this.tinte*.05}}},T8=.106,E8=.53,ex=class{station=`tableau`;groupe=new W;aide;cliquables=[];modules=[];levier=new W;eclair=new a1(0x9cc8ff,0,4);voyant=new hf({color:4198408});contour;x0;tire=0;constructor(e,t){let n=t.valeurs.length;this.aide=`Clique sur un emplacement vide pour y poser un disjoncteur retrouvé. Lève-en ${t.aLever} pour atteindre le total, puis tire le levier. Clavier : 1 à ${n}, puis Entrée.`,this.x0=-.1-(n-1)*T8/2,eb(this.groupe,e,`tableau`,1.5,-.05),this.groupe.add(E6({m:`metal`,l:1.32,h:.66,p:.08,x:0,y:0,z:.04,teinte:9080976},{m:`neutre`,l:1.24,h:.58,p:.012,x:0,y:0,z:.083,teinte:2369578},{m:`metal`,l:.02,h:.66,p:.44,x:-.67,y:0,z:.28,teinte:9080976},{m:`metal`,forme:`cylindre`,l:.04,p:.04,h:.9,x:-.3,y:.75,z:.03,teinte:6316128},{m:`metal`,l:n*T8+.02,h:.02,p:.02,x:-.1,y:-.02,z:.095,teinte:0xb0b0a8}));for(let e=0;e<n;e++){let t=new W;t.position.set(this.x0+e*T8,0,.09);let n=new W;n.add(E6({m:`neutre`,l:.094,h:.24,p:.05,x:0,y:0,z:.025,teinte:0xc8c4b4}));let r=new K(new tm(.034,.075,.03).translate(0,.03,.015),new q({color:1776670}));r.position.set(0,0,.05);let i=new hf({color:2236962}),a=new K(new nm(.009,12),i);a.position.set(0,.092,.052),n.add(r,a);let o=new K(new tm(.09,.23,.01),new q({color:460551}));t.add(n,o),t.userData={emplacement:e},this.cliquables.push(t),this.groupe.add(t),this.modules.push({corps:n,manette:r,trou:o,temoin:i})}this.levier.position.set(E8,-.12,.1),this.levier.add(E6({m:`neutre`,l:.035,h:.2,p:.03,x:0,y:.1,z:.03,teinte:5265498},{m:`neutre`,forme:`sphere`,l:.075,h:.075,p:.075,x:0,y:.21,z:.04,teinte:10495e3}));let r=new K(new tm(.17,.42,.08),new hf({visible:!1}));r.position.set(E8,0,.16),r.userData={levier:!0,nom:`Tirer le levier général`},this.cliquables.push(r);let i=new K(new nm(.02,20),this.voyant);i.position.set(E8,.235,.0935);let a=new K(new og(.02,.029,20),new q({color:0x9a9a92}));a.position.copy(i.position),this.eclair.position.set(0,0,.5),this.contour=new K(new ag(.11,.26),new hf({color:0xffd9a0,transparent:!0,opacity:.16,depthWrite:!1})),this.contour.visible=!1,this.groupe.add(this.levier,r,i,a,this.eclair,this.contour),this.etiqueter(t)}etiqueter(e){e.valeurs.forEach((e,t)=>{let n=new K(new ag(.076,.044),new q({map:S6(`${e} A`,128,74,{fond:`#f2ecd6`,encre:`#0a0806`,police:`bold 58px Arial, sans-serif`})}));n.position.set(0,-.086,.052),this.modules[t].corps.add(n),this.cliquables[t].userData.valeur=e});let t=new K(new ag(.9,.09),new q({map:S6(`${e.aLever} circuits levés = ${e.total} A${e.voisins?` exactement`:`, jamais deux voisins`}`,1240,124,{fond:`#d9c46a`,police:`bold 62px Arial, sans-serif`})}));t.position.set(-.1,.215,.092);let n=new K(new ag(.16,.035),new q({map:S6(`GÉNÉRAL`,256,56,{fond:`#a02418`,encre:`#f3e8d0`,police:`bold 38px Arial, sans-serif`})}));n.position.set(E8,-.235,.092),this.groupe.add(t,n)}clic(e){return e.userData.levier?{type:`levier`}:{type:`basculer`,emplacement:e.userData.emplacement}}touche(e){let t=/^(?:Digit|Numpad)([1-9])$/.exec(e);return t&&Number(t[1])<=this.modules.length?{type:`basculer`,emplacement:Number(t[1])-1}:e===`Enter`||e===`NumpadEnter`?{type:`levier`}:null}survol(e){let t=e?.userData.emplacement;this.contour.visible=e!==null,this.contour.scale.set(t===void 0?1.5:1,t===void 0?1.55:1,1),this.contour.position.set(t===void 0?E8:this.x0+t*T8,0,.17)}evenement(e){e.type===`son`&&(e.nom===`court-circuit`&&(this.eclair.intensity=14),e.nom===`court-circuit`||e.nom===`courant`)&&(this.tire=1)}maj(e,t){let n=e.casseTetes.tableau;this.modules.forEach((e,r)=>{e.corps.visible=n.presents[r],e.trou.visible=!n.presents[r],this.cliquables[r].userData.nom=n.presents[r]?`${n.valeurs[r]} A, ${n.leves[r]?`levé`:`baissé`}`:`Emplacement vide`;let i=n.leves[r]?0:Math.PI;e.manette.rotation.z+=(i-e.manette.rotation.z)*Math.min(1,t*22),e.temoin.color.setHex(n.leves[r]?0xffa030:2236962)}),this.tire=n.resolu?1:Math.max(0,this.tire-t*1.5),this.levier.rotation.x=this.tire*1.9,this.eclair.intensity=Math.max(0,this.eclair.intensity-t*45),this.voyant.color.setHex(n.resolu?5308272:8000520)}},tx=128,nx=96,rx=class{station=`tele`;groupe=new W;aide=`Gros bouton rouge : allumer ou éteindre (touche A). Puis le numéro de la chaîne, et OK (chiffres, puis Entrée).`;cliquables=[];ecran;c;image;matiere;halo=new a1(0x9fb8ff,0,4.5,1.6);touches=new Map;led=new hf({color:2099204});bouton=new W;allumee=!1;saisie=``;erreur=0;prochaine=0;constructor(e){eb(this.groupe,e,`tele`,.55,-.16),this.groupe.add(E6({m:`bois`,l:.84,h:.54,p:.36,x:0,y:.3,z:-.02,teinte:0xc0a888},{m:`neutre`,l:.78,h:.48,p:.02,x:0,y:.3,z:.165,teinte:1841946},...[-.3,.3].map(e=>({m:`neutre`,l:.06,h:.04,p:.24,x:e,y:.02,z:0,teinte:1118481})),...[-.35,.35].map(e=>({m:`metal`,forme:`cylindre`,l:.008,p:.008,h:.5,x:-e*.25,y:.8,z:-.08,rz:e})))),this.ecran=x6(tx,nx,()=>{}),this.ecran.magFilter=_r,this.c=this.ecran.image.getContext(`2d`),this.image=this.c.createImageData(tx,nx),this.matiere=new hf({map:this.ecran});let t=new ag(.53,.42,12,10),n=t.getAttribute(`position`);for(let e=0;e<n.count;e++)n.setZ(e,.03*(1-(n.getX(e)/.3)**2*.5-(n.getY(e)/.24)**2*.5));let r=new K(t,this.matiere);r.position.set(-.1,.3,.168),this.halo.position.set(-.1,.35,.5),this.groupe.add(r,this.halo),[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`C`,`0`,`OK`].forEach((e,t)=>{let n=new K(new tm(.052,.052,.018),new q({map:S6(e,64,64,{fond:e===`OK`?`#5d7f4d`:e===`C`?`#8c3a2c`:`#c9c3b0`,police:`bold 34px Arial, sans-serif`})}));n.position.set(.225+t%3*.061,.49-Math.floor(t/3)*.066,.18),n.userData={touche:e,nom:e===`C`?`Effacer`:e===`OK`?`Valider`:`Touche ${e}`},this.touches.set(e,n),this.cliquables.push(n),this.groupe.add(n)}),this.bouton.position.set(.255,.16,.18);let i=new K(new rm(.034,.036,.03,20).rotateX(Math.PI/2),new q({color:0xb02a1c})),a=new K(new ag(.036,.036),new hf({transparent:!0,map:x6(64,64,e=>{e.strokeStyle=`#f6e8d0`,e.lineWidth=7,e.beginPath(),e.arc(32,35,19,-1.05,4.2),e.moveTo(32,8),e.lineTo(32,32),e.stroke()})}));a.position.z=.016,this.bouton.add(i,a),this.bouton.userData={touche:`MARCHE`,nom:`Allumer ou éteindre`},this.touches.set(`MARCHE`,i),this.cliquables.push(this.bouton);let o=new K(new nm(.011,14),this.led);o.position.set(.345,.16,.177);let s=new K(new ag(.17,.026),new q({map:S6(`MARCHE / ARRÊT`,320,48,{fond:`#1c1b1a`,encre:`#d8d0b8`,police:`bold 34px Arial, sans-serif`})}));s.position.set(.287,.107,.177),this.groupe.add(this.bouton,o,s)}presser(e){if(e===`MARCHE`)return this.bouton.position.z=.168,{type:`interrupteur`};if(!this.allumee)return{type:`chaine`,numero:-1};if(this.touches.get(e).position.z=.17,e===`C`)this.saisie=``;else if(e!==`OK`)this.saisie=(this.saisie+e).slice(-2);else if(this.saisie){let e=Number(this.saisie);return this.saisie=``,{type:`chaine`,numero:e}}return null}clic(e){return this.presser(e.userData.touche)}touche(e){let t=/^(?:Digit|Numpad)([0-9])$/.exec(e);return t?this.presser(t[1]):e===`KeyQ`||e===`Space`?this.presser(`MARCHE`):e===`Backspace`?this.presser(`C`):e===`Enter`||e===`NumpadEnter`?this.presser(`OK`):null}survol(e){for(let[t,n]of this.touches)n.material.emissive.setHex(t===e?.userData.touche?4469538:0)}evenement(e){e.type===`son`&&e.nom===`tele-erreur`&&(this.erreur=1)}maj(e,t,n){for(let[e,n]of this.touches)e!==`MARCHE`&&(n.position.z=Math.min(.18,n.position.z+t*.06));this.bouton.position.z=Math.min(.18,this.bouton.position.z+t*.06);let r=e.casseTetes[`reveil-tele`],i=e.frayeurs.actives.some(e=>e.type===`tele`),a=r.tele===`allumee`||i;if(this.allumee=r.tele===`allumee`,this.led.color.setHex(e.courant?this.allumee?4259680:Math.sin(n*4)>0||r.resolu?0xff3018:6295560:1706504),this.erreur=Math.max(0,this.erreur-t),this.halo.intensity=a?1.7+Math.random()*.5:0,!(n<this.prochaine)){if(this.prochaine=n+1/15,!a)this.c.fillStyle=`#0b0e0d`,this.c.fillRect(0,0,tx,nx);else{let e=this.image.data,t=n*40%nx;for(let n=0;n<e.length;n+=4){let r=Math.floor(n/4/tx),i=Math.random()*(Math.abs(r-t)<8?230:130)+15;e[n]=this.erreur>0?i*1.5:i*.86,e[n+1]=this.erreur>0?i*.4:i*.95,e[n+2]=this.erreur>0?i*.35:i*1.1,e[n+3]=255}if(this.c.putImageData(this.image,0,0),(i||Math.sin(n*.9)>.55)&&(i&&(this.c.fillStyle=`rgba(0,0,0,.35)`,this.c.fillRect(0,0,tx,nx)),this.c.fillStyle=`rgba(0,0,0,.42)`,this.c.fillRect(50,44,28,52),this.c.fillRect(42,30,44,4),this.c.fillRect(54,18,20,26)),!i){let e=this.saisie?`CHAÎNE ${this.saisie}`:`CHAÎNE ${Math.sin(n*5)>0?`??`:`--`}`;this.c.fillStyle=`#0a0a0a`,this.c.fillRect(10,36,108,24),this.c.fillStyle=`#7dff8a`,this.c.font=`bold 19px monospace`,this.c.fillText(e,14,54,100),r.regles.length>1&&(this.c.fillStyle=`#0a0a0a`,this.c.fillRect(44,76,40,16),this.c.fillStyle=`#7dff8a`,this.c.font=`bold 12px monospace`,this.c.fillText(`${r.etape+1} / ${r.regles.length}`,48,88))}}this.ecran.needsUpdate=!0}}},ix=.15,ax=[[0,1],[1,0],[0,-1],[-1,0]],ox=class{station=`tuyaux`;groupe=new W;aide=`Clique sur un tuyau pour le tourner. L’eau entre en haut à gauche et sort en bas à droite. Ouvre la vanne rouge (Entrée) pour essayer.`;cliquables=[];grille=new W;volant;zoneVanne;pieces=[];cadre;cle=``;tourne=0;constructor(e){eb(this.groupe,e,`tuyaux`,1.28,-.05),this.volant=new W;let t=new q({color:0xa8281a});this.volant.add(new K(new lg(.075,.013,10,28),t));for(let e=0;e<3;e++){let n=new K(new tm(.15,.014,.012),t);n.rotation.z=e*Math.PI/3,this.volant.add(n)}this.zoneVanne=tb(.2,.2,.12,0,0,.09,{vanne:!0,nom:`Ouvrir la vanne`}),this.cadre=new K(new ag(ix,ix),new hf({color:0xffd9a0,transparent:!0,opacity:.14,depthWrite:!1})),this.cadre.visible=!1,this.groupe.add(this.grille,this.volant,this.zoneVanne,this.cadre),s6(this.groupe)}monter(e,t,n){this.grille.clear(),this.cliquables.length=0,this.cliquables.push(this.zoneVanne);let[r,i]=[e*ix,t*ix],a=E6({m:`metal`,l:r+.06,h:i+.06,p:.03,x:0,y:0,z:.015,teinte:3818052},{m:`neutre`,l:r,h:i,p:.01,x:0,y:0,z:.03,teinte:1316890});this.grille.add(a);let[o,s,c,l]=[-r/2,i/2-ix/2,r/2,-i/2+ix/2];this.grille.add(E6({m:`metal`,forme:`cylindre`,l:.042,p:.042,h:.14,x:o-.07,y:s,z:.055,rz:Math.PI/2,teinte:0xc09060},{m:`metal`,forme:`cylindre`,l:.042,p:.042,h:.2,x:c+.09,y:l,z:.055,rz:Math.PI/2,teinte:0xc09060},{m:`metal`,forme:`cylindre`,l:.042,p:.042,h:.9,x:c+.18,y:l-.44,z:.055,teinte:0xc09060}));for(let[e,t,n]of[[`EAU ▶`,o-.09,s+.055],[`BAIN ▶`,c+.09,l+.055]]){let r=new K(new ag(.11,.034),new q({map:S6(e,160,50,{fond:`#d8d0b0`,police:`bold 32px Arial, sans-serif`})}));r.position.set(t,n,.06),this.grille.add(r)}this.volant.position.set(o-.15,s,.09),this.zoneVanne.position.set(o-.15,s,.09),this.pieces=n.map((t,n)=>{let a=new W,[o,s]=[-r/2+ix*(n%e+.5),i/2-ix*(Math.floor(n/e)+.5)];a.position.set(o,s,.055);let c=new q({color:0x9a7a56});for(let e of Ct({forme:t,tour:0})){let[t,n]=ax[e],r=new K(new rm(.02,.02,ix/2,12),c);r.position.set(t*ix/4,n*ix/4,0),t&&(r.rotation.z=Math.PI/2);let i=new K(new rm(.027,.027,.016,12),c);i.position.set(t*(ix/2-.009),n*(ix/2-.009),0),t&&(i.rotation.z=Math.PI/2),a.add(r,i)}a.add(new K(new cg(.025,12,9),c));let l=tb(ix,ix,.05,o,s,.05,{case:n,nom:`Tourner ce tuyau`});return this.cliquables.push(l),this.grille.add(a,l),{g:a,mat:c,angle:NaN}}),s6(this.grille)}clic(e){return e.userData.vanne?{type:`vanne`}:{type:`tourner`,case:e.userData.case}}touche(e){return e===`Enter`||e===`NumpadEnter`?{type:`vanne`}:null}survol(e){this.cadre.visible=e?.userData.case!==void 0,e&&this.cadre.visible&&this.cadre.position.set(e.position.x,e.position.y,.082)}evenement(e){e.type===`son`&&(e.nom===`fuite`||e.nom===`eau`)&&(this.tourne=1)}maj(e,t){let n=e.casseTetes.tuyaux,r=`${n.l}x${n.h}:${n.cases.map(e=>e.forme).join()}`;r!==this.cle&&(this.cle=r,this.monter(n.l,n.h,n.cases.map(e=>e.forme))),this.pieces.forEach((e,r)=>{let i=-n.cases[r].tour*Math.PI/2;Number.isNaN(e.angle)&&(e.angle=i);let a=i-e.angle;a-=Math.round(a/(Math.PI*2))*Math.PI*2,e.angle+=a*Math.min(1,t*14),e.g.rotation.z=e.angle,e.mat.color.setHex(n.mouillees.includes(r)?4889288:0x9a7a56)}),this.tourne=Math.max(0,this.tourne-t*.8),this.volant.rotation.z=-this.tourne*4}},sx=e=>({m:`neutre`,...e});function cx(e,t){let[n,r]=e.split(`:`),i=new W,a=(e,t,n,r,a=0)=>{let o=new K(new ag(t,n).rotateX(-Math.PI/2),new q({map:S6(e,128,74,{fond:`#e6e0c8`,police:`bold 46px Arial, sans-serif`}),emissive:3353112}));o.position.set(0,r,a),i.add(o)};n===`disjoncteur`?(i.add(E6(sx({l:.09,h:.055,p:.15,x:0,y:.028,z:0,teinte:0xd8d2bc}),sx({l:.03,h:.03,p:.045,x:0,y:.068,z:.01,teinte:1776670}))),a(`${t.casseTetes.tableau.valeurs[Number(r)]} A`,.07,.038,.057,-.045)):n===`touche`?(i.add(E6(sx({l:.08,h:.03,p:.2,x:0,y:.015,z:0,teinte:0xe6dcc0}),sx({m:`bois-clair`,l:.03,h:.022,p:.08,x:0,y:.012,z:-.13}))),a(L[Number(r)],.066,.034,.032,.06)):n===`chaussons`?i.add(E6(...[-1,1].flatMap(e=>[sx({m:`velours`,forme:`sphere`,l:.085,h:.05,p:.22,x:e*.05,y:.025,z:0,teinte:0xd06050}),sx({m:`velours`,forme:`sphere`,l:.088,h:.09,p:.12,x:e*.05,y:.04,z:.05,teinte:0xe07060})]))):i.add(lx());let o=new cf(new bd({map:dx(),color:0xffc070,blending:2,depthWrite:!1,opacity:.4}));return o.scale.setScalar(.3),o.position.y=.05,i.add(o),s6(i),i}var lx=()=>E6(sx({forme:`sphere`,l:.11,h:.09,p:.11,x:0,y:.045,z:0,teinte:0xb03020}),sx({forme:`cylindre`,l:.111,p:.111,h:.012,x:0,y:.045,z:0,teinte:0xd8d2bc}),...[0,1,2,3,4].map(e=>sx({l:.045,h:.008,p:.014,x:Math.cos(e*1.26)*.022,y:.09,z:Math.sin(e*1.26)*.022,ry:-e*1.26,teinte:3824170}))),ux;function dx(){return ux??=x6(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`rgba(255,255,255,.9)`),t.addColorStop(.35,`rgba(255,255,255,.28)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)})}var fx=null;function px(e,t){let n=new W;if(e===`montre`){n.add(E6(sx({m:`metal`,forme:`cylindre`,l:.085,p:.085,h:.018,x:0,y:.009,z:0,teinte:0xe0b860}),sx({m:`metal`,forme:`cylindre`,l:.016,p:.016,h:.03,x:0,y:.009,z:-.055,rx:Math.PI/2,teinte:0xe0b860}),...Array.from({length:9},(e,t)=>sx({m:`metal`,forme:`sphere`,l:.011,h:.008,p:.011,x:Math.sin(t*.5)*.05,y:.004,z:-.075-t*.012,teinte:0xe0b860}))));let e=new K(new nm(.036,20).rotateX(-Math.PI/2),new q({map:x6(64,64,e=>{e.fillStyle=`#eee4c4`,e.fillRect(0,0,64,64),e.fillStyle=`#1c1712`;for(let t=0;t<12;t++)e.fillRect(31+Math.sin(t*.5236)*26,31+Math.cos(t*.5236)*26,3,3);e.fillRect(31,14,2,18),e.fillRect(31,31,13,2)}),emissive:2761749}));return e.position.y=.0185,n.add(e),s6(n),n}let r=x6(200,270,n=>{let r=e===`magazine`;if(n.fillStyle=r?`#c9b684`:e===`carnet`?`#5a2f22`:`#d8cda8`,n.fillRect(0,0,200,270),n.textAlign=`center`,r){n.fillStyle=`#8c2a1e`,n.fillRect(0,0,200,62),n.fillStyle=`#f3e8d0`,n.font=`bold 29px Georgia, serif`,n.fillText(`Télé-Minuit`,100,41),n.fillStyle=`#2a2f38`,n.fillRect(20,78,160,110),n.fillStyle=`#9fb0b8`,n.fillRect(62,98,76,56),n.fillStyle=`#3a2f20`;for(let e=0;e<5;e++)n.fillRect(20,204+e*12,150-e%3*22,5);n.strokeStyle=`#c0281c`,n.lineWidth=4,n.beginPath(),n.ellipse(95,222,88,16,-.04,0,7),n.stroke()}else if(e===`carnet`)n.fillStyle=`#d8cda8`,n.fillRect(30,60,140,70),n.fillStyle=`#2a1c12`,n.font=`bold 22px Georgia, serif`,t.split(` `).slice(-2).forEach((e,t)=>n.fillText(e,100,88+t*28)),n.fillStyle=`#1c0f0a`,n.fillRect(8,0,10,270);else{n.fillStyle=`#4a3a28`,n.fillRect(50,24,100,9);for(let e=0;e<9;e++)n.fillRect(24,56+e*21,152-e*37%60,4)}}),i=e===`feuille`?.003:e===`magazine`?.01:.022,a=new K(new tm(.19,i,.255),new q({map:r,emissive:1577996}));return a.position.y=i/2,a.castShadow=!0,n.add(a),s6(n),n}var mx=.145,hx=class{station=`veilleuse`;groupe=new W;aide=`Allume toutes les étoiles. Appuyer sur une étoile change aussi ses voisines. R : revenir au départ.`;cliquables=[];grille=new W;raz;compteur;etoiles=[];cote=0;coups=-1;survolee=-1;constructor(e){eb(this.groupe,e,`veilleuse`,1.25,-.05),this.groupe.add(E6({m:`bois-peint`,l:.76,h:.84,p:.05,x:0,y:0,z:.025,teinte:5929624},{m:`neutre`,l:.66,h:.64,p:.01,x:0,y:.06,z:.052,teinte:1054762},...[-1,1].map(e=>({m:`bois-peint`,forme:`cylindre`,l:.05,p:.05,h:.84,x:e*.38,y:0,z:.03,teinte:0xb8a050})))),this.raz=new K(new tm(.24,.056,.02),new q({map:S6(`Recommencer`,320,76,{fond:`#b8a050`,police:`bold 42px Georgia, serif`})})),this.raz.position.set(.2,-.345,.06),this.raz.userData={raz:!0,nom:`Revenir au départ`},this.compteur=new K(new ag(.3,.05),new q),this.compteur.position.set(-.16,-.345,.052),this.groupe.add(this.raz,this.compteur,this.grille),s6(this.groupe)}monter(e){this.cote=e,this.grille.clear(),this.cliquables.length=0,this.cliquables.push(this.raz);let t=new eh;for(let e=0;e<10;e++){let n=e%2?.027:.056;t.lineTo(Math.sin(e*Math.PI/5)*n,Math.cos(e*Math.PI/5)*n)}let n=new sg(t);this.etoiles=Array.from({length:e*e},(t,r)=>{let[i,a]=[(r%e-(e-1)/2)*mx,.06-(Math.floor(r/e)-(e-1)/2)*mx],o=new K(n,new hf);o.position.set(i,a,.062);let s=new cf(new bd({map:dx(),color:0xffc860,blending:2,depthWrite:!1}));s.position.set(i,a,.07),s.scale.setScalar(.2);let c=new K(new ag(.13299999999999998,.13299999999999998),new q({color:1845828}));return c.position.set(i,a,.058),c.userData={lampe:r},this.cliquables.push(c),this.grille.add(o,s,c),{m:o,lueur:s,t:0}}),s6(this.grille)}clic(e){return e.userData.raz?{type:`recommencer`}:{type:`appuyer`,lampe:e.userData.lampe}}touche(e){if(e===`KeyR`)return{type:`recommencer`};let t=/^(?:Digit|Numpad)([1-9])$/.exec(e);return t&&this.cote===3?{type:`appuyer`,lampe:Number(t[1])-1}:null}survol(e){this.survolee=e?.userData.lampe??-1,this.raz.material.emissive.setHex(e===this.raz?4469528:0)}maj(e,t,n){let r=e.casseTetes.veilleuse;r.cote!==this.cote&&this.monter(r.cote);let i=r.coupsMax-r.coups;if(i!==this.coups){this.coups=i;let e=this.compteur.material;e.map?.dispose(),e.map=S6(`${i} coups restants`,384,64,{fond:`#5a7a98`,encre:`#f0ead0`,police:`bold 40px Georgia, serif`}),e.needsUpdate=!0}let a=this.survolee%this.cote,o=Math.floor(this.survolee/this.cote);this.etoiles.forEach((i,s)=>{let c=e.courant&&r.lampes[s]?1:0;i.t+=(c-i.t)*Math.min(1,t*12);let l=this.survolee>=0&&Math.abs(s%this.cote-a)+Math.abs(Math.floor(s/this.cote)-o)<=1&&!r.resolu?.12+.05*Math.sin(n*7):0;i.m.material.color.setRGB(.09+i.t*.91+l,.1+i.t*.68+l,.16+i.t*.14+l),i.lueur.material.opacity=i.t*.55})}},Z=e=>({m:`neutre`,...e}),gx={s:0,e:Math.PI/2,n:Math.PI,o:-Math.PI/2},_x=class{chantiers;piece;tricycle;roues=[];telephone;portraits;mot;versOuest=!0;roule=!1;constructor(e,t){this.chantiers=e,this.piece=t,this.tapis(),this.rideaux(),this.salon(),this.cuisine(),this.bureau(),this.couloir(),this.bains(),this.enfant(),this.buanderie(),this.tricycle=this.creerTricycle(),t(`couloir`).add(this.tricycle),this.telephone=E6(Z({l:.2,h:.07,p:.17,x:0,y:.035,z:0,teinte:1315860}),Z({l:.13,h:.05,p:.1,x:0,y:.09,z:-.02,teinte:1315860}),Z({forme:`cylindre`,l:.1,p:.1,h:.012,x:0,y:.078,z:.05,rx:.5,teinte:0xb8ae90}),Z({forme:`cylindre`,l:.045,p:.045,h:.016,x:0,y:.08,z:.051,rx:.5,teinte:1315860}),Z({l:.22,h:.028,p:.034,x:0,y:.14,z:-.02,teinte:1842204}),...[-.1,.1].map(e=>Z({forme:`sphere`,l:.055,h:.045,p:.055,x:e,y:.128,z:-.02,teinte:1842204}))),s6(this.telephone),this.telephone.position.set(.12,.78,.28),t(`couloir`).add(this.telephone);let n=e=>{let n=new K(new ag(.46,.62),new q({map:function(e){return x6(180,240,t=>{let n=t.createRadialGradient(90,90,20,90,110,160);n.addColorStop(0,`#5a4a34`),n.addColorStop(1,`#17120c`),t.fillStyle=n,t.fillRect(0,0,180,240),t.fillStyle=`#12150f`,t.beginPath(),t.ellipse(90,226,74,84,0,0,7),t.fill(),t.fillStyle=`#a58a68`,t.beginPath(),t.ellipse(90,104,30,42,0,0,7),t.fill(),t.fillStyle=`rgba(20,12,6,.55)`,t.beginPath(),t.ellipse(e>0?74:106,108,17,40,0,0,7),t.fill(),t.fillStyle=`#0d0b08`,t.fillRect(42,64,96,8),t.fillRect(60,30,60,38);for(let n of[-1,1])t.fillStyle=`#cfc6ae`,t.beginPath(),t.ellipse(90+n*12,98,7,4,0,0,7),t.fill(),t.fillStyle=`#0a0806`,t.beginPath(),t.arc(90+n*12+e,98,3.4,0,7),t.fill();t.strokeStyle=`#3a2416`,t.lineWidth=3,t.beginPath(),t.moveTo(76,126),t.quadraticCurveTo(90,e>0?121:131,104,126),t.stroke()})}(e)}));return n.position.set(-1.8,1.55,.128),t(`couloir`).add(n),n};this.accrocher(`couloir`,-1.8,1.55,.1,`s`,[Z({m:`bois`,l:.56,h:.72,p:.04,x:0,y:0,z:.005,teinte:0xd0a868})]),this.portraits=[n(-3),n(3.4)],s6(this.portraits[0]),s6(this.portraits[1]),this.mot=new K(new ag(.5,.36),new hf({transparent:!0,depthWrite:!1,opacity:.6,map:x6(256,184,e=>{e.strokeStyle=`rgba(12,16,18,.95)`,e.fillStyle=`rgba(12,16,18,.95)`,e.font=`italic 52px "Segoe Print", "Comic Sans MS", cursive`,e.textAlign=`center`,e.fillText(`RESTE`,128,84);for(let[t,n,r]of[[62,90,40],[118,90,66],[170,92,28],[206,88,50]])e.fillRect(t,n,2.5,r)})})),this.mot.position.set(-1.728,1.5,3.9),this.mot.rotation.y=-Math.PI/2,t(`bains`).add(this.mot)}accrocher(e,t,n,r,i,a){let o=new tc().makeRotationY(gx[i]).setPosition(t,n,r),s=this.chantiers.get(e);for(let e of a)s.bloc({...e,y:e.y},o)}poser(e,...t){let n=this.chantiers.get(e);for(let e of t)n.bloc(e)}tableau(e,t,n,r,i,a,o,s,c=0){this.accrocher(e,t,n,r,i,[Z({m:`bois`,l:a+.07,h:o+.07,p:.03,x:0,y:0,z:.015,rz:c,teinte:s%2?0xb08a50:9075306})]),this.image(e,t,n,r,i,a,o,function(e){return x6(192,144,t=>{let n=t.createLinearGradient(0,0,0,144),[r,i]=[[`#5a6a72`,`#2a2f28`],[`#7a5a38`,`#2a1a12`],[`#3a4a5a`,`#1a2028`],[`#6a6a4a`,`#262a1a`]][e%4];if(n.addColorStop(0,r),n.addColorStop(1,i),t.fillStyle=n,t.fillRect(0,0,192,144),e%4==0){t.fillStyle=`#1c211c`;for(let e=0;e<9;e++)t.fillRect(8+e*22,50+e*17%23,5,80);t.fillStyle=`#c9c0a0`,t.beginPath(),t.arc(140,34,11,0,7),t.fill()}else if(e%4==1){t.fillStyle=`#8a3a24`;for(let[e,n]of[[70,20],[104,17],[128,21]])t.beginPath(),t.arc(e,98,n,0,7),t.fill();t.fillStyle=`#3a2a1a`,t.fillRect(20,116,152,7)}else e%4==2?(t.fillStyle=`#0e1216`,t.fillRect(0,92,192,52),t.beginPath(),t.moveTo(80,92),t.lineTo(120,92),t.lineTo(112,104),t.lineTo(88,104),t.fill(),t.fillRect(99,40,2,52),t.fillStyle=`#8a8470`,t.beginPath(),t.moveTo(102,42),t.lineTo(122,86),t.lineTo(102,86),t.fill()):(t.fillStyle=`#1a1c12`,t.beginPath(),t.moveTo(50,100),t.lineTo(50,66),t.lineTo(84,44),t.lineTo(118,66),t.lineTo(118,100),t.fill(),t.fillStyle=`#d0a850`,t.fillRect(66,74,9,11))})}(s),.032,c)}image(e,t,n,r,i,a,o,s,c=.006,l=0){let u=new K(new ag(a,o),new q({map:s}));u.position.set(t+Math.sin(gx[i])*c,n,r+Math.cos(gx[i])*c),u.rotation.set(0,gx[i],l),s6(u),this.piece(e).add(u)}tapis(){let e=(e,t,n,r,i,a,o=0xffffff)=>{let s=new ag(i,a,Math.ceil(i/.4),Math.ceil(a/.4)).rotateX(-Math.PI/2).translate(n,.008,r);this.chantiers.get(e).ajouter(t,s,o,!1)};e(`salon`,`tapis`,-1.6,-2.4,3,2.1),e(`salon`,`tapis`,2.4,-3.6,3.2,2.5,0xb0b0c0),e(`chambre`,`tapis`,-7.6,3.6,2,1.5,9474224),e(`bureau`,`tapis`,7.7,-3.8,2.6,2.4,0xb0a080),e(`enfant`,`tapis`,3.4,5,1.8,1.5,8433856),e(`entree`,`drap`,0,6.6,1,.6,6969920),e(`bains`,`drap`,-3.3,6.2,.9,.5,8362144);for(let t of[-8,-4.6,1,6])e(`couloir`,`tapis`,t,1.1,2.9,.95,0xb08080)}rideaux(){let e=(e,t,n,r,i,a,o=2.32,s=.4)=>{let c=e=>Array.from({length:5},(t,n)=>Z({m:`drap`,forme:`cylindre`,l:.05,p:.075,h:o-s,x:e*(i/2+.16-n*.055),y:(o+s)/2,z:.09+n%2*.02,teinte:a}));this.accrocher(e,t,0,n,r,[Z({m:`bois`,forme:`cylindre`,l:.03,p:.03,h:i+.6,x:0,y:o,z:.09,rz:Math.PI/2}),...c(-1),...c(1)])};e(`salon`,-1.7,-6.9,`s`,1.2,9064520,2.4,.1),e(`salon`,2.8,-6.9,`s`,1.2,9064520,2.4,.1),e(`bureau`,7.2,-6.9,`s`,1.2,5925456),e(`chambre`,-6.3,7.3,`n`,1.2,8018544),e(`chambre`,-10.4,3.6,`e`,1.2,8018544,2.4,.1),e(`enfant`,3,7.3,`n`,1.2,6324384,2.3,.85),this.accrocher(`cuisine`,-8,0,-6.9,`s`,Array.from({length:12},(e,t)=>Z({m:`drap`,forme:`cylindre`,l:.09,p:.11,h:.3,x:-.6+t*.11,y:2.02,z:.06,teinte:t%2?0xb06a5a:0xb0a890})))}salon(){this.tableau(`salon`,-3.9,1.85,-6.9,`s`,.62,.46,2),this.tableau(`salon`,3.9,1.6,-.1,`n`,.7,.52,0,.05),this.tableau(`salon`,-4.9,1.6,-2.9,`e`,.55,.42,1),this.accrocher(`salon`,-1.7,0,-6.9,`s`,Array.from({length:11},(e,t)=>Z({m:`email`,forme:`cylindre`,l:.07,p:.07,h:.6,x:-.45+t*.09,y:.42,z:.08,teinte:0xb8b4a4}))),this.poser(`salon`,...s8(-4.55,0,-1.4,ub[5],.2,.28,.36),...s8(-4.54,.027,-1.4,ub[5],0,.28,.36),...s8(-4.56,.054,-1.4,ub[5],.3,.28,.36)),this.poser(`salon`,...Eb(-.3,0,-5.95,.34,.24,.26,5917236,.5),...m8(3.7,0,-1.1,.16))}cuisine(){this.accrocher(`cuisine`,-7.1,1.42,-6.9,`s`,[Z({m:`metal`,l:.9,h:.015,p:.015,x:0,y:.1,z:.05}),...[-.35,-.2,-.05,.1,.27].flatMap((e,t)=>[Z({m:`metal`,l:.014,h:.2,p:.008,x:e,y:0,z:.05}),Z({m:`metal`,forme:`sphere`,l:.08,h:.07,p:.03,x:e,y:-.12,z:.05,teinte:t%2?9067066:0xffffff})])]),this.image(`cuisine`,-10.4,1.5,-2.6,`e`,.32,.44,x6(128,176,e=>{e.fillStyle=`#d8d0b8`,e.fillRect(0,0,128,176),e.fillStyle=`#8c2a1e`,e.fillRect(0,0,128,40),e.fillStyle=`#f3e8d0`,e.font=`bold 20px Georgia`,e.fillText(`NOVEMBRE`,8,28),e.fillStyle=`#2a2018`,e.font=`13px Georgia`;for(let t=0;t<30;t++)e.fillText(String(t+1),8+t%7*17,62+Math.floor(t/7)*24);e.strokeStyle=`#c0281c`,e.lineWidth=3,e.beginPath(),e.arc(116,82,12,0,7),e.stroke()})),this.poser(`cuisine`,Z({m:`metal`,forme:`cylindre`,l:.3,p:.26,h:.55,x:-5.5,y:.28,z:-6.4,teinte:8030842}),Z({forme:`cylindre`,l:.31,p:.31,h:.03,x:-5.5,y:.565,z:-6.4,teinte:3818042})),this.poser(`cuisine`,{m:`drap`,l:.24,h:.42,p:.02,x:-8.45,y:.58,z:-6.24,teinte:0xb06a5a}),this.accrocher(`cuisine`,-5.1,1.5,-5.9,`o`,Array.from({length:7},(e,t)=>Z({forme:`sphere`,l:.07,h:.07,p:.07,x:t%2?.03:-.03,y:.25-t*.07,z:.05,teinte:0xb8ab90})))}bureau(){this.tableau(`bureau`,7.7,1.7,-.1,`n`,.7,.5,3),this.tableau(`bureau`,10.4,1.6,-5.6,`o`,.5,.38,2,-.04),this.image(`bureau`,8.6,1.65,-.1,`n`,.7,.5,x6(280,200,e=>{e.fillStyle=`#b8b090`,e.fillRect(0,0,280,200),e.strokeStyle=`#2c3a5a`,e.lineWidth=2.5;let t=11.4,n=(n,r,i,a)=>e.strokeRect(20+(n+10.5)*t,20+(r+7)*t,(i-n)*t,(a-r)*t);for(let[e,t,r,i]of[[-10.5,-7,-5,0],[-5,-7,5,0],[5,-7,10.5,0],[-10.5,0,10.5,2.2],[-10.5,2.2,-5,7.4],[-5,2.2,-1.6,7.4],[-1.6,2.2,1.6,7.4],[1.6,2.2,6,7.4],[6,2.2,10.5,7.4]])n(e,t,r,i);e.fillStyle=`#2c3a5a`,e.font=`10px Georgia`;for(let[n,r,i]of[[`Cuisine`,-9.4,-3],[`Salon`,-1.2,-3],[`Bureau`,6.2,-3],[`Chambre`,-9.6,5],[`Bains`,-4.4,5],[`Entrée`,-1.4,5],[`Enfant`,2.4,5],[`Buanderie`,6.2,5]])e.fillText(n,20+(r+10.5)*t,20+(i+7)*t);e.strokeStyle=`#a02418`,e.beginPath(),e.arc(248,27.98,9,0,7),e.stroke()})),this.poser(`bureau`,Z({m:`metal`,forme:`cylindre`,l:.28,p:.22,h:.32,x:6.6,y:.16,z:-4.1,teinte:6974042}),...[[6.58,.33,-4.08],[6.4,.03,-3.8],[6.75,.03,-3.7],[6.65,.35,-4.14]].map(([e,t,n])=>Z({forme:`sphere`,l:.09,h:.07,p:.08,x:e,y:t,z:n,teinte:0xc8bfa2}))),this.accrocher(`bureau`,9.5,2.05,-6.9,`s`,[Z({m:`bois`,l:.4,h:.46,p:.04,x:0,y:0,z:.02}),Z({m:`cuir`,forme:`sphere`,l:.2,h:.28,p:.3,x:0,y:0,z:.18,teinte:0xb08a60}),...[-1,1].flatMap(e=>[Z({l:.022,h:.34,p:.022,x:e*.14,y:.24,z:.1,rz:-e*.6,teinte:9075288}),Z({l:.018,h:.17,p:.018,x:e*.24,y:.32,z:.1,rz:e*.4,teinte:9075288})])])}couloir(){this.tableau(`couloir`,-9.2,1.6,.1,`s`,.6,.44,0),this.tableau(`couloir`,1.6,1.6,.1,`s`,.5,.38,3,-.06),this.tableau(`couloir`,6.9,1.6,2.1,`n`,.6,.44,1),this.tableau(`couloir`,-6.8,1.65,2.1,`n`,.42,.32,2),this.accrocher(`couloir`,0,1.62,.1,`s`,[Z({m:`bois`,l:.56,h:.72,p:.035,x:0,y:0,z:.015,teinte:0xd0b080}),Z({l:.46,h:.62,p:.006,x:0,y:0,z:.034,teinte:4872802})]);for(let e of[-4,4.6,9.6])this.accrocher(`couloir`,e,1.7,.1,`s`,[Z({m:`metal`,l:.05,h:.16,p:.04,x:0,y:0,z:.02,teinte:lb}),Z({m:`drap`,forme:`cylindre`,l:.08,p:.13,h:.13,x:0,y:.1,z:.1,teinte:0xb09060})]);this.poser(`couloir`,...x8(9.95,0,.45,1.1),...Eb(-10,0,1.75,.45,.35,.4,6969920,.2),...Eb(-10.02,.35,1.76,.34,.24,.3,5917236,-.1)),this.accrocher(`entree`,1.5,1.6,4.1,`o`,[Z({m:`bois`,l:.7,h:.1,p:.03,x:0,y:0,z:.015}),...[-.25,-.08,.08,.25].map((e,t)=>Z({m:`metal`,l:.03,h:.06,p:.02,x:e,y:-.06,z:.04,teinte:t?lb:7829367}))]),this.tableau(`entree`,-1.5,1.65,4.1,`e`,.5,.38,3),this.poser(`entree`,...Eb(1.2,0,2.7,.4,.3,.34,6969920,.3),...l8(.3,0,6.7,.8),...l8(.42,0,6.5,-.5),...l8(-.2,0,6.55,.2)),this.tableau(`chambre`,-10.4,1.75,5,`e`,.7,.5,2),this.tableau(`chambre`,-7.1,1.6,2.3,`s`,.55,.42,1,.07),this.poser(`chambre`,...i8(-8.2,0,3.95,5914672),...r8(-6.3,0,5.2,7297642),...s8(-10.3,0,6.85,ub[2]))}bains(){this.accrocher(`bains`,-1.7,1.5,3.9,`o`,[Z({m:`metal`,l:.6,h:.76,p:.02,x:0,y:0,z:.01}),Z({l:.54,h:.7,p:.006,x:0,y:0,z:.021,teinte:6978688})]),this.accrocher(`bains`,-1.7,1.2,4.75,`o`,[Z({m:`metal`,l:.5,h:.02,p:.02,x:0,y:.05,z:.07}),{m:`drap`,l:.36,h:.55,p:.03,x:0,y:-.22,z:.07,teinte:8362144}]),this.poser(`bains`,Z({m:`metal`,forme:`cylindre`,l:.02,p:.02,h:3.1,x:-3.3,y:2.1,z:6.52,rz:Math.PI/2}),...Array.from({length:10},(e,t)=>({m:`drap`,forme:`cylindre`,l:.06,p:.09,h:1.6,x:-4.75+t*.075,y:1.28,z:6.52+t%2*.03,teinte:0xa0a898}))),this.poser(`bains`,...o8(-2.65,.63,7.27,3824250,.14),...o8(-2.8,.63,7.28,0x9a7a30,.12),Z({forme:`sphere`,l:.09,h:.06,p:.07,x:-2.5,y:.65,z:6.58,teinte:0xa09040})),this.poser(`bains`,...[[-3.9,6.1,.2],[-3.6,5.75,.3],[-3.75,5.3,.1],[-3.4,5,.25],[-3.55,4.55,.05]].map(([e,t,n])=>Z({forme:`sphere`,l:.1,h:.003,p:.27,x:e,y:.003,z:t,ry:n,teinte:5003870})))}enfant(){[0,1,2].forEach(e=>this.image(`enfant`,3.95+e*.36+.55,1.35+e%2*.12,2.3,`s`,.26,.34,x6(104,136,t=>{t.fillStyle=[`#d8d0b8`,`#c8d0c8`,`#d8c8b0`][e],t.fillRect(0,0,104,136),t.lineWidth=3,t.strokeStyle=`#b05a30`,t.strokeRect(12,70,40,34),t.beginPath(),t.moveTo(8,72),t.lineTo(32,48),t.lineTo(56,72),t.stroke(),t.fillStyle=t.strokeStyle=`#1a1614`;let n=26+e*26;t.fillRect(74,112-n,11,n),t.fillRect(68,110-n,23,3),t.fillRect(73,102-n,13,9),t.strokeStyle=`#4a7a4a`,t.beginPath(),t.moveTo(0,114),t.lineTo(104,112),t.stroke()}),.006,(e-1)*.06)),this.poser(`enfant`,...p8(3.1,0,5.2,8202782),...p8(3.22,0,5.05,3824250,.8),...p8(3.15,.065,5.13,0xa08a30,.5),...p8(3.8,0,4.7,4880970,1.1),...m8(2.5,0,6.1,.2,3828362),...h8(2,.5,4.2,1.4),...s8(3.9,0,5.4,ub[0],.7),...g8(5.7,0,4.7,6965866)),this.poser(`enfant`,Z({l:.5,h:.012,p:.012,x:4.9,y:2.15,z:6.7,ry:.4,teinte:9075288}),Z({l:.5,h:.012,p:.012,x:4.9,y:2.15,z:6.7,ry:2,teinte:9075288}),Z({l:.004,h:.55,p:.004,x:4.9,y:2.42,z:6.7,teinte:7829367}),...[[4.67,6.6],[5.13,6.8],[4.8,6.48],[5,6.92]].flatMap(([e,t],n)=>[Z({l:.003,h:.2,p:.003,x:e,y:2.05,z:t,teinte:7829367}),Z({forme:`sphere`,l:.08,h:.08,p:.03,x:e,y:1.93,z:t,teinte:[0xc0a040,5929626,0xb06a5a,0xc0a040][n]})]))}buanderie(){this.poser(`buanderie`,Z({l:.006,h:.006,p:3.1,x:8.3,y:2.02,z:4.6,teinte:0xa09a88}),{m:`drap`,l:.02,h:1.15,p:.95,x:8.3,y:1.44,z:4.9,teinte:0xb0aa9a},{m:`drap`,l:.02,h:.6,p:.4,x:8.3,y:1.72,z:3.9,teinte:7307142},{m:`drap`,l:.02,h:.34,p:.13,x:8.3,y:1.85,z:3.45,teinte:9067082},{m:`drap`,l:.02,h:.34,p:.13,x:8.3,y:1.85,z:3.25,teinte:9067082}),this.poser(`buanderie`,Z({m:`bois-clair`,forme:`cylindre`,l:.025,p:.025,h:1.4,x:10.25,y:.75,z:4.62,rx:.12}),Z({l:.09,h:.16,p:.32,x:10.25,y:.08,z:4.7,teinte:9075272}),Z({m:`metal`,forme:`cylindre`,l:.28,p:.21,h:.27,x:6.45,y:.135,z:2.7,teinte:9081496}),Z({m:`metal`,forme:`cylindre`,l:.05,p:.05,h:4.3,x:8.2,y:2.55,z:7.2,rz:Math.PI/2,teinte:8022616})),this.poser(`buanderie`,...n8(6.75,0,3.05,3,[0x9a9486,7307142],.4,.34),...Eb(6.5,0,6.85,.5,.36,.4,5917236,.1),...pb(9.75,.86,3.6,3824250,.24))}creerTricycle(){let e=new W,t=(t,n,r)=>{let i=E6(Z({forme:`cylindre`,l:t,p:t,h:.03,x:0,y:0,z:0,rx:Math.PI/2,teinte:1315860}),Z({m:`metal`,forme:`cylindre`,l:t*.72,p:t*.72,h:.034,x:0,y:0,z:0,rx:Math.PI/2}),Z({l:t*.7,h:.02,p:.038,x:0,y:0,z:0,teinte:5906456}));i.position.set(n,t/2,r),i.userData.d=t,this.roues.push(i),e.add(i)};return t(.3,.24,0),t(.17,-.2,.15),t(.17,-.2,-.15),e.add(E6(Z({m:`metal`,l:.46,h:.03,p:.03,x:0,y:.25,z:0,rz:.35,teinte:0xb03828}),Z({m:`metal`,l:.03,h:.4,p:.03,x:.22,y:.34,z:0,rz:.16,teinte:0xb03828}),Z({m:`metal`,l:.025,h:.025,p:.34,x:.18,y:.54,z:0}),...[-1,1].map(e=>Z({l:.035,h:.035,p:.08,x:.18,y:.54,z:e*.18,teinte:0xb8ae90})),Z({m:`cuir`,l:.17,h:.035,p:.15,x:-.1,y:.33,z:0}),Z({m:`metal`,l:.025,h:.02,p:.32,x:-.2,y:.09,z:0}))),s6(e),e.position.set(4.7,0,1.8),e}maj(e,t,n){let r=e.frayeurs,[i,a]=this.portraits;i.visible=!r.portraitRetourne,a.visible=r.portraitRetourne,this.mot.visible=r.miroirEcrit;let o=r.actives.some(e=>e.type===`telephone`&&e.temps%3<1.6);this.telephone.rotation.z=o?Math.sin(n*80)*.025:0;let s=r.actives.find(e=>e.type===`tricycle`);if(s&&s.temps<6.6){this.roule=!0;let e=Math.min(1,s.temps*1.5)*Math.min(1,(6.6-s.temps)*.7)*1.05*(this.versOuest?-1:1);this.tricycle.position.x+=e*t;for(let n of this.roues)n.rotation.z-=e*t/(n.userData.d/2);this.tricycle.rotation.y=this.versOuest?Math.PI:0}else this.roule&&(this.roule=!1,this.versOuest=!this.versOuest)}},Q=`bois`,{LAITON:vx,LIVRES:yx}=cb,bx=0xd8c4a8,$=e=>({m:`neutre`,...e}),xx=(e,t,n,r=.06,i=Q,a=0xffffff)=>[-1,1].flatMap(o=>[-1,1].map(s=>({m:i,l:r,h:n,p:r,x:o*(e/2-r),y:n/2,z:s*(t/2-r),teinte:a}))),Sx=(e,t,n)=>$({forme:`sphere`,l:.035,h:.035,p:.035,x:e,y:t,z:n,teinte:vx});function Cx({m:e,l:t,h:n,p:r,x:i=0,y:a,z:o=0,etageres:s=[],teinte:c=0xffffff,dedans:l=0xb8a68e}){let u=.025;return[{m:e,l:t,h:n,p:u,x:i,y:a+n/2,z:o-r/2+u/2,teinte:l},...[-1,1].map(s=>({m:e,l:u,h:n,p:r,x:i+s*(t/2-u/2),y:a+n/2,z:o,teinte:c})),{m:e,l:t,h:u,p:r,x:i,y:a+u/2,z:o,teinte:l},{m:e,l:t,h:u,p:r,x:i,y:a+n-u/2,z:o,teinte:c},...s.map(n=>({m:e,l:t-2*u,h:.02,p:r-.04,x:i,y:a+n,z:o-.015,teinte:l}))]}function wx(e,t,n,r,i,a,o,s,c,l=0xffffff){let u=s*a/2;return{id:e,type:`porte`,sens:s,cache:c,pivot:[n-u,r,i],blocs:[{m:t,l:a,h:o,p:.022,x:u,y:0,z:0,teinte:l},{m:t,l:a-.1,h:o-.1,p:.012,x:u,y:0,z:.014,teinte:0xcfc4b4},...[-1,1].map(e=>({m:t,l:.045,h:o,p:.01,x:u+e*(a/2-.022),y:0,z:.016,teinte:0xe6dac6})),Sx(s*(a-.05),0,.035),$({m:`metal`,l:.012,h:.06,p:.03,x:s*.006,y:o/2-.08,z:0,teinte:vx}),$({m:`metal`,l:.012,h:.06,p:.03,x:s*.006,y:-o/2+.08,z:0,teinte:vx})]}}function Tx(e,t,n,r,i,a,o,s,c,l=0xffffff){let u=-o/2+.025,d=o*.62,[f,p]=[a-.05,0xa89070];return{id:e,type:`tiroir`,cache:[-a*.12,u+.015,-.13],pivot:[n,r,i],blocs:[{m:t,l:a,h:o,p:.022,x:0,y:0,z:0,teinte:l},{m:t,l:a-.06,h:o-.05,p:.01,x:0,y:0,z:.014,teinte:0xcfc4b4},...(a>.7?[-a/4,a/4]:[0]).map(e=>Sx(e,0,.032)),{m:`bois-clair`,l:f,h:.01,p:s,x:0,y:u,z:-s/2,teinte:p},...[-1,1].map(e=>({m:`bois-clair`,l:.012,h:d,p:s,x:e*f/2,y:u+d/2,z:-s/2,teinte:p})),{m:`bois-clair`,l:f,h:d,p:.012,x:0,y:u+d/2,z:-s,teinte:p},...c(u+.006,-s/2)]}}var Ex=(e,t,n,r,i)=>({id:e,type:`soulever`,pivot:t,blocs:n,vers:r,cache:i}),e5=(e,t,n)=>({m:Q,l:e+.04,h:.035,p:t+.03,x:0,y:n-.018,z:0,teinte:bx}),t5={piano:(e,t,n)=>({blocs:[{m:Q,l:e,h:n-.06,p:t*.55,x:0,y:(n-.06)/2,z:-t*.22,teinte:9071964},{m:Q,l:e+.06,h:.05,p:t*.62,x:0,y:n-.03,z:-t*.2,teinte:0x9a7a66},{m:Q,l:e,h:.09,p:t*.62,x:0,y:.725,z:t*.19,teinte:9071964},...[-1,1].flatMap(n=>[{m:Q,l:.09,h:.17,p:t*.5,x:n*(e/2-.045),y:.8,z:t*.24,teinte:9071964},{m:Q,l:.07,h:.68,p:.07,x:n*(e/2-.045),y:.34,z:t*.42,teinte:9071964},{m:Q,l:.42,h:.4,p:.015,x:n*.42,y:1,z:.035,teinte:0xb0907a},{m:Q,l:.5,h:.42,p:.015,x:n*.35,y:.36,z:.035,teinte:0xb0907a}]),...f8(-.62,n,-.08,.16),...f8(.62,n,-.08,.1),...s8(.3,n,-.1,yx[1],.2,.2,.27),...s8(.31,n+.027,-.1,yx[4],.05,.19,.26),$({l:.34,h:.24,p:.012,x:0,y:1.1,z:.045,rx:-.16,teinte:0xb8ab8c}),...[-.08,.08].map(e=>$({l:.05,h:.025,p:.14,x:e,y:.07,z:t*.1,teinte:vx}))]}),tabouret:(e,t,n)=>({blocs:[...xx(e,t,n-.14,.05),...Cx({m:Q,l:e,h:.12,p:t,y:n-.19}).slice(0,4),{m:Q,l:e,h:.12,p:.02,x:0,y:n-.13,z:t/2-.01},...c8(.08,n-.16,0,4),...s8(-.1,n-.165,-.04,yx[1],.2)],mobiles:[{id:`tabouret`,type:`couvercle`,pivot:[0,n-.07,-t/2],cache:[0,n-.14,.06],blocs:[{m:`velours`,l:e*.98,h:.06,p:t*.98,x:0,y:.035,z:t/2,teinte:0xc0605a},{m:Q,l:e,h:.02,p:t,x:0,y:0,z:t/2}]}]}),buffet:(e,t,n)=>({blocs:[...Cx({m:Q,l:e,h:n-.14,p:t-.03,y:.1,z:-.015,etageres:[.36]}),{m:Q,l:.04,h:n-.16,p:t-.05,x:0,y:n/2+.02,z:-.015},{m:Q,l:e+.05,h:.04,p:t+.03,x:0,y:n-.02,z:0,teinte:bx},...xx(e,t,.12),..._b(-.55,.13,0,7),..._b(-.3,.13,.02,4,.16),...vb(-.13,.13,.06),...pb(-.6,.47,-.06),...pb(-.51,.47,-.1,4858648),...pb(-.42,.47,-.04,6969900,.22),...bb(-.29,.47,0),...bb(-.2,.47,-.05),...bb(-.12,.47,.02),...n8(.5,.13,0,6,[0xb0a88f,9062976,0xb0a88f]),...Eb(.2,.13,0,.22,.12,.2,3820122),...Eb(.24,.47,-.02,.26,.06,.2,7024422),...Eb(.24,.53,-.02,.24,.05,.19,3099196,.08),...f8(.52,.47,0),...f8(.61,.47,-.06,.07),$({forme:`cylindre`,l:.13,p:.08,h:.24,x:-.55,y:n+.12,z:0,teinte:4677739}),...[0,1,2].map(e=>$({l:.006,h:.3,p:.006,x:-.55+(e-1)*.03,y:n+.34,z:0,rz:(1-e)*.2,teinte:3813408}))],mobiles:[wx(`buffet-gauche`,Q,-e/4,n/2+.03,t/2-.02,e/2-.03,n-.17,1,[-.3,.55,.12]),wx(`buffet-droit`,Q,e/4,n/2+.03,t/2-.02,e/2-.03,n-.17,-1,[.42,.49,.12])]}),bibliotheque:(e,t,n,r)=>({blocs:[...Cx({m:Q,l:e,h:n,p:t,y:0,etageres:[.5,.98,1.5],dedans:0xd0c0a8}),...[.03,.51,1.51].flatMap((t,n)=>S8(-e/2+.04,e/2-.05,t,-.05,n+r.length)),...S8(-e/2+.04,e/2-.05,.99,-.05,7,[-.27,.27]),...Cx({m:`bois-clair`,l:.36,h:.16,p:.24,y:.99,z:.02}).slice(0,4),{m:`bois-clair`,l:.36,h:.15,p:.015,x:0,y:1.065,z:.135},...l8(.05,1.02,0),...l8(-.05,1.03,-.03,-.4),...d8(.12,1.02,-.04,8202782),...Eb(-.4,n,0,.3,.16,.24,6969920,.1),...s8(.3,n,0,yx[0],.3),...s8(.3,n+.027,0,yx[3],-.1)],mobiles:[{id:r,type:`couvercle`,pivot:[0,1.15,-.1],cache:[-.02,1.05,.06],blocs:[{m:`bois-clair`,l:.38,h:.025,p:.26,x:0,y:.012,z:.12,teinte:0xd0b890},Sx(0,0,.258)]}]}),"table-diner":(e,t,n)=>{let[r,i,a]=[e-.8,t-.85,n-.19];return{blocs:[{m:Q,l:r,h:.045,p:i,x:0,y:a-.022,z:0,teinte:12624e3},{m:Q,l:r-.16,h:.08,p:i-.16,x:0,y:a-.085,z:0},...xx(r-.08,i-.08,a-.04,.08),{m:`drap`,l:.42,h:.005,p:i+.02,x:0,y:a+.003,z:0,teinte:0x9a3b34},...[-1,1].map(e=>({m:`drap`,l:.42,h:.2,p:.006,x:0,y:a-.1,z:e*(i/2+.01),teinte:0x9a3b34}))]}},canape:(e,t,n)=>{let r=e/2-.22,i=()=>[{m:`velours`,l:r,h:.1,p:t-.26,x:0,y:0,z:0,teinte:0xe0d0c0},{m:`velours`,forme:`sphere`,l:r*.98,h:.19,p:t-.28,x:0,y:.01,z:0,teinte:0xe8d8c8},...[-1,1].map(e=>({m:`velours`,forme:`cylindre`,l:.02,p:.02,h:r,x:0,y:e*.05,z:(t-.26)/2,rz:Math.PI/2,teinte:0xb09080}))];return{blocs:[{m:`velours`,l:e,h:.2,p:t,x:0,y:.2,z:0},...xx(e,t,.1,.05),{m:`velours`,l:e,h:n-.2,p:.22,x:0,y:n/2+.1,z:-t/2+.11,rx:-.06},...[-1,1].flatMap(n=>[{m:`velours`,l:.2,h:.46,p:t,x:n*(e/2-.1),y:.36,z:0},{m:`velours`,forme:`cylindre`,l:.22,p:.22,h:t,x:n*(e/2-.1),y:.58,z:0,rx:Math.PI/2}]),...i().map(t=>({...t,x:t.x-e/4+.1,y:t.y+.37,z:t.z+.1})),{m:`velours`,l:r,h:.01,p:t-.26,x:e/4-.1,y:.305,z:.1,teinte:9073764},...[0,1,2,3].map(e=>$({forme:`cylindre`,l:.024,p:.024,h:.004,x:.22+e*.13,y:.314,z:.02+e*7%5*.06,teinte:e%2?vx:9079948})),...l8(.62,.31,.2,.9),...u8(.3,.31,.28),{m:`drap`,l:.4,h:.38,p:.13,x:-.6,y:.6,z:-.14,rx:-.35,rz:-.12,teinte:8358514},{m:`drap`,l:.5,h:.05,p:t+.02,x:.92,y:.7,z:.02,teinte:9067082}],mobiles:[Ex(`canape`,[e/4-.1,.37,.1],i(),{p:[-e/4+.16,.5,.12],r:[-.05,.22,.05]},[e/4-.12,.325,.12])]}},fauteuil:(e,t,n)=>({blocs:[{m:`cuir`,l:e-.06,h:.24,p:t-.06,x:0,y:.24,z:0},{m:`cuir`,l:e-.3,h:.14,p:t-.24,x:0,y:.42,z:.08,teinte:0xe0c8b0},{m:`cuir`,l:e-.12,h:n-.3,p:.18,x:0,y:n/2+.14,z:-t/2+.12,rx:-.12},...[-1,1].flatMap(n=>[{m:`cuir`,l:.15,h:.36,p:t-.08,x:n*(e/2-.09),y:.42,z:0},{m:`cuir`,forme:`cylindre`,l:.17,p:.17,h:t-.08,x:n*(e/2-.09),y:.6,z:0,rx:Math.PI/2,teinte:0xe0c8b0}]),...xx(e-.08,t-.08,.12,.05),...s8(.02,.49,.14,yx[2],.5)]}),"table-basse":(e,t,n)=>({blocs:[{m:`bois-clair`,l:e,h:.04,p:t,x:0,y:n-.02,z:0},...xx(e,t,n-.04,.05),{m:`bois-clair`,l:e-.1,h:.02,p:t-.1,x:0,y:.14,z:0,teinte:0xb0a080},...yb(-.36,n,.12),...s8(.34,n,-.1,yx[5],.3),...s8(-.1,.15,0,yx[0],.2,.2,.28),...s8(-.09,.177,0,yx[2],-.2,.2,.28),$({forme:`cylindre`,l:.13,p:.1,h:.025,x:-.34,y:n+.013,z:-.14,teinte:4872794}),...[0,1].map(e=>$({l:.05,h:.008,p:.008,x:-.34+e*.02,y:n+.03,z:-.14,ry:e,teinte:0xb0a890}))]}),"meuble-tele":(e,t,n)=>({blocs:[{m:`bois-clair`,l:e,h:.04,p:t,x:0,y:n-.02,z:0},{m:`bois-clair`,l:e,h:.04,p:t,x:0,y:.1,z:0},{m:`bois-clair`,l:e,h:n,p:.02,x:0,y:n/2,z:-t/2+.01,teinte:0x9a8a70},...[-1,0,1].map(r=>({m:`bois-clair`,l:.04,h:n,p:t,x:r*(e/2-.02),y:n/2,z:0})),$({l:.42,h:.09,p:.3,x:-.32,y:.17,z:0,teinte:1842206}),$({l:.12,h:.012,p:.004,x:-.36,y:.18,z:.152,teinte:328965}),...Array.from({length:9},(e,t)=>$({l:.028,h:.19,p:.12,x:.12+t*.034,y:.215,z:.02,teinte:t%3?1710620:yx[t%6]})),...x8(e/2-.13,n,0,.3)]}),lampadaire:(e,t,n)=>({blocs:[$({forme:`cylindre`,l:.24,p:.28,h:.03,x:0,y:.015,z:0,teinte:2760728}),$({forme:`cylindre`,l:.03,p:.03,h:n-.2,x:0,y:n/2,z:0,teinte:vx}),{m:`drap`,forme:`cylindre`,l:e*.6,p:e*1.1,h:.28,x:0,y:n-.05,z:0,teinte:0xa08050}]}),plante:(e,t,n)=>({blocs:x8(0,0,0,n)}),table:(e,t,n)=>({blocs:[{m:`bois-clair`,l:e,h:.045,p:t,x:0,y:n-.022,z:0},{m:`bois-clair`,l:e-.14,h:.08,p:t-.14,x:0,y:n-.08,z:0,teinte:0xa89878},...xx(e-.06,t-.06,n-.05,.07,`bois-clair`),...vb(-.35,n,-.1,9209456,.26),...xb(-.39,n+.045,-.1),...xb(-.32,n+.045,-.13,6973994),...xb(-.33,n+.045,-.05),..._b(.42,n,.18,1,.23),...Sb(.4,n+.012,.18),$({m:`metal`,l:.02,h:.004,p:.22,x:.58,y:n+.004,z:.16,ry:.2}),...bb(.3,n,-.2),...pb(.44,n,-.24,4858648)]}),chaise:(e,t,n)=>({blocs:[...xx(e,t,.45,.04,`bois-clair`),{m:`bois-clair`,l:e,h:.035,p:t,x:0,y:.46,z:0},...[-1,1].map(r=>({m:`bois-clair`,l:.035,h:n-.46,p:.035,x:r*(e/2-.03),y:(n+.46)/2,z:-t/2+.03,rx:-.06})),...[.62,.74,.86].map(n=>({m:`bois-clair`,l:e-.06,h:.06,p:.02,x:0,y:n,z:-t/2+.025,teinte:0xe0d0b0}))]}),"plan-travail":(e,t,n)=>{let r=`bois-peint`,i={m:r,h:n-.14,p:t-.05,y:.1,z:-.025,dedans:0xa8a290};return{blocs:[$({l:e,h:.1,p:t-.12,x:0,y:.05,z:-.04,teinte:1710102}),...Cx({...i,l:.56,x:-1.3,etageres:[.36]}),{m:r,l:.3,h:n-.14,p:t-.05,x:-1.74,y:n/2+.03,z:-.025},$({l:.62,h:n-.14,p:t-.05,x:-.7,y:n/2+.03,z:-.025,teinte:2763308}),$({l:.5,h:.34,p:.02,x:-.7,y:.42,z:t/2-.045,teinte:789518}),$({m:`metal`,l:.5,h:.02,p:.03,x:-.7,y:.63,z:t/2-.025}),...[-.2,-.07,.07,.2].map(e=>$({m:`metal`,forme:`cylindre`,l:.035,p:.04,h:.025,x:-.7+e,y:.72,z:t/2-.04,rx:Math.PI/2})),...Cx({...i,l:.98,x:.1}),...Cx({...i,l:.5,x:.84,etageres:[.36]}),...Cx({...i,l:.8,x:1.49,etageres:[.5]}),{m:`bois-clair`,l:e+.02,h:.04,p:t+.02,x:0,y:n-.02,z:0},...e8(-1.38,.13,0),...e8(-1.18,.13,-.05,.15,8027260),..._b(-1.4,.47,0,6),...vb(-1.18,.47,0),...vb(-1.18,.5,0,0x9a8a70),...pb(-.22,.13,.02,0x9aa89a),...pb(-.12,.13,-.06,8030784,.22),...Eb(.05,.13,0,.13,.2,.07,3824250),...r8(.38,.13,.06,9077362),$({m:`metal`,forme:`cylindre`,l:.2,p:.16,h:.22,x:.4,y:.25,z:-.1}),$({m:`metal`,forme:`cylindre`,l:.045,p:.045,h:.4,x:.12,y:.62,z:-.1}),$({m:`metal`,l:.045,h:.045,p:.2,x:.12,y:.42,z:-.18}),...gb(.7,.47,0,0x9a6a35),...gb(.81,.47,.02,8202782),...gb(.93,.47,-.01,6978106),...hb(.7,.13,0),...hb(.8,.13,.03,3099196),...hb(.72,.24,0,8020019),...Eb(.95,.13,0,.1,.22,.07,0x9a7a40),...Eb(1.35,.13,0,.2,.26,.16,6969920),...pb(1.62,.13,0),...pb(1.72,.13,-.05,4858648),{m:`email`,l:.72,h:.02,p:.46,x:.1,y:n+.005,z:0},$({l:.58,h:.012,p:.34,x:.1,y:n+.012,z:.02,teinte:2829354}),..._b(.02,n+.018,.04,3,.18),...yb(.24,n+.018,.06),$({m:`metal`,forme:`cylindre`,l:.03,p:.035,h:.24,x:.1,y:n+.12,z:-.19}),$({m:`metal`,l:.025,h:.025,p:.2,x:.1,y:n+.24,z:-.1}),...[-1,1].map(e=>$({m:`metal`,forme:`sphere`,l:.05,h:.04,p:.05,x:.1+e*.09,y:n+.05,z:-.19})),$({l:.56,h:.02,p:.46,x:-.7,y:n+.01,z:0,teinte:1907998}),...[-1,1].flatMap(e=>[-1,1].map(t=>$({forme:`cylindre`,l:.16,p:.16,h:.02,x:-.7+e*.13,y:n+.025,z:t*.11,teinte:3815996}))),...e8(-.83,n+.035,-.11),$({m:`metal`,forme:`cylindre`,l:.12,p:.17,h:.15,x:-.57,y:n+.11,z:.1,teinte:0x9a4a3a}),$({l:.02,h:.02,p:.1,x:-.57,y:n+.22,z:.1,teinte:1907482}),$({m:`bois-clair`,l:.36,h:.02,p:.25,x:1.05,y:n+.01,z:.05,teinte:0xc0a070}),...Sb(1.05,n+.02,.05),$({forme:`cylindre`,l:.12,p:.1,h:.15,x:-1.3,y:n+.075,z:-.12,teinte:9075296}),...[0,1,2,3].map(e=>$({m:e%2?`metal`:`bois-clair`,l:.016,h:.26,p:.012,x:-1.33+e*.02,y:n+.22,z:-.12,rz:(1.5-e)*.14})),...Eb(-1.62,n,-.1,.16,.2,.14,8202782)],mobiles:[wx(`placard-bas`,r,-1.3,.48,t/2-.035,.54,n-.16,1,[-1.28,.5,.13]),wx(`evier`,r,.1,.48,t/2-.035,.94,n-.16,1,[.2,.145,.16]),Tx(`tiroir-cuisine`,r,1.49,.72,t/2-.035,.76,.2,.42,(e,t)=>[...t8(-.14,e,t),...u8(.2,e,t),...d8(.28,e,t-.06,0xb0a890)])]}},"placard-haut":(e,t,n)=>({blocs:[...Cx({m:`bois-peint`,l:e,h:.7,p:t-.03,y:n-.7,z:-.015,etageres:[.34],dedans:0xa8a290}),...hb(-.38,n-.67,0),...hb(-.29,n-.67,.04,3099196),...hb(-.37,n-.56,0,8020019),...Eb(-.12,n-.67,0,.12,.24,.07,0x9a7a40),...Eb(.03,n-.67,-.02,.12,.2,.07,3824250),...gb(.3,n-.67,0,5913122),...gb(.4,n-.67,.03,0xa08a5a),...yb(-.36,n-.35,.02),...yb(-.25,n-.35,.05),...yb(-.14,n-.35,0),...bb(.2,n-.35,0),...bb(.29,n-.35,.04),...bb(.38,n-.35,0)],mobiles:[wx(`placard-haut`,`bois-peint`,0,n-.35,t/2-.02,e-.02,.68,1,[.17,n-.66,.08])]}),"etagere-epices":(e,t,n)=>({blocs:[...[n-.42,n-.12].flatMap(n=>[{m:`bois-clair`,l:e,h:.025,p:t,x:0,y:n,z:0},...[-1,1].map(r=>({m:`metal`,l:.02,h:.1,p:t-.04,x:r*(e/2-.14),y:n-.06,z:0}))]),...Array.from({length:11},(t,r)=>o8(-e/2+.08+r*.075,n-.405,.01,[9062944,6974e3,5913116,0x9a7a30][r%4],.07)).flat(),..._b(-.4,n-.107,0,3,.17),...gb(-.15,n-.107,0,0x9a6a35),...gb(-.04,n-.107,0,0xa8a08a),...x8(.35,n-.107,0,.12)]}),frigo:(e,t,n)=>({blocs:[...Cx({m:`email`,l:e,h:n,p:t-.08,y:0,z:-.04,etageres:[.3,.62,.95,1.36],dedans:0xf0f0ea}),{m:`email`,l:e-.02,h:.42,p:.06,x:0,y:n-.22,z:t/2-.05},$({m:`metal`,l:.03,h:.2,p:.03,x:e/2-.07,y:n-.22,z:t/2}),$({l:.1,h:.13,p:.004,x:-.12,y:n-.2,z:t/2-.018,teinte:0xc9b75c}),$({l:.12,h:.09,p:.004,x:.06,y:n-.14,z:t/2-.018,rz:.1,teinte:0xb0b8b0}),...xb(-.2,.04,.05,5929514),...xb(-.1,.04,.12,8202782),$({forme:`cylindre`,l:.03,p:.045,h:.2,x:.12,y:.07,z:.08,rz:1.5,teinte:0xa85a20}),$({forme:`cylindre`,l:.03,p:.045,h:.2,x:.12,y:.07,z:.14,rz:1.45,ry:.2,teinte:0xa85a20}),$({forme:`sphere`,l:.17,h:.15,p:.17,x:.2,y:.11,z:-.08,teinte:5926976}),...Tb(-.12,.31,.02),...Cb(.18,.31,.02),...wb(-.14,.63,.06),...vb(.14,.63,.02,9411228,.16),...hb(.26,.63,-.1,0x9a3b2c,.08),...mb(-.22,.96,0),...pb(-.12,.96,-.05),...pb(-.02,.96,.02,8014360),...gb(.12,.96,0,8030778),...gb(.23,.96,.03,9054768),...Eb(-.1,n,0,.3,.14,.24,6969920,.15)],mobiles:[{id:`frigo`,type:`porte`,sens:1,cache:[.04,.655,.18],pivot:[-e/2+.01,.68,t/2-.05],blocs:[{m:`email`,l:e-.02,h:1.28,p:.05,x:e/2-.01,y:0,z:0},$({m:`metal`,l:.03,h:.34,p:.03,x:e-.09,y:.3,z:.05}),...[-.45,-.05,.32].flatMap(t=>[{m:`email`,l:e-.12,h:.012,p:.09,x:e/2,y:t,z:-.07},$({m:`metal`,l:e-.12,h:.012,p:.01,x:e/2,y:t+.06,z:-.112})]),...pb(.16,-.445,-.07,0x9aa89a,.28),...pb(.26,-.445,-.07,4858648,.28),...mb(.42,-.445,-.07),...o8(.2,-.045,-.07,0x9a7a30),...o8(.28,-.045,-.07,8202782),...hb(.42,-.045,-.07,3824250,.08)]}]}),vaisselier:(e,t,n)=>({blocs:[...Cx({m:Q,l:e,h:.86,p:t,y:.06,etageres:[.42]}),...Cx({m:Q,l:e,h:n-.94,p:t-.12,y:.94,z:-.06,etageres:[.34,.68]}),e5(e,t,.94),{m:Q,l:e+.08,h:.06,p:t-.04,x:0,y:n,z:-.05,teinte:bx},$({m:Q,l:e,h:.06,p:t,x:0,y:.03,z:0}),...[-.5,-.25,0,.25,.5].flatMap((e,t)=>[$({forme:`cylindre`,l:.2,p:.2,h:.012,x:e,y:1.4,z:-.12,rx:Math.PI/2-.2,teinte:t%2?0xb9c0c0:0xcfcab9}),$({forme:`cylindre`,l:.13,p:.13,h:.014,x:e,y:1.4,z:-.117,rx:Math.PI/2-.2,teinte:t%2?8362152:0xa8624a})]),...[-.5,-.36,-.22].flatMap(e=>yb(e,.97,-.04)),...vb(.05,.97,-.04,0x9fae9f,.2),...Tb(.42,.97,-.05,9411228),...pb(-.45,1.64,-.08,0x9aa89a,.22),...gb(-.1,1.64,-.06,0xa08a5a),...Eb(.3,1.64,-.06,.3,.14,.16,8020019),{m:Q,l:e/2-.03,h:.8,p:.022,x:-e/4,y:.49,z:t/2},{m:Q,l:e/2-.13,h:.7,p:.012,x:-e/4,y:.49,z:t/2+.014,teinte:0xcfc4b4},Sx(-.06,.49,t/2+.035),..._b(.2,.09,0,9),..._b(.45,.09,0,5,.23),...n8(.5,.49,0,3),...e8(.18,.49,0,.18,8027260)],mobiles:[wx(`vaisselier`,Q,e/4,.49,t/2,e/2-.03,.8,-1,[.34,.51,.12])]}),etagere:(e,t,n,r)=>({blocs:[...xx(e,t,n,.045,`bois-clair`).map(e=>({...e,x:e.x*1.03,z:e.z*1.1})),...[.15,.6,1.1,1.55].map(n=>({m:`bois-clair`,l:e,h:.025,p:t,x:0,y:n,z:0})),...Cx({m:`bois-clair`,l:.42,h:.24,p:.32,y:.615,z:.01,teinte:0xb09870}).slice(0,4),{m:`bois-clair`,l:.42,h:.22,p:.015,x:0,y:.73,z:.165,teinte:0xb09870},...[-.1,0,.1,-.05,.06].map((e,t)=>$({forme:`sphere`,l:.08,h:.065,p:.07,x:e,y:.67+(t>2?.045:0),z:t%2*.07-.02,teinte:8020032})),...hb(-.6,.613,0),...hb(-.5,.613,.05,3099196),...hb(-.4,.613,0,8020019),...hb(-.55,.723,.02,3824250),...gb(.4,.613,0,9054768),...gb(.51,.613,.04,6978106),...gb(.62,.613,-.02,0xa87a30),...[-.55,-.44,-.33,-.2].flatMap((e,t)=>pb(e,1.113,0,[2572332,4858648,2572332,0x9aa89a][t])),...Eb(.1,1.113,0,.14,.24,.1,0x9a7a40),...Eb(.28,1.113,0,.14,.2,.1,3824250),...Cb(.55,1.113,0),...Eb(-.35,1.563,0,.4,.2,.3,6969920),$({forme:`cylindre`,l:.26,p:.3,h:.16,x:.3,y:1.64,z:0,teinte:9072712}),$({forme:`sphere`,l:.34,h:.36,p:.3,x:-.45,y:.33,z:0,teinte:9075288}),$({forme:`sphere`,l:.34,h:.3,p:.3,x:-.1,y:.3,z:.01,teinte:8022604}),...Eb(.42,.163,0,.42,.26,.3,5917236)],mobiles:[Ex(r,[0,.862,.01],[{m:`bois-clair`,l:.44,h:.02,p:.34,x:0,y:0,z:0,teinte:0xc0a880},Sx(0,.02,0)],{p:[.36,.95,.06],r:[.9,.3,0]},[.02,.73,.09])]}),secretaire:(e,t,n,r)=>({blocs:[{m:Q,l:e,h:.04,p:t,x:0,y:n-.02,z:0,teinte:bx},{m:`cuir`,l:e*.55,h:.004,p:t*.6,x:-.1,y:n+.002,z:.05,teinte:9083514},...Cx({m:Q,l:.46,h:n-.1,p:t-.06,x:.55,y:.06}),...Cx({m:Q,l:.46,h:n-.1,p:t-.06,x:-.55,y:.06}),{m:Q,l:e-.2,h:.4,p:.03,x:0,y:n-.24,z:-t/2+.05},...[.18,.42].flatMap(e=>[{m:Q,l:.42,h:.21,p:.02,x:.55,y:e,z:t/2-.03,teinte:0xd0c0a8},Sx(.55,e,t/2-.01)]),...[.18,.42,.62].flatMap((e,n)=>[{m:Q,l:.42,h:n===2?.14:.21,p:.02,x:-.55,y:e,z:t/2-.03,teinte:0xd0c0a8},Sx(-.55,e,t/2-.01)]),$({l:.32,h:.1,p:.28,x:-.1,y:n+.05,z:-.12,teinte:1842720}),$({l:.3,h:.06,p:.14,x:-.1,y:n+.03,z:.09,rx:.15,teinte:2500650}),$({forme:`cylindre`,l:.05,p:.05,h:.38,x:-.1,y:n+.13,z:-.18,rz:Math.PI/2,teinte:1052946}),$({l:.2,h:.2,p:.004,x:-.1,y:n+.23,z:-.2,rx:-.25,teinte:0xcbc3a8}),...Array.from({length:18},(e,t)=>$({forme:`cylindre`,l:.02,p:.02,h:.012,x:-.22+t%6*.045+Math.floor(t/6)*.01,y:n+.072-Math.floor(t/6)*.008,z:.05+Math.floor(t/6)*.036,teinte:0xb8b09a})),$({forme:`cylindre`,l:.14,p:.17,h:.02,x:.68,y:n+.01,z:-.22,teinte:vx}),$({forme:`cylindre`,l:.02,p:.02,h:.32,x:.68,y:n+.17,z:-.22,teinte:vx}),$({forme:`sphere`,l:.32,h:.11,p:.15,x:.68,y:n+.35,z:-.17,teinte:3107402}),$({l:.07,h:.05,p:.07,x:.32,y:n+.025,z:-.24,teinte:1450028}),...s8(-.65,n,-.15,yx[3],.2,.19,.26),...s8(-.64,n+.027,-.15,yx[0],-.05),...u8(.36,n,.1)],mobiles:[Tx(r,Q,.55,n-.13,t/2-.03,.42,.15,.44,(e,t)=>[...l8(.08,e,t),...u8(-.06,e,t+.1),...u8(.05,e,t+.12,1.2,8202782),...Eb(.11,e,t-.12,.09,.03,.06,0x9a7a40)])]}),"coffre-fort":(e,t,n)=>({blocs:[...Cx({m:`metal`,l:e,h:n-.08,p:t-.04,y:.08,z:-.02,teinte:5791836,dedans:3817534}),...[-1,1].map(r=>({m:`metal`,l:.08,h:n-.1,p:.07,x:r*(e/2-.04),y:n/2+.03,z:t/2-.05,teinte:4870736})),...[.12,n-.04].map(n=>({m:`metal`,l:e,h:.08,p:.07,x:0,y:n,z:t/2-.05,teinte:4870736})),...xx(e,t,.08,.1,`metal`,3158064),...c8(-.12,.105,0,4),...Eb(.18,.105,0,.2,.14,.2,3811866),...s8(0,n,0,yx[5],.4,.2,.28),$({forme:`cylindre`,l:.1,p:.12,h:.2,x:-.28,y:n+.1,z:0,teinte:4864554})]}),classeur:(e,t,n,r)=>({blocs:[...Cx({m:`metal`,l:e,h:n,p:t-.02,y:0,z:-.01,teinte:8028276,dedans:3817016}),...[.2,.53].flatMap(n=>[{m:`metal`,l:e-.04,h:.31,p:.02,x:0,y:n,z:t/2-.02,teinte:8817792},$({m:`metal`,l:.14,h:.02,p:.03,x:0,y:n+.03,z:t/2}),$({l:.1,h:.04,p:.004,x:0,y:n+.1,z:t/2-.008,teinte:0xcabf9c})]),...Eb(-.05,n,0,.32,.2,.24,6969920,.1),...s8(.12,n+.2,0,yx[2])],mobiles:[Tx(r,`metal`,0,.87,t/2-.02,e-.04,.33,.44,(e,t)=>Array.from({length:14},(n,r)=>$({l:.34,h:.2+r%3*.012,p:.006,x:0,y:e+.105,z:t-.17+r*.017,rx:-.08,teinte:r%4?0xa89868:8030842})),8817792)]}),globe:(e,t,n)=>({blocs:[$({forme:`cylindre`,l:.1,p:.36,h:.05,x:0,y:.025,z:0,teinte:3810324}),$({forme:`cylindre`,l:.04,p:.05,h:n-.5,x:0,y:(n-.42)/2,z:0,teinte:3810324}),$({forme:`sphere`,l:e*.88,h:e*.88,p:e*.88,x:0,y:n-.2,z:0,teinte:5927024}),...[[.1,.06,.13],[-.12,.02,.11],[.02,-.08,.15],[.14,-.02,-.08],[-.08,.09,-.11],[-.15,-.05,.02]].map(([e,t,r])=>$({forme:`sphere`,l:.13,h:.1,p:.12,x:e,y:n-.2+t,z:r,teinte:9075274})),$({forme:`cylindre`,l:e,p:e,h:.02,x:0,y:n-.2,z:0,teinte:vx}),$({forme:`cylindre`,l:.006,p:.004,h:.08,x:.02,y:n+.02,z:.08,teinte:0xb0281c})]}),horloge:(e,t,n)=>({blocs:[{m:Q,l:e,h:.34,p:t,x:0,y:.17,z:0,teinte:0xb09070},...Cx({m:Q,l:e-.12,h:.98,p:t-.06,y:.34,dedans:5917242}),{m:Q,l:e,h:.62,p:t-.04,x:0,y:1.72,z:-.02,teinte:0xb09070},{m:Q,l:e+.08,h:.05,p:t+.04,x:0,y:2.04,z:0,teinte:bx},{m:Q,l:e*.6,h:.1,p:t*.6,x:0,y:n-.05,z:0,teinte:bx},{m:Q,l:e-.02,h:.05,p:t-.02,x:0,y:1.36,z:0,teinte:bx}]}),gueridon:(e,t,n,r)=>({blocs:[{m:Q,l:e,h:.03,p:t,x:0,y:n-.015,z:0,teinte:bx},...Cx({m:Q,l:e-.06,h:.16,p:t-.03,y:n-.2,z:-.01}),...xx(e-.04,t-.02,n-.2,.04),{m:Q,l:e-.12,h:.02,p:t-.08,x:0,y:.18,z:0},...s8(-.1,.19,0,yx[5],0,.24,.24),...s8(-.1,.217,0,yx[5],.04,.24,.24),$({l:.13,h:.01,p:.17,x:-.24,y:n+.005,z:.02,ry:.2,teinte:0xcbc3a8})],mobiles:[Tx(r,Q,0,n-.12,t/2-.02,e-.1,.13,.28,(e,t)=>[...u8(.1,e,t),...l8(.16,e,t-.04,.6),...d8(-.24,e,t,3824250)])]}),commode:(e,t,n,r)=>({blocs:[...Cx({m:Q,l:e,h:n-.1,p:t-.03,y:.07,z:-.015}),{m:Q,l:e-.04,h:.03,p:t-.06,x:0,y:.445,z:0},e5(e,t,n),...xx(e,t,.08),...r===`commode`?[$({l:.5,h:.62,p:.03,x:0,y:n+.34,z:-t/2+.06,rx:-.08,teinte:4861976}),$({l:.43,h:.55,p:.01,x:0,y:n+.34,z:-t/2+.078,rx:-.08,teinte:5859438}),...o8(-.3,n,.02,9071226),...o8(-.24,n,.05,6978138,.06)]:[...x8(.38,n,-.02,.34),...Eb(-.42,n,0,.16,.07,.12,4861976,.2)]],mobiles:[Tx(`${r}-haut`,Q,0,.62,t/2-.02,e-.06,.3,t-.12,(e,n)=>[...n8(.26,e,n,3,void 0,.3,t-.2),...r8(-.3,e,n,8022642)]),Tx(`${r}-bas`,Q,0,.27,t/2-.02,e-.06,.3,t-.12,(e,n)=>[...n8(-.32,e,n,3,[5925466,0x9a8a70],.3,t-.2),...n8(.3,e,n,2,[9067082,7307142],.3,t-.2)])]}),chaussures:(e,t,n,r)=>({blocs:[...Cx({m:`bois-clair`,l:e,h:n-.04,p:t-.02,y:0,z:-.01,etageres:[.36]}),{m:`bois-clair`,l:e+.03,h:.03,p:t+.02,x:0,y:n-.02,z:0},{m:`bois-clair`,l:e/2-.02,h:n-.08,p:.02,x:-e/4,y:n/2-.02,z:t/2-.02,teinte:0xe0d0b0},Sx(-.05,.42,t/2),...i8(.16,.03,.02),...i8(.38,.03,0,4861984),...i8(.18,.375,0,5921360),...i8(.4,.375,.02,3808284),$({m:`metal`,forme:`cylindre`,l:.15,p:.09,h:.04,x:-.35,y:n+.02,z:0}),$({m:`metal`,l:.05,h:.008,p:.02,x:-.35,y:n+.03,z:0,teinte:vx})],mobiles:[wx(r,`bois-clair`,e/4,n/2-.02,t/2-.02,e/2-.02,n-.08,-1,[.28,.4,.1],0xe0d0b0)]}),portemanteau:(e,t,n)=>({blocs:[$({forme:`cylindre`,l:.05,p:.06,h:n,x:0,y:n/2,z:0,teinte:3810324}),$({forme:`cylindre`,l:.1,p:.38,h:.05,x:0,y:.025,z:0,teinte:3810324}),...[0,1,2,3].map(e=>$({l:.03,h:.03,p:.2,x:Math.sin(e*1.57)*.1,y:n-.12,z:Math.cos(e*1.57)*.1,ry:e*1.57,rx:-.4,teinte:4861976})),{m:`drap`,l:.36,h:.95,p:.14,x:.03,y:n-.62,z:.15,teinte:4867128},{m:`drap`,forme:`sphere`,l:.4,h:.24,p:.18,x:.03,y:n-.18,z:.15,teinte:4867128},...[-1,1].map(e=>({m:`drap`,forme:`cylindre`,l:.11,p:.09,h:.6,x:.03+e*.2,y:n-.46,z:.15,rz:e*.08,teinte:4867128})),{m:`velours`,l:.12,h:.8,p:.05,x:-.16,y:n-.54,z:.02,teinte:0xa04a40}]}),parapluies:(e,t,n)=>({blocs:[$({m:`metal`,forme:`cylindre`,l:e,p:e*.85,h:n-.12,x:0,y:(n-.12)/2,z:0,teinte:6969928}),...[-.06,.05].map((e,t)=>$({forme:`cylindre`,l:.05,p:.02,h:.7,x:e,y:.48,z:.02*t,rz:e*2,teinte:t?1844272:3808284})),$({forme:`cylindre`,l:.025,p:.025,h:.8,x:0,y:.5,z:-.06,rx:-.1,teinte:5913120})]}),lit:(e,t,n,r)=>{let i=t<1.2,[a,o]=i?[8032416,0x9a8a5a]:[0xb0a0b0,0xe8e0d0];return{blocs:[{m:Q,l:e,h:.05,p:t,x:0,y:.29,z:0},...[-1,1].map(n=>({m:Q,l:e,h:.1,p:.03,x:0,y:.32,z:n*(t/2-.015)})),{m:Q,l:.06,h:i?.85:1.1,p:t,x:e/2-.03,y:i?.425:.55,z:0},{m:Q,l:.06,h:.6,p:t,x:-e/2+.03,y:.3,z:0},...[-.3,0,.3].map(n=>({m:Q,l:.02,h:.5,p:t*.24,x:e/2-.07,y:.75,z:n*t,teinte:bx})).filter(()=>!i),{m:`drap`,l:e-.14,h:.17,p:t-.06,x:0,y:n-.13,z:0},{m:`drap`,l:e*.6,h:.07,p:t+.01,x:-e*.15,y:n-.045,z:0,teinte:a},{m:`drap`,forme:`cylindre`,l:.11,p:.11,h:t+.01,x:e*.15,y:n-.035,z:0,rx:Math.PI/2,teinte:a},...[-1,1].map(r=>({m:`drap`,l:e*.6,h:.22,p:.02,x:-e*.15,y:n-.12,z:r*(t/2+.005),teinte:a})),...(i?[0]:[-.36,.36]).flatMap(t=>[{m:`drap`,forme:`sphere`,l:.4,h:.2,p:.64,x:e/2-.28,y:n+.01,z:t,rz:.15,teinte:o}]),...i?h8(e/2-.3,n+.07,.05,-1.4):s8(.35,n-.01,.4,yx[0],.6)],mobiles:[Tx(r,`bois-clair`,i?-.4:-.45,.14,t/2-.03,.62,.2,.4,(e,t)=>i?[...p8(.12,e,t,3824250),...p8(.2,e,t-.09,8202782,.8),...s8(-.17,e,t-.03,yx[3],.3)]:[...n8(.12,e,t,3),...i8(-.2,e,t-.04,6965818)])]}},"table-nuit":(e,t,n,r)=>({blocs:[...Cx({m:Q,l:e,h:n-.12,p:t-.03,y:.09,z:-.015}),{m:Q,l:e-.04,h:.02,p:t-.06,x:0,y:.27,z:0},{m:Q,l:e+.03,h:.03,p:t+.02,x:0,y:n-.015,z:0,teinte:bx},...xx(e,t,.1,.05),...s8(-.05,.12,0,yx[1]),...s8(-.04,.147,0,yx[4],.15),...bb(-.15,n,-.12)],mobiles:[Tx(r,Q,0,.39,t/2-.02,e-.05,.2,.34,(e,t)=>[...o8(.12,e,t,5913116,.07),...l8(.04,e,t-.08),...Eb(-.12,e,t-.1,.07,.03,.05,0x9a3b2c)])]}),armoire:(e,t,n,r)=>{let i=r===`armoire-metal`,a=i?`metal`:Q;return{blocs:[...Cx({m:a,l:e,h:n-.1,p:t-.04,y:.05,z:-.02}),{m:a,l:e+.06,h:.08,p:t+.03,x:0,y:n-.04,z:0,teinte:bx},{m:a,l:e+.02,h:.1,p:t+.01,x:0,y:.05,z:0},...[-1,1].flatMap(r=>{let i=r*e/4,o=e/2-.03;return[{m:a,l:o,h:n*.52,p:.025,x:i,y:.1+n*.26,z:t/2-.03,teinte:0xe0d0b8},{m:a,l:o-.14,h:n*.4,p:.012,x:i,y:.1+n*.26,z:t/2-.012,teinte:0xb8a890},{m:a,l:o,h:.12,p:.025,x:i,y:n-.16,z:t/2-.03,teinte:0xe0d0b8},...[-1,1].map(e=>({m:a,l:.07,h:n*.4,p:.025,x:i+e*(o/2-.035),y:n*.76,z:t/2-.03,teinte:0xe0d0b8})),...Array.from({length:11},(e,r)=>({m:a,l:o-.12,h:.035,p:.015,x:i,y:n*.59+r*n*.031,z:t/2-.03,rx:.55,teinte:0xa09078})),Sx(r*.05,1,t/2)]}),...i?b8(-.2,n,0,8202782):[$({m:`cuir`,l:e*.6,h:.2,p:t*.7,x:0,y:n+.1,z:0,teinte:12624e3}),$({l:.12,h:.02,p:.02,x:0,y:n+.21,z:t*.3,teinte:vx})]]}},coffre:(e,t,n)=>({blocs:[...Cx({m:`bois-clair`,l:e,h:n-.12,p:t,y:0,teinte:0x9a8060,dedans:9072720}).slice(0,4),{m:`bois-clair`,l:e,h:n-.12,p:.025,x:0,y:(n-.12)/2,z:t/2-.012,teinte:0x9a8060},...[-.32,.32].flatMap(e=>[-1,1].map(r=>({m:`metal`,l:.05,h:n-.12,p:.008,x:e,y:(n-.12)/2,z:r*(t/2+.002),teinte:6969928}))),$({m:`metal`,l:.1,h:.1,p:.012,x:0,y:n-.2,z:t/2+.004,teinte:vx}),...n8(-.27,.025,0,6,[6969930,4872794,9067082],.4,.4),...n8(.27,.025,0,5,[3817528,8025192],.38,.4),...s8(-.28,.26,.02,yx[0],.2,.24,.3),...Eb(.3,.22,-.06,.24,.06,.17,7031334,.15),...l8(.28,.285,-.05,.5),$({forme:`cylindre`,l:.16,p:.24,h:.09,x:.24,y:.27,z:.12,teinte:2764840})],mobiles:[{id:`coffre`,type:`couvercle`,pivot:[0,n-.12,-t/2],cache:[-.02,.27,.05],blocs:[{m:`bois-clair`,l:e+.02,h:.03,p:t+.02,x:0,y:.095,z:t/2,teinte:0x9a8060},...[0,1].map(n=>({m:`bois-clair`,l:e+.02,h:.1,p:.025,x:0,y:.05,z:n*t,teinte:0x9a8060})),...[-1,1].map(n=>({m:`bois-clair`,l:.025,h:.1,p:t,x:n*e/2,y:.05,z:t/2,teinte:0x9a8060})),...[-.32,.32].map(e=>({m:`metal`,l:.05,h:.012,p:t+.03,x:e,y:.112,z:t/2,teinte:6969928}))]}]}),baignoire:(e,t,n)=>({blocs:[...Cx({m:`email`,l:e,h:n-.08,p:t,y:.08}).slice(0,4),{m:`email`,l:e,h:n-.08,p:.03,x:0,y:n/2+.04,z:t/2-.015},...[-1,1].flatMap(r=>[{m:`email`,forme:`cylindre`,l:.07,p:.07,h:e,x:0,y:n,z:r*(t/2-.02),rz:Math.PI/2},{m:`email`,forme:`cylindre`,l:.07,p:.07,h:t,x:r*(e/2-.02),y:n,z:0,rx:Math.PI/2}]),...xx(e,t,.1,.08,`metal`,vx),$({l:e-.1,h:.004,p:t-.1,x:0,y:.13,z:0,teinte:3813418}),$({m:`metal`,forme:`cylindre`,l:.03,p:.03,h:.24,x:e/2-.05,y:n+.1,z:0}),$({m:`metal`,l:.16,h:.028,p:.028,x:e/2-.12,y:n+.2,z:0}),...[-1,1].map(t=>$({m:`metal`,forme:`sphere`,l:.05,h:.04,p:.05,x:e/2-.05,y:n+.13,z:t*.09}))]}),lavabo:(e,t,n)=>({blocs:[{m:`email`,forme:`cylindre`,l:.16,p:.22,h:n-.14,x:0,y:(n-.14)/2,z:-.06},{m:`email`,l:e,h:.14,p:t,x:0,y:n-.07,z:0},$({l:e-.14,h:.006,p:t-.18,x:0,y:n+.002,z:.03,teinte:5659224}),$({m:`metal`,l:.025,h:.1,p:.025,x:0,y:n+.05,z:-t/2+.06}),$({m:`metal`,l:.025,h:.02,p:.12,x:0,y:n+.1,z:-t/2+.1}),$({forme:`sphere`,l:.08,h:.03,p:.05,x:.23,y:n+.015,z:.05,teinte:0xb0a47a}),...bb(-.24,n,-.14),$({l:.01,h:.16,p:.012,x:-.23,y:n+.1,z:-.14,rz:.2,teinte:8202782})]}),toilettes:(e,t,n,r)=>({blocs:[{m:`email`,forme:`cylindre`,l:.3,p:.2,h:.36,x:0,y:.18,z:.08},{m:`email`,forme:`sphere`,l:.38,h:.2,p:.46,x:0,y:.36,z:.08},$({m:`bois-clair`,forme:`cylindre`,l:.38,p:.38,h:.03,x:0,y:.44,z:.08,teinte:0xc0a070}),...Cx({m:`email`,l:e-.02,h:.34,p:.18,y:n-.38,z:-t/2+.1}).slice(0,4),{m:`email`,l:e-.02,h:.34,p:.015,x:0,y:n-.21,z:-t/2+.185},$({l:e-.06,h:.006,p:.13,x:0,y:n-.13,z:-t/2+.1,teinte:3360586}),$({m:`metal`,l:.05,h:.012,p:.02,x:-.13,y:n-.1,z:-t/2+.2}),...a8(.3,0,.1),...a8(.3,.1,.1)],mobiles:[Ex(r,[0,n-.02,-t/2+.1],[{m:`email`,l:e,h:.035,p:.21,x:0,y:0,z:0}],{p:[.16,n+.03,-t/2+.12],r:[0,.5,-.22]},[-.06,n-.115,-t/2+.11])]}),pharmacie:(e,t,n)=>({blocs:[...Cx({m:`bois-peint`,l:e,h:.55,p:t-.02,y:n-.55,z:-.01,etageres:[.19,.36],dedans:0xd0ccc0}),...o8(-.16,n-.52,0),...o8(-.1,n-.52,.02,3824202,.11),...o8(-.03,n-.52,0,5913116,.07),...Eb(.13,n-.52,0,.12,.07,.06,0x9a3b2c),...o8(-.15,n-.35,0,3820154,.08),...a8(.13,n-.35,0).map(e=>({...e,l:e.l*.6,p:e.p*.6,h:e.h*.6,y:n-.35+.03})),...o8(-.14,n-.18,0,8026738,.07),...o8(0,n-.18,0,5913116,.09),...o8(.1,n-.18,0,9071226,.06)],mobiles:[{...wx(`pharmacie`,`bois-peint`,0,n-.275,t/2-.01,e-.01,.54,1,[0,n-.34,.02]),blocs:[{m:`bois-peint`,l:e-.01,h:.54,p:.02,x:e/2,y:0,z:0},$({l:.2,h:.05,p:.006,x:e/2,y:.02,z:.012,teinte:10495e3}),$({l:.05,h:.2,p:.006,x:e/2,y:.02,z:.012,teinte:10495e3}),Sx(e-.05,-.1,.025)]}]}),"panier-linge":(e,t,n,r)=>({blocs:[...[0,1,2,3,4,5].map(t=>({m:`bois-clair`,forme:`cylindre`,l:e*(.86+t*.022),p:e*(.86+t*.022),h:.03,x:0,y:.05+t*.09,z:0,teinte:0xb09060})),...Array.from({length:16},(r,i)=>{let a=i/16*Math.PI*2;return{m:`bois-clair`,l:.035,h:n-.06,p:.015,x:Math.sin(a)*e*.44,y:n/2-.03,z:Math.cos(a)*t*.44,ry:a,teinte:i%2?0xc0a070:0xa08050}}),{m:`drap`,forme:`cylindre`,l:e*.8,p:e*.75,h:n-.24,x:0,y:(n-.24)/2,z:0,teinte:8025192},...r8(-.06,n-.26,-.03,7307142),...r8(.05,n-.25,.06,0x9a9486)],mobiles:[Ex(r,[0,n-.02,0],[{m:`bois-clair`,forme:`cylindre`,l:e,p:e,h:.03,x:0,y:0,z:0,teinte:0xb09060},Sx(0,.03,0)],{p:[.34,.24,.12],r:[0,0,-1.15]},[0,n-.15,.03])]}),"coffre-jouets":(e,t,n,r)=>({blocs:[...Cx({m:`bois-peint`,l:e,h:n-.03,p:t,y:0,teinte:8034472,dedans:0xa8b0a8}).slice(0,4),{m:`bois-peint`,l:e,h:n-.03,p:.025,x:0,y:(n-.03)/2,z:t/2-.012,teinte:8034472},...[0xb0503c,0xc0a040,5933658].map((e,n)=>$({l:.16,h:.16,p:.006,x:-.26+n*.26,y:.24,z:t/2+.003,rz:(n-1)*.15,teinte:e})),{m:`bois-peint`,l:e-.06,h:.16,p:t-.06,x:0,y:.1,z:0,teinte:5917242},...m8(-.33,.18,.04,.17),...p8(-.14,.18,.12,3824250),...p8(-.08,.18,-.1,0xa08a30,.9),...p8(.12,.18,.14,4880970,.1),...g8(.2,.18,-.08),...h8(.36,.17,.02,-.4,9075304)],mobiles:[{id:r,type:`couvercle`,pivot:[0,n-.03,-t/2],cache:[.02,.2,.05],blocs:[{m:`bois-peint`,l:e+.02,h:.03,p:t+.02,x:0,y:.015,z:t/2,teinte:9087160}]}]}),"etagere-jouets":(e,t,n,r)=>({blocs:[...Cx({m:`bois-peint`,l:e,h:n,p:t,y:0,etageres:[.34,.66],teinte:0xb0a890}),...p8(-.45,.03,0,8202782),...p8(-.37,.03,.05,3824250,.6),...p8(-.41,.095,.02,0xa08a30,.1),...m8(-.15,.03,0,.18,3828314),...Eb(.2,.03,0,.3,.08,.24,8014426),...Eb(.2,.11,0,.28,.06,.22,4876874,.06),...S8(-.5,-.05,.36,-.02,3).map(e=>({...e,h:e.h*.9})),...h8(.2,.35,0,.2,0xb0a08a),...g8(.42,.35,.02,9062986),...[0,1,2].flatMap(e=>[$({l:.13,h:.07,p:.07,x:-.38+e*.16,y:.725,z:.02,teinte:[9187110,3824250,0xa08a30][e]}),...[-.04,.04].map(t=>$({forme:`cylindre`,l:.03,p:.03,h:.085,x:-.38+e*.16+t,y:.69,z:.02,rx:Math.PI/2,teinte:1710102}))]),$({forme:`cylindre`,l:.03,p:.024,h:.05,x:-.42,y:.785,z:.02,teinte:1710102}),...s8(.35,.67,0,yx[1],.3),...Cx({m:`bois-clair`,l:.3,h:.13,p:.2,x:.28,y:n,z:.02,teinte:0xd08070}).slice(0,4),{m:`bois-clair`,l:.3,h:.12,p:.012,x:.28,y:n+.06,z:.115,teinte:0xd08070},...[0,1,2,3,4].map(e=>$({forme:`sphere`,l:.026,h:.026,p:.026,x:.18+e*.05,y:n+.04,z:e%3*.03-.02,teinte:yx[e]})),$({l:.06,h:.004,p:.08,x:.36,y:n+.03,z:0,ry:.5,teinte:0xcabf9c}),...h8(-.3,n,0,.3,5917242)],mobiles:[{id:r,type:`couvercle`,pivot:[.28,n+.13,-.08],cache:[.27,n+.045,.045],blocs:[{m:`bois-clair`,l:.32,h:.02,p:.22,x:0,y:.01,z:.1,teinte:0xe09080},Sx(0,0,.212)]}]}),"maison-poupee":(e,t,n)=>({blocs:[...Cx({m:`bois-peint`,l:e,h:n*.62,p:t,y:0,etageres:[n*.31],teinte:0xb8a088,dedans:0xc0a890}),{m:`bois-peint`,l:.02,h:n*.6,p:t-.04,x:.02,y:n*.31,z:0},...[-1,1].map(r=>({m:Q,l:e*.64,h:.025,p:t+.04,x:r*e*.255,y:n*.8,z:0,rz:-r*.72,teinte:0xc08070})),$({m:`bois-peint`,l:.06,h:.14,p:.06,x:.16,y:n*.96,z:0,teinte:0x9a6a5a}),$({l:.09,h:.03,p:.05,x:-.18,y:n*.31+.03,z:.02,teinte:8032416}),$({l:.07,h:.06,p:.03,x:.18,y:.055,z:-.05,teinte:4861723}),$({l:.06,h:.03,p:.04,x:.17,y:n*.31+.03,z:0,teinte:8018744}),$({forme:`cylindre`,l:.02,p:.035,h:.08,x:-.1,y:.045,z:.08,rz:Math.PI/2,teinte:5925498}),$({forme:`sphere`,l:.03,h:.03,p:.03,x:-.155,y:.045,z:.08,teinte:0xc6a88c})]}),machine:(e,t,n,r)=>({blocs:[{m:`email`,l:e,h:.27,p:t-.04,x:0,y:n-.135,z:-.02},{m:`email`,l:e,h:.14,p:t-.04,x:0,y:.07,z:-.02},...[-1,1].map(r=>({m:`email`,l:.1,h:n-.4,p:t-.04,x:r*(e/2-.05),y:n/2-.06,z:-.02})),$({m:`metal`,l:e-.18,h:n-.4,p:.02,x:0,y:n/2-.06,z:-t/2+.06,teinte:5921886}),$({m:`metal`,l:e-.2,h:.02,p:t-.1,x:0,y:.16,z:0,teinte:5921886}),$({l:e-.06,h:.1,p:.012,x:0,y:n-.08,z:t/2-.035,teinte:2763822}),...[-.18,-.08,.18].map(e=>$({m:`metal`,forme:`cylindre`,l:.05,p:.055,h:.03,x:e,y:n-.08,z:t/2-.02,rx:Math.PI/2})),...r8(-.05,.17,.04,8030866),...r8(.08,.18,-.08,0x9a9486),...Eb(-.18,n,-.15,.16,.22,.08,3828362,.1)],mobiles:[{id:r,type:`porte`,sens:1,cache:[.04,.27,.16],pivot:[-.21,n/2-.02,t/2-.03],blocs:[$({m:`metal`,forme:`cylindre`,l:.42,p:.42,h:.04,x:.21,y:0,z:0,rx:Math.PI/2}),$({forme:`cylindre`,l:.31,p:.31,h:.046,x:.21,y:0,z:0,rx:Math.PI/2,teinte:1317406}),$({m:`metal`,l:.03,h:.1,p:.03,x:.39,y:0,z:.03})]}]}),chaudiere:(e,t,n)=>({blocs:[{m:`metal`,forme:`cylindre`,l:e-.04,p:e-.04,h:n-.3,x:0,y:n/2,z:0,teinte:9076850},{m:`metal`,forme:`sphere`,l:e-.04,h:.3,p:e-.04,x:0,y:n-.15,z:0,teinte:9076850},...xx(e*.8,t*.8,.18,.06,`metal`,4868680),...[.5,1,1.4].map(t=>({m:`metal`,forme:`cylindre`,l:e-.02,p:e-.02,h:.04,x:0,y:t,z:0,teinte:5919304})),$({m:`metal`,l:.26,h:.22,p:.05,x:0,y:.44,z:e/2-.03,teinte:3025962}),...[0,1,2].map(t=>$({l:.18,h:.015,p:.006,x:0,y:.4+t*.04,z:e/2,teinte:0x9a4a18})),$({forme:`cylindre`,l:.12,p:.12,h:.03,x:0,y:1.2,z:e/2-.01,rx:Math.PI/2,teinte:0xc9c5b8}),$({l:.006,h:.045,p:.004,x:.01,y:1.21,z:e/2+.008,rz:-.7,teinte:10495e3}),$({m:`metal`,forme:`cylindre`,l:.13,p:.13,h:1.1,x:0,y:n+.5,z:-.08,teinte:6971992}),...[-.2,.2].map(e=>$({m:`metal`,forme:`cylindre`,l:.04,p:.04,h:1.2,x:e,y:n+.35,z:-.18,teinte:0x9a6a48}))]}),"etagere-outils":(e,t,n,r)=>({blocs:[...xx(e,t,n,.045,`metal`,8026738).map(e=>({...e,x:e.x*1.03,z:e.z*1.1})),...[.2,.86,1.4].map(n=>({m:`bois-clair`,l:e,h:.025,p:t,x:0,y:n,z:0,teinte:0xb0a088})),...Cx({m:`metal`,l:.5,h:.16,p:.26,y:.875,z:.03,teinte:0xa03828,dedans:8006176}).slice(0,4),{m:`metal`,l:.5,h:.15,p:.012,x:0,y:.95,z:.155,teinte:0xa03828},..._8(.02,.92,.09,.05),...v8(-.17,.92,-.02,0xa08a30,.2),...v8(-.12,.935,-.05,3824250,-.1),...b8(-.6,.213,0,8030842),...b8(-.4,.213,.03,0x9a3b2c),...b8(-.5,.393,0,0xa8a08a),...Eb(.1,.213,0,.42,.28,.32,6969920),$({m:`metal`,forme:`cylindre`,l:.3,p:.22,h:.28,x:.55,y:.35,z:0}),...y8(-.55,.873,0),...y8(-.42,.873,.04),...gb(.42,.873,0,8027256),...gb(.54,.873,.03,0xa89868),...gb(.65,.873,-.02,5917242),$({forme:`cylindre`,l:.32,p:.32,h:.09,x:-.45,y:1.46,z:0,teinte:9075280}),$({forme:`cylindre`,l:.12,p:.12,h:.092,x:-.45,y:1.46,z:0,teinte:3813928}),...Eb(0,1.413,0,.36,.22,.28,5921360,.08),...pb(.4,1.413,0,0x9aa89a),...pb(.52,1.413,.05,3824250)],mobiles:[{id:r,type:`couvercle`,pivot:[0,1.035,-.1],cache:[.13,.925,0],blocs:[{m:`metal`,l:.52,h:.03,p:.27,x:0,y:.015,z:.13,teinte:0xb04030},$({m:`metal`,l:.16,h:.02,p:.02,x:0,y:.05,z:.13})]}]})},n5=class{raideur;frein;t=0;v=0;constructor(e,t){this.raideur=e,this.frein=t}maj(e,t){if(this.t===e&&this.v===0)return!1;for(let n=Math.min(t,.1);n>0;n-=1/120){let t=Math.min(n,1/120);this.v+=((e-this.t)*this.raideur-this.v*this.frein)*t,this.t+=this.v*t,this.t<0&&(this.t=0,this.v*=-.2)}return Math.abs(e-this.t)<.0015&&Math.abs(this.v)<.01&&(this.t=e,this.v=0),!0}},r5=e=>e.type===`tiroir`?new n5(48,10.5):e.type===`porte`?new n5(20,5.6):e.type===`couvercle`?new n5(24,6.4):new n5(11,6.2),i5=(e,t,n)=>{let r=Math.max(0,Math.min(1,(e-t)/(n-t)));return r*r*(3-2*r)};function a5(e,t,n){if(t.type===`tiroir`)e.position.z=t.pivot[2]+.31*n;else if(t.type===`porte`)e.rotation.y=-(t.sens??1)*1.72*n;else if(t.type===`couvercle`)e.rotation.x=-1.42*n;else{let{p:r,r:i}=t.vers,[a,o,s]=[i5(n,0,.35),i5(n,.2,.8),i5(n,.7,1)],c=.24*a*(1-s);e.position.set(t.pivot[0]+(r[0]-t.pivot[0])*o,t.pivot[1]+(r[1]-t.pivot[1])*o+c,t.pivot[2]+(r[2]-t.pivot[2])*o+.1*Math.sin(o*Math.PI));let l=Math.sin(Math.min(1,n)*Math.PI)*-.42;e.rotation.set(i[0]*o+l,i[1]*o,i[2]*o);let u=Math.max(-.12,Math.min(.12,n-1))*1.6;e.scale.set(1-u*.4,1+u,1-u*.4)}}var o5=class{carte;monde;etat;groupe=new W;pieces=new Map;mobiles=[];portes=new Map;plafonniers=[];cuisson;decor;morceaux=[];passages=[];constructor(e,t,n){this.carte=e,this.monde=t,this.etat=n,this.cuisson=new i6(e,t);let r=new Map(e.pieces.map(e=>[e.id,new T6({cuisson:this.cuisson,piece:e.id})]));this.murs(r),this.solsEtPlafonds(r),this.meubler(r),this.decor=new _x(r,e=>this.piece(e));for(let t of e.pieces){let e=r.get(t.id).finir(),n=this.pieces.get(t.id);n.add(e),this.groupe.add(n)}this.eclairer(),this.exterieur(),this.cadreSouvenir()}piece(e){let t=this.pieces.get(e);return t||this.pieces.set(e,t=new W),t}murs(e){let{carte:t,monde:n}=this,r=new T6({cuisson:this.cuisson,piece:null}),i=fe/2;for(let a of t.murs){let o=a.a.z===a.b.z,s=o?a.b.x-a.a.x:a.b.z-a.a.z,c=(e,t)=>o?{x:a.a.x+e,z:a.a.z+t}:{x:a.a.x+t,z:a.a.z+e},l=(s,l,u,d)=>{if(!(l-s<.001||d-u<.001))for(let f of[-1,1]){let p=[s,l,...t.pieces.flatMap(e=>o?[e.x0-a.a.x,e.x1-a.a.x]:[e.z0-a.a.z,e.z1-a.a.z])].filter(e=>e>=s&&e<=l).sort((e,t)=>e-t);for(let a=0;a+1<p.length;a++){let[s,l]=[p[a],p[a+1]];if(l-s<.001)continue;let m=t.pieces.find(e=>e.id===n.pieceDe(c((s+l)/2,f*.3))),h=m?.mur??`crepi`,g=l-s,_=new ag(g,d-u,Math.ceil(g/.45),Math.ceil((d-u)/.45)),v=_.getAttribute(`uv`),y=y6(h);for(let e=0;e<v.count;e++)v.setXY(e,(s+v.getX(e)*g)/y,(u+v.getY(e)*(d-u))/y);_.rotateY(o?f>0?0:Math.PI:f*Math.PI/2);let b=c((s+l)/2,f*i);if(_.translate(b.x,(u+d)/2,b.z),(m?e.get(m.id):r).ajouter(h,_),m&&u===0){let t=c((s+l)/2,f*(i+.01));e.get(m.id).bloc({m:`bois`,l:o?g:.02,h:.12,p:o?.02:g,x:t.x,y:.06,z:t.z})}}}},u=0;for(let r of[...a.ouvertures].sort((e,t)=>e.de-t.de)){l(u,r.de,0,t.hauteur),l(r.de,r.a,0,r.bas),l(r.de,r.a,r.haut,t.hauteur),u=r.a;let i=(r.de+r.a)/2,a=[-1,1].map(e=>n.pieceDe(c(i,e*.3))).filter(e=>e!==null),s=e.get(a[0]),d=(t,r,i,a)=>{for(let l of[-1,1]){let u=c(t,l*.065),d=n.pieceDe(c(t,l*.3));(d?e.get(d):s).bloc({m:`bois`,l:o?i:.13,h:a,p:o?.13:i,x:u.x,y:r,z:u.z,teinte:0xe0d0b8})}};d(r.de+.02,(r.bas+r.haut)/2,.06,r.haut-r.bas),d(r.a-.02,(r.bas+r.haut)/2,.06,r.haut-r.bas),d(i,r.haut,r.a-r.de+.06,.07),r.type===`fenetre`&&d(i,r.bas,r.a-r.de+.12,.05),(r.type===`fenetre`||r.type===`porte-fenetre`)&&this.vitre(a[0],o,c(i,0),r.a-r.de,r.bas,r.haut,r.type===`fenetre`),r.type===`porte`&&this.porte(r.id,a[0],o,c(r.de,0),c(i,0),r.a-r.de,r.haut),r.type===`passage`&&this.passages.push({points:[.1,.5,.9].map(e=>c(r.de+e*(r.a-r.de),0)),pieces:[a[0],a[1]]})}l(u,s,0,t.hauteur)}let a=r.finir(!1);this.groupe.add(a)}vitre(e,t,n,r,i,a,o){let s=new W,c=new T6({cuisson:this.cuisson,piece:e}),l=a-i;for(let e of o?[0]:[-r/2+.04,0,r/2-.04])c.bloc({m:`bois`,l:.045,h:l,p:.04,x:e,y:.5+l/2,z:0});for(let e of[l*.36,l*.68])c.bloc({m:`bois`,l:r,h:.035,p:.04,x:0,y:.5+e,z:0});if(o)for(let e of[-.42,-.21,.21,.42])c.bloc({m:`metal`,forme:`cylindre`,l:.02,p:.02,h:l,x:e,y:.5+l/2,z:.12,teinte:3355443});let u=new tc().makeRotationY(t?0:Math.PI/2).setPosition(n.x,i-.5,n.z),d=c.finir(!0,u);d.position.y=i-.5,s.add(d);let f=new K(new ag(r,l),new hf({color:9416920,transparent:!0,opacity:.07,side:2,depthWrite:!1}));f.position.y=i+l/2,s.add(f),s.position.set(n.x,0,n.z),t||(s.rotation.y=Math.PI/2),this.groupe.add(s);let p=this.carte.pieces.find(t=>t.id===e),m=t?{x:0,z:Math.sign((p.z0+p.z1)/2-n.z)}:{x:Math.sign((p.x0+p.x1)/2-n.x),z:0},h=new K(new ag(r*1.25,1.7),new hf({map:s5??=x6(128,160,e=>{e.filter=`blur(5px)`,e.fillStyle=`#4a6488`;for(let t of[18,68])for(let n of[16,62,108])e.fillRect(t,n,42,38)}),transparent:!0,blending:2,depthWrite:!1,opacity:.55}));h.rotation.set(-Math.PI/2,0,t?0:Math.PI/2),h.position.set(n.x+m.x*1.2,.012,n.z+m.z*1.2),this.piece(e).add(h)}porte(e,t,n,r,i,a,o){let s=new T6({cuisson:this.cuisson,piece:t});s.bloc({m:`bois`,l:a,h:o,p:.05,x:a/2,y:o/2,z:0,teinte:0xb09a80});for(let e of[.55,1.45])for(let t of[-1,1])s.bloc({m:`bois`,l:a-.24,h:.72,p:.015,x:a/2,y:e,z:t*.03,teinte:9074272});for(let e of[-1,1])s.bloc({m:`metal`,forme:`sphere`,l:.06,h:.06,p:.06,x:a-.09,y:1,z:e*.06,teinte:0xb08a45});let c=s.finir(!0,new tc().makeRotationY(n?0:-Math.PI/2).setPosition(r.x,0,r.z));c.position.set(r.x,0,r.z),c.rotation.y=n?0:-Math.PI/2,c.userData.repos=c.rotation.y;let l=this.carte.pieces.find(e=>e.id===t),u=n?Math.sign((l.z0+l.z1)/2-i.z):-Math.sign((l.x0+l.x1)/2-i.x);c.userData.sens=-u,this.groupe.add(c),this.portes.set(e,{groupe:c,t:0})}solsEtPlafonds(e){for(let t of this.carte.pieces){let[n,r]=[t.x1-t.x0,t.z1-t.z0],[i,a]=[(t.x0+t.x1)/2,(t.z0+t.z1)/2],o=e.get(t.id),s=(e,t)=>{let s=new ag(n,r,Math.ceil(n/.4),Math.ceil(r/.4)),c=s.getAttribute(`uv`);for(let t=0;t<c.count;t++)c.setXY(t,c.getX(t)*n/y6(e),c.getY(t)*r/y6(e));s.rotateX(t?Math.PI/2:-Math.PI/2).translate(i,t?this.carte.hauteur:0,a),o.ajouter(e,s,0xffffff,!1)};s(t.sol,!1),s(`plafond`,!0)}}meubler(e){for(let t of this.carte.meubles){let n=this.monde.pieceDe(t),r=t.quart??0,[i,a]=r%2?[t.p,t.l]:[t.l,t.p],o=t5[t.modele](i,a,t.h,t.id),s=new tc().makeRotationY(r*Math.PI/2).setPosition(t.x,0,t.z);for(let t of o.blocs)e.get(n).bloc(t,s);for(let e of o.mobiles??[]){let t=new T6({cuisson:this.cuisson,piece:n});for(let n of e.blocs)t.bloc({...n,y:n.y+1});let r=new W,i=t.finir(!0,s.clone().multiply(new tc().makeTranslation(e.pivot[0],e.pivot[1]-1,e.pivot[2])));i.position.y=-1,r.add(i),r.position.set(...e.pivot);let a=new W;a.applyMatrix4(s),a.add(r);let o=this.etat.contenu[e.id],c=o?cx(o,this.etat):null;c&&(c.position.set(...e.cache),(e.type===`tiroir`?r:a).add(c)),this.piece(n).add(a),this.mobiles.push({groupe:r,mobile:e,ressort:r5(e),objet:c})}}}eclairer(){for(let e of this.carte.pieces){let t=new hf({color:1709842});this.plafonniers.push({piece:e.id,globe:t});for(let{x:n,z:r}of t6(e)){let i=this.carte.hauteur,a=new T6({cuisson:this.cuisson,piece:e.id}),o=e.id===`buanderie`||e.id===`bains`;a.bloc({m:`neutre`,forme:`cylindre`,l:.1,p:.12,h:.03,x:n,y:i-.015,z:r,teinte:3813928}),a.bloc({m:`neutre`,forme:`cylindre`,l:.012,p:.012,h:.32,x:n,y:i-.17,z:r,teinte:1380879}),o||a.bloc({m:`drap`,forme:`cylindre`,l:.14,p:.42,h:.18,x:n,y:i-.4,z:r,teinte:0xb0905a});let s=new K(o?new cg(.12,14,10):new nm(.19,20).rotateX(Math.PI/2),t);s.position.set(n,w3+(o?.12:.055),r),this.piece(e.id).add(a.finir(!1),s)}}}exterieur(){let e=new T6({cuisson:this.cuisson,piece:null}),t=new ag(70,70).rotateX(-Math.PI/2).translate(0,-.06,0);e.ajouter(`terre`,t,0xffffff,!1),this.groupe.add(e.finir(!1));let n=new K(new cg(45,24,12),new hf({side:1,fog:!1,map:x6(512,256,e=>{let t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,`#0a1020`),t.addColorStop(.45,`#1c2a42`),t.addColorStop(.52,`#33445c`),t.addColorStop(.56,`#0a0d10`),e.fillStyle=t,e.fillRect(0,0,512,256);for(let t=0;t<130;t++)e.fillStyle=`rgba(220,230,255,${Math.random()*.7})`,e.fillRect(Math.random()*512,Math.random()*105,1,1)})})),r=new K(new nm(1.7,28),new hf({color:0xdfe6ee,fog:!1}));r.position.set(9,15,-36),r.lookAt(0,1,0),this.groupe.add(n,r);let i=new hf({color:395274}),a=new gp(new rm(.05,.2,7,6),i,26),o=new gp(new rm(.01,.06,2.8,4),i,182),s=new rl;for(let e=0;e<26;e++){let t=e/26*Math.PI*2+e%3*.1,n=15.5+e*7%9,[r,i]=[Math.cos(t)*n*1.2,Math.sin(t)*n];s.position.set(r,3.4,i),s.rotation.set((e%5-2)*.03,0,(e%4-2)*.04),s.updateMatrix(),a.setMatrixAt(e,s.matrix);for(let t=0;t<7;t++){let n=t*2.4+e;s.position.set(r+Math.cos(n)*.8,3+t*.6,i+Math.sin(n)*.8),s.rotation.set(Math.sin(n)*.9,0,-Math.cos(n)*.9),s.updateMatrix(),o.setMatrixAt(e*7+t,s.matrix)}}let c=new gp(new tm(.09,1.3,.03),i,160);for(let e=0;e<160;e++){let t=e/160*4,n=(t%1-.5)*2,[r,i]=[[n*15.5,-11.3],[15.5,n*11.6],[-n*15.5,11.9],[-15.5,-n*11.6]][Math.floor(t)];s.position.set(r,.55,i),s.rotation.set(0,Math.floor(t)%2?Math.PI/2:0,e*13%7*.02-.06),s.updateMatrix(),c.setMatrixAt(e,s.matrix)}this.groupe.add(a,o,c)}cadreSouvenir(){let e=x6(384,288,e=>{let t=e.createLinearGradient(0,0,0,288);t.addColorStop(0,`#b9a57e`),t.addColorStop(1,`#6d5637`),e.fillStyle=t,e.fillRect(0,0,384,288),e.fillStyle=`#4b3a25`,e.beginPath();for(let[t,n]of[[90,190],[90,100],[192,45],[294,100],[294,190]])e.lineTo(t,n);e.fill(),e.fillStyle=`#c9b68e`;for(let t of[118,236])e.fillRect(t,115,30,34);e.fillRect(0,190,384,98);let n=(t,n,r=`#2c2115`)=>{e.fillStyle=r,e.beginPath(),e.arc(t,250-n,n*.13,0,7),e.fill(),e.beginPath(),e.ellipse(t,250-n*.42,n*.17,n*.44,0,0,7),e.fill()};n(120,92),n(165,62),n(205,52),n(285,128,`#0d0906`),e.fillRect(262,118,46,6),e.fillRect(272,104,26,16)}),t=new W,n=new T6({cuisson:this.cuisson,piece:`salon`});n.bloc({m:`bois`,l:.72,h:.56,p:.03,x:0,y:.5,z:0}),n.bloc({m:`neutre`,l:.62,h:.46,p:.01,x:0,y:.5,z:.016,teinte:1775637});let r=n.finir(!0,new tc().makeTranslation(.4,1.1,-6.88));r.position.y=-.5,t.add(r);let{fragments:i}=this.etat.casseTetes[`coffre-fort`],a=i.length,o=Array.from({length:a+1},(e,t)=>-.29+.58*t/a);for(let n=0;n<a;n++){let r=new eh,[s,c]=[o[n],o[n+1]],l=(e,t,n)=>e+(n===0||n===a?0:Math.sin(t*60+n*3)*.012);for(let e=0;e<=9;e++)r.lineTo(l(s,-.215+.43*e/9,n),-.215+.43*e/9);for(let e=9;e>=0;e--)r.lineTo(l(c,-.215+.43*e/9,n+1),-.215+.43*e/9);let u=new sg(r),[d,f]=[u.getAttribute(`position`),u.getAttribute(`uv`)];for(let e=0;e<d.count;e++)f.setXY(e,d.getX(e)/.58+.5,d.getY(e)/.43+.5);let p=new K(u,new q({map:e,emissive:3812376,emissiveMap:e}));p.position.z=.024,p.visible=!1;let m=i[n],h=new K(new ag(.066,.1),new q({map:S6(`${ye[m.symbole].signe}︎
${m.chiffre}`,96,146,{fond:`#e8dcb8`,encre:`#7a1c12`,police:`bold 60px "Segoe UI Symbol", "DejaVu Sans", Georgia, serif`}),emissive:2234896}));h.position.set((o[n]+o[n+1])/2,-.15,.004),p.add(h),this.morceaux.push(p),t.add(p)}let s=new K(new ag(.3,.05),new q({map:S6(`Été 1987`,256,44,{fond:`#a8894e`})}));s.position.set(0,-.255,.02),t.add(s),t.scale.setScalar(1.25),t.position.set(.4,1.62,-6.88),this.piece(`salon`).add(t)}montrerPieces(e){let t=this.monde.pieceDe(e),n=new Set(t?[t]:this.pieces.keys()),r=this.monde.murs.filter(e=>!e.transparent&&!e.porte);for(let{points:t,pieces:i}of this.passages)if(t.some(t=>!r.some(n=>a(e,t,n))))for(let e of i)n.add(e);for(let[e,t]of this.pieces)t.visible=n.has(e)}allumer(e,t,n){let r=e.frayeurs.actives,i=r.find(e=>e.type===`coupure`),a=this.monde.pieceDe(t);for(let{piece:e,globe:o}of this.plafonniers){let s=r.find(t=>t.type===`ampoule`&&t.piece===e),c=n;s&&(c*=s.temps<.7?Number(Math.sin(s.temps*55)>0):s.duree-s.temps<.4?Number(Math.sin(s.temps*70)>-.3):0),i&&(c*=i.temps<.12?.4:i.duree-i.temps<.3?.5:0),E3(e).value=c;let l=this.carte.pieces.find(t=>t.id===e).lampe.teinte;if(o.color.setHex(l).multiplyScalar(.012+.988*c),e!==a)continue;let u=this.carte.pieces.find(t=>t.id===e),d=t6(u).reduce((e,n)=>Math.hypot(n.x-t.x,n.z-t.z)<Math.hypot(e.x-t.x,e.z-t.z)?n:e);e6.position.value.set(d.x,d.y,d.z),e6.couleur.value.setHex(u.lampe.teinte).multiplyScalar(u.lampe.force*2.6*c)}}maj(e,t,n,r,i){this.montrerPieces(t),this.allumer(e,t,r),this.decor.maj(e,n,i);for(let t of this.mobiles){let{id:r}=t.mobile,i=e.ouverts.includes(r)?1:e.entrouverts.includes(r)?.22:0;t.ressort.maj(i,n)&&a5(t.groupe,t.mobile,t.ressort.t),t.objet&&(t.objet.visible=!!e.contenu[r]&&t.ressort.t>.05)}for(let[t,r]of this.portes){let i=+(e.mechant.entree===t||t===`porte-entree`&&e.fin===`gagne`);r.t!==i&&(r.t+=Math.max(-n*1.4,Math.min(n*1.4,i-r.t)),r.groupe.rotation.y=r.groupe.userData.repos+r.groupe.userData.sens*1.5*r.t)}e.casseTetes[`coffre-fort`].fragments.forEach((t,n)=>this.morceaux[n].visible=e.casseTetes[t.casseTete].resolu)}},s5,c5=class{groupe=new W;lanterne=new a1(0xffa040,0,5,1.8);corps=new W;jambes=[];bras=[];verre=new hf({color:0xffb050});foulee=0;apparition=1;derniere={x:0,z:0};constructor(){let e=new yg({color:1119503,roughness:.62,side:2}),t=new yg({color:723722,roughness:.8}),n=new hf({color:0}),r=(e,t,n=0,r=0,i=0)=>{let a=new K(e,t);return a.position.set(n,r,i),a.castShadow=!0,a},i=r(new ig([[.3,.28],[.27,.6],[.23,.95],[.21,1.15],[.25,1.42],[.24,1.55],[.13,1.66],[.08,1.72]].map(([e,t])=>new V(e,t)),18),e);i.scale.z=.72;let a=r(new rm(.15,.1,.16,14,1,!0,.5,Math.PI*2-1),e,0,1.72),o=r(new cg(.115,16,12).scale(.92,1.2,1),n,0,1.86),s=r(new rm(.235,.25,.018,22),t,0,1.93),c=r(new rm(.105,.13,.15,18),t,0,2);s.rotation.x=c.rotation.x=.06;let l=[1,1.15,1.3].map(e=>r(new cg(.013,6,5),t,.03,e,.165)),u=r(new lg(.212,.02,6,18).rotateX(Math.PI/2).scale(1,1.4,.74),t,0,1.13);this.corps.add(i,a,o,s,c,u,...l);for(let n of[-1,1]){let i=r(new rm(.07,.055,.62,8).translate(0,-.31,0),t,n*.1,.62);i.add(r(new tm(.1,.07,.26),t,0,-.58,.06)),this.jambes.push(i),this.groupe.add(i);let a=new W;a.position.set(n*.25,1.54,0),a.add(r(new rm(.075,.062,.74,9).translate(0,-.36,0),e)),a.add(r(new cg(.052,8,6).scale(.8,1.5,.8),t,0,-.79)),a.add(r(new cg(.088,12,8),e)),a.rotation.z=n*.09,this.bras.push(a),this.corps.add(a)}let d=new W;d.position.y=-.98,d.add(new K(new rm(.045,.055,.12,10),this.verre)),d.add(r(new rm(.03,.065,.05,10),t,0,.085),r(new rm(.065,.065,.025,10),t,0,-.07)),this.lanterne.position.y=-.1,d.add(this.lanterne),this.bras[0].add(d),this.groupe.add(this.corps)}maj(e,t,n,r){Math.hypot(t.x-this.derniere.x,t.z-this.derniere.z)>1.5&&(this.apparition=0),this.derniere={...t},this.apparition=Math.min(1,this.apparition+n*1.6),this.groupe.position.set(t.x,0,t.z);let i=e.angle-this.groupe.rotation.y;i=Math.atan2(Math.sin(i),Math.cos(i)),this.groupe.rotation.y+=i*Math.min(1,n*9),this.foulee+=e.vitesse*n*2.9;let a=Math.min(.55,e.vitesse*.17),o=Math.sin(this.foulee);this.jambes[0].rotation.x=o*a,this.jambes[1].rotation.x=-o*a,this.corps.position.y=Math.abs(Math.cos(this.foulee))*a*.07+Math.sin(r*1.3)*.006;let s=+(e.phase===`poursuite`);this.corps.rotation.x+=(s*.16-this.corps.rotation.x)*Math.min(1,n*4),this.corps.rotation.z=o*a*.05,this.bras[0].rotation.x=-s*.45-o*a*.3-.25,this.bras[1].rotation.x+=((s?-1.35:0)-o*a*.6-this.bras[1].rotation.x)*Math.min(1,n*6);let c=e.phase===`avertissement`||e.phase===`poursuite`||e.phase===`retrait`,l=.8+.2*Math.sin(r*13)*Math.sin(r*7.3);this.lanterne.intensity=(c?3.2:.35)*l*this.apparition,this.verre.color.setRGB(+l,.62*l,.25*l).multiplyScalar(c?1:.35)}},l5=1.62,u5=.95,d5=14,f5=class{partie;options;camera=new t1(72,1,.04,90);rendu;vues;lampeAllumee=!0;gel=null;scene=new fl;maison;mechant=new c5;double=new c5;minuteur=lx();points;reveil;ambiance=new g_(9414864,2760728,.4);lampe=new r1(0xffe6c0,0,13,.56,.65,1.3);rayon=new S1;lumiere=0;hauteur=l5;pas=0;approche=0;depuis={p:new H,q:new os};station=null;echelle=1;durees=[];echauffement=150;constructor(e,t,n){this.partie=e,this.options=n,this.rendu=t,this.scene.background=new G(329483),this.scene.fog=new dl(725536,9,42),this.maison=new o5(e.carte,e.monde,e.etat);let{carte:r,etat:i}=e,a=e.positionStation(`reveil`),o=r.pieces.find(t=>t.id===e.monde.pieceDe(a));this.reveil=new ab(a,{x:(o.x0+o.x1)/2,z:(o.z0+o.z1)/2}),this.vues=[new sb(r),new ex(r,i.casseTetes.tableau),new rx(r),new nb(r,i.casseTetes[`coffre-fort`].roues.length),new w8(r,i.actifs.includes(`table`)),new ib(r,i.actifs.includes(`horloge`)),...i.actifs.includes(`veilleuse`)?[new hx(r)]:[],...i.actifs.includes(`tuyaux`)?[new ox(r)]:[]];for(let t of i.actifs)for(let n of nn[t].documents??[]){let t=e.positionPapier(n.id),r=px(n.modele,n.nom);r.position.set(t.x,t.y,t.z),r.rotation.y=(t.x*7+t.z*3)%1,this.scene.add(r)}s6(this.mechant.groupe),s6(this.double.groupe),this.double.lanterne.removeFromParent(),this.double.groupe.visible=this.minuteur.visible=!1,this.points=Array.from({length:d5},()=>{let e=new cf(new bd({map:fx??=x6(64,64,e=>{e.shadowColor=`rgba(0,0,0,.7)`,e.shadowBlur=5,e.fillStyle=e.strokeStyle=`#fff`,e.beginPath(),e.arc(32,32,8,0,7),e.fill(),e.lineWidth=3,e.beginPath(),e.arc(32,32,19,0,7),e.stroke()}),color:0xffd9a0,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,sizeAttenuation:!1}));return e.renderOrder=10,this.scene.add(e),e}),this.lampe.castShadow=!0,this.lampe.shadow.mapSize.set(1024,1024),this.lampe.shadow.camera.near=.15,this.lampe.shadow.bias=-.0015,this.lampe.shadow.normalBias=.02,this.scene.add(this.maison.groupe,this.mechant.groupe,this.double.groupe,this.minuteur,this.reveil.reveil,this.ambiance,this.lampe,this.lampe.target);for(let e of this.vues)s6(e.groupe),this.scene.add(e.groupe);this.appliquerOptions()}static creerRendu(e){let t=new x3({canvas:e,antialias:!0,powerPreference:`high-performance`});return t.shadowMap.enabled=!0,t.shadowMap.type=1,t.toneMapping=4,t}appliquerOptions(){this.rendu.toneMappingExposure=1.15*this.options.luminosite;let{ombres:e}=sn[this.options.qualite];this.lampe.castShadow=e>0,e&&this.lampe.shadow.mapSize.x!==e&&(this.lampe.shadow.mapSize.set(e,e),this.lampe.shadow.map?.dispose(),this.lampe.shadow.map=null),this.taille()}taille(){this.rendu.setPixelRatio(Math.min(devicePixelRatio,sn[this.options.qualite].ratio)*this.echelle),this.rendu.setSize(innerWidth,innerHeight,!1),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()}preparer(){this.rendu.compile(this.scene,this.camera)}vue(e){return this.vues.find(t=>t.station===e)??null}rayonEcran(e,t){return this.rayon.setFromCamera(new V(e/innerWidth*2-1,1-t/innerHeight*2),this.camera),this.rayon.ray}viser(e,t){return this.rayon.ray.copy(t),function(e,t){for(let n=e;n;n=n.parent)if(t.includes(n))return n;return null}(this.rayon.intersectObjects(e.cliquables,!0)[0]?.object??null,e.cliquables)}fixerMechant(e){this.gel&&(this.camera.lookAt(this.gel.x,1.78,this.gel.z),this.camera.rotateZ(Math.sin(e*47)*.02))}evenement(e){for(let t of this.vues)t.evenement?.(e)}ecart(e){let t=new H;return new H(e.x,e.y,e.z).sub(this.camera.position).angleTo(this.camera.getWorldDirection(t))}maj(e,t,n,r,i,a,o){this.placerCamera(t,n,i,a),this.eclairer(e,a,o);let s=this.camera.position;this.maison.maj(e,s,a,this.lumiere,o),this.frayeurs(e,n,a,o),this.mechant.maj(e.mechant,this.gel??r,a,o),this.reveil.maj(e,o);for(let t of this.vues)t.groupe.visible=t.station===this.station||s.distanceTo(t.groupe.position)<10,t.groupe.visible&&t.maj(e,a,o)}frayeurs(e,t,n,r){let i=e.frayeurs.actives.find(e=>e.type===`fenetre`||e.type===`couloir`),a=this.double.groupe;if(a.visible=!!i&&!(i.type===`couloir`&&i.temps<.25),i&&a.visible){let o=Math.atan2(t.x-i.pos.x,t.z-i.pos.z),s=i.type===`fenetre`?Math.max(0,i.temps-3.4)*.9:0,c={x:i.pos.x+Math.cos(o)*s,z:i.pos.z-Math.sin(o)*s};this.double.maj({...e.mechant,phase:`rode`,angle:o,vitesse:s?.9:0},c,n,r),s||(a.rotation.y=o)}let o=e.minuteur;if(this.minuteur.visible=!!o,o){let e=o.dans<=0;this.minuteur.position.set(o.pos.x,e?Math.abs(Math.sin(r*40))*.02:0,o.pos.z),this.minuteur.rotation.y=r*(e?6:.8)}}reperer(e,t){this.points.forEach((n,r)=>{let i=e[r],a=n.material;a.opacity+=((i?.force??0)-a.opacity)*.18,n.visible=a.opacity>.01,i&&(n.position.set(i.pos.x,i.pos.y,i.pos.z),n.scale.setScalar(.05+.006*Math.sin(t*3+r)+(i.force>.8?.03:0)))})}placerCamera(e,t,n,r){let i=this.camera,{carte:a}=this.partie,o=e.etat===`casse-tete`?e.lieu:null;if(o!==this.station&&(this.station=o,this.approche=0,this.depuis.p.copy(i.position),this.depuis.q.copy(i.quaternion)),o){let{oeil:e,cible:t}=a.stations.find(e=>e.id===o).vue;this.approche=Math.min(1,this.approche+r*2.4);let n=this.approche*this.approche*(3-2*this.approche),s=new H(e.x,e.y,e.z),c=new os().setFromRotationMatrix(new tc().lookAt(s,new H(t.x,t.y,t.z),i.up));i.position.lerpVectors(this.depuis.p,s,n),i.quaternion.slerpQuaternions(this.depuis.q,c,n)}else{if(e.etat===`cache`){let{oeil:t}=a.cachettes.find(t=>t.id===e.lieu);i.position.set(t.x,t.y,t.z)}else{this.hauteur+=((e.baisse?u5:l5)-this.hauteur)*Math.min(1,r*10);let n=Math.hypot(t.x-i.position.x,t.z-i.position.z)/Math.max(r,.001);n<8&&(this.pas+=n*r),i.position.set(t.x,this.hauteur+Math.sin(this.pas*5.2)*.022*Math.min(1,n/2),t.z)}i.rotation.set(n.tangage,n.lacet,0,`YXZ`)}}eclairer(e,t,n){let r=e.mechant,i=(r.phase===`avertissement`||r.phase===`poursuite`)&&r.forme===`noir`,a=e.courant&&!i?1:0,o=this.lampeAllumee&&!i?1:0;e.frayeurs.actives.some(e=>e.type===`couloir`&&e.temps<.5||e.type===`coupure`&&e.temps<.4)&&!this.options.flashsReduits&&(o*=Math.sin(n*60)>0?.15:.8);let s=!this.options.flashsReduits&&(r.phase===`menace`||r.phase===`avertissement`);s&&Math.sin(n*31)*Math.sin(n*17.3)*Math.sin(n*5.1)>.22&&(a*=.25,o*=.3),this.lumiere+=(a-this.lumiere)*Math.min(1,t*(s||i?26:3));let c=this.gel?2:this.station?24-18.5*this.approche:24;this.lampe.intensity+=(o*c-this.lampe.intensity)*Math.min(1,t*26),this.ambiance.intensity=.3+this.lumiere*.12;let l=this.camera,u=l.getWorldDirection(new H),d=new H().crossVectors(u,l.up).normalize(),f=.2*(1-(this.station?this.approche:0));this.lampe.position.copy(l.position).addScaledVector(d,f).add({x:0,y:-f,z:0}),this.lampe.target.position.copy(l.position).addScaledVector(u,5)}dessiner(e){if(this.rendu.render(this.scene,this.camera),e>.1||this.echauffement-->0||(this.durees.push(e),this.durees.length<90))return;let t=this.durees.sort((e,t)=>e-t)[45];this.durees.length=0,t>.0195&&this.echelle>.5&&(this.echelle=Math.max(.5,this.echelle*.85),this.taille())}get stats(){let{render:e,memory:t}=this.rendu.info;return{appels:e.calls,triangles:e.triangles,textures:t.textures,echelle:this.rendu.getPixelRatio()}}liberer(){this.scene.traverse(e=>{e instanceof K&&e.geometry.dispose()}),this.lampe.shadow.map?.dispose()}},p5=1/N.ticsParSeconde,m5=`local`,h5=.3,g5=3.4,_5={erreurs:3,temps:110},v5=class{partie;scene;mode=`accueil`;options=function(){try{let e=JSON.parse(localStorage.getItem(cn)??`{}`),t=Object.entries(ln).map(([t,n])=>[t,typeof e[t]==typeof n?e[t]:n]),n=Object.fromEntries(t);return n.qualite in sn||(n.qualite=ln.qualite),n}catch{return{...ln}}}();audio=new de;commandes;interface;rendu;cible=null;appui=null;accumulateur=0;position={x:0,z:0};avant;temps=0;dernier=0;perf=null;ambiance;vus=new Set;aides=new Set;phase=`rode`;capture=0;etat=`libre`;constructor(e){this.rendu=f5.creerRendu(e),this.commandes=new he(e),this.interface=new vn(this.options,()=>this.appliquerOptions()),this.audio.surReplique=e=>this.interface.replique(e),this.commandes.surTouche=(e,t,n)=>this.touche(e,t,n),this.commandes.surRelache=e=>e===`KeyE`&&this.relacher(),this.commandes.surClic=(e,t)=>this.clic(e,t),this.commandes.surPerteCapture=()=>{this.mode===`jeu`&&(this.moi.etat===`libre`||this.moi.etat===`cache`)&&this.pause()},addEventListener(`resize`,()=>this.scene.taille()),document.addEventListener(`visibilitychange`,()=>document.hidden&&this.mode===`jeu`&&this.pause());let t=new URLSearchParams(location.search);this.nouvelle(Number(t.get(`graine`))||Math.floor(Math.random()*1e6)),this.appliquerOptions(),this.interface.accueil(()=>this.commencer()),requestAnimationFrame(e=>this.image(e))}get moi(){return this.partie.etat.joueurs[m5]}agir(e){this.partie.agir(m5,e)}nouvelle(e){this.scene?.liberer();let{duree:t,difficulte:n}=this.options;this.partie=new pr(e,me,{duree:t,difficulte:n}),this.scene=new f5(this.partie,this.rendu,this.options),this.scene.preparer(),this.commandes.lacet=0,this.commandes.tangage=0,this.accumulateur=0,this.phase=`rode`,this.etat=`libre`,this.capture=0,this.ambiance=new m(this.audio,this.partie),this.aides=new Set,this.memoriser()}memoriser(){this.avant={joueur:{...this.moi.pos},mechant:{...this.partie.etat.mechant.pos}}}appliquerOptions(){this.audio.regler(this.options.volume),this.commandes.sensibilite=this.options.sensibilite,this.scene.appliquerOptions()}commencer(){let{duree:e,difficulte:t}=this.options,n=this.partie.options;(n.duree!==e||n.difficulte!==t)&&this.nouvelle(this.partie.graine),this.audio.demarrer().then(()=>this.audio.jouer(`porte-fermee`,{pos:me.sortie.pos})),this.interface.noir(0),this.reprendre(),this.interface.message(`Clic. La porte vient de se verrouiller.`,4),this.premiereFois(`objets`,`Les <b>points de lumière</b> signalent ce que tu peux utiliser. Regarde l’objet et appuie sur <kbd>E</kbd>.`),this.premiereFois(`carnet`,`Tout ce que tu lis et trouves est noté dans le carnet. <kbd>Tab</kbd> pour le relire.`)}premiereFois(e,t){this.vus.has(e)||(this.vus.add(e),this.interface.astuce(t))}reprendre(){this.mode=`jeu`,this.interface.fermer(),this.audio.suspendre(!1),this.commandes.vider(),this.moi.etat!==`casse-tete`&&this.commandes.capturer()}pause(){this.mode=`pause`,this.commandes.relacher(),this.audio.suspendre(!0),this.interface.pause(()=>this.reprendre(),()=>this.relancer(Math.floor(Math.random()*1e6)))}relancer(e){this.nouvelle(e),this.commencer()}finir(){this.mode=`fin`,this.commandes.relacher();let{graine:e,etat:t}=this.partie;this.interface.noir(0),this.interface.fin(t,e,()=>this.relancer(Math.floor(Math.random()*1e6)),()=>this.relancer(e))}touche(e,t,n){if(e===`F3`&&!n){this.perf=this.perf?null:{images:0,duree:0,pire:0},this.perf||this.interface.perf(null);return}if(this.mode===`document`&&[`KeyE`,`Escape`,`Tab`].includes(e)&&!n||this.mode===`pause`&&e===`Escape`&&!n)return this.reprendre();if(this.mode!==`jeu`||n)return;if(e===`Tab`)return this.ouvrirCarnet();let{etat:r,lieu:i}=this.moi;if(r===`casse-tete`){if(e===`Escape`||e===`KeyE`)return this.quitter();let n=this.scene.vue(i)?.touche(e,t);n&&this.geste(i,n)}else{if(e===`Escape`)return this.pause();if(r===`cache`&&e===`KeyE`)return this.quitter();e===`KeyF`&&(this.scene.lampeAllumee=!this.scene.lampeAllumee,this.audio.jouer(`lampe`,{volume:.8})),e===`KeyG`&&this.agir({type:`utiliser`,objet:`minuteur`}),e===`KeyE`&&this.cible&&(this.cible.type===`geste`?this.agir({type:`interagir`,cible:this.cible.id}):this.cible.type===`prendre`?this.agir({type:`prendre`,cible:this.cible.id}):(this.appui={cible:this.cible.id,depuis:this.temps},this.agir({type:`fouiller`,cible:this.cible.id,lent:!0})))}}ouvrirCarnet(){this.mode=`document`,this.commandes.relacher(),this.interface.carnet(this.partie.etat,()=>this.reprendre())}relacher(){if(!this.appui)return;let{cible:e,depuis:t}=this.appui;this.appui=null,this.agir({type:`arreter-fouille`}),this.temps-t<h5&&this.agir({type:`fouiller`,cible:e,lent:!1})}geste(e,t){let n=me.stations.find(t=>t.id===e).casseTete;this.agir({type:`casse-tete`,id:n,geste:t})}quitter(){this.agir({type:`quitter`})}clic(e,t){if(this.mode!==`jeu`)return;if(this.moi.etat!==`casse-tete`)return void this.commandes.capturer();let n=this.scene.vue(this.moi.lieu),r=n&&this.scene.viser(n,this.scene.rayonEcran(e,t)),i=r&&n.clic(r);i&&this.geste(this.moi.lieu,i)}changerEtat(){let{etat:e,lieu:t}=this.moi;if(e===this.etat)return;let n=this.etat;if(this.etat=e,e===`casse-tete`)this.commandes.relacher(),this.interface.aide(this.scene.vue(t).aide);else{this.interface.aide(null),this.interface.infobulle(null);for(let e of this.scene.vues)e.survol(null);if(e===`cache`&&(this.commandes.lacet=this.angleCachette,this.commandes.tangage=0),n===`casse-tete`){let e=this.scene.camera.getWorldDirection(this.scene.camera.position.clone());this.commandes.lacet=Math.atan2(-e.x,-e.z),this.commandes.tangage=Math.asin(e.y),this.mode===`jeu`&&this.commandes.capturer()}}}get angleCachette(){return me.cachettes.find(e=>e.id===this.moi.lieu)?.angle??0}utilisables(){let{etat:e}=this.partie,t=[],n=(e,n,r,i=!1,a=``)=>t.push({id:e,type:`geste`,pos:n,invite:`<kbd>E</kbd> ${r}`,detail:a,vif:i});for(let n of me.fouillables){let r=e.contenu[n.id];e.ouverts.includes(n.id)?r&&t.push({id:n.id,type:`prendre`,pos:n.pos,invite:`<kbd>E</kbd> Prendre ${fr(r)}`,detail:``,vif:!0}):t.push({id:n.id,type:`fouille`,pos:n.pos,invite:`<kbd>E</kbd> Ouvrir ${n.nom}`,detail:n.bruit?`Bruyant, même doucement`:`Maintenir pour ne pas faire de bruit`})}for(let t of e.actifs)for(let r of nn[t].documents??[]){let t=e.lus.some(e=>e.id===r.id);n(`papier:${r.id}`,this.partie.positionPapier(r.id),`${t?`Relire`:`Lire`} ${r.nom}`,!t)}for(let t of me.stations){let r=t.casseTete;if(!e.actifs.includes(r)||e.casseTetes[r].resolu)continue;let i=e.casseTetes[`reveil-tele`],a=t.id===`reveil`?i.reveil===`sonne`?`Arrêter`:`Regarder`:t.id===`tele`&&i.tele===`eteinte`?`Allumer`:`Utiliser`,o=t.id===`tele`&&!e.courant?`Pas de courant dans la maison`:``;n(t.id,this.partie.positionStation(t.id),`${a} ${t.nom}`,t.id!==`reveil`||i.reveil===`sonne`,o)}for(let e of me.cachettes)n(e.id,e.pos,`Se cacher dans ${e.nom}`);for(let e of me.examens)n(e.id,e.pos,`Regarder ${e.nom}`);return n(`telephone`,me.telephone,`Décrocher le téléphone`,e.frayeurs.actives.some(e=>e.type===`telephone`)),n(`sortie`,me.sortie.pos,`Ouvrir ${me.sortie.nom}`,e.casseTetes[`coffre-fort`].resolu),t}viser(){let e=this.moi;if(this.cible=null,e.etat!==`libre`)return this.scene.reperer([],this.temps);let{monde:t}=this.partie,n=t.pieceDe(e.pos),r=1/0,a=[];for(let o of this.utilisables()){let s=o.pos,c=i(s,e.pos);if(c>g5||t.pieceDe({x:s.x*.98+e.pos.x*.02,z:s.z*.98+e.pos.z*.02})!==n||(a.push({c:o,d:c}),c>N.joueur.portee))continue;let l=this.scene.ecart(s);l<Math.max(.2,Math.atan2(.4,c))&&l<r&&(r=l,this.cible=o)}if(!this.options.reperes)return this.scene.reperer([],this.temps);let o=({c:e,d:t})=>e===this.cible?1:Math.min(1,(g5-t)*1.6)*(e.vif?.9:.6);this.scene.reperer(a.map(e=>({pos:e.c.pos,force:o(e)})),this.temps)}evenement(e){this.scene.evenement(e);let t=this.partie.etat.mechant;switch(e.type){case`son`:this.audio.jouer(e.nom,{...e.pos?{pos:e.nom===`pas-plafond`?{...e.pos,y:h}:e.pos}:{},...e.note===void 0?{}:{note:e.note},volume:.9});break;case`message`:this.interface.message(e.texte);break;case`document`:this.mode=`document`,this.commandes.relacher(),this.interface.document(e.titre,e.texte,()=>this.reprendre());break;case`jauge`:this.interface.gain(e.points,e.cause),e.points>0&&this.premiereFois(`jauge`,`La jauge du bas montre <b>ce qu’il entend</b>. À 40 il écoute aux fenêtres, à 70 il est contre la maison, à 100 il entre. Le silence la fait redescendre.`);break;case`telephone`:this.audio.telephone(e.texte);break;case`erreur`:this.partie.etat.casseTetes[e.id].erreurs>=_5.erreurs&&this.aider(e.id);break;case`resolu`:{this.audio.jouer(`resolu`,{volume:.8});let t=this.partie.etat.casseTetes[`coffre-fort`].fragments.find(t=>t.casseTete===e.id);this.interface.message(t?`${nn[e.id].nom} : résolu. Un morceau de photo revient, avec ${ye[t.symbole].nom} et le chiffre ${t.chiffre}.`:`Le coffre s’ouvre. La clé est là. Cours à la porte d’entrée !`,5);break}case`attaque`:e.etape===`avertissement`?(this.premiereFois(`attaque`,`Il entre ! <b>Cache-toi dans un placard</b> avant qu’il te voie, ou casse sa ligne de vue en changeant de pièce.`),this.audio.jouer(`avertissement`,{volume:1}),this.audio.jouer(`grincement`,{pos:t.pos,volume:1.4}),this.audio.replique(ce(t.forme),t.pos)):e.etape===`poursuite`?this.audio.jouer(`poursuite`,{volume:this.options.screamersReduits?.25:.8}):(this.audio.jouer(`evitee`,{volume:.7}),this.audio.replique(`evitee`,t.pos));break;case`capture`:this.capture=1.1,this.scene.gel={...this.avant.mechant},this.audio.jouer(`capture`,{volume:this.options.screamersReduits?.15:1});break;case`reveil`:this.scene.gel=null,this.commandes.lacet=.6,this.commandes.tangage=0,this.interface.noir(0),this.interface.message(`Tu te réveilles dans la chambre. `+this.chances,5),this.audio.replique(`capture`)}}get chances(){let e=N.difficultes[this.partie.options.difficulte].captures-this.moi.captures;return e>1?`Il peut encore te prendre ${e-1} fois avant la fin.`:`La prochaine fois, il ne te laissera pas repartir.`}aider(e){this.aides.has(e)||(this.aides.add(e),this.interface.astuce(`Une idée te vient. ${this.partie.conseil(e)}`))}image(e){requestAnimationFrame(e=>this.image(e));let t=(e-this.dernier)/1e3;this.dernier=e,this.avancer(Math.min(.1,Math.max(0,t)),t)}avancer(e,t=e){let n=this.mode===`jeu`;if(n){for(this.temps+=e,this.agir(this.commandes.mouvement()),this.accumulateur+=e;this.accumulateur>=p5;this.accumulateur-=p5)this.memoriser(),this.partie.tic(p5);for(let e of this.partie.relever())this.evenement(e);this.changerEtat()}let{etat:r}=this.partie,a=this.moi;if(this.commandes.actives=n&&(a.etat===`libre`||a.etat===`cache`),a.etat===`cache`){let e=this.angleCachette;this.commandes.lacet=Math.max(e-.7,Math.min(e+.7,this.commandes.lacet)),this.commandes.tangage=Math.max(-.4,Math.min(.3,this.commandes.tangage))}let o=this.accumulateur/p5,s=(e,t)=>i(e,t)>1?t:{x:e.x+(t.x-e.x)*o,z:e.z+(t.z-e.z)*o},c=s(this.avant.joueur,a.pos),l=i(c,this.position);this.position=c;let u=s(this.avant.mechant,r.mechant.pos);if((this.mode!==`accueil`||this.temps===0)&&this.scene.maj(r,a,c,u,this.commandes,n?e:0,this.temps),n){this.suivreCapture(e);let t=this.scene.camera;this.audio.ecouteur(t.position,t.getWorldDirection(t.position.clone())),this.ambiance.maj(e,a,c,u,l<1?l:0,this.commandes.lacet,t.position),this.viser(),this.surveiller(),this.afficherInvite(),this.survoler()}this.interface.maj(r,a,this.mode!==`accueil`&&this.mode!==`fin`,e,this.temps),this.scene.dessiner(t),this.mesurer(t)}suivreCapture(e){let{etat:t}=this.partie;this.capture>0?(this.capture-=e,this.options.screamersReduits?this.interface.noir(1):this.scene.fixerMechant(this.temps),this.capture<=.25&&this.interface.noir(1),this.capture<=0&&t.fin&&this.finir()):t.fin&&this.finir()}afficherInvite(){let e=this.moi.fouille;if(this.moi.etat===`cache`)return this.interface.invite(`<kbd>E</kbd> Sortir de ta cachette`);if(e&&this.appui&&this.temps-this.appui.depuis>=h5)return this.interface.invite(`Tu ouvres doucement…`,``,e.temps/N.joueur.fouilleLente);this.interface.invite(this.cible?.invite??null,this.cible?.detail)}survoler(){let e=this.moi.etat===`casse-tete`?this.scene.vue(this.moi.lieu):null;if(!e)return;let{x:t,y:n}=this.commandes.souris,r=this.scene.viser(e,this.scene.rayonEcran(t,n));e.survol(r),this.interface.infobulle(r?.userData.nom??null,t,n),document.body.style.cursor=r?`pointer`:``}surveiller(){let{etat:e,carte:t}=this.partie,n=this.moi;if(n.etat===`casse-tete`){let r=t.stations.find(e=>e.id===n.lieu).casseTete;e.casseTetes[r].temps>_5.temps&&this.aider(r)}let{phase:r}=e.mechant;r!==this.phase&&(this.phase=r,r===`enquete`&&this.interface.message(`Des pas dehors. Il s’approche des fenêtres pour écouter.`),r===`menace`&&this.interface.message(`On a frappé contre le mur. Plus un bruit.`))}mesurer(e){let t=this.perf;if(!t||(t.images++,t.pire=Math.max(t.pire,e),t.duree+=e,t.duree<.5))return;let{appels:n,triangles:r,textures:i,echelle:a}=this.scene.stats;this.interface.perf(`${Math.round(t.images/t.duree)} images/s, pire image ${(t.pire*1e3).toFixed(1)} ms
${n} appels, ${r} triangles
${i} textures, définition ×${a.toFixed(2)}
Partie n° ${this.partie.graine}, jauge ${this.partie.etat.jauge.valeur.toFixed(1)}`),t.duree=0,t.images=0,t.pire=0}},y5=document.querySelector(`#jeu`);try{new v5(y5)}catch(e){console.error(e),document.body.insertAdjacentHTML(`beforeend`,`<div class="ecran plein"><div class="panneau"><h2>Le jeu ne peut pas démarrer</h2><p>Ton navigateur ne donne pas accès à WebGL2. Mets Chrome, Edge ou Firefox à jour, et vérifie que l’accélération matérielle est activée.</p></div></div>`)}