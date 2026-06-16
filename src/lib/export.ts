import html2canvas from 'html2canvas';

export async function exportAsPNG(element: HTMLElement, filename: string = 'scoreboard.png'): Promise<void> {
  const canvas = await html2canvas(element, {
    backgroundColor: null,
    scale: 2,
    useCORS: true,
  });

  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export async function shareScore(element: HTMLElement): Promise<void> {
  const canvas = await html2canvas(element, {
    backgroundColor: null,
    scale: 2,
    useCORS: true,
  });

  canvas.toBlob(async (blob) => {
    if (!blob) return;

    if (navigator.share && navigator.canShare) {
      const file = new File([blob], 'scoreboard.png', { type: 'image/png' });
      const shareData = { files: [file], title: 'Card Score Tracker' };

      if (navigator.canShare(shareData)) {
        try {
          await navigator.share(shareData);
          return;
        } catch {
          // User cancelled or error, fallback to download
        }
      }
    }

    // Fallback: download
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = 'scoreboard.png';
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  }, 'image/png');
}
