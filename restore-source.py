"""Restore the complete modular source package. No dependencies or network calls."""
from pathlib import Path
import json,base64,hashlib,argparse
parser=argparse.ArgumentParser();parser.add_argument('--dest',default='source');args=parser.parse_args()
root=Path(args.dest);data=json.loads(Path(__file__).with_name('SOURCE.json').read_text())
for name,item in data['files'].items():
 rel=Path(name)
 if rel.is_absolute() or '..' in rel.parts:raise ValueError('Unsafe source path')
 content=base64.b64decode(item['data']) if item['encoding']=='base64' else item['data'].encode('utf-8')
 if hashlib.sha256(content).hexdigest()!=item['sha256']:raise ValueError('Source checksum mismatch: '+name)
 path=root/rel;path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(content)
print('Restored',len(data['files']),'verified project files to',root.resolve())
print('Run: cd '+str(root)+' && npm test')
