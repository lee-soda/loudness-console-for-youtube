# YouTube용 라우드니스 콘솔

**V1.0 beta** · Copyright © 2026 Lee Soda

[English](README.md) | [한국어](README_ko.md) | [日本語](README_ja.md)

YouTube 탭에서 디코딩된 오디오를 측정하고 YouTube 플레이어 위에 전문
라우드니스 콘솔을 표시하는 Manifest V3 Chrome 확장 프로그램입니다. 오디오
데이터는 브라우저 외부로 전송되지 않습니다.

## 프로젝트 상태 및 AI 사용 고지

이 저장소는 V1.0 beta 릴리스입니다. 개발 과정에서 AI 코딩 도구의 도움을
받았습니다. Lee Soda가 제품 방향을 결정하고 변경 사항 검토, 테스트 및 공개
릴리스에 대한 책임을 맡습니다.

## 주요 기능

- YouTube 영상 페이지에서 확장 프로그램 아이콘을 클릭하면 영상을 감지하고,
  플레이어 볼륨을 100% 기준으로 설정한 뒤 탭 캡처와 콘솔을 한 번에 실행합니다.
- YouTube 이외의 페이지에서 아이콘을 클릭하면 Studio가 열립니다. 입력한 URL은
  실제 YouTube 탭으로 열리며, iframe 없이 해당 탭에 콘솔을 연결합니다.
- Momentary, Short-term, Integrated LUFS/LKFS와 LRA, RMS, VU, Sample Peak,
  4배 FIR True Peak, PLR, PSR을 측정합니다.
- 세션을 초기화하지 않고 전문가 모드와 간편 모드를 전환합니다. 간편 모드는 목표,
  Short-term, Long-term, 측정 시간과 말 중심 콘텐츠를 고려한 쉬운 소리 상태 안내만
  표시합니다.
- Continuous 목표 그래프, QC 이벤트, L/R True Peak, L/R 300ms RMS/VU 레일,
  1/3옥타브 RTA, 4096 FFT 스펙트로그램, 스코프, 스테레오 고니오미터를 제공합니다.
- Continuous는 확대 가능한 Linear와 원형 Radar를 전환할 수 있습니다. Linear는
  시간축과 LU축의 독립 확대, 이동, 화면 맞춤, 실시간 따라가기를 지원합니다.
- 스펙트로그램은 20 Hz~20 kHz 로그 축에서 최신 행이 아래에 추가되어 위로
  흐릅니다. Signal Graphite, Chromatic Noir, Studio Classic, Arctic Signal,
  Coral Circuit, High Contrast의 독자 테마 6종을 Overlay, Studio, PiP,
  리포트에 적용할 수 있습니다.
- 실제 디코딩 출력 전체와 보조 Programme 카운터를 구분합니다. Programme
  Loudness에서는 신뢰성 있게 감지된 YouTube 광고 구간만 제외합니다.
- 1초 단위 측정값과 이벤트를 IndexedDB에 저장합니다. HTML, CSV, JSON 리포트는
  로컬에서 생성하며 고해상도 시각화 데이터는 저장하지 않습니다.
- 이동, 크기 조절, 콘솔 전체 페이지 전환, 전체 화면 재배치, 측정을 유지한 UI
  숨기기, 볼륨 복원을 포함한 Stop, Document Picture-in-Picture,
  한국어·영어·일본어 UI를 지원합니다.

## 개발 버전 설치

```powershell
npm.cmd install
npm.cmd run build
```

1. Chrome에서 `chrome://extensions`를 엽니다.
2. 우측 상단의 **개발자 모드**를 활성화합니다.
3. **압축해제된 확장 프로그램을 로드합니다**를 누르고 이 프로젝트 폴더를 선택합니다.
4. YouTube 영상 페이지를 연 뒤 확장 프로그램 아이콘을 클릭합니다.

`Alt+Shift+L`은 확장 프로그램 아이콘 클릭과 같은 동작을 수행합니다.

확장 아이콘에는 팝업이 없습니다. 같은 탭을 측정하는 동안 아이콘을 다시 클릭하면
숨겨진 콘솔만 다시 표시합니다. 다른 YouTube 탭에서 측정을 시작하면 기존 세션을
확정하고 원래 볼륨 및 음소거 상태를 복원한 뒤 새 탭으로 캡처를 전환합니다.

권장 수동 테스트 영상:

`https://www.youtube.com/watch?v=-rvoeSBd1u8&t=8220s`

## 개발 명령어

```powershell
npm.cmd run build
npm.cmd run typecheck
npm.cmd test
npm.cmd run lint:manifest
npm.cmd run release
```

`npm run smoke:chrome`은 선택한 Chromium 빌드가 명령행 확장 프로그램 로드를
허용할 때 CDP를 통해 압축 해제 확장 프로그램을 점검합니다. 최신 정식 Google
Chrome은 이 방식을 차단할 수 있으므로, 로컬 검증은 `chrome://extensions`에서
직접 로드하는 방식을 사용합니다.

## 측정 기준

측정 기준은 YouTube 재생 처리를 거쳐 Chrome 탭에서 디코딩된 PCM 신호입니다.
측정 시작 시 YouTube 플레이어와 미디어 요소 볼륨을 100%로 설정하고 측정 전
청취 음량은 모니터 분기에서 재현합니다. `Analysis Trim`은 분석 분기에만 적용됩니다.

이 확장 프로그램은 OS 믹서 게인, 오디오 드라이버 DSP, 공간 음향, DAC 또는
스피커 출력을 측정할 수 없습니다. YouTube 처리 전 업로드 원본에도 접근할 수
없으며, 향후 YouTube UI 변경 이후 모든 광고를 안정적으로 식별한다고 보장할 수
없습니다.

측정 엔진은 K-weighting, 75% 중첩 400ms 블록, 절대 및 상대 게이팅, 3초
Short-term Loudness, LRA, 공개된 BS.1770 4배 Polyphase FIR True Peak 계수를
구현합니다. 브라우저 측정값을 정식 납품 인증 결과로 사용하려면 라이선스가 있는
공식 테스트 벡터를 이용한 별도 적합성 검증이 필요합니다.

## 표준 프로필

- ITU-R BS.1770-5 측정 전용
- EBU R128 v5: `-23 LUFS`, `-1 dBTP`
- EBU R128 s2 원본 및 적응형 스트리밍 범위
- ATSC A/85:2026 장편 Dialogue Anchor, 단편 및 스트리밍 워크플로
- ARIB TR-B32: `-24 LKFS +/-1`, `-1 dBTP`
- SMPTE 채널 및 캘리브레이션 워크플로 분류
- 공식 표준과 분리된 YouTube 플랫폼 참고값

ATSC 장편 Dialogue Loudness는 사용자가 Dialogue Anchor 구간을 명시적으로
지정하기 전까지 `INCOMPLETE`로 표시합니다. SMPTE는 존재하지 않는 단일
라우드니스 목표값으로 표현하지 않습니다.

## 제약 사항

- 탭 캡처 세션은 동시에 하나만 실행할 수 있습니다.
- Document PiP는 사용자 동작과 이를 지원하는 데스크톱 Chrome이 필요합니다.
- 브라우저가 제공하는 다채널 오디오의 채널 배치를 임의로 가정하지 않습니다.
  3채널 이상이 노출되면 개별 값은 측정할 수 있지만 채널 순서가 확인될 때까지
  적합성 판정을 보류합니다.
- YouTube의 라이브 및 광고 상태는 DOM을 바탕으로 최선의 방식으로 감지합니다.
  YouTube 플레이어 UI가 변경되면 회귀 테스트가 필요합니다.

## 법적 고지 및 저작자 표시

- Copyright © 2026 Lee Soda. 소스 코드는 MIT 라이선스로 배포됩니다.
- YouTube는 Google LLC의 상표입니다. 이 프로젝트는 YouTube 또는 Google과
  제휴하거나 후원·보증받지 않은 독립 프로젝트입니다.
- 표준 및 플랫폼 명칭은 호환 대상, 측정 방식과 참고 목표를 식별하기 위한
  용도로만 사용합니다. V1.0 beta는 공인 방송 적합성 인증 장비가 아닙니다.
- 포함된 오픈소스 고지는 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)에서
  확인할 수 있습니다.
- 로컬 데이터 처리 방식은 [PRIVACY.md](PRIVACY.md), 비공개 취약점 제보 방법은
  [SECURITY.md](SECURITY.md)에서 확인할 수 있습니다.
