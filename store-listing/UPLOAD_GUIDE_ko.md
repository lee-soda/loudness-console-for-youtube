# Chrome 웹 스토어 등록 자료 안내

## 등록 문구

- 영어: `copy/en.md`
- 한국어: `copy/ko.md`
- 일본어: `copy/ja.md`

각 파일의 `이름/Name/名前`은 앱 이름, `요약/Summary/概要`은 132자 이내 요약, `자세한 설명/Detailed description/詳細説明`은 스토어 상세 설명에 사용합니다.

## 현지화 스크린샷

각 언어를 Chrome 웹 스토어 개발자 대시보드 상단의 언어 메뉴에서 선택한 뒤 아래 순서대로 등록합니다.

1. `01_expert_linear.png` - 전문가 모드와 선형 연속 라우드니스
2. `02_radar_spectrogram.png` - 레이더 연속 라우드니스와 스펙트로그램
3. `03_simple_mode.png` - 간편 모드의 직관적인 음량 안내

폴더:

- 영어: `screenshots/en`
- 한국어: `screenshots/ko`
- 일본어: `screenshots/ja`

## 전 언어 공통 스크린샷

- `screenshots/common/01_complete_console.png` - 전체 전문가 콘솔
- `screenshots/common/02_signal_analysis.png` - 레이더 및 신호 분석 화면

공통 이미지는 특정 언어의 홍보 문구를 별도로 넣지 않고 실제 계측 UI에 집중했습니다. 현지화 이미지 3장 뒤에 공통 이미지 2장을 배치하면 Chrome 웹 스토어의 최대 권장 수량인 5장을 채울 수 있습니다.

모든 이미지는 1280×800 PNG, 정사각 모서리, 별도 외곽 여백 없는 형식입니다. 스크린샷은 실제 확장 UI의 결정론적 데모 데이터를 사용하며 실제 방송의 측정 결과로 오인할 수 있는 영상 프레임이나 제3자 콘텐츠를 포함하지 않습니다.

## 다시 생성하기

프로젝트 빌드 후 `node scripts/generate-store-screenshots.mjs`를 실행합니다. Google Chrome이 기본 경로에 설치되어 있어야 합니다.
