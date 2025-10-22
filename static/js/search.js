(function(){
  const input = document.getElementById('search-input');
  const resultsEl = document.getElementById('search-results');
  const statsEl = document.getElementById('search-stats');
  const INDEX_URL = '/index.json';

  let INDEX = [];
  let READY = false;

  function removeDiacritics(str){
    if (!str) return '';
    return str
      .normalize('NFD')
      .replace(/\p{Diacritic}+/gu, '')
      .replace(/[đĐ]/g, m => m === 'đ' ? 'd' : 'D')
      .toLowerCase();
  }

  function highlight(text, query){
    if (!query) return text;
    try{
      const safe = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`(${safe})`, 'ig');
      return text.replace(re, '<mark>$1</mark>');
    }catch(e){
      return text;
    }
  }

  function debounce(fn, ms){
    let t;
    return function(...args){
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), ms);
    };
  }

  function render(results, q){
    resultsEl.innerHTML = '';
    resultsEl.classList.remove('active-search');
    if (!q){
      if (statsEl) statsEl.textContent = 'Gõ từ khóa để bắt đầu tìm kiếm.';
      return;
    }
    if (statsEl) statsEl.textContent = `${results.length} kết quả cho "${q}"`;
    if (results.length === 0){
      resultsEl.innerHTML = '<li class="no-results">Không tìm thấy kết quả.</li>';
      resultsEl.classList.add('active-search');
      return;
    }
    const frag = document.createDocumentFragment();
    results.forEach(item => {
      const li = document.createElement('li');
      li.className = 'search-item';
      const title = highlight(item.title, q);
      // Hiển thị summary đầy đủ nhưng KHÔNG highlight (vì không search trong summary)
      const summary = (item.summary || '').substring(0, 200) + (item.summary && item.summary.length > 200 ? '...' : '');
      const date = item.date || '';
      const tags = (item.tags || []).map(t=>`<span class="tag">#${t}</span>`).join(' ');
      li.innerHTML = `
        <a class="result-link" href="${item.url}">
          <h3 class="title">${title}</h3>
        </a>
        <div class="meta">
          <span class="date">${date}</span>
          <span class="tags">${tags}</span>
        </div>
        <p class="summary">${summary}</p>
      `;
      frag.appendChild(li);
    });
    resultsEl.appendChild(frag);
    resultsEl.classList.add('active-search');
    // Scroll to results if not visible
    if (results.length > 0 && resultsEl.scrollIntoView) {
      setTimeout(()=>resultsEl.scrollIntoView({behavior:'smooth',block:'center'}), 100);
    }
  }

  function search(q){
    if (!READY){
      if (statsEl) statsEl.textContent = 'Đang tải dữ liệu...';
      return;
    }
    const nq = removeDiacritics(q);
    if (!nq){
      render([], '');
      return;
    }
    const terms = nq.split(/\s+/).filter(Boolean);
    const results = INDEX.filter(item => {
      const hay = item._text;
      return terms.every(t => hay.includes(t));
    }).slice(0, 50);
    render(results, q);
  }

  const runSearch = debounce(() => search(input.value.trim()), 150);

  // Load index
  fetch(INDEX_URL, { cache: 'no-store' })
    .then(r => r.json())
    .then(data => {
      INDEX = (data || []).map(p => ({
        ...p,
        _text: removeDiacritics([
          p.title,
          // Loại bỏ summary khỏi phần tìm kiếm - chỉ tìm trong title, tags, categories
          (p.tags||[]).join(' '),
          (p.categories||[]).join(' ')
        ].join(' ').trim())
      }));
      READY = true;
      // Auto search if query present
      const params = new URLSearchParams(location.search);
      const q = params.get('q') || '';
      if (q){
        input.value = q;
      }
      search(input.value.trim());
    })
    .catch(() => {
      if (statsEl) statsEl.textContent = 'Không tải được chỉ mục tìm kiếm.';
    });

  input && input.addEventListener('input', runSearch);
})();