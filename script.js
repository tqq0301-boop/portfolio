const projects = {
  future:{kicker:'PROJECT 01 · GRADE 04',title:'FUTURE VESTIGES',subtitle:'未來遺址／解構廢墟現象之水療「浴」場',description:'基地位於基隆阿根納造船廠。設計以廢墟現況為核心，觀察殘骸結構與植栽生長的共生關係，透過解構與轉譯重新定義空間介入；以水串連過去、現在與未來，並利用基地下沉 6 米的特性創造「下沉隧道」，作為都市與荒野的過渡。',pages:[9,12,15,21]},
  flow:{kicker:'PROJECT 02 · GRADE 03',title:'流動的公共性',subtitle:'儒考棚歷史與知識的社區空間再現',description:'以「現成物創作」拆解日常物件，再從模型中的偶發性觀察空間可能性；置入基地後，以水的意象串連知識與情感交流，重新思考儒考棚在當代可以承載的活動與社區角色。',pages:[25,28,30,39]},
  play:{kicker:'PROJECT 03 · GRADE 03',title:'童境樂齡',subtitle:'以遊樂元素構築之社區共享空間',description:'將遊樂設施中的活動元素與空間行為，轉化為長者常用的空間機能與形式，擷取橢圓、錐形、斜坡等幾何語彙，創造跨世代共享、共樂、共感的社區場域。',pages:[43,45,50,51]},
  fabric:{kicker:'PROJECT 04 · GRADE 03',title:'FABRIC of SCENTS',subtitle:'織布氣所／氣流與布料交織場域 — Aēsop 概念店',description:'以彰化紡織產業連結 Aēsop 的地方性操作。以輕盈、飄逸、穿透的布料取代厚重隔間，讓自然風與人的移動帶動布料，使原本不可見的氣流與香氣被視覺化。',pages:[54,60,62,69]},
  heart:{kicker:'PROJECT 05 · GRADE 02',title:'心所',subtitle:'藝術心理診療工作室',description:'以喇叭鎖隱喻人們內心的枷鎖，解構喇叭鎖的構件與彈簧力傳導路徑，轉譯為光、開口、樓梯與人的動線，將患者由「鎖住」到「解鎖」的療程轉化為空間體驗。',pages:[73,76,77,80,82]},
  water:{kicker:'PROJECT 06 · GRADE 02',title:'水相憶境',subtitle:'舊時水圳生活意象之新時代居所銷售中心',description:'從舊時水圳生活出發，思考人與人、人與環境的互動。設計將水帶入空間，讓人的動線跟隨動態水路徑遊走，並以靜態水圍繞基地的重要樹木與場域節點。',pages:[87,89,94,95]},
  leather:{kicker:'SPATIAL STUDY',title:'革木之間',subtitle:'Between Leather and Wood',description:'以皮革、木質與居住尺度進行空間表現與視覺化研究，包含平面配置、爆炸軸測與室內透視。',pages:[98,99,100]},
  graphic:{kicker:'VISUAL COMMUNICATION',title:'VISUAL COMMUNICATION',subtitle:'海報與展覽視覺設計',description:'作品集中的平面設計練習，包含業師講座海報、畢業展覽海報與系上活動海報，透過字體、影像、幾何與資訊層級建立活動視覺。',pages:[102,104,105]}
};
const modal=document.getElementById('projectModal');
const title=document.getElementById('modalTitle');
const kicker=document.getElementById('modalKicker');
const subtitle=document.getElementById('modalSubtitle');
const desc=document.getElementById('modalDescription');
const count=document.getElementById('modalCount');
const gallery=document.getElementById('gallery');
function openProject(key){const p=projects[key]; if(!p)return; kicker.textContent=p.kicker; title.textContent=p.title; subtitle.textContent=p.subtitle; desc.textContent=p.description; count.textContent=`${p.pages.length} PAGES`; gallery.innerHTML=p.pages.map((n,i)=>`<img class="${i===0?'wide':''}" src="assets/projects/page-${n}.jpg" alt="${p.title} page ${n}" loading="lazy">`).join(''); modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
document.querySelectorAll('.project-card').forEach(card=>card.addEventListener('click',()=>openProject(card.dataset.project)));
document.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',closeModal));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
