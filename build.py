from pathlib import Path
import sys,re,io,json,base64
from PIL import Image
root=Path(sys.argv[1])
index=root/'index.html'
html=index.read_text(encoding='utf8').replace('<html lang=', '<html data-previews lang=', 1)
scripts=[]
def inline(m):
    path=root/m[1]
    code=path.read_text(encoding='utf8')
    if path.name=='main.js':
        frames=code.split('const frames = [',1)[1].split('\n]',1)[0]
        sync=(root/'sync-content.js').read_text(encoding='utf8')
        images=json.JSONDecoder().raw_decode(sync[sync.index('{'):])[0]['images']
        previews={}
        for name in re.findall(r"\['?([\w-]+)'?,",frames):
            file=f'media/{name}.webp'
            file=images.get(file,file)
            with Image.open(root/file) as im:
                im.thumbnail((200,160),Image.Resampling.LANCZOS)
                buf=io.BytesIO()
                im.save(buf,'WEBP',quality=48)
                previews[file]='data:image/webp;base64,'+base64.b64encode(buf.getvalue()).decode()
        assert len(previews)==14
        code=code.replace('const stillPreviews = {}','const stillPreviews = '+json.dumps(previews))
    if path.suffix=='.css':
        return '<style>'+code+'</style>'
    assert '</script' not in code.lower()
    scripts.append('<script>\n'+code+'\n</script>')
    return ''
html=re.sub(r'(?:<link rel="stylesheet" href="|<script defer src=")([\w.-]+)(?:\?v=\d+)?"(?:></script>|>)',inline,html)
assert len(scripts)==10 and html.count('<style>')==3
out=root/'preview'
out.mkdir(exist_ok=True)
for folder in ('pages','media'):
    dest=out/folder
    dest.mkdir(exist_ok=True)
    for path in (root/folder).glob('*.webp'):
        with Image.open(path) as im:
            im.thumbnail((1120,1120) if folder=='pages' else (720,720),Image.Resampling.LANCZOS)
            im.save(dest/path.name,quality=84 if folder=='pages' else 78,method=3)
index.write_text(html.replace('</body>', '\n'.join(scripts)+'\n</body>'),encoding='utf8')
