import { jsPDF } from 'jspdf';

export const generatePdf = () => {
  const doc = new jsPDF();
  
  // Slide 1: Title
  doc.setFontSize(24);
  doc.setTextColor(34, 139, 34); // Forest Green
  doc.text('Kisan-Net: Agricultural Intelligence Platform', 105, 40, { align: 'center' });
  
  doc.setFontSize(16);
  doc.setTextColor(100, 100, 100);
  doc.text('Empowering Small & Marginal Farmers in India', 105, 55, { align: 'center' });
  
  doc.setFontSize(12);
  doc.text('Data-Driven Insights | Real-Time Alerts | AI Crop Diagnosis', 105, 70, { align: 'center' });
  
  // Slide 2: The Challenge
  doc.addPage();
  doc.setFontSize(20);
  doc.setTextColor(34, 139, 34);
  doc.text('The Challenge', 20, 30);
  
  doc.setFontSize(14);
  doc.setTextColor(50, 50, 50);
  const challengeLines = [
    '- Unpredictable monsoons causing frequent crop failure.',
    '- Lack of data-driven guidance leads to poor crop choices.',
    '- Decisions based on hearsay instead of soil/water data.',
    '- Financial loss and wasted agricultural resources.',
    '- High risk from pest swarms and animal intrusion at night.'
  ];
  let y = 50;
  challengeLines.forEach(line => {
    doc.text(line, 20, y);
    y += 15;
  });

  // Slide 3: The Solution
  doc.addPage();
  doc.setFontSize(20);
  doc.setTextColor(34, 139, 34);
  doc.text('The Solution: Kisan-Net', 20, 30);
  
  doc.setFontSize(14);
  doc.setTextColor(50, 50, 50);
  const solutionLines = [
    '1. Smart Crop Recommendation:',
    '   Uses satellite and soil data for optimal crop choices.',
    '',
    '2. Real-Time Advisory:',
    '   Dry-spell alerts & localized weather forecasts.',
    '   Ground sensor guidance for irrigation & fertilization.',
    '',
    '3. Crop Health Logger:',
    '   AI diagnosis via photo/voice inputs.',
    '   Direct connection to Rythu Seva Kendras for severe cases.',
    '',
    '4. Emergency Hardware Alerts:',
    '   Waterproof heat & motion sensors detect animal/pest intrusion.'
  ];
  y = 50;
  solutionLines.forEach(line => {
    doc.text(line, 20, y);
    y += 10;
  });

  // Slide 4: Summary
  doc.addPage();
  doc.setFontSize(20);
  doc.setTextColor(34, 139, 34);
  doc.text('Impact & Summary', 20, 30);
  
  doc.setFontSize(14);
  doc.setTextColor(50, 50, 50);
  const summaryText = "Kisan-Net is an AI-powered agricultural intelligence platform designed for small and marginal farmers, delivering highly accurate, localized guidance via voice and SMS in Indic languages. It features a smart crop recommendation engine driven by satellite and soil data, real-time advisories for irrigation and fertilization based on localized weather, and a crop health logger for AI diagnosis that connects severe cases to Rythu Seva Kendras. Additionally, it integrates with waterproof heat and motion sensors to provide immediate emergency alerts against pest swarms and animal intrusions, ensuring comprehensive crop protection and minimizing financial loss.";
  
  const splitTitle = doc.splitTextToSize(summaryText, 170);
  doc.text(splitTitle, 20, 50);

  doc.save('Kisan-Net-Presentation.pdf');
};
