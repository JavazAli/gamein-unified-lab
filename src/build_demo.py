"""Build the dependency-free, single-file review demo from the ES modules."""
from pathlib import Path
import re,json,base64
root=Path(__file__).parent
mods={};order=[]
def collect(name):
 if name in mods:return
 s=(root/name).read_text();mods[name]=s
 for dep in re.findall(r'(?:import[^;]*?from|export\s+\*\s+from)\s*[\'\"]\./([^\'\"]+)[\'\"]',s):collect(dep)
 order.append(name)
collect('unified-app.js')
out=['(()=>{const modules={};']
for name in order:
 s=mods[name];names=re.findall(r'export\s+(?:const|let|function)\s+(\w+)',s)
 def exports(m):
  names.extend(x.strip() for x in m.group(1).split(',') if x.strip());return ''
 s=re.sub(r'export\s*\{([^}]+)\};?',exports,s)
 s=re.sub(r'export\s+\*\s+from\s*[\'\"]\./([^\'\"]+)[\'\"];?',lambda m:'Object.assign(exports,modules['+json.dumps(m.group(1))+']);',s)
 s=re.sub(r'import\s+\*\s+as\s+(\w+)\s+from\s*[\'\"]\./([^\'\"]+)[\'\"];?',lambda m:'const '+m.group(1)+'=modules['+json.dumps(m.group(2))+'];',s)
 s=re.sub(r'import\s*\{([^}]+)\}\s*from\s*[\'\"]\./([^\'\"]+)[\'\"];?',lambda m:'const {'+m.group(1)+'}=modules['+json.dumps(m.group(2))+'];',s)
 s=re.sub(r'\bexport\s+(?=const|let|function)','',s)
 out.append('modules['+json.dumps(name)+']=(()=>{const exports={};\n'+s+'\nObject.assign(exports,{'+','.join(dict.fromkeys(names))+'});return exports;})();')
out.append('})();')
js='\n'.join(out);(root/'demo-bundle.tmp.js').write_text(js)
font='data:font/woff2;base64,'+base64.b64encode((root/'vazirmatn.woff2').read_bytes()).decode()
css='\n'.join((root/f).read_text() for f in ['style.css','retail.css','unified.css']);css=re.sub(r'@import\s+url\([^)]*\)\s*;', '',css);css=css.replace("url('./vazirmatn.woff2')",'url('+font+')')
html=(root/'index.html').read_text();html=re.sub(r'<link rel="stylesheet"[^>]+>','',html);html=html.replace('</head>','<style>'+css+'</style></head>');html=html.replace('<script type="module" src="./unified-app.js"></script>','<script>'+js.replace('</script','<\\/script')+'</script>');html=re.sub(r'<link rel="icon"[^>]+>','',html)
(root/'Gamein-Demo.html').write_text(html)
print('Built',len(html.encode()),'bytes from',len(order),'modules')
