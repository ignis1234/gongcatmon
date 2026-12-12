# 공켓몬 · Cobblemon
기존 공켓몬의 코블몬 전용 브랜치. 픽셀몬 데이터 및 실행 스크립트를 사용하지 않습니다.

## 실행
- ZIP을 풀고 폴더에서 `python -m http.server 8000` 실행 후 http://localhost:8000/ 접속.
- 기존 입장 화면을 유지합니다. 브라우저 기반 비밀번호 검사는 실제 보안 접근 제어가 아닙니다. 공개 GitHub 저장소에는 민감한 데이터나 비밀번호를 올리지 마세요.
- Vercel 등에 별도 배포할 때는 cobblemon 브랜치를 사용하세요. 실제 비공개 서비스는 저장소의 공개 여부와 별도로 서버측 인증 또는 배포 보호가 필요합니다.

## 데이터 기준
상단에서 두 데이터를 전환합니다.
- 기본: Cobblemon 1.7.3 Fabric, Minecraft 1.21.1. Modrinth 공식 JAR SHA-512 확인 후 추출.
- 공개 팩 참고: COBBLEVERSE 1.7.42 (Modrinth ID 4SKGla61). 공개 모드팩에 포함된 관련 모드 및 데이터팩의 정적 리소스 추출. 개인 서버의 실제 플러그인/설정, 팩 활성화 순서와는 다를 수 있습니다.
- 실제 서버 파일: 데이터·안내 메뉴에서 로컬 JSON 불러오기.
두 기준은 혼용하지 않습니다. 동일 도감번호·종명 중복은 UI에서 제거하고, 종족 추가 JSON 일부를 병합해 표시합니다. 게임 엔진의 조건부 패치, 태그 연산, 스크립트, 활성 팩/데이터 우선순위를 완전히 재현하지 않습니다.

## 데이터 구축
Python 3.10+:
```
python build-cobblemon.py --download 1.7.3 --loader fabric
python build-cobblemon.py --download 1.7.3 --pack 4SKGla61 --out cobbleverse-data.json
python build-cobblemon.py Cobblemon.jar minecraft-client.jar addon.jar datapack.zip --out server-data.json
```
기본 데이터 및 공개 팩 데이터는 GitHub Actions에서 실제 생성/커밋되었습니다. 서버 파일은 직접 제공하고 위 스크립트로 추출할 수 있습니다.

## 구현 및 제한
- 1~1025번 도감 검색, 일반·이로치 이미지 존재 여부 대조. PokéAPI 공통 아트워크이며 실제 3D 모드 모델이 아닙니다.
- 종족값, 특성, 습득 기술, 방어 상성, 폼 탐색. 폼별 이미지는 확인된 ID만 표시.
- 실제 스폰 조건, 프리셋 및 가중치, 조합법, 월드 생성 설정, 아이템 및 요리 레시피/시즈닝. 가중치는 최종 출현 확률이 아닙니다. 등록된 원본 태그와 위치 정보를 사용하며 동적 레시피/태그 완전 해석은 지원하지 않습니다.
- 48종 볼 보정 및 Cobblemon 기본 captureCalculator 확률 모델. 1.7.3 소스 미러 구현을 참조하였으며 내부 부동소수점 및 서버 애드온/이벤트 차이 가능. 사용자 입력은 해당 조건을 충족해야 합니다.
- EXP 성장 그룹별 1~100레벨 계산. 실제 서버 배율은 미포함.
- 6~7성 레이드 사용자 제공 공략, 보스 상성, 육성 체크. 특성/메가 적용 여부는 서버 공식 확인 전.
- 메가·거다이맥스 관련 폼 데이터 존재 여부와 실제 기믹 활성화 여부는 별개입니다. 공개 팩의 모든 신규 추가 폼 또는 전용 모델이 확인된 것은 아닙니다.
- 일부 아이템 이미지 미확인. 공식 기본 모드 파일과 정확히 대응하는 텍스처 경로만 표시.

## 출처 및 권리
비상업적 팬 프로젝트. Pokémon 및 관련 캐릭터 권리는 Nintendo, Creatures, GAME FREAK, The Pokémon Company 등 권리자에게 있습니다.
- Cobblemon Contributors, 소스 및 바이너리 MPL-2.0: https://gitlab.com/cable-mc/cobblemon , https://www.mozilla.org/MPL/2.0/
- 공식 기본 버전: https://modrinth.com/mod/cobblemon/version/kF7CvxTo
- 공개 팩: https://modrinth.com/modpack/cobbleverse/version/4SKGla61
- 1.7.3 소스 미러 및 텍스처 경로: https://github.com/MayIHaveK/cobblemon-1.7.3
- Cobblemon 자산 비상업적 사용 라이선스: https://gitlab.com/cable-mc/cobblemon-assets/-/blob/master/LICENSE
- PokéAPI 이미지 및 ID: https://github.com/PokeAPI/sprites , https://github.com/PokeAPI/pokeapi
- 공식 위키: https://wiki.cobblemon.com/
