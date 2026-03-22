import { AbsoluteFill, Easing, Img, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import piedPiperNoBackground from "./piedpipernobackground.png";

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const progress = (frame: number, start: number, end: number) =>
  clamp01(
    interpolate(frame, [start, end], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }),
  );

const formatNumber = (value: number) => {
  return new Intl.NumberFormat("en-US").format(Math.round(value));
};

const easeInSoft = (value: number) => Math.pow(clamp01(value), 1.35);

const sequence3ScribbleWords = Array.from(
  { length: 520 },
  (_, index) =>
    [
      "~~~~~~",
      "~~~~~~~~~~",
      "~~ ~~~~ ~~",
      "~~~~ ~~~~~",
      "~~~ ~~~ ~~~",
      "~~~~~~~~",
      "~~~~~~~~~~~~~~",
      "~~~~ ~~~~~~~~~",
      "~~~~~~~~ ~~~~",
      "~~~ ~~~~~~~~ ~~",
      "~~~~~~~~~~ ~~~",
      "~~~~~~~ ~~~~~~~",
    ][index % 12],
);
const sequence3RowsCount = 16;
const sequence3WordsPerRow = 18;
const sequence3FocusWords = ["This", "is", "what", "your", "LLM", "actually", "needs"];
const sequence3ScanTargets = [
  { x: 246, y: 112, width: 300 },
  { x: 936, y: 156, width: 336 },
  { x: 442, y: 228, width: 290 },
  { x: 1042, y: 286, width: 276 },
  { x: 278, y: 380, width: 340 },
  { x: 842, y: 448, width: 324 },
  { x: 430, y: 544, width: 300 },
];
const sequence2ContextBlocks = [
  { x: 0, y: 0, w: 26, h: 8 },
  { x: 26, y: 0, w: 16, h: 8 },
  { x: 42, y: 0, w: 24, h: 8 },
  { x: 66, y: 0, w: 12, h: 8 },
  { x: 78, y: 0, w: 22, h: 8 },
  { x: 0, y: 8, w: 18, h: 9 },
  { x: 18, y: 8, w: 30, h: 9 },
  { x: 48, y: 8, w: 14, h: 9 },
  { x: 62, y: 8, w: 20, h: 9 },
  { x: 82, y: 8, w: 18, h: 9 },
  { x: 0, y: 17, w: 24, h: 7 },
  { x: 24, y: 17, w: 10, h: 7 },
  { x: 34, y: 17, w: 28, h: 7 },
  { x: 62, y: 17, w: 16, h: 7 },
  { x: 78, y: 17, w: 22, h: 7 },
  { x: 0, y: 24, w: 14, h: 10 },
  { x: 14, y: 24, w: 22, h: 10 },
  { x: 36, y: 24, w: 16, h: 10 },
  { x: 52, y: 24, w: 26, h: 10 },
  { x: 78, y: 24, w: 22, h: 10 },
  { x: 0, y: 34, w: 20, h: 8 },
  { x: 20, y: 34, w: 12, h: 8 },
  { x: 32, y: 34, w: 24, h: 8 },
  { x: 56, y: 34, w: 18, h: 8 },
  { x: 74, y: 34, w: 26, h: 8 },
  { x: 0, y: 42, w: 28, h: 9 },
  { x: 28, y: 42, w: 18, h: 9 },
  { x: 46, y: 42, w: 12, h: 9 },
  { x: 58, y: 42, w: 24, h: 9 },
  { x: 82, y: 42, w: 18, h: 9 },
  { x: 0, y: 51, w: 16, h: 7 },
  { x: 16, y: 51, w: 26, h: 7 },
  { x: 42, y: 51, w: 14, h: 7 },
  { x: 56, y: 51, w: 20, h: 7 },
  { x: 76, y: 51, w: 24, h: 7 },
  { x: 0, y: 58, w: 22, h: 10 },
  { x: 22, y: 58, w: 12, h: 10 },
  { x: 34, y: 58, w: 30, h: 10 },
  { x: 64, y: 58, w: 14, h: 10 },
  { x: 78, y: 58, w: 22, h: 10 },
  { x: 0, y: 68, w: 18, h: 8 },
  { x: 18, y: 68, w: 24, h: 8 },
  { x: 42, y: 68, w: 10, h: 8 },
  { x: 52, y: 68, w: 22, h: 8 },
  { x: 74, y: 68, w: 26, h: 8 },
  { x: 0, y: 76, w: 26, h: 12 },
  { x: 26, y: 76, w: 16, h: 12 },
  { x: 42, y: 76, w: 20, h: 12 },
  { x: 62, y: 76, w: 14, h: 12 },
  { x: 76, y: 76, w: 24, h: 12 },
  { x: 0, y: 88, w: 12, h: 12 },
  { x: 12, y: 88, w: 22, h: 12 },
  { x: 34, y: 88, w: 18, h: 12 },
  { x: 52, y: 88, w: 28, h: 12 },
  { x: 80, y: 88, w: 20, h: 12 },
];

export const MyComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const sequence1SpeedFactor = 0.82;
  const s1 = (value: number) => Math.round(12 + (value - 12) * sequence1SpeedFactor);
  const sequence1DragSpeedFactor = 0.8;
  const s1Drag = (value: number) =>
    Math.round(12 + (value - 12) * sequence1SpeedFactor * sequence1DragSpeedFactor);

  const videoStart = { x: 186, y: 282 };
  const textStart = { x: 186, y: 446 };
  const clipTarget = { x: 371, y: 360 };
  const sendTarget = { x: 909, y: 360 };

  const videoDrag = progress(frame, s1Drag(54), s1Drag(90));
  const videoAttach = progress(frame, s1Drag(90), s1Drag(102));
  const textDrag = progress(frame, s1Drag(146), s1Drag(182));
  const textAttach = progress(frame, s1Drag(182), s1Drag(194));

  const videoX = videoStart.x + (clipTarget.x - videoStart.x) * videoDrag;
  const videoY = videoStart.y + (clipTarget.y - videoStart.y) * videoDrag;
  const textX = textStart.x + (clipTarget.x - textStart.x) * textDrag;
  const textY = textStart.y + (clipTarget.y - textStart.y) * textDrag;

  const videoOpacity = 1 - videoAttach * 0.9;
  const textOpacity = 1 - textAttach * 0.9;
  const videoScale = 1 - videoAttach * 0.55;
  const textScale = 1 - textAttach * 0.55;
  const sendMove = progress(frame, s1(206), s1(224));
  const sendClick = progress(frame, s1(224), s1(232));
  const postSendShift = progress(frame, s1(232), s1(262));
  const chatShiftPx = 120 * postSendShift;
  const tokenShiftPx = 0 * postSendShift;

  const cursor = (() => {
    if (frame < s1Drag(54)) {
      const p = progress(frame, 12, s1Drag(54));
      return {
        x: 332 + (videoStart.x + 40 - 332) * p,
        y: 560 + (videoStart.y + 12 - 560) * p,
      };
    }

    if (frame < s1Drag(90)) {
      return { x: videoX + 40, y: videoY + 12 };
    }

    if (frame < s1Drag(146)) {
      const p = progress(frame, s1Drag(104), s1Drag(146));
      return {
        x: clipTarget.x + 35 + (textStart.x + 36 - (clipTarget.x + 35)) * p,
        y: clipTarget.y + 6 + (textStart.y + 10 - (clipTarget.y + 6)) * p,
      };
    }

    if (frame < s1Drag(182)) {
      return { x: textX + 36, y: textY + 10 };
    }

    if (frame < s1(224)) {
      return {
        x: clipTarget.x + 36 + (sendTarget.x - (clipTarget.x + 36)) * sendMove,
        y: clipTarget.y + 8 + (sendTarget.y + 8 - (clipTarget.y + 8)) * sendMove,
      };
    }

    return { x: sendTarget.x - chatShiftPx, y: sendTarget.y + 8 };
  })();

  const paperclipGlow =
    (frame > s1Drag(88) && frame < s1Drag(110)) || (frame > s1Drag(180) && frame < s1Drag(202))
      ? "0 0 0 3px rgba(255,255,255,0.22)"
      : "none";
  const attachmentRevealA = progress(frame, s1Drag(102), s1Drag(112));
  const attachmentRevealB = progress(frame, s1Drag(194), s1Drag(204));

  const tokenStartFrame = s1(232);
  const sequence1EndFrame = s1(348);
  const thresholdTokens = 1_000_000;
  const maxTokens = 8_500_000;
  const afterSendFrame = Math.max(0, frame - tokenStartFrame);
  const sendWindowFrames = Math.max(1, sequence1EndFrame - tokenStartFrame);
  const sendProgress = clamp01(afterSendFrame / sendWindowFrames);

  const tokens = (() => {
    if (afterSendFrame <= 0) {
      return 0;
    }

    const base = maxTokens * Math.pow(sendProgress, 3.35);
    const postThreshold = clamp01((base - thresholdTokens) / (maxTokens - thresholdTokens));
    const accelerated = base + Math.pow(postThreshold, 2.2) * 2_800_000;
    return Math.round(accelerated);
  })();

  const tokenIsHigh = tokens > thresholdTokens;
  const tokenColor = tokenIsHigh ? "#ff4d4d" : "#f3f3f5";
  const tokenCost = tokens * 0.00031;
  const inputTokens = Math.round(tokens * 1.22);
  const blankTransition = progress(frame, sequence1EndFrame - 6, sequence1EndFrame);
  const contentOpacity = 1 - blankTransition;
  const sequence2Start = sequence1EndFrame;
  const sequence2Duration = 172;
  const sequence3Start = sequence2Start + sequence2Duration;
  const sequence3Duration = 146;
  const sequence4Start = sequence3Start + sequence3Duration;
  const sequence4Duration = 139;
  const sequence5Start = sequence4Start + sequence4Duration;
  const sequence5Duration = 226;
  const sequence6Start = sequence5Start + sequence5Duration;
  const sequence6Duration = 240;
  const sequence7Start = sequence6Start + sequence6Duration;
  const sequence2TokenCount = 40;
  const sequence2FirstRowCount = 5;
  const sequence2RemainingTokenCount = sequence2TokenCount - sequence2FirstRowCount;
  const sequence2NumberBridgeStart = sequence2Start;
  const sequence2SpeedFactor = 0.8;
  const sequence2NumberEnter = easeInSoft(
    progress(
      frame,
      sequence2NumberBridgeStart,
      sequence2NumberBridgeStart + 22 * sequence2SpeedFactor,
    ),
  );
  const sequence2NumberExit = progress(
    frame,
    sequence2NumberBridgeStart + 24 * sequence2SpeedFactor,
    sequence2NumberBridgeStart + 38 * sequence2SpeedFactor,
  );
  const sequence2NumberOpacity = sequence2NumberEnter * (1 - sequence2NumberExit);
  const sequence2DividerOpacity = progress(
    frame,
    sequence2NumberBridgeStart + 34 * sequence2SpeedFactor,
    sequence2NumberBridgeStart + 46 * sequence2SpeedFactor,
  );
  const sequence2NumberX = 120 + (640 - 120) * sequence2NumberEnter;
  const sequence2NumberY = 360;
  const sequence2LeftPanelWidth = 552;
  const sequence2ColumnCenters = [55.2, 165.6, 276, 386.4, 496.8];
  const sequence2TitleCoinStart = sequence2Start + 34;
  const sequence2TitleGroupGap = 8;
  const sequence2TitleGroups = [
    { text: "In", left: 0, coinX: sequence2ColumnCenters[0] },
    { text: "put", left: 42, coinX: sequence2ColumnCenters[1] },
    { text: "T", left: 132, coinX: sequence2ColumnCenters[2] },
    { text: "oken", left: 156, coinX: sequence2ColumnCenters[3] },
  ];
  const sequence2TitleHoldFade = easeInSoft(
    progress(
      frame,
      sequence2TitleCoinStart,
      sequence2TitleCoinStart + 6 * sequence2SpeedFactor,
    ),
  );
  const sequence2FirstRowExtraProgress = easeInSoft(
    progress(
      frame,
      sequence2TitleCoinStart + 18 * sequence2SpeedFactor,
      sequence2TitleCoinStart + 34 * sequence2SpeedFactor,
    ),
  );
  const sequence2CoinsStart =
    sequence2TitleCoinStart +
    (sequence2TitleGroups.length - 1) * sequence2TitleGroupGap * sequence2SpeedFactor +
    18 * sequence2SpeedFactor;
  const sequence2CoinFieldDuration = 82 * sequence2SpeedFactor;
  const sequence2SharedFillDuration = sequence2CoinFieldDuration + 33;
  const sequence2FillProgress = easeInSoft(
    progress(
      frame,
      sequence2CoinsStart,
      sequence2CoinsStart + sequence2SharedFillDuration,
    ),
  );
  const sequence2WaterProgress = sequence2FillProgress;
  const sequence3Reveal = progress(frame, sequence3Start, sequence3Start + 24);
  const sequence3WordProgress = progress(frame, sequence3Start, sequence3Start + 120);
  const sequence3VisibleWordCount = Math.max(
    1,
    Math.round(sequence3WordProgress * sequence3ScribbleWords.length),
  );
  const sequence3ScanStart = sequence3Start + 26;
  const sequence3ScanStepFrames = 16;
  const sequence3ScanIndex = Math.min(
    sequence3ScanTargets.length - 1,
    Math.max(0, Math.floor((frame - sequence3ScanStart) / sequence3ScanStepFrames)),
  );
  const sequence3CurrentTarget = sequence3ScanTargets[sequence3ScanIndex];
  const sequence3CurrentWord = sequence3FocusWords[sequence3ScanIndex];
  const sequence3ScopeReveal = progress(
    frame,
    sequence3ScanStart + sequence3ScanIndex * sequence3ScanStepFrames,
    sequence3ScanStart + sequence3ScanIndex * sequence3ScanStepFrames + 8,
  );
  const sequence4Reveal = progress(frame, sequence4Start, sequence4Start + 20);
  const sequence4IntroExit = progress(frame, sequence4Start + 30, sequence4Start + 46);
  const sequence4LogoReveal = progress(frame, sequence4Start + 44, sequence4Start + 62);
  const sequence4LogoSlide = progress(frame, sequence4Start + 68, sequence4Start + 92);
  const sequence4NameReveal = progress(frame, sequence4Start + 82, sequence4Start + 106);
  const sequence5Split = progress(frame, sequence5Start + 8, sequence5Start + 34);
  const sequence5SubtitleReveal = progress(frame, sequence5Start + 22, sequence5Start + 38);
  const sequence5CalloutFade = progress(frame, sequence5Start + 58, sequence5Start + 72);
  const sequence5CalloutOpacity = sequence5SubtitleReveal * (1 - sequence5CalloutFade);
  const sequence5FinalWidth = 180;
  const sequence5FinalHeight = 101;
  const sequence5ExpandedWidth = 720;
  const sequence5ExpandedHeight = 405;
  const sequence5FinalGap = -80;
  const sequence5TotalSpan = sequence5FinalWidth * 10 + sequence5FinalGap * 9;
  const sequence5CollapsedLeft = (1264 - sequence5ExpandedWidth) / 2;
  const sequence5StackLeft = (1280 - 1264) / 2;
  const sequence5StackTop = (720 - 240) / 2;
  const sequence5LogoEnter = progress(frame, sequence5Start + 64, sequence5Start + 76);
  const sequence5UnnecessaryHighlight = progress(frame, sequence5Start + 70, sequence5Start + 82);
  const sequence5LogoSweep = progress(frame, sequence5Start + 84, sequence5Start + 118);
  const sequence5LogoExit = progress(frame, sequence5Start + 118, sequence5Start + 148);
  const sequence5Tokenize = progress(frame, sequence5Start + 150, sequence5Start + 188);
  const sequence5CoinExit = progress(frame, sequence5Start + 190, sequence5Start + 208);
  const sequence5LogoIdleX = 60;
  const sequence5LogoSweepX = sequence5LogoIdleX + 948 * sequence5LogoSweep;
  const sequence5LogoX = interpolate(sequence5LogoExit, [0, 1], [sequence5LogoSweepX, 1400]);
  const sequence5LogoY = 360;
  const sequence5ArrowTargets = [
    { index: 1, fromX: 500, fromY: 226 },
    { index: 3, fromX: 580, fromY: 226 },
    { index: 6, fromX: 700, fromY: 226 },
    { index: 8, fromX: 780, fromY: 226 },
  ];
  const sequence5UnnecessaryIndexes = new Set(sequence5ArrowTargets.map((arrow) => arrow.index));
  const sequence5RemainingIndexes = Array.from({ length: 10 }, (_, index) => index).filter(
    (index) => !sequence5UnnecessaryIndexes.has(index),
  );
  const sequence5FinalCoinCount = 8;
  const sequence5FinalCoinSize = 56;
  const sequence5CoinSpacing = 66;
  const sequence5FinalCoinSlots = [0, 1, 3, 4, 6, 7];
  const sequence5ExtraCoinSlots = [2, 5];
  const sequence6QuoteReveal = progress(frame, sequence6Start, sequence6Start + 18);
  const sequence6HighlightStart = sequence6Start + 43;
  const sequence6HighlightDuration = 80;
  const sequence6DropReveal = progress(frame, sequence6Start + 132, sequence6Start + 156);
  const sequence6CutStart = progress(frame, sequence6Start + 160, sequence6Start + 190);
  const sequence6OutputReveal = progress(frame, sequence6Start + 180, sequence6Start + 208);
  const sequence6LogoExit = progress(frame, sequence6Start + 220, sequence6Start + 239);
  const sequence6LogoCutX = interpolate(sequence6CutStart, [0, 1], [120, 1160]);
  const sequence6LogoX = interpolate(sequence6LogoExit, [0, 1], [sequence6LogoCutX, 1500]);
  const sequence6Segments = [
    { text: "“Tokens ", redundant: false },
    { text: "are ", redundant: true },
    { text: "expensive. ", redundant: false },
    { text: "You don’t ", redundant: true },
    { text: "need ", redundant: false },
    { text: "all of them ", redundant: true },
    { text: "to get the ", redundant: true },
    { text: "information ", redundant: false },
    { text: "you across, ", redundant: true },
    { text: "text ", redundant: false },
    { text: "is ", redundant: true },
    { text: "full ", redundant: false },
    { text: "of ", redundant: true },
    { text: "filler, ", redundant: false },
    { text: "and ", redundant: true },
    { text: "video ", redundant: false },
    { text: "is ", redundant: true },
    { text: "full ", redundant: false },
    { text: "of ", redundant: true },
    { text: "spatial redundancy. ", redundant: false },
    { text: "At scale, this ", redundant: true },
    { text: "context bloat ", redundant: false },
    { text: "turns into ", redundant: true },
    { text: "millions lost on inference. ", redundant: false },
    { text: "To solve this, we’ve ", redundant: true },
    { text: "built ", redundant: false },
    { text: "millisecond scale, ", redundant: false },
    { text: "accurate token pruning models ", redundant: false },
    { text: "that ", redundant: true },
    { text: "drop ", redundant: true },
    { text: "irrelevant, noisy tokens ", redundant: false },
    { text: "that ", redundant: true },
    { text: "clutter your ", redundant: true },
    { text: "context. ", redundant: false },
    { text: "Pied Piper works ", redundant: false },
    { text: "across both ", redundant: true },
    { text: "text and vision tokens. ", redundant: false },
    { text: "Our ", redundant: true },
    { text: "experiments show ", redundant: false },
    { text: "that we not only ", redundant: true },
    { text: "save you cost, ", redundant: false },
    { text: "but can also ", redundant: true },
    { text: "improve performance ", redundant: true },
    { text: "on ", redundant: true },
    { text: "long-context ", redundant: false },
    { text: "tasks ", redundant: true },
    { text: "by ", redundant: true },
    { text: "dropping unnecessary ", redundant: false },
    { text: "context ", redundant: false },
    { text: "that gets in the way. ", redundant: true },
    { text: "The best part? ", redundant: true },
    { text: "You ", redundant: false },
    { text: "only ", redundant: true },
    { text: "pay ", redundant: false },
    { text: "when you ", redundant: true },
    { text: "save tokens.”", redundant: false },
  ];
  const sequence6RedundantCount = sequence6Segments.filter((segment) => segment.redundant).length;
  const sequence6OutputText =
    "“Tokens expensive. Need not all for information. text full filler, video full spatial redundancy. context bloat at scale turns into millions lost on inference. built millisecond scale accurate token pruning models dropping irrelevant noisy tokens cluttering context. Pied Piper works across text and vision tokens. experiments show save cost, also improve long-context performance by dropping unnecessary context. pay only when save tokens.”";
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#2f2f33",
        fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif",
      }}
    >
      <Sequence durationInFrames={sequence1EndFrame} layout="none">
        <div
          style={{
            position: "absolute",
            left: videoX,
            top: videoY,
            transform: `translate(-50%, -50%) scale(${videoScale})`,
            width: 110,
            height: 78,
            borderRadius: 12,
            border: "2px solid #ffffff",
            background: "#ffffff",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: videoOpacity * contentOpacity,
          }}
        >
          <div
            style={{
              width: 0,
              height: 0,
              borderTop: "12px solid transparent",
              borderBottom: "12px solid transparent",
              borderLeft: "20px solid #8f8f97",
              marginLeft: 6,
            }}
          />
        </div>

        <div
          style={{
            position: "absolute",
            left: textX,
            top: textY,
            transform: `translate(-50%, -50%) scale(${textScale})`,
            width: 84,
            height: 104,
            borderRadius: 10,
            border: "2px solid #ffffff",
            background: "#ffffff",
            clipPath: "polygon(0 0, 72% 0, 100% 23%, 100% 100%, 0 100%)",
            opacity: textOpacity * contentOpacity,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 16,
              top: 34,
              width: 50,
              height: 2,
              background: "#8f8f97",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 16,
              top: 48,
              width: 44,
              height: 2,
              background: "#8f8f97",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 16,
              top: 62,
              width: 36,
              height: 2,
              background: "#8f8f97",
            }}
          />
        </div>

        <div
          style={{
            position: "absolute",
            left: 640 - chatShiftPx,
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: 620,
            minHeight: 88,
            padding: "14px 18px",
            borderRadius: 28,
            border: "1px solid #575761",
            background: "#3b3b43",
            color: "#f3f3f5",
            fontSize: 32,
            fontWeight: 500,
            display: "flex",
            alignItems: "center",
            gap: 14,
            boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
            opacity: contentOpacity,
          }}
        >
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: "50%",
              border: "1px solid #676772",
              background: "#474750",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              boxShadow: paperclipGlow,
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              style={{ transform: "rotate(-45deg)" }}
            >
              <path
                d="M9 12.5L14.7 6.8C16.26 5.24 18.78 5.24 20.34 6.8C21.9 8.36 21.9 10.88 20.34 12.44L11.28 21.5C9.07 23.71 5.5 23.71 3.29 21.5C1.08 19.29 1.08 15.72 3.29 13.51L12.14 4.66"
                stroke="#d8d8de"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div style={{ flex: 1 }}>Summarise these documents</div>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: "50%",
              border: "1px solid #676772",
              background: "#474750",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              transform: `scale(${1 - sendClick * 0.08})`,
            }}
          >
            <div style={{ position: "relative", width: 22, height: 22 }}>
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                style={{ opacity: 1 - sendClick }}
              >
                <path
                  d="M5 12H17"
                  stroke="#d8d8de"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 7L17 12L12 17"
                  stroke="#d8d8de"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: 12,
                  height: 12,
                  borderRadius: 3,
                  background: "#d8d8de",
                  opacity: sendClick,
                  transform: `translate(-50%, -50%) scale(${sendClick})`,
                }}
              />
            </div>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 640 - chatShiftPx,
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: 620,
            pointerEvents: "none",
            opacity: contentOpacity,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: -72 - (1 - attachmentRevealA) * 10,
              opacity: attachmentRevealA,
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "9px 12px",
              borderRadius: 14,
              border: "1px solid #5e5e67",
              background: "#404049",
              color: "#f2f2f4",
              minWidth: 232,
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                border: "1px solid #686872",
                background: "#494952",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: 0,
                  height: 0,
                  borderTop: "6px solid transparent",
                  borderBottom: "6px solid transparent",
                  borderLeft: "10px solid #d7d7dd",
                  marginLeft: 2,
                }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.2 }}>product-demo.mp4</div>
              <div style={{ fontSize: 12, color: "#a9a9b2", lineHeight: 1.2 }}>18.4 MB</div>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: 248,
              top: -72 - (1 - attachmentRevealB) * 10,
              opacity: attachmentRevealB,
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "9px 12px",
              borderRadius: 14,
              border: "1px solid #5e5e67",
              background: "#404049",
              color: "#f2f2f4",
              minWidth: 188,
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                border: "1px solid #686872",
                background: "#494952",
                clipPath: "polygon(0 0, 70% 0, 100% 24%, 100% 100%, 0 100%)",
                position: "relative",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 8,
                  top: 12,
                  width: 16,
                  height: 1.5,
                  background: "#d7d7dd",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 8,
                  top: 17,
                  width: 12,
                  height: 1.5,
                  background: "#d7d7dd",
                }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.2 }}>specs.txt</div>
              <div style={{ fontSize: 12, color: "#a9a9b2", lineHeight: 1.2 }}>128 KB</div>
            </div>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 110,
            top: "50%",
            transform: `translate(${-tokenShiftPx}px, -50%)`,
            display: "flex",
            flexDirection: "column",
            gap: 22,
            color: "#f3f3f5",
            opacity: contentOpacity,
          }}
        >
          <div
            style={{
              fontSize: 24,
              color: "#adadb5",
              letterSpacing: 0.2,
            }}
          >
            Input tokens
          </div>
          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1,
              color: tokenColor,
            }}
          >
            {formatNumber(inputTokens)}
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#adadb5",
              letterSpacing: 0.2,
            }}
          >
            Output tokens
          </div>
          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1,
              color: tokenColor,
            }}
          >
            {formatNumber(tokens)}
          </div>
          <div
            style={{
              marginTop: 8,
              fontSize: 24,
              color: "#adadb5",
              letterSpacing: 0.2,
            }}
          >
            Token cost
          </div>
          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1,
              color: tokenColor,
            }}
          >
            ${tokenCost.toFixed(2)}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: cursor.x,
            top: cursor.y + sendClick * 3,
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
            opacity: contentOpacity,
          }}
        >
          <svg width="34" height="42" viewBox="0 0 34 42" fill="none">
            <path d="M4 2L4 34L12 27L17 39L23 36L18 24L30 24L4 2Z" fill="#f4f4f5" />
            <path
              d="M4 2L4 34L12 27L17 39L23 36L18 24L30 24L4 2Z"
              stroke="#18181b"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </Sequence>

      <Sequence
        from={sequence2Start}
        durationInFrames={sequence2Duration}
        layout="none"
      >
        <AbsoluteFill style={{ backgroundColor: "#2f2f33" }}>
          <div
            style={{
              position: "absolute",
              left: 640,
              top: 0,
              width: 1,
              height: "100%",
              background: "#44444d",
              opacity: sequence2DividerOpacity,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 44,
              top: 40,
              height: 44,
              width: sequence2LeftPanelWidth,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                color: "#f3f3f5",
                fontSize: 34,
                fontWeight: 600,
                letterSpacing: -0.6,
                opacity: 1 - sequence2TitleHoldFade,
              }}
            >
              Input Token
            </div>
            {sequence2TitleGroups.map((group, index) => {
              const groupProgress = progress(
                frame,
                sequence2TitleCoinStart + index * sequence2TitleGroupGap * sequence2SpeedFactor,
                sequence2TitleCoinStart +
                  index * sequence2TitleGroupGap * sequence2SpeedFactor +
                  18 * sequence2SpeedFactor,
              );

              return (
                <div key={group.text}>
                  <div
                    style={{
                      position: "absolute",
                      left: group.left,
                      top: 0,
                      color: "#f3f3f5",
                      fontSize: 34,
                      fontWeight: 600,
                      letterSpacing: -0.6,
                      opacity: (1 - groupProgress) * sequence2TitleHoldFade,
                      transform: `scale(${1 - groupProgress * 0.08})`,
                      transformOrigin: "left center",
                    }}
                  >
                    {group.text}
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      left: group.coinX,
                      top: 18 + groupProgress * 102,
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      background:
                        "radial-gradient(circle at 35% 30%, #ffffff 0%, #f4f4f7 42%, #d7d7de 72%, #b9b9c4 100%)",
                      border: "1px solid rgba(255,255,255,0.32)",
                      opacity: groupProgress,
                      transform: `translate(-50%, -50%) scale(${0.6 + groupProgress * 0.4})`,
                      boxShadow: "0 10px 24px rgba(0,0,0,0.22), inset 0 1px 2px rgba(255,255,255,0.45)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#5a5a64",
                      fontSize: 21,
                      fontWeight: 700,
                    }}
                  >
                    $
                  </div>
                </div>
              );
            })}
            <div
              style={{
                position: "absolute",
                left: sequence2ColumnCenters[4],
                top: 120,
                width: 44,
                height: 44,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle at 35% 30%, #ffffff 0%, #f4f4f7 42%, #d7d7de 72%, #b9b9c4 100%)",
                border: "1px solid rgba(255,255,255,0.32)",
                opacity: sequence2FirstRowExtraProgress,
                transform: `translate(-50%, -50%) scale(${0.6 + sequence2FirstRowExtraProgress * 0.4})`,
                boxShadow: "0 10px 24px rgba(0,0,0,0.22), inset 0 1px 2px rgba(255,255,255,0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#5a5a64",
                fontSize: 21,
                fontWeight: 700,
              }}
            >
              $
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              left: sequence2NumberX,
              top: sequence2NumberY,
              transform: `translate(-50%, -50%) scale(${0.9 + sequence2NumberEnter * 0.1})`,
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: -1.6,
              color: "#ff4d4d",
              opacity: sequence2NumberOpacity,
              textShadow: "0 14px 30px rgba(0,0,0,0.28)",
            }}
          >
            {formatNumber(inputTokens)}
          </div>

          <div
            style={{
              position: "absolute",
              left: 44,
              top: 214,
              width: sequence2LeftPanelWidth,
              height: 462,
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              justifyItems: "center",
              alignContent: "space-between",
              rowGap: 0,
              columnGap: 10,
            }}
          >
            {Array.from({ length: sequence2RemainingTokenCount }).map((_, index) => {
              const tokenThreshold = index / Math.max(1, sequence2RemainingTokenCount - 1);
              const tokenReveal = clamp01(
                interpolate(
                  sequence2FillProgress,
                  [tokenThreshold * 0.78, tokenThreshold * 0.78 + 0.22],
                  [0, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  },
                ),
              );

              return (
                <div
                  key={index}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background:
                      "radial-gradient(circle at 35% 30%, #ffffff 0%, #f4f4f7 42%, #d7d7de 72%, #b9b9c4 100%)",
                    border: "1px solid rgba(255,255,255,0.32)",
                    opacity: tokenReveal,
                    transform: `scale(${0.55 + tokenReveal * 0.45}) translateY(${(1 - tokenReveal) * 14}px)`,
                    boxShadow: "0 10px 24px rgba(0,0,0,0.22), inset 0 1px 2px rgba(255,255,255,0.45)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#5a5a64",
                    fontSize: 21,
                    fontWeight: 700,
                  }}
                >
                  $
                </div>
              );
            })}
          </div>

          <div
            style={{
              position: "absolute",
              left: 684,
              top: 40,
              color: "#f3f3f5",
              fontSize: 34,
              fontWeight: 600,
              letterSpacing: -0.6,
            }}
          >
            Context window
          </div>

          <div
            style={{
              position: "absolute",
              left: 640,
              top: 0,
              width: 640,
              height: 720,
              overflow: "hidden",
            }}
          >
            {sequence2ContextBlocks.map((block, index) => {
              const fillScore =
                ((100 - (block.y + block.h / 2)) + (100 - (block.x + block.w / 2))) / 200;
              const cellReveal = clamp01(
                interpolate(
                  sequence2WaterProgress,
                  [fillScore * 0.82, fillScore * 0.82 + 0.18],
                  [0, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  },
                ),
              );

              return (
                <div
                  key={`context-block-${index}`}
                  style={{
                    position: "absolute",
                    left: `${block.x}%`,
                    top: `${block.y}%`,
                    width: `calc(${block.w}% + 1px)`,
                    height: `calc(${block.h}% + 1px)`,
                    background: "#ffffff",
                    opacity: cellReveal,
                    transform: `scale(${0.92 + cellReveal * 0.08})`,
                    transformOrigin: "center center",
                  }}
                />
              );
            })}
          </div>
        </AbsoluteFill>
      </Sequence>

      <Sequence
        from={sequence3Start}
        durationInFrames={sequence3Duration}
        layout="none"
      >
        <AbsoluteFill style={{ backgroundColor: "#2f2f33" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "10px 0",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              color: "#d7d7de",
              fontFamily: '"SFMono-Regular", "IBM Plex Mono", "Menlo", monospace',
              fontSize: 28,
              lineHeight: 1,
              letterSpacing: -0.9,
              opacity: 0.22 * sequence3Reveal,
              overflow: "hidden",
            }}
          >
            {Array.from({ length: sequence3RowsCount }).map((_, rowIndex) => {
              const start = rowIndex * sequence3WordsPerRow;
              const end = start + sequence3WordsPerRow;
              const rowWords = sequence3ScribbleWords
                .slice(start, Math.min(end, sequence3VisibleWordCount))
                .join(" ");

              return (
                <div
                  key={`row-${rowIndex}`}
                  style={{
                    whiteSpace: "nowrap",
                  }}
                >
                  {rowWords}
                </div>
              );
            })}
          </div>
          <div
            style={{
              position: "absolute",
              left: sequence3CurrentTarget.x,
              top: sequence3CurrentTarget.y,
              width: sequence3CurrentTarget.width,
              height: 34,
              transform: `translate(-50%, -50%) scale(${0.92 + sequence3ScopeReveal * 0.08})`,
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.44)",
              background: "rgba(255,255,255,0.04)",
              boxShadow: "0 0 0 1px rgba(255,255,255,0.06), 0 0 28px rgba(255,255,255,0.12)",
              opacity: sequence3Reveal,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 999,
                background: "rgba(47,47,51,0.72)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 14,
                right: 14,
                top: "50%",
                height: 1,
                transform: "translateY(-50%)",
                background: "rgba(255,255,255,0.24)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: `translate(-50%, -50%) scale(${1 + sequence3ScopeReveal * 0.16})`,
                color: "#ffffff",
                fontFamily: '"SFMono-Regular", "IBM Plex Mono", "Menlo", monospace',
                fontSize: 28,
                fontWeight: 600,
                letterSpacing: -0.9,
                whiteSpace: "nowrap",
              }}
            >
              {sequence3CurrentWord}
            </div>
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: 52,
                height: 52,
                transform: "translate(-50%, -50%)",
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.34)",
              }}
            />
          </div>
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: 56,
              transform: "translateX(-50%)",
              display: "flex",
              alignItems: "center",
              gap: 30,
              fontFamily: '"SFMono-Regular", "IBM Plex Mono", "Menlo", monospace',
              fontSize: 34,
              letterSpacing: -0.6,
              color: "#8f8f97",
              opacity: sequence3Reveal,
            }}
          >
            {sequence3FocusWords.map((word, index) => {
              const wordProgress = progress(
                frame,
                sequence3ScanStart + index * sequence3ScanStepFrames,
                sequence3ScanStart + index * sequence3ScanStepFrames + 8,
              );

              return (
                <div
                  key={word}
                  style={{
                    color: wordProgress > 0 ? "#ffffff" : "#8f8f97",
                    transform: `scale(${1 + wordProgress * 0.28})`,
                    transformOrigin: "center bottom",
                    fontWeight: word === "LLM" ? 700 : 500,
                    marginLeft: word === "actually" ? 12 : 0,
                    marginRight: word === "LLM" ? 12 : word === "actually" ? 24 : 0,
                  }}
                >
                  {word}
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </Sequence>

      <Sequence
        from={sequence4Start}
        durationInFrames={sequence4Duration}
        layout="none"
      >
        <AbsoluteFill style={{ backgroundColor: "#2f2f33" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: sequence4Reveal,
              transform: `translateY(${(1 - sequence4Reveal) * 18}px)`,
            }}
          >
            <div
              style={{
                color: "#f3f3f5",
                fontSize: 72,
                fontWeight: 500,
                letterSpacing: -2,
                textAlign: "center",
                opacity: 1 - sequence4IntroExit,
                transform: `translateY(${-18 * sequence4IntroExit}px)`,
              }}
            >
              Introducing
            </div>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `translateX(${-sequence4LogoSlide * 28}px)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Img
                  src={piedPiperNoBackground}
                  style={{
                    width: 560,
                    height: "auto",
                    objectFit: "contain",
                    opacity: sequence4LogoReveal,
                    transform: `scale(${0.9 + sequence4LogoReveal * 0.1})`,
                    transformOrigin: "center center",
                  }}
                />
                <div
                  style={{
                    minWidth: 320,
                    marginLeft: -108,
                    whiteSpace: "nowrap",
                    color: "#f3f3f5",
                    fontSize: 64,
                    lineHeight: 1,
                    fontFamily: '"Pixel Operator HB8", monospace',
                    fontWeight: 400,
                    letterSpacing: -1,
                    opacity: sequence4NameReveal,
                    transform: `translateX(${(1 - sequence4NameReveal) * 12}px) scale(${0.94 + sequence4NameReveal * 0.06})`,
                    transformOrigin: "left center",
                  }}
                >
                  PIEDPIPER
                </div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      <Sequence
        from={sequence5Start}
        durationInFrames={sequence5Duration}
        layout="none"
      >
        <AbsoluteFill style={{ backgroundColor: "#2f2f33" }}>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 170,
              color: "#f3f3f5",
              fontSize: 40,
              fontWeight: 500,
              letterSpacing: -1,
              transform: `translateX(-50%) translateY(${(1 - sequence5SubtitleReveal) * 12}px)`,
              opacity: sequence5CalloutOpacity,
            }}
          >
            Unnecessary Frame
          </div>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: 1264,
              height: 240,
              zIndex: 5,
            }}
          >
            {Array.from({ length: 10 }).map((_, index) => (
              (() => {
                const finalLeft =
                  (1264 - sequence5TotalSpan) / 2 +
                  index * (sequence5FinalWidth + sequence5FinalGap);
                const x = interpolate(sequence5Split, [0, 1], [sequence5CollapsedLeft, finalLeft]);
                const width = interpolate(
                  sequence5Split,
                  [0, 1],
                  [sequence5ExpandedWidth, sequence5FinalWidth],
                );
                const height = interpolate(
                  sequence5Split,
                  [0, 1],
                  [sequence5ExpandedHeight, sequence5FinalHeight],
                );
                const radius = interpolate(sequence5Split, [0, 1], [28, 18]);
                const revealOpacity =
                  index === 0 ? 1 : interpolate(sequence5Split, [0, 0.2, 1], [0, 0, 1]);
                const isUnnecessary = sequence5UnnecessaryIndexes.has(index);
                const survives = !isUnnecessary;
                const survivorOrder = sequence5RemainingIndexes.indexOf(index);
                const rowStartX =
                  (1264 -
                    (sequence5FinalCoinSize +
                      (sequence5FinalCoinCount - 1) * sequence5CoinSpacing)) /
                  2;
                const tokenWidth = survives
                  ? interpolate(sequence5Tokenize, [0, 1], [width, sequence5FinalCoinSize])
                  : width;
                const tokenHeight = survives
                  ? interpolate(sequence5Tokenize, [0, 1], [height, sequence5FinalCoinSize])
                  : height;
                const tokenRadius = survives
                  ? interpolate(sequence5Tokenize, [0, 1], [radius, 999])
                  : radius;
                const tokenTargetX =
                  rowStartX + sequence5FinalCoinSlots[survivorOrder] * sequence5CoinSpacing;
                const tokenExitOffset = survives ? sequence5CoinExit * 760 : 0;
                const tokenX = survives
                  ? interpolate(sequence5Tokenize, [0, 1], [x, tokenTargetX]) + tokenExitOffset
                  : x;
                const tokenOffsetY = survives
                  ? interpolate(sequence5Tokenize, [0, 1], [0, 0])
                  : 0;
                const frameCenterX = sequence5StackLeft + x + width / 2;
                const removalProgress = isUnnecessary
                  ? clamp01((sequence5LogoX - frameCenterX + 80) / 120)
                  : 0;
                const opacity = revealOpacity * (1 - removalProgress) * (survives ? 1 - sequence5CoinExit : 1);
                const scale = (1 - removalProgress * 0.18) * (survives ? 1 - sequence5Tokenize * 0.05 : 1);
                const backgroundColor = isUnnecessary && removalProgress < 1
                  ? `rgba(255, ${Math.round(255 - sequence5UnnecessaryHighlight * 176)}, ${Math.round(
                      255 - sequence5UnnecessaryHighlight * 176,
                    )}, 1)`
                  : survives
                    ? `rgb(${Math.round(255 - sequence5Tokenize * 182)}, ${Math.round(
                        255 - sequence5Tokenize * 36,
                      )}, ${Math.round(255 - sequence5Tokenize * 126)})`
                    : "#ffffff";
                const borderColor = survives
                  ? `rgba(${Math.round(255 - sequence5Tokenize * 182)}, ${Math.round(
                      255 - sequence5Tokenize * 36,
                    )}, ${Math.round(255 - sequence5Tokenize * 126)}, ${0.08 + sequence5Tokenize * 0.34})`
                  : "rgba(255,255,255,0.08)";

                return (
                  <div
                    key={index}
                    style={{
                      position: "absolute",
                      left: tokenX,
                      top: "50%",
                      width: tokenWidth,
                      height: tokenHeight,
                      borderRadius: tokenRadius,
                      backgroundColor,
                      border: `2px solid ${borderColor}`,
                      boxShadow: "0 18px 40px rgba(0,0,0,0.24)",
                      opacity,
                      zIndex: 10 - index,
                      transform: `translateY(calc(-50% + ${tokenOffsetY}px)) scale(${scale})`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: survives ? `rgba(255,255,255,${sequence5Tokenize})` : "transparent",
                      fontSize: 24,
                      fontWeight: 700,
                    }}
                  >
                    {survives ? "$" : null}
                  </div>
                );
              })()
            ))}
            {sequence5ExtraCoinSlots.map((slot, index) => {
              const rowStartX =
                (1264 -
                  (sequence5FinalCoinSize +
                    (sequence5FinalCoinCount - 1) * sequence5CoinSpacing)) /
                2;
              const targetX = rowStartX + slot * sequence5CoinSpacing;
              const exitOffset = sequence5CoinExit * 760;
              const left = interpolate(
                sequence5Tokenize,
                [0, 1],
                [sequence5CollapsedLeft + sequence5ExpandedWidth / 2 - 24, targetX],
              ) + exitOffset;
              const topOffset = interpolate(sequence5Tokenize, [0, 1], [0, 0]);

              return (
                <div
                  key={`extra-coin-${index}`}
                  style={{
                    position: "absolute",
                    left,
                    top: "50%",
                    width: sequence5FinalCoinSize,
                    height: sequence5FinalCoinSize,
                    borderRadius: 999,
                    backgroundColor: "rgb(73, 219, 129)",
                    border: "2px solid rgba(73,219,129,0.42)",
                    boxShadow: "0 18px 40px rgba(0,0,0,0.24)",
                    opacity: sequence5Tokenize * (1 - sequence5CoinExit),
                    zIndex: 2 - index,
                    transform: `translateY(calc(-50% + ${topOffset}px)) scale(${0.86 + sequence5Tokenize * 0.14})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: `rgba(255,255,255,${sequence5Tokenize})`,
                    fontSize: 24,
                    fontWeight: 700,
                  }}
                >
                  $
                </div>
              );
            })}
          </div>
          {sequence5ArrowTargets.map((arrow, index) => {
            const finalLeft =
              (1264 - sequence5TotalSpan) / 2 +
              arrow.index * (sequence5FinalWidth + sequence5FinalGap);
            const frameLeft = interpolate(
              sequence5Split,
              [0, 1],
              [sequence5CollapsedLeft, finalLeft],
            );
            const frameWidth = interpolate(
              sequence5Split,
              [0, 1],
              [sequence5ExpandedWidth, sequence5FinalWidth],
            );
            const frameHeight = interpolate(
              sequence5Split,
              [0, 1],
              [sequence5ExpandedHeight, sequence5FinalHeight],
            );
            const targetX = sequence5StackLeft + frameLeft + frameWidth / 2;
            const targetY = sequence5StackTop + 120 - frameHeight / 2 - 10;
            const dx = targetX - arrow.fromX;
            const dy = targetY - arrow.fromY;
            const length = Math.sqrt(dx * dx + dy * dy);
            const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
            const arrowOpacity = interpolate(sequence5SubtitleReveal, [0, 0.35, 1], [0, 0, 1]);

            return (
              <div
                key={`arrow-${index}`}
                style={{
                  position: "absolute",
                  left: arrow.fromX,
                  top: arrow.fromY,
                  width: Math.max(0, length - 14),
                  height: 18,
                  opacity: arrowOpacity * (1 - sequence5CalloutFade),
                  zIndex: 8,
                  transform: `rotate(${angle}deg)`,
                  transformOrigin: "0 50%",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 8,
                    width: Math.max(0, length - 14),
                    height: 2,
                    backgroundColor: "#f3f3f5",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    right: 0,
                    top: 4,
                    width: 0,
                    height: 0,
                    borderTop: "5px solid transparent",
                    borderBottom: "5px solid transparent",
                    borderLeft: "14px solid #f3f3f5",
                  }}
                />
              </div>
            );
          })}
          <Img
            src={piedPiperNoBackground}
            style={{
              position: "absolute",
              left: sequence5LogoX,
              top: sequence5LogoY,
              width: 182,
              height: "auto",
              objectFit: "contain",
              opacity: sequence5LogoEnter,
              zIndex: 40,
              transform: `translate(-50%, -50%) scale(${0.86 + sequence5LogoEnter * 0.14})`,
            }}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence
        from={sequence6Start}
        durationInFrames={sequence6Duration}
        layout="none"
      >
        <AbsoluteFill style={{ backgroundColor: "#2f2f33" }}>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 980,
              color: "#f3f3f5",
              fontFamily: 'Garamond, "Adobe Garamond Pro", "EB Garamond", serif',
              fontSize: 36,
              lineHeight: 1.5,
              letterSpacing: -0.2,
              textAlign: "left",
              transform: `translate(-50%, -50%) translateY(${(1 - sequence6QuoteReveal) * 12}px)`,
              opacity: sequence6QuoteReveal * (1 - sequence6CutStart),
            }}
          >
            {(() => {
              let redundantOrder = -1;

              return sequence6Segments.map((segment, index) => {
                if (segment.redundant) {
                  redundantOrder += 1;
                }

                const perSegmentReveal = segment.redundant
                  ? progress(
                      frame,
                      sequence6HighlightStart +
                        (redundantOrder / Math.max(1, sequence6RedundantCount)) * sequence6HighlightDuration,
                      sequence6HighlightStart +
                        ((redundantOrder + 1) / Math.max(1, sequence6RedundantCount)) *
                          sequence6HighlightDuration,
                    )
                  : 0;
                const segmentRed = `rgb(255, ${Math.round(255 - 159 * perSegmentReveal)}, ${Math.round(
                  255 - 159 * perSegmentReveal,
                )})`;

                return (
                  <span
                    key={index}
                    style={{
                      color: segment.redundant ? segmentRed : "#f3f3f5",
                      display: "inline-block",
                      whiteSpace: "pre",
                      opacity: segment.redundant ? 1 - sequence6DropReveal : 1,
                      transform: segment.redundant
                        ? `translateY(${sequence6DropReveal * 42}px)`
                        : "translateY(0px)",
                    }}
                  >
                    {segment.text}
                  </span>
                );
              });
            })()}
          </div>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 980,
              color: "#f3f3f5",
              fontFamily: 'Garamond, "Adobe Garamond Pro", "EB Garamond", serif',
              fontSize: 36,
              lineHeight: 1.5,
              letterSpacing: -0.2,
              textAlign: "left",
              transform: `translate(-50%, -50%) translateY(${(1 - sequence6OutputReveal) * 8}px)`,
              opacity: sequence6OutputReveal,
            }}
          >
            {sequence6OutputText}
          </div>
          <Img
            src={piedPiperNoBackground}
            style={{
              position: "absolute",
              left: sequence6LogoX,
              top: "50%",
              width: 172,
              height: "auto",
              objectFit: "contain",
              opacity: sequence6CutStart * (1 - sequence6LogoExit * 0.2),
              transform: `translate(-50%, -50%) scale(${1 + sequence6LogoExit * 0.08})`,
            }}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence
        from={sequence7Start}
        durationInFrames={Math.max(1, durationInFrames - sequence7Start)}
        layout="none"
      >
        <AbsoluteFill style={{ backgroundColor: "#2f2f33" }} />
      </Sequence>
    </AbsoluteFill>
  );
};
