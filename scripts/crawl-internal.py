# Internal link crawl over dist/ (+ netlify.toml 301s + sitemap). Usage: python3 scripts/crawl-internal.py
import os, re, sys, html
from urllib.parse import urlparse, unquote
root = 'dist'
red = {}
t = open('netlify.toml').read()
for m in re.finditer(r'from\s*=\s*"([^"]+)"\s*\n\s*to\s*=\s*"([^"]+)"', t): red[m.group(1)] = m.group(2)
def exists(path):
    path = unquote(path.split('#')[0].split('?')[0])
    if not path: return True
    p = os.path.join(root, path.lstrip('/'))
    if os.path.isfile(p): return True
    if os.path.isfile(os.path.join(p, 'index.html')): return True
    return False
def resolve(path):
    seen = 0
    while True:
        pp = path.split('#')[0].split('?')[0]
        if exists(pp): return True
        if pp in red and seen < 5: path = red[pp]; seen += 1; continue
        if pp.rstrip('/') in red and seen < 5: path = red[pp.rstrip('/')]; seen += 1; continue
        return False
bad = {}; pages = 0; links = 0
for dp, dn, fn in os.walk(root):
    for f in fn:
        if not f.endswith('.html') or f == '404.html': continue
        pages += 1
        fp = os.path.join(dp, f); s = open(fp, errors='ignore').read()
        for m in re.finditer(r'(?:href|src)="([^"]+)"', s):
            u = html.unescape(m.group(1))
            if u.startswith(('mailto:', 'tel:', 'sms:', 'javascript:', 'data:', '#')): continue
            pu = urlparse(u)
            if pu.scheme in ('http', 'https'):
                if pu.netloc not in ('readygearhub.com', 'www.readygearhub.com'): continue
                u = pu.path or '/'
            elif not u.startswith('/'): continue
            links += 1
            if not resolve(u): bad.setdefault(u.split('#')[0], set()).add(fp[len(root):])
sm = 0
for f in os.listdir(root):
    if f.startswith('sitemap') and f.endswith('.xml'):
        for loc in re.findall(r'<loc>([^<]+)</loc>', open(os.path.join(root, f)).read()):
            p = urlparse(loc).path
            if p.endswith('.xml'): continue
            sm += 1
            if not exists(p): bad.setdefault('SITEMAP ' + p, set()).add(f)
print(f'pages {pages}, internal links {links}, sitemap urls {sm}, broken {len(bad)}')
for k, v in list(bad.items())[:40]: print(' ', k, '<-', sorted(v)[:3])
sys.exit(1 if bad else 0)
