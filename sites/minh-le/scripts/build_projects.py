"""Build the selected-project catalogue from maintained project metadata."""
from pathlib import Path
from html import escape
import json,re

def build(D,shell,tag,p,h,link,T):
 projects=json.loads(Path('content/projects.json').read_text())
 def tr(d): return '|'.join(d[l] for l in ['vi','en','zh','ru','ko'])
 view='Xem dự án|View project|查看项目|О проекте|프로젝트 보기'
 maplabel='Xem trên bản đồ|View on map|地图定位|На карте|지도에서 보기'
 def card(x):
  return '<article class="project-card catalogue-card"><a href="'+x['slug']+'.html"><img src="'+x['image']+'" alt="'+escape(x['name'])+' — project presentation" loading="lazy"></a><div><p class="eyebrow">'+escape(x['region'])+'</p><h3>'+escape(x['name'])+'</h3>'+p(tr(x['type']))+p(tr(x['summary']),'project-summary')+'<div class="project-actions">'+link(view,x['slug']+'.html','text-link')+link(maplabel,'https://binhorizon.com/ban-do?project='+x['slug'],'text-link')+'</div></div></article>'
 controls='<div class="carousel-controls">'+tag('button','Dự án trước|Previous project|上一个项目|Предыдущий проект|이전 프로젝트','type="button" id="projects-prev" aria-controls="project-track"')+tag('button','Dự án tiếp theo|Next project|下一个项目|Следующий проект|다음 프로젝트','type="button" id="projects-next" aria-controls="project-track"')+'</div>'
 section='<section class="section featured" id="projects"><div class="section-head"><div><p class="eyebrow">SELECTED OPPORTUNITIES</p>'+h('Khám phá Nha Trang & Cam Ranh.|Discover Nha Trang & Cam Ranh.|探索芽庄与金兰的置业机会。|Откройте Нячанг и Камрань.|나트랑과 깜라인을 만나보세요.')+'</div>'+controls+'</div><div class="project-track" id="project-track" tabindex="0">'+''.join(card(x) for x in projects)+'</div>'+p('Vuốt hoặc dùng nút để xem dự án. Thông tin tham khảo; cần xác nhận căn còn bán.|Swipe or use the buttons to explore. Project information; availability must be confirmed.|左右滑动或点击按钮查看项目；在售房源需另行确认。|Листайте или используйте кнопки. Наличие объектов требует подтверждения.|스와이프하거나 버튼으로 탐색하세요. 매물 여부는 확인이 필요합니다.','catalogue-note')+'</section>'
 index=D/'index.html';s=index.read_text();s=re.sub(r'<section class="section featured" id="projects">.*?</section>',lambda m:section,s,flags=re.S);index.write_text(s)
 def location(x):
  lat,lng=x['latitude'],x['longitude']
  return '<p>'+escape(x['address'])+'</p><p class="catalogue-note">GPS: '+str(lat)+', '+str(lng)+'</p>'+p('Điểm ghim vị trí dự án tham khảo, không phải ranh giới pháp lý hay vị trí từng căn.|Project reference pin, not a legal boundary or individual unit location.|地图标记为项目参考位置，不代表法定边界或具体房号位置。|Ориентир проекта, не юридическая граница или положение отдельного объекта.|프로젝트 참고 위치이며 법적 경계나 개별 호실 위치가 아닙니다.','catalogue-note')+'<div class="project-actions">'+link(maplabel,'https://binhorizon.com/ban-do?project='+x['slug'],'button gold')+tag('a','Mở Google Maps|Open Google Maps|打开 Google 地图|Открыть Google Maps|Google 지도 열기','class="text-link" href="https://www.google.com/maps/search/?api=1&amp;query='+str(lat)+','+str(lng)+'" target="_blank" rel="noopener noreferrer"')+'</div>'
 for x in projects:
  if x['slug']=='charmora-city':
   f=D/'charmora-city.html';s=f.read_text();s=s.replace('<section id="location"', '<section id="location"',1)
   # Insert the location block before the existing location gallery.
   s=s.replace('<div class="project-nav">','<div class="project-nav">',1)
   s=s.replace('<section id="amenities"', '<section id="amenities"',1)
   marker='<section id="location" class="section '
   start=s.find(marker)
   if start>=0:
    head_end=s.find('</h2>',start)+5;s=s[:head_end]+'<div class="project-location">'+location(x)+'</div>'+s[head_end:]
   f.write_text(s);continue
  body='<section class="project-hero"><div><p class="eyebrow">'+escape(x['region'])+'</p><h1>'+escape(x['name'])+'</h1>'+p(tr(x['type']))+'</div><img src="'+x['image']+'" alt="'+escape(x['name'])+' project presentation"></section><section class="section">'+h('Tổng quan dự án|Project overview|项目概览|О проекте|프로젝트 개요')+p(tr(x['summary']))+p('Giá, căn còn bán và điều kiện giao dịch: liên hệ để xác nhận mới nhất.|Prices, availability and transaction terms: request current confirmation.|价格、在售房源及交易条件：请咨询确认最新资料。|Цены, наличие и условия сделки уточняйте отдельно.|가격, 매물 여부 및 거래 조건은 최신 자료를 확인하세요.','notice')+'</section><section class="section tinted">'+h('Vị trí dự án|Project location|项目地图位置|Расположение|프로젝트 위치')+location(x)+'</section><section class="section">'+h('Nguồn tham khảo|Sources|资料来源|Источники|자료 출처')+'<p>2026-12-08</p><ul>'+''.join('<li><a href="'+escape(src['url'],quote=True)+'" target="_blank" rel="noopener noreferrer">'+escape(src['label'])+'</a></li>' for src in x['sources'])+'</ul>'+p('Hình ảnh giới thiệu dự án; không phải ảnh của một căn đang bán cụ thể.|Project presentation imagery, not photos of a specific available unit.|图片为项目展示资料，并非某套在售房源的实拍。|Презентационные изображения проекта, не конкретного объекта в продаже.|프로젝트 소개 이미지이며 특정 판매 매물의 사진이 아닙니다.','catalogue-note')+link('Trao đổi nhu cầu|Discuss your needs|沟通置业需求|Обсудить запрос|상담하기','index.html#consult','button gold')+'</section>'
  details=''
  if x.get('parent_project'):
   details+='<section class="section">'+link('Thuộc Libera Nha Trang|Part of Libera Nha Trang|隶属 Libera Nha Trang|Часть Libera Nha Trang|Libera Nha Trang 내 구역',x['parent_project']+'.html','text-link')+'</section>'
  for detail in x.get('details',[]):
   details+='<section class="section project-detail-section">'+h(tr(detail['title']))+p(tr(detail['text']))+'</section>'
  for picture in x.get('gallery',[]):
   details+='<section class="section"><figure><img loading="lazy" src="'+escape(picture['file'],quote=True)+'" alt="'+escape(picture['caption']['en'],quote=True)+'">'+tag('figcaption',tr(picture['caption']))+'</figure></section>'
  body=body.replace('<section class="section tinted">',details+'<section class="section tinted">',1)
  (D/(x['slug']+'.html')).write_text(shell(x['name']+' | Minh Le',body,True))
 # Replace the single-project sidebar with coordinate-aware directory entries.
 f=D/'map.html';s=f.read_text()
 cards=''
 for x in projects:
  cards+='<article class="map-project-entry" data-city="'+x['city']+'" data-project="'+x['slug']+'" data-lat="'+str(x['latitude'])+'" data-lng="'+str(x['longitude'])+'" data-name="'+escape(x['name'],quote=True)+'"><img src="'+x['image']+'" alt="'+escape(x['name'])+'"><div><span>'+escape(x['region'])+'</span><h2>'+escape(x['name'])+'</h2>'+p(tr(x['type']))+tag('button',maplabel,'type="button" class="map-focus button gold"')+link(view,x['slug']+'.html','text-link')+'</div></article>'
 s=re.sub(r'<article id="map-project">.*?</article>',lambda m:cards,s,flags=re.S)
 s=s.replace('<select id="map-city">','<select id="map-city">'+tag('option','Nha Trang & Cam Ranh|Nha Trang & Cam Ranh|芽庄与金兰|Нячанг и Камрань|나트랑 및 깜라인','value="all"'))
 s=s.replace('</select><p class="map-note"',tag('option','Cam Ranh|Cam Ranh|金兰|Камрань|깜라인','value="cam-ranh"')+'</select><p class="map-note"')
 f.write_text(s)
 (D/'projects.json').write_text(json.dumps(projects,ensure_ascii=False,indent=2))
