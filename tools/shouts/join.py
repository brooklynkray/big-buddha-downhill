# Trims, toughens and joins the raw shouts: python3 join.py <raw dir> <public/audio>
import sys, os, json, subprocess
raw, out = sys.argv[1:]; SR = 44100
def pcm(p):
    # cut the silence, add bite, squash it so it carries over wind and music
    f = "silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.06,areverse,highpass=f=170,equalizer=f=2600:t=q:w=1:g=5,acompressor=threshold=-24dB:ratio=6:attack=2:release=90:makeup=9,alimiter=limit=0.89,loudnorm=I=-13:TP=-1.2:LRA=7"
    return subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', f, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout
for name, rude in (('shouts', False), ('shouts-x', True)):
    marks, buf = {}, bytearray(b'\0' * (SR // 5 * 2))
    for f in sorted(os.listdir(raw)):
        k = f[:-4]
        if (k.split('-')[1][0] == 'x') != rude: continue
        d = pcm(f'{raw}/{f}'); marks[k] = [round(len(buf) / 2 / SR - 0.03, 3), round(len(d) / 2 / SR + 0.10, 3)]; buf += d + b'\0' * (SR // 4 * 2)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '72k', f'{out}/{name}.mp3'], input=bytes(buf), check=True)
    json.dump(marks, open(f'{out}/{name}.json', 'w'), separators=(',', ':')); print(name, len(marks), 'lines', round(len(buf) / 2 / SR), 's', os.path.getsize(f'{out}/{name}.mp3') // 1024, 'KB')
