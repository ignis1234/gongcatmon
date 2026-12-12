# 공켓몬 · Cobblemon
코블몬 전용 브랜치. 기존 main의 픽셀몬 데이터는 이 사이트가 불러오지 않습니다.

## 실행
- GitHub Pages 또는 Vercel에서 이 브랜치를 별도 배포하거나, 로컬에서 `python -m http.server 8000` 후 http://localhost:8000/ 접속.
- 기존 입장 화면을 유지합니다. 브라우저 기반 비밀번호 검사는 실제 보안 접근 제어가 아닙니다. 공개 GitHub 저장소에 민감한 데이터나 비밀번호를 넣지 마세요.
- 기본 추천 레이드 및 상성/EXP/포획 근사 계산기는 데이터 없이 작동합니다.

## 실제 데이터 구축
Python 3.10+:
`python build-cobblemon.py --download 1.7.3 --loader fabric`
공식 Modrinth 릴리스에서 파일을 내려받아 SHA-512를 확인한 후 JSON을 생성합니다.
서버 전용 모드/데이터팩 및 Minecraft 데이터까지:
`python build-cobblemon.py Cobblemon.jar minecraft-client.jar addon.jar datapack.zip`
마지막 파일의 동일 경로 JSON이 우선합니다. 게임 엔진의 조건부 패치, 태그 해석, species additions 병합, 서버 플러그인 로직은 완전히 재현하지 않습니다.
생성된 cobblemon-data.json은 사이트에서 자동 로드되며 데이터·안내에서 로컬로 가져올 수도 있습니다.

## 구현 범위 / 한계
- 실제 종족 JSON, 타입/스탯/스폰/조합법/아이템 모델/월드 생성/요리 데이터 검색.
- PokéAPI 일반/이로치 아트워크 (모드 모델이 아님), 레이드 추천 59개 ID.
- 메가/거다이맥스는 모드에 존재하는 관련 폼/추가 JSON을 검색; 실제 사용 가능 여부, 모든 특수 폼 수록은 애드온 확인 필요.
- 포획 시뮬레이터는 4회 흔들림 모델 근사값. 코블몬 고유 기본 포획 공식 및 서버 설정을 구현한 정확한 계산기가 아닙니다.
- EXP는 성장 그룹별 누적 공식. 레이드 특성/메가 적용 여부는 사용자 제공 게시글 기준 미확인.
- 자원 이미지, 지역별 정확한 스폰 확률, 모든 레시피의 태그/동적 조합 해석은 추가 검증 필요.
- 팬 사이트이며 Pokémon 및 모드 권리는 각 권리자에게 있습니다.
- 공식 자료: https://modrinth.com/mod/cobblemon/version/kF7CvxTo · https://wiki.cobblemon.com/ · https://gitlab.com/cable-mc/cobblemon
