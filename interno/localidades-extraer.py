"""Extrae centros poblados del Directorio Nacional 2017 (INEI, Lib1541) y comprueba cada suma distrital.
Uso: pdftotext -layout tomo4.pdf tomo4.txt && python3 interno/localidades-extraer.py tomo4.txt 16
Escribe interno/datos/localidades/16.json: { ubigeo: { total, lugares: [[nombre, poblacion, altitud]] } }
Un distrito cuya suma no coincide con el total impreso no se guarda."""
import json, os, re, sys
txt, dep = sys.argv[1], sys.argv[2]
N = r'(\d{1,3}(?: \d{3})*|-)'
num = lambda s: 0 if s == '-' else int(s.replace(' ', ''))
dist, lug, d = re.compile(r'\s*(\d{6})\s+DISTRITO\s+(.+?)\s{2,}' + N + r'\s'), re.compile(r'\s*(\d{4})\s+(\S.*?)\s+(Chala|Costa|Yunga marítima|Yunga fluvial|Quechua|Suni|Puna|Janca|Rupa Rupa|Omagua)\s+(\d{1,3}(?: \d{3})*)\s{2,}' + N + r'\s'), {}
u = None
for x in open(txt):
    if m := dist.match(x):
        u = m[1] if m[1].startswith(dep) else None
        if u: d[u] = {'total': num(m[3]), 'lugares': []}
    elif re.match(r'\s*\d{2,4}\s+(PROVINCIA|DEPARTAMENTO)\b', x): u = None
    elif u and (m := lug.match(x)): d[u]['lugares'].append([m[2], num(m[5]), num(m[4])])
ok = {}
for k, v in d.items():
    s = sum(a[1] for a in v['lugares'])
    if s == v['total']: v['lugares'].sort(key=lambda a: -a[1]); ok[k] = v
    else: print(f'{k}: suma {s}, total {v["total"]}: no se guarda')
os.makedirs('interno/datos/localidades', exist_ok=True)
open(f'interno/datos/localidades/{dep}.json', 'w').write('{\n' + ',\n'.join(f'"{k}": {json.dumps(v, ensure_ascii=False)}' for k, v in sorted(ok.items())) + '\n}\n')
print(f'{len(ok)} de {len(d)} distritos cuadran')
