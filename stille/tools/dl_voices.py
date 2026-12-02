#!/usr/bin/env python3
# Lädt fertige ElevenLabs-Generierungen (Status-JSON von creative_get_flow_run_status) in den Stimmen-Cache.
# Nutzung: dl_voices.py <status.json> <folge_nr> [cta_ziel.mp3]   (im Render-Checkout ausführen)
import json, sys, subprocess, urllib.request, os
st = json.load(open(sys.argv[1])); n = sys.argv[2]; cta = sys.argv[3] if len(sys.argv) > 3 else None
env = dict(os.environ, SERIE='stille')
need = json.loads(subprocess.check_output(['node', 'echo/build.js', n, '--lines'], env=env))
by_prompt = {x['prompt']: x['file'] for x in need}
missing = 0
for g in st['generations']:
    if g.get('status') != 'completed': print('NICHT FERTIG:', g['prompt']); missing += 1; continue
    dest = by_prompt.get(g['prompt'])
    if not dest:
        if cta and 'folg' in g['prompt'].lower(): dest = cta
        else: continue
    urllib.request.urlretrieve(g['content_url'], dest); print('ok', os.path.basename(dest))
left = json.loads(subprocess.check_output(['node', 'echo/build.js', n, '--lines'], env=env))
print('fehlend:', len(left), '| nicht fertig:', missing)
