"""python3 books-src/five_unpack.py FILE FOLDER[,FOLDER]  -> takes the clips out of the one-file download and puts each beside its text (pack.json)"""
import sys,json,os
b=open(sys.argv[1],'rb').read();i=b.index(b'\n');h=json.loads(b[:i]);p=i+1
for n,z in h:
    d=b[p:p+z];p+=z;assert len(d)==z and (d[:3]==b'ID3' or d[0]==255),n
    for F in sys.argv[2].split(','):
        if n in json.load(open(os.path.join(F,'pack.json'))):open(os.path.join(F,n+'.mp3'),'wb').write(d);print(n,z,'->',F)
