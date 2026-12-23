import sys,os,torch,soundfile as sf; sys.path.insert(0,'.')
from lines import V; from chatterbox.tts import ChatterboxTTS
torch.set_num_threads(5); m=ChatterboxTTS.from_local(os.path.expanduser('~/.cache/six-heroes-voice/m'),'cpu')
only=sys.argv[1:]
for k,(sp,L) in V.items():
    todo=[(n,t) for n,t in L.items() if (not only and not os.path.exists(f'raw/{k}-{n}.wav')) or f'{k}-{n}' in only]
    if not todo: continue
    m.prepare_conditionals(f'ref/{k}.wav',exaggeration=.95)
    for n,t in todo:
        w=m.generate(t,exaggeration=.95,cfg_weight=.35,temperature=.8); sf.write(f'raw/{k}-{n}.wav',w.squeeze(0).numpy(),m.sr); print(k,n,round(w.shape[1]/m.sr,2),flush=True)
print('DONE')
