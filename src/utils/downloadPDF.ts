
import { jsPDF } from "jspdf";

export function downloadPDF(allBoards: string[][], title: string, freeSquare: string) {
  if (allBoards.length === 0) return;

  const doc = new jsPDF("portrait", "mm", "a4");

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  const boardSize = 180;
  const cellSize = boardSize / 5;

  const startX = (pageWidth - boardSize) / 2;
  const startY = (pageHeight - boardSize) / 2 + 10;

  allBoards.forEach((board, boardIndex) => {
    if (boardIndex > 0) {
      doc.addPage();
    }

    // Draw title - 24pt
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    const titleLines = doc.splitTextToSize(
      title || "That's a Bingo!",
      boardSize
    );

    doc.text(titleLines, pageWidth / 2, 35, {
      align: "center",
    });

    board.forEach((word, index) => {
      const cellText = index === 12 && freeSquare
      ? freeSquare
      : word;
      const row = Math.floor(index / 5);
      const col = index % 5;

      const x = startX + col * cellSize;
      const y = startY + row * cellSize;

      // Draw cell
      doc.setDrawColor(120, 120, 120);
      doc.setLineWidth(0.3);
      doc.setFillColor(255, 255, 255);
      doc.rect(x, y, cellSize, cellSize, "FD");

      // Fit text inside cell - starting at 14pt
      let fontSize = 16;
      let lines: string[];

      do {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(fontSize);

        lines = doc.splitTextToSize(cellText, cellSize - 6);

        const textHeight = lines.length * fontSize * 0.4;

        if (textHeight <= cellSize - 8) break;

        fontSize--;
      } while (fontSize > 6);

      doc.setFontSize(fontSize);

      const textHeight = lines!.length * fontSize * 0.4;
      const textY = y + (cellSize - textHeight) / 2 + fontSize * 0.3;

      doc.text(lines!, x + cellSize / 2, textY, {
        align: "center",
      });
    });
  });

  // Use title for filename
  const filename = (title.trim() || "thats-a-bingo")
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();

  doc.save(`${filename}.pdf`);
}
