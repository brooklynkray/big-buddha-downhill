import json,subprocess,sys,os
sys.path.insert(0,'.'); from lines import V
m='../vctk/en_GB-vctk-medium.onnx'; ids=json.load(open(m+'.json'))['speaker_id_map']
for k,(sp,_) in V.items():
    subprocess.run([os.path.expanduser('~/.local/bin/piper'),'-m',m,'-s',str(ids[sp]),'--length-scale','0.92','-f',f'ref/{k}.wav'],input="Oi, come on then! Is that the best you can do? I have been riding this hill my whole life, and nobody gets past me. Not today, not tomorrow, not ever!".encode(),stderr=subprocess.DEVNULL)
