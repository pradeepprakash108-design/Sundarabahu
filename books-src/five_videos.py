"""Puts finished videos into the app; the player then shows Download.
   python3 books-src/five_videos.py FOLDER      FOLDER has u01-q1-en.mp4, u01-q1-ta.mp4 ...  (made by five_film.py)
A question gets its Download button when both languages are there. five_index.js writes the sizes into index.json."""
import os,shutil,subprocess,sys
B=os.path.dirname(os.path.abspath(__file__));O=os.path.join(B,'..','public','books','five','video');os.makedirs(O,exist_ok=True)
for f in sorted(os.listdir(sys.argv[1])):
    if f.endswith('.mp4') and not f.endswith('.part.mp4'):shutil.copyfile(os.path.join(sys.argv[1],f),os.path.join(O,f))
subprocess.run(['node',B+'/five_index.js'],check=True)
