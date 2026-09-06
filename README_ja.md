# YouTube向けラウドネスコンソール

**V1.0 beta** · Copyright © 2026 Lee Soda

[English](README.md) | [한국어](README_ko.md) | [日本語](README_ja.md)

YouTube タブでデコードされたオーディオを測定し、YouTube プレーヤー上に
プロフェッショナル向けラウドネスコンソールを表示する Manifest V3 Chrome
拡張機能です。オーディオデータがブラウザーの外部へ送信されることはありません。

## プロジェクト状態とAI利用の開示

このリポジトリは V1.0 beta リリースです。開発にはAIコーディングツールの
支援を使用しました。Lee Soda が製品方針を決定し、変更のレビュー、テスト、
公開リリースに責任を持ちます。

## 主な機能

- YouTube の動画ページで拡張機能アイコンをクリックすると、動画を検出し、
  プレーヤー音量を基準値の 100% に設定して、タブキャプチャとコンソールを
  一度に起動します。
- YouTube 以外のページでアイコンをクリックすると Studio が開きます。入力した
  URL は実際の YouTube タブで開かれ、iframe を使用せずにコンソールを接続します。
- Momentary、Short-term、Integrated LUFS/LKFS、LRA、RMS、VU、Sample Peak、
  4倍 FIR True Peak、PLR、PSR を測定します。
- セッションをリセットせず、エキスパートモードとシンプルモードを切り替えます。
  シンプルモードでは、ターゲット、Short-term、Long-term、測定時間、音声中心の
  コンテンツを考慮したわかりやすい音量案内のみを表示します。
- Continuous ターゲットグラフ、QC イベント、L/R True Peak、L/R 300ms
  RMS/VU レール、1/3オクターブ RTA、4096 FFT スペクトログラム、スコープ、
  ステレオゴニオメーターを提供します。
- Continuous はズーム可能な Linear 表示と円形 Radar 表示を切り替えられます。
  Linear は時間軸と LU 軸の個別ズーム、パン、全体表示、ライブ追従に対応します。
- スペクトログラムは 20 Hz～20 kHz の対数軸で最新行が下から追加され、上へ
  流れます。Signal Graphite、Chromatic Noir、Studio Classic、Arctic Signal、
  Coral Circuit、High Contrast の独自テーマ6種類を Overlay、Studio、PiP、
  レポートに適用できます。
- デコードされた出力全体と補助 Programme カウンターを区別します。Programme
  Loudness では、確実に検出できた YouTube 広告区間のみを除外します。
- 1秒単位の測定値とイベントを IndexedDB に保存します。HTML、CSV、JSON
  レポートはローカルで生成し、高解像度の可視化データは保存しません。
- 移動、サイズ変更、コンソールの全画面切り替え、全画面表示時の再配置、測定を
  継続したままの UI 非表示、音量復元を含む Stop、Document PiP、韓国語・英語・
  日本語 UI に対応します。

## 開発版のインストール

```powershell
npm.cmd install
npm.cmd run build
```

1. Chrome で `chrome://extensions` を開きます。
2. **デベロッパーモード**を有効にします。
3. **パッケージ化されていない拡張機能を読み込む**を選び、このプロジェクト
   フォルダーを指定します。
4. YouTube の動画ページを開き、拡張機能アイコンをクリックします。

`Alt+Shift+L` は拡張機能アイコンのクリックと同じ動作を実行します。

拡張機能アイコンにポップアップはありません。同じタブを測定中にもう一度
クリックすると、非表示になっていたコンソールだけを再表示します。別の YouTube
タブで測定を開始すると、現在のセッションを確定し、元の音量とミュート状態を
復元してから、新しいタブへキャプチャを切り替えます。

推奨手動テスト動画:

`https://www.youtube.com/watch?v=-rvoeSBd1u8&t=8220s`

## 開発コマンド

```powershell
npm.cmd run build
npm.cmd run typecheck
npm.cmd test
npm.cmd run lint:manifest
npm.cmd run release
```

`npm run smoke:chrome` は、選択した Chromium ビルドがコマンドラインからの
拡張機能読み込みを許可している場合に、CDP を使用してパッケージ化されていない
拡張機能を検査します。最新の正規版 Google Chrome ではこの方式がブロックされる
場合があるため、ローカル検証では `chrome://extensions` から手動で読み込んで
ください。

## 測定基準

測定基準は、YouTube の再生処理後に Chrome タブでデコードされた PCM 信号です。
測定開始時に YouTube プレーヤーとメディア要素の音量を 100% に設定し、測定前の
リスニング音量をモニターブランチで再現します。`Analysis Trim` は解析ブランチ
だけに適用されます。

この拡張機能では、OS ミキサーゲイン、オーディオドライバー DSP、空間オーディオ、
DAC 出力、スピーカー出力を測定できません。また、YouTube 処理前のアップロード
元データにはアクセスできず、今後の YouTube UI 変更後もすべての広告を確実に
識別できることは保証できません。

測定エンジンは、K-weighting、75% オーバーラップの 400ms ブロック、絶対および
相対ゲーティング、3秒 Short-term Loudness、LRA、公開されている BS.1770 の
4倍 Polyphase FIR True Peak 係数を実装しています。ブラウザーの測定値を正式な
納品認証に利用するには、ライセンスされた公式テストベクトルによる別途の適合性
検証が必要です。

## 標準プロファイル

- ITU-R BS.1770-5 測定専用
- EBU R128 v5: `-23 LUFS`, `-1 dBTP`
- EBU R128 s2 オリジナルおよびアダプティブストリーミング範囲
- ATSC A/85:2026 長編 Dialogue Anchor、短編およびストリーミングワークフロー
- ARIB TR-B32: `-24 LKFS +/-1`, `-1 dBTP`
- SMPTE チャンネルおよびキャリブレーションワークフロー分類
- 正式規格とは分離された YouTube プラットフォーム参考値

ATSC 長編 Dialogue Loudness は、ユーザーが Dialogue Anchor 区間を明示的に
指定するまで `INCOMPLETE` と表示されます。SMPTE を、実在しない単一の
ラウドネスターゲットとして表現することはありません。

## 制約事項

- 同時に実行できるタブキャプチャセッションは1つだけです。
- Document PiP にはユーザー操作と、対応するデスクトップ版 Chrome が必要です。
- ブラウザーが提供するマルチチャンネルオーディオのチャンネル順序を推測しません。
  3チャンネル以上が公開された場合、個別値は測定できますが、チャンネル順序が
  確認されるまで適合性判定を保留します。
- YouTube のライブおよび広告状態は DOM をもとに可能な範囲で検出します。
  YouTube プレーヤー UI が変更された場合は回帰テストが必要です。

## 法的表示と帰属

- Copyright © 2026 Lee Soda。ソースコードは MIT ライセンスで配布されます。
- YouTube は Google LLC の商標です。本プロジェクトは YouTube または Google
  と提携せず、後援・承認を受けていない独立プロジェクトです。
- 規格名とプラットフォーム名は、互換対象、測定方式、参考ターゲットを識別する
  目的でのみ使用します。V1.0 beta は公認放送適合性認証機器ではありません。
- 同梱するオープンソースの表示は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
  で確認できます。
- ローカルデータの取扱いは [PRIVACY_ja.md](PRIVACY_ja.md)、非公開の脆弱性報告方法は
  [SECURITY.md](SECURITY.md) を確認してください。
