export function taskChoiceLayout({ width, height, answerWidth, answerHeight, gap, taskHeight }) {
  const taskWidth = width - answerWidth - gap;
  return taskWidth > 0 && answerHeight <= height && taskHeight <= height
    ? { placement: 'card', taskWidth }
    : { placement: 'rail' };
}

export function taskReplyLayout({
  width, height, taskWidth, taskHeight, taskLines, sideMinimum, sideInset, gap, lineHeight, belowGap, allowSide = true,
}) {
  const sideLines = Math.floor(height / lineHeight);
  if (width <= 0 || sideLines < 1) return null;

  const sideWidth = width - taskWidth - gap - sideInset;
  if (allowSide && taskLines <= 2 && sideWidth >= sideMinimum) {
    return { placement: 'side', lines: sideLines, width: sideWidth };
  }

  const belowLines = Math.floor((height - taskHeight - belowGap) / lineHeight);
  if (belowLines < 1) return null;
  return { placement: 'below', lines: belowLines, width };
}

export function taskReplyVisibility(placement, replyHeight, lineHeight) {
  const show = Boolean(placement && replyHeight > 0);
  const clipped = show && replyHeight > placement.lines * lineHeight;
  return { show, clipped, hidePanelReply: show && !clipped };
}
