import type { StandardProfile } from "./types";

const ITU = "https://www.itu.int/rec/R-REC-BS.1770-5-202311-I/en";
const EBU = "https://tech.ebu.ch/files/live/sites/tech/files/shared/r/r128.pdf";
const EBU_STREAMING = "https://tech.ebu.ch/docs/r/r128s2.pdf";
const ATSC = "https://www.atsc.org/wp-content/uploads/2026/07/A85-2026-07-Annex-M.pdf";
const ARIB = "https://www.arib.or.jp/english/std_tr/broadcasting/tr-b32.html";

export const PROFILES: StandardProfile[] = [
  {
    id: "youtube-reference", name: "YouTube Platform Reference", shortName: "YouTube -14", category: "platform",
    document: "Observed platform reference", revision: "2026-08", sourceUrl: "https://support.google.com/youtube/",
    unit: "LUFS", targetLufs: -14, toleranceLu: 1, maxTruePeakDb: -1, vuReferenceDbfs: -18,
    scaleMin: -42, scaleMax: 0, method: "reference", advisory: true,
    note: "비공식 플랫폼 참고값입니다. YouTube가 공개한 납품 규격이 아닙니다.", verifiedAt: "2026-09-06"
  },
  {
    id: "itu-bs1770-5", name: "ITU-R BS.1770-5 Measurement", shortName: "ITU 1770", category: "measurement",
    document: "ITU-R BS.1770-5", revision: "2023-11", sourceUrl: ITU,
    unit: "LKFS", targetLufs: null, toleranceLu: 0.2, maxTruePeakDb: null, vuReferenceDbfs: -18,
    scaleMin: -48, scaleMax: 0, method: "bs1770-gated", note: "타겟 없이 측정 알고리즘만 적용합니다.", verifiedAt: "2026-09-06"
  },
  {
    id: "ebu-r128", name: "EBU R128 Programme", shortName: "EBU -23", category: "standard",
    document: "EBU R128", revision: "v5 / 2023", sourceUrl: EBU,
    unit: "LUFS", targetLufs: -23, toleranceLu: 0.5, maxTruePeakDb: -1, vuReferenceDbfs: -18,
    scaleMin: -41, scaleMax: -5, method: "full-program", note: "라이브 프로그램은 ±1 LU 허용 범위를 사용할 수 있습니다.", verifiedAt: "2026-09-06"
  },
  {
    id: "ebu-r128-s2", name: "EBU R128 s2 Streaming", shortName: "EBU S2", category: "standard",
    document: "EBU R128 supplement 2", revision: "v3 / 2023", sourceUrl: EBU_STREAMING,
    unit: "LUFS", targetLufs: -23, targetRange: [-20, -16], toleranceLu: 0.5, maxTruePeakDb: -1, vuReferenceDbfs: -18,
    scaleMin: -41, scaleMax: -5, method: "full-program", note: "기본은 -23 LUFS이며 -20~-16 LUFS는 제어된 적응형 배포 범위입니다.", verifiedAt: "2026-09-06"
  },
  {
    id: "atsc-a85-short", name: "ATSC A/85 Short Form", shortName: "A/85 Short", category: "standard",
    document: "ATSC A/85", revision: "2026-07", sourceUrl: ATSC,
    unit: "LKFS", targetLufs: -24, toleranceLu: 2, maxTruePeakDb: -2, vuReferenceDbfs: -20,
    scaleMin: -42, scaleMax: -6, method: "full-program", note: "단편 콘텐츠의 full-program 측정입니다.", verifiedAt: "2026-09-06"
  },
  {
    id: "atsc-a85-long", name: "ATSC A/85 Long Form Dialogue", shortName: "A/85 DLG", category: "standard",
    document: "ATSC A/85", revision: "2026-07", sourceUrl: ATSC,
    unit: "LKFS", targetLufs: -24, toleranceLu: 2, maxTruePeakDb: -2, vuReferenceDbfs: -20,
    scaleMin: -42, scaleMax: -6, method: "dialogue-anchor", note: "사용자가 Dialogue 구간을 지정해야 판정이 완료됩니다.", verifiedAt: "2026-09-06"
  },
  {
    id: "atsc-a85-stream", name: "ATSC A/85 Streaming", shortName: "A/85 Stream", category: "standard",
    document: "ATSC A/85 Annex M", revision: "2026-07", sourceUrl: ATSC,
    unit: "LKFS", targetLufs: -24, targetRange: [-27, -23], toleranceLu: 2, maxTruePeakDb: -2, vuReferenceDbfs: -20,
    scaleMin: -45, scaleMax: -6, method: "full-program", note: "서비스가 -27~-23 LKFS 범위에서 하나의 타겟을 정합니다.", verifiedAt: "2026-09-06"
  },
  {
    id: "arib-tr-b32", name: "ARIB TR-B32", shortName: "ARIB -24", category: "standard",
    document: "ARIB TR-B32", revision: "1.6 / 2025", sourceUrl: ARIB,
    unit: "LKFS", targetLufs: -24, toleranceLu: 1, maxTruePeakDb: -1, vuReferenceDbfs: -20,
    scaleMin: -42, scaleMax: -6, method: "full-program", note: "일본 디지털 텔레비전 프로그램 운용 프로필입니다.", verifiedAt: "2026-09-06"
  },
  {
    id: "smpte-calibration", name: "SMPTE Calibration Workflow", shortName: "SMPTE CAL", category: "calibration",
    document: "SMPTE calibration workflow", revision: "reference", sourceUrl: "https://www.smpte.org/standards/document-index",
    unit: "LKFS", targetLufs: null, toleranceLu: 0, maxTruePeakDb: null, vuReferenceDbfs: -20,
    scaleMin: -48, scaleMax: 0, method: "reference", advisory: true,
    note: "일반 SMPTE 단일 라우드니스 타겟이 아니라 -20 dBFS 정렬·채널 확인용입니다.", verifiedAt: "2026-09-06"
  }
];

export function getProfile(id?: string | null): StandardProfile {
  return PROFILES.find((profile) => profile.id === id) ?? PROFILES[0];
}
