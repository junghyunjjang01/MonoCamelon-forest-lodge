# 콘셉트 아트 생성 기록

생성 방식: 내장 image_gen. 원본은 보존하고 배포용 WebP만 별도로 변환.

## 별장 / forest-lodge.png

Create a spectacular premium original stylized 3D videogame key art, wide landscape 16:9, no text, no logo, no border. Warm cinematic sunset forest lodge, honey timber and cream plaster, chunky rounded furniture visible through open French doors, teal window frames, green pines, amber sunlight and deep teal shadows, richly sculpted handcrafted forms with subtle painted textures, playful adventurous multiplayer game mood. Composition: lodge centered right in midground, generous dark green forest negative space in upper left for website title. Foreground bottom right charming expressive green chameleon with curled tail sitting on wood chest, scarlet/teal parrot flying above, tiny warm grey mouse hiding near boot, small moss green tortoise. Friendly young adult human caretaker in rolled-sleeve cream shirt seen in middle distance holding a butterfly net and looking puzzled. Everything cohesive high-end real-time stylized game render, strong silhouettes, cinematic depth of field, lush ferns frame lower corners. Original designs, no recognizable existing game characters. Illustration is concept art not a gameplay screenshot.

## 동물 / animals.png

Wide 3:2 landscape premium original stylized 3D game character lineup on a single seamless dark forest green studio background. Exactly four adorable mischievous small animals evenly spaced across four equal vertical columns, full bodies with ample breathing room and no overlap. Left to right: scarlet red parrot with teal and gold wings spread, warm gray mouse with pink ears holding a small cheese cube, vivid lime green chameleon with curled tail and one lifted hand, sturdy friendly moss green tortoise with chunky brown shell. All equal visual size, coherent collectible game character sculpted style, expressive clever faces, rounded chunky silhouettes, tactile painted surfaces, warm rim light and teal shadows, crisp presentation. Camera straight on. No lettering, no logos, no panel lines, no humans, no props except mouse cheese. Keep every animal centered in its respective quarter of image.

## MK 지정 여성 탐험가 / hunter.png · hunter-face.png · 2026-11-28

방식: **생성하지 않음**. MK 11-28 지정 디자인 시트의 왼쪽 정면 전신과 오른쪽 아래 얼굴을 픽셀 그대로 잘랐다. 얼굴·체형·옷·소품·배경 색상은 수정하지 않았고, 원본의 따뜻한 크림색 배경을 유지했다. 과거 T-034 남성 헌터 시안은 폐기했으며 배포용으로 사용하지 않는다.

- 출처: 팀 내부 헌터(탐험가) 캐릭터 콘셉트 시트 (1536×1024).
- 원본 SHA-256: 7d38659d1e216ae020ee7cde8f409c45f18265a88bc751ce7f7b52698d8f73fb
- 전신 자르기: `(left=150, top=0, width=600, height=1024)` → `artwork/hunter.png` → `dist/assets/hunter.webp` (600×1024, 58,746바이트).
- 얼굴 자르기: `(left=880, top=528, width=540, height=490)` → `artwork/hunter-face.png` → `dist/assets/hunter-face.webp` (540×490, 33,008바이트).
- 원본 PNG 두 장과 시트의 대응 영역 RGB 픽셀 일치 확인. WebP는 sharp의 quality 88, effort 6으로 변환했으며 크기 조절은 하지 않았다.
- 지정 시트와 직접 비교: 넓은 챙의 버클 모자, 갈색 땋은 머리, 갈색 눈·주근깨가 있는 여성 얼굴, 주황 스카프, 크림색 셔츠, 올리브 조끼·바지, 무릎 패치, 갈색 부츠, 랜턴·지도·나침반·가방·침낭 배낭 일치. 전신의 모자·손끝·부츠가 모두 포함된다.

## 밤 산장 수색 / hunter-scene.png · 2026-11-28 교체

생성: Codex **내장 image_gen**, 참조 이미지 2장 사용. 첫 번째는 위 MK 지정 디자인 시트(캐릭터 기준), 두 번째는 T-034의 기존 산장 장면(구도·환경 기준)이다. 기존 장면의 남성 헌터만 지정 여성 탐험가로 교체했다. 로컬 모델이나 API CLI는 사용하지 않았다.

- 구도 참조: `mono-promo-assets/T-20261128-034/artwork/hunter-scene.png` (과거 시안 보관본, 배포 대상 아님).
- 원본 결과: `artwork/hunter-scene.png` (1672×941), 배포용 `dist/assets/hunter-scene.webp` (255,090바이트, quality 88, effort 6).
- 직접 비교: 지정 여성 얼굴·눈·주근깨, 버클 모자(깃털 없음), 땋은 갈색 머리, 주황 스카프·올리브 의상·크림 셔츠·무릎 패치·갈색 부츠, 침낭 배낭·나침반·지도·가죽 가방·랜턴 일치. 지도를 허리에 넣고 랜턴을 손에 든 수색 자세다.
- 기존 장면의 바닥 높이 카메라, 왼쪽 서랍장·천 아래 쥐 1마리, 천에 반쯤 가려진 작은 황동 매개물, 중앙 패치 안락의자, 오른쪽 스툴·문, 밤의 청록 그림자와 따뜻한 랜턴 조명을 유지했다. 글자·로고 없음.
- 매개물의 구체 종류·마법 규칙은 미정이며 황동 물건은 장면의 시각적 예시다. 콘셉트 아트이며 게임 화면이나 구현 완료를 뜻하지 않는다.

최종 생성 프롬프트:

```text
Edit image 2, the existing wide landscape lodge search scene. Replace ONLY the male hunter with the exact FEMALE explorer character from image 1, the supplied character design sheet. Image 1 is the authoritative character identity reference; image 2 is the composition and environment reference.
Keep the same low floor-level camera, wide 16:9 landscape framing, wooden sideboard filling the left foreground, exactly one tiny gray mouse hidden under it, small plain brass intermediary object half covered by the draped cloth near the mouse, patched armchair in the middle, stool on the right, teal window and door frames, warm lantern light and midnight teal shadows. Keep the searcher in the same right-middle position, leaning down searching between furniture, holding a lit lantern in her hand.
Identity must match image 1: young adult female explorer, warm brown eyes, softly rounded freckled face and small nose, long brown hair in a thick braid, tan wide-brimmed leather hat with brown band and brass buckle (NO feather), orange neck scarf, cream rolled-sleeve shirt, olive green vest with pockets, olive cargo trousers with knee patches, sturdy brown lace-up boots, leather belt and satchel, round brass compass, rolled paper map, backpack with rolled bedroll. Map may be tucked at her belt so one hand can hold the lantern. Preserve her exact face, clothing, accessories, appealing rounded stylized 3D sculpt and painted cloth/leather textures from the sheet. No beard, moustache, masculine features, brown coat, teal scarf, slingshot, or weapon. Natural anatomically plausible hand holding the lantern. No additional people or animals. The mouse remains hidden from the explorer. No magical effects, no invented lore. No text, writing, logo, watermark or border. A polished cohesive stylized 3D game concept illustration, not a gameplay screenshot.
```
