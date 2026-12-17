from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit,unquote
class Check(HTMLParser):
 def __init__(self):super().__init__();self.ids=[];self.anchors=[];self.count=0
 def handle_starttag(self,t,attrs):
  a=dict(attrs)
  if 'id' in a:self.ids.append(a['id'])
  if 'data-vi' in a:
   assert all(a.get('data-'+l) for l in ['en','zh','ru','ko']),a
   self.count+=1
  for k in ['src','href']:
   v=a.get(k,'');u=urlsplit(v)
   if v.startswith('#'):self.anchors.append(v[1:])
   if u.path and not u.scheme:assert (Path('dist')/unquote(u.path)).is_file(),v
for f in ['index.html','charmora-city.html','libera-nha-trang.html','la-tien-villa.html','the-arena-cam-ranh.html','map.html']:
 c=Check();c.feed((Path('dist')/f).read_text());assert len(c.ids)==len(set(c.ids));assert all(a in c.ids for a in c.anchors);print(f,c.count,'five-language elements; links and assets OK')
