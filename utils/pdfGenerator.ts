import { jsPDF } from "jspdf";
import { PROFILE, PROJECTS, CERTIFICATES, SKILLS, EXPERIENCE } from "../constants";

export const generateResumePDF = () => {
  const doc = new jsPDF();
  let yPos = 25;
  const leftMargin = 20;
  const contentWidth = 170;
  const pageWidth = 210;
  const lineHeight = 6;
  const pageHeight = 280; 
  const profBlue = '#1d4ed8'; // Professional Blue

  // --- Helpers ---
  const checkPageBreak = (neededSpace: number) => {
    if (yPos + neededSpace > pageHeight) {
      doc.addPage();
      yPos = 20;
    }
  };

  const addText = (text: string, size: number = 10, isBold: boolean = false, color: string = '#000000', align: 'left' | 'center' = 'left') => {
    doc.setFontSize(size);
    doc.setTextColor(color);
    doc.setFont("helvetica", isBold ? "bold" : "normal");
    
    const splitText = doc.splitTextToSize(text, contentWidth);
    checkPageBreak(splitText.length * lineHeight);
    
    if (align === 'center') {
      const xOffset = (pageWidth - doc.getTextWidth(text)) / 2;
      doc.text(text, xOffset, yPos);
      yPos += lineHeight;
    } else {
      doc.text(splitText, leftMargin, yPos);
      yPos += (splitText.length * lineHeight);
    }
  };

  const addHeading = (text: string) => {
    yPos += 8;
    checkPageBreak(15);
    
    // Line above
    doc.setDrawColor(220, 220, 220);
    doc.setLineWidth(0.5);
    doc.line(leftMargin, yPos, leftMargin + contentWidth, yPos);
    yPos += 5;
    
    // Text
    doc.setFontSize(12);
    doc.setTextColor(profBlue);
    doc.setFont("helvetica", "bold");
    doc.text(text.toUpperCase(), leftMargin, yPos);
    yPos += 6;
  };

  // --- Content Generation ---

  // 1. Header - CENTERED
  doc.setFontSize(26);
  doc.setTextColor('#000000');
  doc.setFont("helvetica", "bold");
  const nameText = PROFILE.name.toUpperCase();
  doc.text(nameText, (pageWidth - doc.getTextWidth(nameText)) / 2, yPos);
  yPos += 10;

  doc.setFontSize(14);
  doc.setTextColor(profBlue); // Updated to Professional Blue as requested
  doc.setFont("helvetica", "normal");
  const titleText = PROFILE.title;
  doc.text(titleText, (pageWidth - doc.getTextWidth(titleText)) / 2, yPos);
  yPos += 12;

  // Contact Info - CENTERED
  doc.setFontSize(9);
  doc.setTextColor('#666666');
  const contactLine1 = `${PROFILE.email}  |  ${PROFILE.location}`;
  doc.text(contactLine1, (pageWidth - doc.getTextWidth(contactLine1)) / 2, yPos);
  yPos += 5;
  const contactLine2 = `GitHub: ${PROFILE.github}  |  LinkedIn: ${PROFILE.linkedin}`;
  doc.text(contactLine2, (pageWidth - doc.getTextWidth(contactLine2)) / 2, yPos);
  yPos += 15;

  // 2. Summary
  addHeading("Professional Summary");
  addText(PROFILE.summary, 10, false, '#333333');

  // 3. Experience
  addHeading("Professional Experience");
  EXPERIENCE.forEach(exp => {
    checkPageBreak(30);
    
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.setTextColor('#000000');
    doc.text(exp.company, leftMargin, yPos);
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor('#666666');
    const periodText = exp.period;
    doc.text(periodText, pageWidth - leftMargin - doc.getTextWidth(periodText), yPos);
    yPos += 5;

    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(profBlue);
    doc.text(exp.role, leftMargin, yPos);
    yPos += 6;

    exp.responsibilities.forEach(resp => {
      checkPageBreak(8);
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.setTextColor('#333333');
      const bullet = "• ";
      const splitResp = doc.splitTextToSize(resp, contentWidth - 5);
      doc.text(bullet, leftMargin, yPos);
      doc.text(splitResp, leftMargin + 5, yPos);
      yPos += (splitResp.length * lineHeight);
    });
    yPos += 4;
  });

  // 4. Skills
  addHeading("Technical Expertise");
  SKILLS.forEach(group => {
    checkPageBreak(12);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.setTextColor('#000000');
    doc.text(group.name + ": ", leftMargin, yPos);
    
    const indent = doc.getTextWidth(group.name + ": ");
    doc.setFont("helvetica", "normal");
    doc.setTextColor('#444444');
    
    const itemsStr = group.items.join(", ");
    const splitItems = doc.splitTextToSize(itemsStr, contentWidth - indent);
    
    doc.text(splitItems, leftMargin + indent, yPos);
    yPos += (splitItems.length * lineHeight) + 3;
  });

  // 5. Projects
  addHeading("Key Projects");
  PROJECTS.forEach(proj => {
    checkPageBreak(35);
    
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.setTextColor('#000000');
    doc.text(proj.title, leftMargin, yPos);
    yPos += 5;

    if (proj.techStack) {
      doc.setFontSize(9);
      doc.setFont("helvetica", "italic");
      doc.setTextColor(profBlue);
      doc.text("Stack: " + proj.techStack.join(" • "), leftMargin, yPos);
      yPos += 5;
    }

    addText(proj.description, 10, false, '#333333');
    yPos += 4; 
  });

  // 6. Certificates
  addHeading("Certifications");
  CERTIFICATES.forEach(cert => {
    checkPageBreak(15);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.setTextColor('#000000');
    doc.text(cert.title, leftMargin, yPos);
    yPos += 5;

    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor('#555555');
    doc.text(`${cert.issuer}  •  Issued: ${cert.date}`, leftMargin, yPos);
    yPos += 8;
  });

  // Footer
  const footerY = 285;
  doc.setFontSize(8);
  doc.setTextColor('#aaaaaa');
  const footerText = `Digital Portfolio: https://${PROFILE.github} | Built with Spring Boot, React, and Gemini`;
  doc.text(footerText, (pageWidth - doc.getTextWidth(footerText)) / 2, footerY);

  // Save
  doc.save("Thato_Mphahlele_CV.pdf");
};
