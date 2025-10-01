// Safe parser: always returns {name,email,phone}, no throwing.
export const extractResumeData = async (file) => {
  try {
    if (file.type === "application/pdf") {
      // We can’t reliably parse PDFs client-side, so just fallback
      return { name: null, email: null, phone: null };
    }

    // For docx / txt we try regex from file text
    const text = await file.text();

    const email =
      text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0] || null;

    const phone =
      text.match(/(\+?\d{1,3}[-.\s]?)?\d{10}/)?.[0] || null;

    let name = null;
    const candidateLine = text.split(/[\r\n]+/).find(
      (line) =>
        line.trim().length > 2 &&
        !line.includes("@") &&
        !/\d/.test(line)
    );
    if (candidateLine) {
      const cleaned = candidateLine.replace(/[^a-z\s]/gi, "").trim();
      if (cleaned.length > 2) name = cleaned;
    }

    return { name, email, phone };
  } catch (err) {
    console.warn("Resume parse failed → chatbot will ask manually", err);
    return { name: null, email: null, phone: null };
  }
};