"""Gera css/textsize.css: os tamanhos de texto (Pequeno, Grande, Muito grande) a partir do css/style.css.
Rode de novo sempre que mudar algum font-size no style.css:  python tools/gen-textsize.py"""
import re, os
root = os.path.join(os.path.dirname(__file__), '..')
css = open(os.path.join(root, 'css', 'style.css'), encoding='utf-8').read()
css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
css = re.sub(r'@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}', '', css)
SCALES = [('txt-s', 0.9), ('txt-l', 1.15), ('txt-xl', 1.3)]
# a legenda tem o tamanho próprio (Configurações → Legendas e áudio); a mini TV da prévia também
SKIP = re.compile(r'pui-subs|\.sub-|sub-stage|sub-tv|sub-scene|sub-prev')
rules = []
for m in re.finditer(r'([^{}]+)\{([^{}]*)\}', css):
    sel, body = m.group(1).strip(), m.group(2)
    decl = []
    for prop in ('font-size', 'line-height'):
        mm = re.search(r'(?<![-\w])' + prop + r'\s*:\s*(\d+(?:\.\d+)?)px', body)
        if mm: decl.append((prop, float(mm.group(1))))
    if not decl: continue
    # texto de 2 linhas em caixa de altura fixa (nome embaixo das capas): a caixa cresce junto
    if 'line-clamp' in body:
        mm = re.search(r'(?<![-\w])height\s*:\s*(\d+)px', body)
        if mm: decl.append(('height', float(mm.group(1))))
    sels = [s.strip() for s in sel.split(',') if s.strip() and not SKIP.search(s)]
    if sels: rules.append((sels, decl))
out = ['/* gerado por tools/gen-textsize.py a partir do style.css: não edite à mão */']
for cls, k in SCALES:
    for sels, decl in rules:
        pre = []
        for s in sels:
            if s.startswith('html'):  # html.theme-light .x -> html.txt-l.theme-light .x
                pre.append('html.' + cls + s[4:])
            else:
                pre.append('html.' + cls + ' ' + s)
        kk = k
        # dicas do rodapé: crescem pouco, para caberem na linha
        if any(re.search(r'\.hint|\.key\b', x) for x in sels): kk = min(k, 1.05)
        body = ' '.join('%s: %dpx;' % (p, round(v * kk)) for p, v in decl)
        out.append(', '.join(pre) + ' { ' + body + ' }')
# quadro de informação do canal (TV ao vivo): um pouco mais alto nos tamanhos grandes
out.append('html.txt-l .info { height: 400px; }')
out.append('html.txt-xl .info { height: 430px; }')
open(os.path.join(root, 'css', 'textsize.css'), 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print('textsize.css:', len(rules), 'regras x', len(SCALES), 'tamanhos')
