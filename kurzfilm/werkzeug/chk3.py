import sys, json, subprocess, numpy as np
W = sys.argv[1]; tl = json.load(open(W + '/timeline.json'))
cuts = [s['t0'] for s in tl['shots']]
raw = subprocess.run(['ffmpeg','-v','error','-i',W+'/film.mp4','-vf','scale=54:96,format=gray','-f','rawvideo','-'],capture_output=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, 96, 54).astype(float)
z = np.stack([fr[:, :48, :27].mean((1,2)), fr[:, :48, 27:].mean((1,2)), fr[:, 48:, :27].mean((1,2)), fr[:, 48:, 27:].mean((1,2))], 1)
d = np.abs(np.diff(z, axis=0)).max(1)
flag = [(i+1)/30 for i in np.where(d > 8)[0] if min(abs((i+1)/30 - c) for c in cuts) > 0.5]
print('Frames', len(fr), 'Auffällige Sprünge außerhalb von Schnitten:', [round(x,2) for x in flag])
# Stimmabstand
args = json.load(open(W + '/mix_args.json')); mix = open(W + '/mix.txt').read().split(';\n')
last = mix[-1]
vo = ';\n'.join(mix[:-1] + ['[v1]apad=whole_dur=120,atrim=0:120[a];[fxd]anullsink;[hzd]anullsink;[md]anullsink'])
bg = ';\n'.join(mix[:-1] + ['[fxd][hzd][md]amix=inputs=3:normalize=0,apad=whole_dur=120,atrim=0:120[a];[v1]anullsink'])
def rms(script):
    open(W+'/_m.txt','w').write(script)
    a = subprocess.run(['ffmpeg','-v','error',*args,'-filter_complex_script',W+'/_m.txt','-map','[a]','-ac','1','-ar','8000','-f','f32le','-'],capture_output=True).stdout
    x = np.frombuffer(a, np.float32); n = len(x)//4000; return np.sqrt((x[:n*4000].reshape(n,4000)**2).mean(1))
v, b = rms(vo), rms(bg)
m = v > 0.01; db = 20*np.log10(v[m]/(b[m]+1e-6)); ts = np.where(m)[0]*0.5
print('Stimmabstand Median %.1f dB, schlechteste:' % np.median(db), [(float(t), round(float(x),1)) for t, x in sorted(zip(ts, db), key=lambda q: q[1])[:6]])
