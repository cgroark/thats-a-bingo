
import { jsPDF } from "jspdf";

export function downloadPDF(
  allBoards: string[][],
  title: string,
  freeSquare: string
) {
  if (allBoards.length === 0) return;

  // US Letter page, using millimetres for all measurements
  const doc = new jsPDF("portrait", "mm", "letter");

  const pageWidth = doc.internal.pageSize.getWidth();

  // Board dimensions: 7.5 inches = 190.5mm
  const boardSize = 190.5;
  const cellSize = boardSize / 5;

  const startX = (pageWidth - boardSize) / 2;
  const startY = 65;

  allBoards.forEach((board, boardIndex) => {
    if (boardIndex > 0) {
      doc.addPage();
    }

    // Draw title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);

    const titleLines = doc.splitTextToSize(
      title.trim() || "That's a Bingo!",
      boardSize
    );

    doc.text(titleLines, pageWidth / 2, 28, {
      align: "center",
    });

    // Draw all 25 cells
    Array.from({ length: 25 }).forEach((_, index) => {
      const row = Math.floor(index / 5);
      const col = index % 5;

      const x = startX + col * cellSize;
      const y = startY + row * cellSize;

      // Use the free square in the centre
      const cellText =
        index === 12 && freeSquare
          ? freeSquare
          : board[index] ?? "";

      // Draw cell background and border
      doc.setDrawColor(120, 120, 120);
      doc.setLineWidth(0.3);
      doc.setFillColor(255, 255, 255);
      doc.rect(x, y, cellSize, cellSize, "FD");

      // Fit text inside cell

// Fit text inside cell
    let fontSize = 16;
    let lines: string[] = [];

    const maxTextWidth = cellSize - 8;
    const minFontSize = 6;

    do {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(fontSize);

      // Wrap phrases naturally
      lines = doc.splitTextToSize(cellText, maxTextWidth);

      // Check the width of the longest individual word
      const longestWord = cellText
        .trim()
        .split(/\s+/)
        .reduce((longest, word) =>
          word.length > longest.length ? word : longest, ''
        );

      const longestWordWidth = doc.getTextWidth(longestWord);

      if (longestWordWidth <= maxTextWidth) break;

      fontSize--;
    } while (fontSize > minFontSize);

    // Set final font size
    doc.setFontSize(fontSize);

    // Calculate approximate height of wrapped text
    const textHeight = lines.length * fontSize * 0.4;

    const textY =
      y + (cellSize - textHeight) / 2 + fontSize * 0.3;

    // Draw wrapped text
    doc.text(lines, x + cellSize / 2, textY, {
      align: "center",
    });
    });
  });

  // Create a filename from the title
  const filename = (title.trim() || "thats-a-bingo")
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();

  doc.save(`${filename}.pdf`);
}
