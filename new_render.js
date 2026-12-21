const renderMarkdown = (text) => {
  const applyInline = (t) => {
    t = t.replace(/!\[([^\]]*)\]\(([^)]+)\)/g,'<img src="$2" alt="$1" style="max-width:100%;border-radius:8px;margin:6px 0">');
    t = t.replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
    t = t.replace(/`([^`]+)`/g,'<code>$1</code>');
    t = t.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
    t = t.replace(/(?<!\*)\*(?!\*)(.+?)\*(?!\*)/g,'<em>$1</em>');
    t = t.replace(/~~(.+?)~~/g,'<del>$1</del>');
    if (window.katex) t = t.replace(/\$([^$\n]+?)\$/g,(_,m)=>{try{return katex.renderToString(m.trim(),{throwOnError:false});}catch(e){return '$'+m+'$';}});
    return t;
  };

  const lines = text.split('\n');
  let out = '';
  let inCode = false;
  let codeLang = '';
  let codeContent = '';

  for(let i = 0; i < lines.length; i++) {
    let line = lines[i];

    if(line.startsWith('```')) {
      if(!inCode) {
        inCode = true;
        codeLang = line.slice(3).trim();
        codeContent = '';
      } else {
        inCode = false;
        let h = esc(codeContent);
        if(window.hljs && codeLang && hljs.getLanguage(codeLang)) {
          try { h = hljs.highlight(codeContent, {language: codeLang, ignoreIllegals: true}).value; } catch(e){}
        } else if(window.hljs && codeLang === '') {
          try { h = hljs.highlightAuto(codeContent).value; } catch(e){}
        }
        out += '<pre><code class="language-'+codeLang+'">'+h+'</code></pre>';
      }
      continue;
    }

    if(inCode) {
      codeContent += (codeContent ? '\n' : '') + line;
      continue;
    }

    const cb = line.match(/^([-*+•])\s\[[ xX]\]\s(.*)$/);
    if(cb) {
      const checked = /\[[xX]\]/.test(line);
      out += '<div style="display:flex;align-items:flex-start;gap:8px;margin:0.5em 0;"><input type="checkbox" '+(checked?'checked':'')+' disabled style="margin-top:4px;accent-color:var(--accent);"> <span>'+applyInline(esc(cb[2]))+'</span></div>';
      continue;
    }

    const bl = line.match(/^([-*+•])\s(.*)$/);
    if(bl) { out += '<div style="margin-left:1.5em;margin:0.5em 0;">• '+applyInline(esc(bl[2]))+'</div>'; continue; }

    const nm = line.match(/^(\d+)\.\s(.*)$/);
    if(nm) { out += '<div style="margin-left:1.5em;margin:0.5em 0;">'+nm[1]+'. '+applyInline(esc(nm[2]))+'</div>'; continue; }

    const hm = line.match(/^(#{1,6})\s(.*)$/);
    if(hm) { out += '<h'+hm[1].length+'>'+applyInline(esc(hm[2]))+'</h'+hm[1].length+'>'; continue; }

    if(line.startsWith('> ')) { out += '<blockquote style="border-left:2px solid var(--accent);padding-left:1em;color:var(--muted);margin:0.5em 0;">'+applyInline(esc(line.slice(2)))+'</blockquote>'; continue; }

    if(line.trim() === '') { out += '<br>'; }
    else { out += '<p style="margin:0.5em 0;">'+applyInline(esc(line))+'</p>'; }
  }

  if(inCode) { out += '<pre><code>'+esc(codeContent)+'</code></pre>'; }
  return out;
};
