import { NextResponse } from "next/server";

function escapePdfText(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function buildResumePdf() {
  const lines = [
    "Nivedi Misal",
    "Cybersecurity Engineer & Full-Stack Developer",
    "",
    "Summary",
    "Computer Engineering student with hands-on experience in cybersecurity, full-stack web",
    "development, Flutter mobile apps, and AI-powered security tools.",
    "",
    "Experience",
    "DeepCytes Cyber Labs, UK (Remote) - Cybersecurity Intern",
    "Dec 2025 - Present",
    "Supported threat analysis, phishing simulations, and blue-team workflows.",
    "",
    "Skills",
    "Frontend: HTML5, CSS3, JavaScript, React.js, Vite, Tailwind CSS",
    "Backend: Python, Node.js, Express.js, REST APIs, SQL",
    "Mobile: Flutter, Dart",
    "AI/ML: Scikit-learn, NLP, Text Classification, Phishing Detection",
    "Cybersecurity: Threat Simulation, EDR, Phishing Analysis, Blue Team Operations",
    "",
    "Portfolio",
    "Digital Forensic Simulator | SpamShield | CyberShield | AI Resume Checker | Fake Software Delivery & Telemetry Agent"
  ].map(escapePdfText);

  const contentLines = [
    "BT",
    "/F1 20 Tf",
    "48 740 Td",
    `(${lines[0]}) Tj`,
    "/F1 11 Tf",
    "0 -24 Td",
    `(${lines[1]}) Tj`,
    ...lines.slice(2).flatMap((line) => [
      "0 -18 Td",
      `(${line}) Tj`
    ]),
    "ET"
  ];

  const content = contentLines.join("\n");
  const objects = [
    `1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`,
    `2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n`,
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`,
    `4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n`,
    `5 0 obj\n<< /Length ${Buffer.byteLength(content, "utf8")} >>\nstream\n${content}\nendstream\nendobj\n`
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const object of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += object;
  }

  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  const xrefLines = [
    "xref",
    "0 6",
    "0000000000 65535 f ",
    ...offsets.slice(1).map((offset) => `${offset.toString().padStart(10, "0")} 00000 n `),
    "trailer",
    "<< /Size 6 /Root 1 0 R >>",
    "startxref",
    String(xrefOffset),
    "%%EOF"
  ];

  pdf += `${xrefLines.join("\n")}\n`;
  return Buffer.from(pdf, "utf8");
}

export async function GET() {
  const pdf = buildResumePdf();

  return new NextResponse(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Nivedi_Misal_Resume.pdf"',
      "Cache-Control": "no-store"
    }
  });
}
